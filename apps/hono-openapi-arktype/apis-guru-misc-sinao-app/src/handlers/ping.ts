import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const pingHandler = new Hono().get(
  '/ping',
  describeRoute({
    description: '',
    operationId: 'auth.ping',
    responses: { '200': { description: 'Success' }, '405': { description: 'Server error' } },
    summary: 'Ping server',
    tags: ['hidden'],
  }),
  (c) => { throw new Error('Not implemented') },
)
