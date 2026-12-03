import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const eeBtHandler = new Hono().get(
  '/ee-bt/eligibility',
  sValidator('query', v.partial(v.object({ lang: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
