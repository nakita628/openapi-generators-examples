import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const putHandler = new Hono().put(
  '/put',
  describeRoute({
    responses: { '200': { description: "The request's PUT parameters." } },
    summary: "The request's PUT parameters.",
    tags: ['HTTP Methods'],
  }),
  (c) => { throw new Error('Not implemented') },
)
