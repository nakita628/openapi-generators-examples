import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ErrorSchema, SalesSchema } from '../components'

export const salesHandler = new Hono().get(
  '/sales/car',
  describeRoute({
    description:
      'Get a sales count for city, state or national level by make, model, year, trim or taxonomy vin',
    operationId: 'getSalesCount',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(SalesSchema)) },
        },
        description: 'Sales count for given parameters',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Error',
      },
    },
    summary: 'Get sales count by make, model, year, trim or taxonomy vin',
    tags: ['Cars Market API'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: Schema.optionalKey(Schema.String),
        car_type: Schema.Literals(['new', 'used']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('used')),
        ),
        make: Schema.optionalKey(Schema.String),
        mm: Schema.optionalKey(Schema.String),
        ymm: Schema.optionalKey(Schema.String),
        ymmt: Schema.optionalKey(Schema.String),
        taxonomy_vin: Schema.optionalKey(Schema.String),
        state: Schema.optionalKey(Schema.String),
        city_state: Schema.optionalKey(Schema.String),
        vin: Schema.optionalKey(Schema.String),
        country: Schema.Literals(['us', 'ca', 'US', 'CA']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('us')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
