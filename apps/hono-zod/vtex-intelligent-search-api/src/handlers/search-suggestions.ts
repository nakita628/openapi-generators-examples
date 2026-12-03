import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const searchSuggestionsHandler = new Hono().get(
  '/search_suggestions',
  sValidator(
    'query',
    z.object({ query: z.string().exactOptional(), locale: z.string().nullable().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
