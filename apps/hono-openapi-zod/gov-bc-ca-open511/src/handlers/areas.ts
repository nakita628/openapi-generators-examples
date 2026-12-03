import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const areasHandler = new Hono().get(
  '/areas',
  describeRoute({
    responses: { '200': { description: 'List of packages' } },
    summary: 'Lists the geographical areas (e.g. districts) that can be used to filter events.',
    tags: ['resources'],
  }),
  validator('query', z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
