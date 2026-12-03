import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const scoreboardHandler = new Hono().get(
  '/scoreboard',
  tbValidator(
    'query',
    Type.Object({
      classification: Type.Optional(Type.String()),
      conference: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
