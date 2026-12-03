import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AuditMetadataSchema,
  MapResponseSchema,
  ThreatProtectionOverrideSchema,
} from '../components'

export const mapHandler = new Hono().post(
  '/map',
  describeRoute({
    summary: 'Map multiple URLs based on options',
    operationId: 'mapUrls',
    tags: ['Mapping'],
    security: [{ bearerAuth: [] }],
    responses: {
      '200': {
        description: 'Successful response',
        content: { 'application/json': { schema: resolver(MapResponseSchema) } },
      },
      '402': {
        description: 'Payment required',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Payment required to access this resource.'] }),
                  ),
                }),
              ),
            ),
          },
        },
      },
      '429': {
        description: 'Too many requests',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['Request rate limit exceeded. Please wait and try again later.'],
                    }),
                  ),
                }),
              ),
            ),
          },
        },
      },
      '500': {
        description: 'Server error',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['An unexpected error occurred on the server.'] }),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'json',
    v.object({
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The base URL to start crawling from'),
      ),
      search: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Specify a search query to order the results by relevance. Example: 'blog' will return URLs that contain the word 'blog' in the URL ordered by relevance.",
          ),
        ),
      ),
      sitemap: v.pipe(
        v.optional(v.picklist(['skip', 'include', 'only']), 'include'),
        v.description(
          "Sitemap mode when mapping. If you set it to `skip`, the sitemap won't be used to find URLs. If you set it to `only`, only URLs that are in the sitemap will be returned. By default (`include`), the sitemap and other methods will be used together to find URLs.",
        ),
      ),
      includeSubdomains: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Include subdomains of the website'),
      ),
      ignoreQueryParameters: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Do not return URLs with query parameters'),
      ),
      ignoreCache: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Bypass the sitemap cache to retrieve fresh URLs. Sitemap data is cached for up to 7 days; use this parameter when your sitemap has been recently updated.',
        ),
      ),
      limit: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100000)), 5000),
        v.description('Maximum number of links to return'),
      ),
      timeout: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Timeout in milliseconds. There is no timeout by default.'),
        ),
      ),
      location: v.optional(
        v.pipe(
          v.object({
            country: v.pipe(
              v.optional(v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)), 'US'),
              v.description("ISO 3166-1 alpha-2 country code (e.g., 'US', 'AU', 'DE', 'JP')"),
            ),
            languages: v.optional(
              v.pipe(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['en-US'] }))),
                v.description(
                  'Preferred languages and locales for the request in order of priority. Defaults to the language of the specified location. See https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept-Language',
                ),
              ),
            ),
          }),
          v.description(
            "Location settings for the request. When specified, this will use an appropriate proxy if available and emulate the corresponding language and timezone settings. Defaults to 'US' if not specified.",
          ),
        ),
      ),
      auditMetadata: v.optional(AuditMetadataSchema),
      threatProtection: v.optional(ThreatProtectionOverrideSchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
