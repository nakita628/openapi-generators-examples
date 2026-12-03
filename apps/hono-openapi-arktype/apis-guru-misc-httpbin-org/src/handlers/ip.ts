import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const ipHandler = new Hono().get(
  '/ip',
  describeRoute({
    responses: { '200': { description: "The Requester's IP Address." } },
    summary: "Returns the requester's IP Address.",
    tags: ['Request inspection'],
  }),
  (c) => { throw new Error('Not implemented') },
)
