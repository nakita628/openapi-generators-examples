import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const jurisdictionHandler = new Hono().get(
  '/jurisdiction',
  describeRoute({
    responses: { '200': { description: 'List of packages' } },
    summary: 'Lists the jurisdictions publishing data through this Open511 API implementation',
    tags: ['resources'],
  }),
  validator('query', type({ 'format?': "'json' | 'xml'" })),
  (c) => { throw new Error('Not implemented') },
)
