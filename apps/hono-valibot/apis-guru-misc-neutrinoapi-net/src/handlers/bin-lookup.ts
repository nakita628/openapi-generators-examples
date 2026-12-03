import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const binLookupHandler = new Hono().get(
  '/bin-lookup',
  sValidator(
    'query',
    v.object({ 'bin-number': v.string(), 'customer-ip': v.optional(v.string()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
