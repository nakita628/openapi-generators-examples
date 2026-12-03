import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const curatedSetsHandler = new Hono().get(
  '/curated_sets/:slug',
  sValidator('param', z.object({ slug: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
