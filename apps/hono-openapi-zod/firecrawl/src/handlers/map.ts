import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                error: z
                  .string()
                  .meta({ examples: ['Payment required to access this resource.'] })
                  .exactOptional(),
              }),
            ),
          },
        },
      },
      '429': {
        description: 'Too many requests',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                error: z
                  .string()
                  .meta({
                    examples: ['Request rate limit exceeded. Please wait and try again later.'],
                  })
                  .exactOptional(),
              }),
            ),
          },
        },
      },
      '500': {
        description: 'Server error',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                error: z
                  .string()
                  .meta({ examples: ['An unexpected error occurred on the server.'] })
                  .exactOptional(),
              }),
            ),
          },
        },
      },
    },
  }),
  validator(
    'json',
    z.object({
      url: z.url().meta({ description: 'The base URL to start crawling from' }),
      search: z
        .string()
        .meta({
          description:
            "Specify a search query to order the results by relevance. Example: 'blog' will return URLs that contain the word 'blog' in the URL ordered by relevance.",
        })
        .exactOptional(),
      sitemap: z
        .enum(['skip', 'include', 'only'])
        .default('include')
        .meta({
          description:
            "Sitemap mode when mapping. If you set it to `skip`, the sitemap won't be used to find URLs. If you set it to `only`, only URLs that are in the sitemap will be returned. By default (`include`), the sitemap and other methods will be used together to find URLs.",
        })
        .exactOptional(),
      includeSubdomains: z
        .boolean()
        .default(true)
        .meta({ description: 'Include subdomains of the website' })
        .exactOptional(),
      ignoreQueryParameters: z
        .boolean()
        .default(true)
        .meta({ description: 'Do not return URLs with query parameters' })
        .exactOptional(),
      ignoreCache: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Bypass the sitemap cache to retrieve fresh URLs. Sitemap data is cached for up to 7 days; use this parameter when your sitemap has been recently updated.',
        })
        .exactOptional(),
      limit: z
        .int()
        .max(100000)
        .default(5000)
        .meta({ description: 'Maximum number of links to return' })
        .exactOptional(),
      timeout: z
        .int()
        .meta({ description: 'Timeout in milliseconds. There is no timeout by default.' })
        .exactOptional(),
      location: z
        .object({
          country: z
            .string()
            .regex(/^[A-Z]{2}$/)
            .default('US')
            .meta({ description: "ISO 3166-1 alpha-2 country code (e.g., 'US', 'AU', 'DE', 'JP')" })
            .exactOptional(),
          languages: z
            .array(z.string().meta({ examples: ['en-US'] }))
            .meta({
              description:
                'Preferred languages and locales for the request in order of priority. Defaults to the language of the specified location. See https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept-Language',
            })
            .exactOptional(),
        })
        .meta({
          description:
            "Location settings for the request. When specified, this will use an appropriate proxy if available and emulate the corresponding language and timezone settings. Defaults to 'US' if not specified.",
        })
        .exactOptional(),
      auditMetadata: AuditMetadataSchema.exactOptional(),
      threatProtection: ThreatProtectionOverrideSchema.exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
