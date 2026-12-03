import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const topSearchesHandler = new Hono().get(
  '/top_searches',
  tbValidator(
    'query',
    Type.Object({ locale: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
