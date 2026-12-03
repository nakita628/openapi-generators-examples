import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const errorCodesHandler = new Hono().get(
  '/error-codes',
  sValidator('query', v.object({ lang: v.optional(v.picklist(['es', 'en']), 'es') })),
  (c) => { throw new Error('Not implemented') },
)
