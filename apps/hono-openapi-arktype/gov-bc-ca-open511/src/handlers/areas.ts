import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const areasHandler = new Hono().get(
  '/areas',
  describeRoute({
    responses: { '200': { description: 'List of packages' } },
    summary: 'Lists the geographical areas (e.g. districts) that can be used to filter events.',
    tags: ['resources'],
  }),
  validator('query', type({ 'format?': "'json' | 'xml'" })),
  (c) => { throw new Error('Not implemented') },
)
