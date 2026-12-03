import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const suggestHandler = new Hono().get(
  '/suggest',
  sValidator(
    'query',
    v.object({ q: v.string(), source: v.optional(v.picklist(['NSIDC', 'ADE']), 'NSIDC') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
