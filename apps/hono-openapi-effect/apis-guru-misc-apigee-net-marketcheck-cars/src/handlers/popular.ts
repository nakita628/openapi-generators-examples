import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ErrorSchema, PopularCarsSchema } from '../components'

export const popularHandler = new Hono().get(
  '/popular/cars',
  describeRoute({
    description: 'Get make model wise top 50 popular cars on national, state, city level',
    operationId: 'getPopularCars',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(PopularCarsSchema)) },
        },
        description: 'List of most popular top 50 cars',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Error',
      },
    },
    summary: 'Get make model wise top 50 popular cars on national, state, city level',
    tags: ['Cars Market API'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: Schema.optionalKey(Schema.String),
        state: Schema.optionalKey(Schema.String),
        city_state: Schema.optionalKey(Schema.String),
        car_type: Schema.Literals(['new', 'used']),
        country: Schema.Literals(['us', 'ca', 'US', 'CA']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('us')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
