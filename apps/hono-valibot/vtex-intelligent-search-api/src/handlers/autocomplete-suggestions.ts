import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const autocompleteSuggestionsHandler = new Hono().get(
  '/autocomplete_suggestions',
  sValidator('query', v.partial(v.object({ query: v.string(), locale: v.nullable(v.string()) }))),
  (c) => { throw new Error('Not implemented') },
)
