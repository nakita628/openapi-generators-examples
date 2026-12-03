import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const paymentMethodsHandler = new Hono().get(
  '/payment_methods',
  describeRoute({
    description: 'Get list of payment methods',
    responses: { default: { description: 'Unexpected error' } },
    summary: 'Get list of payment methods',
    tags: ['payment_methods'],
  }),
  (c) => { throw new Error('Not implemented') },
)
