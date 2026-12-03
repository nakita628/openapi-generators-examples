import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { DailyStatsSchema, ErrorSchema } from '../components'

export const statsHandler = new Hono().get(
  '/stats/car',
  describeRoute({
    description: 'National, state and city level stats for price, miles and dom',
    operationId: 'getDailyStats',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(DailyStatsSchema)) },
        },
        description: 'Data with Market averages and stats',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Error',
      },
    },
    summary: 'Price, Miles and Days on Market stats',
    tags: ['Cars Market API'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: Schema.optionalKey(Schema.String),
        country: Schema.Literals(['us', 'ca']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('us')),
        ),
        car_type: Schema.Literals(['new', 'used']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('used')),
        ),
        ymm: Schema.optionalKey(Schema.String),
        ymmt: Schema.optionalKey(Schema.String),
        taxonomy_vin: Schema.optionalKey(Schema.String),
        vin: Schema.optionalKey(Schema.String),
        state: Schema.optionalKey(Schema.String),
        city_state: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
