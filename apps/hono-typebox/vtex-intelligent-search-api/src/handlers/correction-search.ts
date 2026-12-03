import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const correctionSearchHandler = new Hono().get(
  '/correction_search',
  tbValidator(
    'query',
    Type.Object({
      query: Type.Optional(Type.String()),
      locale: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
