import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const supportHandler = new Hono().post(
  '/support/echo',
  describeRoute({
    responses: { '200': { description: 'OK' } },
    summary: 'Return your POSTed data for testing',
    tags: ['echo'],
  }),
  (c) => { throw new Error('Not implemented') },
)
