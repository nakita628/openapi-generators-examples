import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const aiHandler = new Hono().get(
  '/ai/news',
  describeRoute({
    operationId: 'getNews',
    responses: { '200': { description: 'OK' } },
    summary: 'Retrieves the latest news whose content contains the query string.',
  }),
  validator('query', type({ 'query?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
