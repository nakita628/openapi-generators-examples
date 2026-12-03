import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const jurisdictiongeographyHandler = new Hono().get(
  '/jurisdictiongeography',
  describeRoute({
    responses: { '200': { description: 'List of packages' } },
    summary: 'Provides the geographical boundaries for all the jurisdictions.',
    tags: ['resources'],
  }),
  validator('query', type({ 'format?': "'json' | 'xml'" })),
  (c) => { throw new Error('Not implemented') },
)
