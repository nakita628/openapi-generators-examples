import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const aiHandler = new Hono().get(
  '/ai/news',
  describeRoute({
    operationId: 'getNews',
    responses: { '200': { description: 'OK' } },
    summary: 'Retrieves the latest news whose content contains the query string.',
  }),
  validator('query', z.object({ query: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
