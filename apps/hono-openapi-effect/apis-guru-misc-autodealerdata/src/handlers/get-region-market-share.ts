import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { GenericResponseSchema, HTTPValidationErrorSchema } from '../components'

export const getRegionMarketShareHandler = new Hono().get(
  '/getRegionMarketShare',
  describeRoute({
    description:
      'Market share of a all brands in a given region by number of vehicles sold over the last 45 days.',
    operationId: 'getRegionMarketShare_getRegionMarketShare_get',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GenericResponseSchema)),
          },
        },
        description: 'Successful Response',
      },
      '422': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
        description: 'Validation Error',
      },
    },
    summary: 'Market share of all brands in region',
    tags: ['Sales Data', 'Premium', 'Analyst Plan Or Greater'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        jwt: Schema.String,
        regionName: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('REGION_STATE_CA')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
