import { t, type UnwrapSchema } from 'elysia'
import { AuditMetadataSchema, ThreatProtectionOverrideSchema } from '../../components/schemas'

export const MapModel = {
  mapUrlsBody: t.Object({
    url: t.String({ format: 'uri', description: 'The base URL to start crawling from' }),
    search: t.Optional(
      t.String({
        description:
          "Specify a search query to order the results by relevance. Example: 'blog' will return URLs that contain the word 'blog' in the URL ordered by relevance.",
      }),
    ),
    sitemap: t.Optional(
      t.UnionEnum(['skip', 'include', 'only'], {
        description:
          "Sitemap mode when mapping. If you set it to `skip`, the sitemap won't be used to find URLs. If you set it to `only`, only URLs that are in the sitemap will be returned. By default (`include`), the sitemap and other methods will be used together to find URLs.",
        default: 'include',
      }),
    ),
    includeSubdomains: t.Optional(
      t.Boolean({ description: 'Include subdomains of the website', default: true }),
    ),
    ignoreQueryParameters: t.Optional(
      t.Boolean({ description: 'Do not return URLs with query parameters', default: true }),
    ),
    ignoreCache: t.Optional(
      t.Boolean({
        description:
          'Bypass the sitemap cache to retrieve fresh URLs. Sitemap data is cached for up to 7 days; use this parameter when your sitemap has been recently updated.',
        default: false,
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 100000,
        description: 'Maximum number of links to return',
        default: 5000,
      }),
    ),
    timeout: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Timeout in milliseconds. There is no timeout by default.',
      }),
    ),
    location: t.Optional(
      t.Object(
        {
          country: t.Optional(
            t.String({
              pattern: '^[A-Z]{2}$',
              description: "ISO 3166-1 alpha-2 country code (e.g., 'US', 'AU', 'DE', 'JP')",
              default: 'US',
            }),
          ),
          languages: t.Optional(
            t.Array(t.String({ example: 'en-US' }), {
              description:
                'Preferred languages and locales for the request in order of priority. Defaults to the language of the specified location. See https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept-Language',
            }),
          ),
        },
        {
          description:
            "Location settings for the request. When specified, this will use an appropriate proxy if available and emulate the corresponding language and timezone settings. Defaults to 'US' if not specified.",
        },
      ),
    ),
    auditMetadata: t.Optional(AuditMetadataSchema),
    threatProtection: t.Optional(ThreatProtectionOverrideSchema),
  }),
  mapUrlsResponse402: t.Object({
    error: t.Optional(t.String({ example: 'Payment required to access this resource.' })),
  }),
  mapUrlsResponse429: t.Object({
    error: t.Optional(
      t.String({ example: 'Request rate limit exceeded. Please wait and try again later.' }),
    ),
  }),
  mapUrlsResponse500: t.Object({
    error: t.Optional(t.String({ example: 'An unexpected error occurred on the server.' })),
  }),
} as const

export type MapModel = { [k in keyof typeof MapModel]: UnwrapSchema<(typeof MapModel)[k]> }
