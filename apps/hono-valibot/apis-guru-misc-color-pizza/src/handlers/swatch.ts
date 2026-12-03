import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const swatchHandler = new Hono().get(
  '/swatch/',
  sValidator('query', v.object({ color: v.string(), name: v.optional(v.string()) })),
  (c) => { throw new Error('Not implemented') },
)
