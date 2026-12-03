import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const ordersHandler = new Hono().get(
  '/orders/orders/:orderID/:name',
  describeRoute({
    description:
      'Retrieve order by ID and optionally name. This service is only accessible for LH privileged partners',
    operationId: 'Orders',
    responses: {
      '200': { content: { 'application/json': { schema: resolver(v.string()) } }, description: '' },
    },
    security: [{ auth: [] }],
    summary: 'Orders',
    tags: ['Orders'],
  }),
  validator('param', v.object({ orderID: v.string(), name: v.string() })),
  validator('header', v.object({ accept: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
