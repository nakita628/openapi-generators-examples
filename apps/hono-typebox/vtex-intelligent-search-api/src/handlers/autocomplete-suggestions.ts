import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const autocompleteSuggestionsHandler = new Hono().get(
  '/autocomplete_suggestions',
  tbValidator(
    'query',
    Type.Object({
      query: Type.Optional(Type.String()),
      locale: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
