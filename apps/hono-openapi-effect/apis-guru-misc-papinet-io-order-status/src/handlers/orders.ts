import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ListOfOrdersSchema, OrderSchema } from '../components'

export const ordersHandler = new Hono()
  .get(
    '/orders',
    describeRoute({
      description: 'Gets a paginated list of all `orders`.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ListOfOrdersSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'List `orders`',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderStatus: Schema.optionalKey(Schema.Literals(['Active', 'Cancelled', 'Completed'])),
          offset: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:orderId',
    describeRoute({
      description:
        'Gets the details of a specific `order`, including a paginated list of all its lines.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrderSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get an `order`',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
