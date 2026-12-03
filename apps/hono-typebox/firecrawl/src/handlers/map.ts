import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AuditMetadataSchema, ThreatProtectionOverrideSchema } from '../components'

export const mapHandler = new Hono().post(
  '/map',
  tbValidator(
    'json',
    Type.Object({
      url: Type.String({ format: 'uri', description: 'The base URL to start crawling from' }),
      search: Type.Optional(
        Type.String({
          description:
            "Specify a search query to order the results by relevance. Example: 'blog' will return URLs that contain the word 'blog' in the URL ordered by relevance.",
        }),
      ),
      sitemap: Type.Optional(
        Type.Union([Type.Literal('skip'), Type.Literal('include'), Type.Literal('only')], {
          description:
            "Sitemap mode when mapping. If you set it to `skip`, the sitemap won't be used to find URLs. If you set it to `only`, only URLs that are in the sitemap will be returned. By default (`include`), the sitemap and other methods will be used together to find URLs.",
          default: 'include',
        }),
      ),
      includeSubdomains: Type.Optional(
        Type.Boolean({ description: 'Include subdomains of the website', default: true }),
      ),
      ignoreQueryParameters: Type.Optional(
        Type.Boolean({ description: 'Do not return URLs with query parameters', default: true }),
      ),
      ignoreCache: Type.Optional(
        Type.Boolean({
          description:
            'Bypass the sitemap cache to retrieve fresh URLs. Sitemap data is cached for up to 7 days; use this parameter when your sitemap has been recently updated.',
          default: false,
        }),
      ),
      limit: Type.Optional(
        Type.Integer({
          maximum: 100000,
          description: 'Maximum number of links to return',
          default: 5000,
        }),
      ),
      timeout: Type.Optional(
        Type.Integer({ description: 'Timeout in milliseconds. There is no timeout by default.' }),
      ),
      location: Type.Optional(
        Type.Object(
          {
            country: Type.Optional(
              Type.String({
                pattern: '^[A-Z]{2}$',
                description: "ISO 3166-1 alpha-2 country code (e.g., 'US', 'AU', 'DE', 'JP')",
                default: 'US',
              }),
            ),
            languages: Type.Optional(
              Type.Array(Type.String({ examples: ['en-US'] }), {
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
      auditMetadata: Type.Optional(AuditMetadataSchema),
      threatProtection: Type.Optional(ThreatProtectionOverrideSchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
