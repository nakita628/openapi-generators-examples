import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const hlrLookupHandler = new Hono().get(
  '/hlr-lookup',
  sValidator('query', v.object({ number: v.string(), 'country-code': v.optional(v.string()) })),
  (c) => { throw new Error('Not implemented') },
)
