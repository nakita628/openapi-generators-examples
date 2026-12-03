import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const jurisdictiongeographyHandler = new Hono().get(
  '/jurisdictiongeography',
  describeRoute({
    responses: { '200': { description: 'List of packages' } },
    summary: 'Provides the geographical boundaries for all the jurisdictions.',
    tags: ['resources'],
  }),
  validator('query', v.object({ format: v.optional(v.picklist(['json', 'xml']), 'json') })),
  (c) => { throw new Error('Not implemented') },
)
