import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const logoutHandler = new Hono().post(
  '/logout',
  tbValidator(
    'query',
    Type.Object({
      scope: Type.Optional(
        Type.Union([Type.Literal('global'), Type.Literal('local'), Type.Literal('others')]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
