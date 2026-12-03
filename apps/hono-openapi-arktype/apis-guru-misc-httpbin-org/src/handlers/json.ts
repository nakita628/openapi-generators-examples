import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const jsonHandler = new Hono().get(
  '/json',
  describeRoute({
    responses: { '200': { description: 'An JSON document.' } },
    summary: 'Returns a simple JSON document.',
    tags: ['Response formats'],
  }),
  (c) => { throw new Error('Not implemented') },
)
