import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const listOrganismsHandler = new Hono().get(
  '/listOrganisms',
  describeRoute({
    description: 'listOrganisms',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Organism list', 'All functions'],
  }),
  validator('query', type({ 'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'" })),
  (c) => { throw new Error('Not implemented') },
)
