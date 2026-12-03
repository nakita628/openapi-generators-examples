import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const patchHandler = new Hono().patch(
  '/patch',
  describeRoute({
    responses: { '200': { description: "The request's PATCH parameters." } },
    summary: "The request's PATCH parameters.",
    tags: ['HTTP Methods'],
  }),
  (c) => { throw new Error('Not implemented') },
)
