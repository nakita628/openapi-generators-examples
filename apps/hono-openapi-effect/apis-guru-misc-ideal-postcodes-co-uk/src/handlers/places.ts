import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApiKeyParamSchema,
  BadRequestResponseSchema,
  BiasCountryIsoParamSchema,
  BiasIpParamSchema,
  BiasLonLatParamSchema,
  CountryIsoParamSchema,
  ErrorResponseSchema,
  PlaceResponseSchema,
  ResolvePlaceResponseSchema,
} from '../components'

export const placesHandler = new Hono()
  .get(
    '/places',
    describeRoute({
      description:
        'Query for geographical places across countries. Each query will return a list of place suggestions, which consists of a place name, descriptive name and id.\n\nThis API returns geographical information such as countries, capitals, administrative areas and more. It is ideal for correctly identifying a place along with any other details like geolocation.\n\n## Implementing Place Autocomplete\n\nExtracting the full information of a place is a 2 step process:\n\n1. Retrieve place suggestions via /places\n2. Retrieve the entire place with the ID provided in the suggestion\n\n## Suggestion Format\n\nEach place suggestion contains a descriptive name which you can provide to users to uniquely idenfity a place.\n\n## Rate Limiting\n\nYou can make up to 3000 requests to the autocomplete API within a 5 minute span. The HTTP Header contains information on your current rate limit.\n\n| Header                  | Description                                                                            |\n| ----------------------- | -------------------------------------------------------------------------------------- |\n| `X-RateLimit-Limit`     | The maximum number of requests that can be made in 5 minutes                           |\n| `X-RateLimit-Remaining` | The remaining requests within the current rate limit window                            |\n| `X-RateLimit-Reset`     | The time when the rate limit window resets in Unix Time (seconds) or UTC Epoch seconds |\n\n## Pricing\n\nThis API currently does not affect your balance. However, resolving a suggestion into a full place requires a paid request.\n\nPlease note, this API is not intended as a standalone free resource. Integrations that consistently make autocomplete requests without a paid request to resolve an place may be disrupted via tightened rate limits.\n',
      operationId: 'FindPlace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PlaceResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestResponseSchema)),
            },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Find Place',
      tags: ['Place Search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: ApiKeyParamSchema,
          query: Schema.optionalKey(Schema.String),
          country_iso: Schema.optionalKey(CountryIsoParamSchema),
          bias_country_iso: Schema.optionalKey(BiasCountryIsoParamSchema),
          bias_lonlat: Schema.optionalKey(BiasLonLatParamSchema),
          bias_ip: Schema.optionalKey(BiasIpParamSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/places/$:place',
    describeRoute({
      description: 'Resolves a place autocompletion by its place ID.\n',
      operationId: 'ResolvePlace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResolvePlaceResponseSchema)),
            },
          },
          description: 'Success',
          headers: {},
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Resource not found',
        },
      },
      summary: 'Resolve Place',
      tags: ['Place Search'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ place: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.optionalKey(ApiKeyParamSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
