import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(type({ 'error?': 'string' })) } },
      },
      '429': {
        description: 'Too many requests',
        content: { 'application/json': { schema: resolver(type({ 'error?': 'string' })) } },
      },
      '500': {
        description: 'Server error',
        content: { 'application/json': { schema: resolver(type({ 'error?': 'string' })) } },
      },
    },
  }),
  validator(
    'json',
    type({
      url: type('string.url').describe('The base URL to start crawling from'),
      'search?': type('string').describe(
        "Specify a search query to order the results by relevance. Example: 'blog' will return URLs that contain the word 'blog' in the URL ordered by relevance.",
      ),
      'sitemap?': type("'skip' | 'include' | 'only'").describe(
        "Sitemap mode when mapping. If you set it to `skip`, the sitemap won't be used to find URLs. If you set it to `only`, only URLs that are in the sitemap will be returned. By default (`include`), the sitemap and other methods will be used together to find URLs.",
      ),
      'includeSubdomains?': type('boolean').describe('Include subdomains of the website'),
      'ignoreQueryParameters?': type('boolean').describe(
        'Do not return URLs with query parameters',
      ),
      'ignoreCache?': type('boolean').describe(
        'Bypass the sitemap cache to retrieve fresh URLs. Sitemap data is cached for up to 7 days; use this parameter when your sitemap has been recently updated.',
      ),
      'limit?': type('number.integer <= 100000').describe('Maximum number of links to return'),
      'timeout?': type('number.integer').describe(
        'Timeout in milliseconds. There is no timeout by default.',
      ),
      'location?': type({
        'country?': type('string')
          .and(/^[A-Z]{2}$/)
          .describe("ISO 3166-1 alpha-2 country code (e.g., 'US', 'AU', 'DE', 'JP')"),
        'languages?': type('string[]').describe(
          'Preferred languages and locales for the request in order of priority. Defaults to the language of the specified location. See https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept-Language',
        ),
      }).describe(
        "Location settings for the request. When specified, this will use an appropriate proxy if available and emulate the corresponding language and timezone settings. Defaults to 'US' if not specified.",
      ),
      'auditMetadata?': AuditMetadataSchema,
      'threatProtection?': ThreatProtectionOverrideSchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
