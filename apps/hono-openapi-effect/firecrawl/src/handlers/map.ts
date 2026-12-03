import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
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
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(MapResponseSchema)) },
        },
      },
      '402': {
        description: 'Payment required',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  error: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['Payment required to access this resource.'],
                    }),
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  error: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'Request rate limit exceeded. Please wait and try again later.',
                      ],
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  error: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['An unexpected error occurred on the server.'],
                    }),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'The base URL to start crawling from',
        }),
        search: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Specify a search query to order the results by relevance. Example: 'blog' will return URLs that contain the word 'blog' in the URL ordered by relevance.",
          }),
        ),
        sitemap: Schema.Literals(['skip', 'include', 'only'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('include')))
          .annotate({
            description:
              "Sitemap mode when mapping. If you set it to `skip`, the sitemap won't be used to find URLs. If you set it to `only`, only URLs that are in the sitemap will be returned. By default (`include`), the sitemap and other methods will be used together to find URLs.",
          }),
        includeSubdomains: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(true)),
        ).annotate({ description: 'Include subdomains of the website' }),
        ignoreQueryParameters: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(true)),
        ).annotate({ description: 'Do not return URLs with query parameters' }),
        ignoreCache: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            'Bypass the sitemap cache to retrieve fresh URLs. Sitemap data is cached for up to 7 days; use this parameter when your sitemap has been recently updated.',
        }),
        limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100000))
          .pipe(Schema.withDecodingDefault(Effect.succeed(5000)))
          .annotate({ description: 'Maximum number of links to return' }),
        timeout: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Timeout in milliseconds. There is no timeout by default.',
          }),
        ),
        location: Schema.Struct({
          country: Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/))
            .pipe(Schema.withDecodingDefault(Effect.succeed('US')))
            .annotate({
              description: "ISO 3166-1 alpha-2 country code (e.g., 'US', 'AU', 'DE', 'JP')",
            }),
          languages: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['en-US'] })).annotate({
              description:
                'Preferred languages and locales for the request in order of priority. Defaults to the language of the specified location. See https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept-Language',
            }),
          ),
        }).annotate({
          description:
            "Location settings for the request. When specified, this will use an appropriate proxy if available and emulate the corresponding language and timezone settings. Defaults to 'US' if not specified.",
        }),
        auditMetadata: Schema.optionalKey(AuditMetadataSchema),
        threatProtection: Schema.optionalKey(ThreatProtectionOverrideSchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
