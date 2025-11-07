// import { NextResponse } from 'next/server';
// import type { NextRequest } from 'next/server';
// 
// // Allowed countries can be configured via the ALLOWED_COUNTRIES env var (comma separated, e.g. "US,AU,JP").
// // If not set, the default list below will be used.
// const DEFAULT_ALLOWED = ['AU', 'JP', 'US'];
// 
// function getAllowedCountries(): string[] {
//   const env = process.env.ALLOWED_COUNTRIES;
//   if (!env) return DEFAULT_ALLOWED;
//   return env.split(',').map((c) => c.trim().toUpperCase()).filter(Boolean);
// }
// 
// export function middleware(request: NextRequest) {
//   const allowed = getAllowedCountries();
// 
//   // Try multiple sources for country: geo (Vercel), or the common header set by some CDNs/providers.
//   const geoCountry = request.geo?.country;
//   const headerCountry = request.headers.get('x-vercel-ip-country') || request.headers.get('x-country') || null;
//   const country = (geoCountry || headerCountry || '').toUpperCase();
// 
//   // If we don't have a country (e.g. local dev), allow the request so it doesn't block development.
//   if (!country) {
//     return NextResponse.next();
//   }
// 
//   if (!allowed.includes(country)) {
//     // Return a 403 response. You can also redirect to a custom page instead.
//     return new NextResponse('Access Denied', { status: 403 });
//   }
// 
//   return NextResponse.next();
// }
// 
// // Only run middleware for application routes — avoid static assets and Next internals.
// export const config = {
//   matcher: [
//     '/',
//     '/((?!_next/static|_next/image|favicon.ico|api|static).*)',
//   ],
// };
