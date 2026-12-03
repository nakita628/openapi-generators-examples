import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const postHandler = new Hono().post(
  '/post',
  describeRoute({
    responses: { '200': { description: "The request's POST parameters." } },
    summary: "The request's POST parameters.",
    tags: ['HTTP Methods'],
  }),
  (c) => { throw new Error('Not implemented') },
)
