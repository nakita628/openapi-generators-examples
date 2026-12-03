import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const ordersHandler = new Hono().get(
  '/orders/orders/:orderID/:name',
  describeRoute({
    description:
      'Retrieve order by ID and optionally name. This service is only accessible for LH privileged partners',
    operationId: 'Orders',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type('string')) } },
        description: '',
      },
    },
    security: [{ auth: [] }],
    summary: 'Orders',
    tags: ['Orders'],
  }),
  validator('param', type({ orderID: 'string', name: 'string' })),
  validator('header', type({ accept: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
