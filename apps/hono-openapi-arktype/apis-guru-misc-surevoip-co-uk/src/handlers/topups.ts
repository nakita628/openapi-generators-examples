import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const topupsHandler = new Hono().get(
  '/topups',
  describeRoute({
    responses: { '200': { description: 'OK' } },
    summary: 'List all account credit topups',
    tags: ['topups'],
  }),
  (c) => { throw new Error('Not implemented') },
)
