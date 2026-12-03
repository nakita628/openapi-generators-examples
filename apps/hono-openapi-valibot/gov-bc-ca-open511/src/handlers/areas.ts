import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const areasHandler = new Hono().get(
  '/areas',
  describeRoute({
    responses: { '200': { description: 'List of packages' } },
    summary: 'Lists the geographical areas (e.g. districts) that can be used to filter events.',
    tags: ['resources'],
  }),
  validator('query', v.object({ format: v.optional(v.picklist(['json', 'xml']), 'json') })),
  (c) => { throw new Error('Not implemented') },
)
