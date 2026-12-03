import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const jurisdictionHandler = new Hono().get(
  '/jurisdiction',
  describeRoute({
    responses: { '200': { description: 'List of packages' } },
    summary: 'Lists the jurisdictions publishing data through this Open511 API implementation',
    tags: ['resources'],
  }),
  validator('query', z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
