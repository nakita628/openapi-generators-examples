import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const openapiHandler = new Hono().get(
  '//openapi',
  describeRoute({
    responses: { '200': { description: 'The swagger documenting this API in yaml format.' } },
    tags: ['all'],
  }),
  (c) => { throw new Error('Not implemented') },
)
