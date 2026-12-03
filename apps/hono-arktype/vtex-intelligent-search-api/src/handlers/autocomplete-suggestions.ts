import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const autocompleteSuggestionsHandler = new Hono().get(
  '/autocomplete_suggestions',
  sValidator('query', type({ 'query?': 'string', 'locale?': 'string | null' })),
  (c) => { throw new Error('Not implemented') },
)
