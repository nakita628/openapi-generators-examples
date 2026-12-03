import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const jurisdictionHandler = new Hono().get(
  '/jurisdiction',
  describeRoute({
    responses: { '200': { description: 'List of packages' } },
    summary: 'Lists the jurisdictions publishing data through this Open511 API implementation',
    tags: ['resources'],
  }),
  validator('query', v.object({ format: v.optional(v.picklist(['json', 'xml']), 'json') })),
  (c) => { throw new Error('Not implemented') },
)
