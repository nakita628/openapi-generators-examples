import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const getHandler = new Hono().get(
  '/get',
  describeRoute({
    responses: { '200': { description: "The request's query parameters." } },
    summary: "The request's query parameters.",
    tags: ['HTTP Methods'],
  }),
  (c) => { throw new Error('Not implemented') },
)
