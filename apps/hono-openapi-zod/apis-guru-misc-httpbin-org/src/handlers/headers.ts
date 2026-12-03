import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const headersHandler = new Hono().get(
  '/headers',
  describeRoute({
    responses: { '200': { description: "The request's headers." } },
    summary: "Return the incoming request's HTTP headers.",
    tags: ['Request inspection'],
  }),
  (c) => { throw new Error('Not implemented') },
)
