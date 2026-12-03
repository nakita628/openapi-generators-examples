import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const searchperpackageHandler = new Hono().get(
  '/searchperpackage',
  tbValidator(
    'query',
    Type.Object({
      query: Type.String(),
      match_mode: Type.Optional(
        Type.Union([Type.Literal('literal'), Type.Literal('regexp')], { default: 'regexp' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
