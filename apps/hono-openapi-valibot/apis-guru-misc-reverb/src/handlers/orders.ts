import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const ordersHandler = new Hono()
  .get(
    '/orders/:order_id/feedback/buyer',
    describeRoute({
      description: "Feedback details for an order's buyer",
      responses: { default: { description: 'Unexpected error' } },
      summary: "Feedback details for an order's buyer",
      tags: ['orders'],
    }),
    validator('param', v.object({ order_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:order_id/feedback/buyer',
    describeRoute({
      description: "Add feedback about an order's buyer",
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_feedback'] }],
      summary: "Add feedback about an order's buyer",
      tags: ['orders'],
    }),
    validator('param', v.object({ order_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:order_id/feedback/seller',
    describeRoute({
      description: "Feedback details for an order's seller",
      responses: { default: { description: 'Unexpected error' } },
      summary: "Feedback details for an order's seller",
      tags: ['orders'],
    }),
    validator('param', v.object({ order_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:order_id/feedback/seller',
    describeRoute({
      description: "Add feedback about an order's seller",
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_feedback'] }],
      summary: "Add feedback about an order's seller",
      tags: ['orders'],
    }),
    validator('param', v.object({ order_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
