import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        orderStatus: z.enum(['Active', 'Cancelled', 'Completed']).exactOptional(),
        offset: z.string().exactOptional(),
        limit: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ orderId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
