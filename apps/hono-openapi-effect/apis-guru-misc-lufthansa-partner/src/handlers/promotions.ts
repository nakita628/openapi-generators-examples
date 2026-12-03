import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const promotionsHandler = new Hono().get(
  '/promotions/priceoffers/flights/ond/:origin/:destination',
  describeRoute({
    description: 'Retrieve a best price offer given an origin and destination.',
    operationId: 'Price Offers',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
        },
        description: '',
      },
    },
    security: [{ auth: [] }],
    summary: 'Price Offers',
    tags: ['Promotions'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ origin: Schema.String, destination: Schema.String })),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        departureDate: Schema.String,
        returnDate: Schema.String,
        service: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('amadeusBestPrice')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
