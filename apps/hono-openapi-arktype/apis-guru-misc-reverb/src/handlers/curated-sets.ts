import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const curatedSetsHandler = new Hono().get(
  '/curated_sets/:slug',
  describeRoute({
    responses: { default: { description: 'Unexpected error' } },
    tags: ['curated_sets'],
  }),
  validator('param', type({ slug: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
