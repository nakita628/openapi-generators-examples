import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const curatedSetsHandler = new Hono().get(
  '/curated_sets/:slug',
  describeRoute({
    responses: { default: { description: 'Unexpected error' } },
    tags: ['curated_sets'],
  }),
  validator('param', v.object({ slug: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
