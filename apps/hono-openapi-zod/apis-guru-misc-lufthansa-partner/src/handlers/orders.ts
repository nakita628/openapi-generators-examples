import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const ordersHandler = new Hono().get(
  '/orders/orders/:orderID/:name',
  describeRoute({
    description:
      'Retrieve order by ID and optionally name. This service is only accessible for LH privileged partners',
    operationId: 'Orders',
    responses: {
      '200': { content: { 'application/json': { schema: resolver(z.string()) } }, description: '' },
    },
    security: [{ auth: [] }],
    summary: 'Orders',
    tags: ['Orders'],
  }),
  validator('param', z.object({ orderID: z.string(), name: z.string() })),
  validator('header', z.object({ accept: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
