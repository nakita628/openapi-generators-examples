import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cartScriptDeleteJsonHandler = new Hono().delete(
  '/cart.script.delete.json',
  sValidator('query', v.object({ id: v.string(), store_id: v.optional(v.string()) })),
  (c) => { throw new Error('Not implemented') },
)
