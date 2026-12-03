import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const bannersHandler = new Hono().get(
  '/banners/:facets',
  sValidator('param', v.object({ facets: v.optional(v.nullable(v.string()), '/') })),
  sValidator('query', v.partial(v.object({ query: v.string(), locale: v.nullable(v.string()) }))),
  (c) => { throw new Error('Not implemented') },
)
