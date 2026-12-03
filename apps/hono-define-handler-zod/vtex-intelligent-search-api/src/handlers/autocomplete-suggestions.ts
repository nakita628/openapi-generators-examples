import { Hono } from 'hono'
import { getAutocompleteSuggestionsHandler } from '../routes'

export const autocompleteSuggestionsHandler = new Hono().get(
  '/autocomplete_suggestions',
  getAutocompleteSuggestionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
