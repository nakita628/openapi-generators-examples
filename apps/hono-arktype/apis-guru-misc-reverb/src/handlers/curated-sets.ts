import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const curatedSetsHandler = new Hono().get(
  '/curated_sets/:slug',
  sValidator('param', type({ slug: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
