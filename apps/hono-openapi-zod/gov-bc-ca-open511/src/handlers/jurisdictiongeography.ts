import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const jurisdictiongeographyHandler = new Hono().get(
  '/jurisdictiongeography',
  describeRoute({
    responses: { '200': { description: 'List of packages' } },
    summary: 'Provides the geographical boundaries for all the jurisdictions.',
    tags: ['resources'],
  }),
  validator('query', z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
