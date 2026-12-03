import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const userAgentHandler = new Hono().get(
  '/user-agent',
  describeRoute({
    responses: { '200': { description: "The request's User-Agent header." } },
    summary: "Return the incoming requests's User-Agent header.",
    tags: ['Request inspection'],
  }),
  (c) => { throw new Error('Not implemented') },
)
