import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const deleteHandler = new Hono().delete(
  '/delete',
  describeRoute({
    responses: { '200': { description: "The request's DELETE parameters." } },
    summary: "The request's DELETE parameters.",
    tags: ['HTTP Methods'],
  }),
  (c) => { throw new Error('Not implemented') },
)
