import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const reolinkHandler = new Hono().get(
  '/reolink/detect',
  tbValidator(
    'query',
    Type.Object({
      host: Type.Optional(Type.String({ default: '' })),
      username: Type.Optional(Type.String({ default: '' })),
      password: Type.Optional(Type.String({ default: '' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
