import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const aiHandler = new Hono().get(
  '/ai/news',
  describeRoute({
    operationId: 'getNews',
    responses: { '200': { description: 'OK' } },
    summary: 'Retrieves the latest news whose content contains the query string.',
  }),
  validator('query', v.partial(v.object({ query: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
