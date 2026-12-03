import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { OrderAddSchema } from '../components'

export const orderAddJsonHandler = new Hono().post(
  '/order.add.json',
  describeRoute({
    description: 'Add a new order to the cart.',
    operationId: 'OrderAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({ order_id: Schema.optionalKey(Schema.String) }),
                  ),
                  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  return_message: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['order'],
  }),
  validator('json', Schema.toStandardSchemaV1(OrderAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
