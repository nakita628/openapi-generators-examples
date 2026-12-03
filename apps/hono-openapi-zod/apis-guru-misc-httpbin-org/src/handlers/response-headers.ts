import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const responseHeadersHandler = new Hono()
  .get(
    '/response-headers',
    describeRoute({
      responses: { '200': { description: 'Response headers' } },
      summary: 'Returns a set of response headers from the query string.',
      tags: ['Response inspection'],
    }),
    validator('query', z.object({ freeform: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/response-headers',
    describeRoute({
      responses: { '200': { description: 'Response headers' } },
      summary: 'Returns a set of response headers from the query string.',
      tags: ['Response inspection'],
    }),
    validator('query', z.object({ freeform: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
