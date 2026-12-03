import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ListOfOrdersSchema, OrderSchema } from '../components'

export const ordersHandler = new Hono()
  .get(
    '/orders',
    describeRoute({
      description: 'Gets a paginated list of all `orders`.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListOfOrdersSchema) } },
          description: 'OK',
        },
      },
      summary: 'List `orders`',
    }),
    validator(
      'query',
      v.partial(
        v.object({
          orderStatus: v.picklist(['Active', 'Cancelled', 'Completed']),
          offset: v.string(),
          limit: v.string(),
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
          content: { 'application/json': { schema: resolver(OrderSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get an `order`',
    }),
    validator(
      'param',
      v.object({
        orderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
