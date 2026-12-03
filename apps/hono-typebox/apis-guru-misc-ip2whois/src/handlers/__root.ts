import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const rootHandler = new Hono().get(
  '/',
  tbValidator(
    'query',
    Type.Object({
      domain: Type.String(),
      key: Type.String(),
      format: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
