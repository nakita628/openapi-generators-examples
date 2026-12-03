import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const autocompletesHandler = new Hono().get(
  '/autocompletes',
  sValidator('query', v.partial(v.object({ query: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
