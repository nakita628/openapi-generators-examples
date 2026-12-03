import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const curatedSetsHandler = new Hono().get(
  '/curated_sets/:slug',
  sValidator('param', v.object({ slug: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
