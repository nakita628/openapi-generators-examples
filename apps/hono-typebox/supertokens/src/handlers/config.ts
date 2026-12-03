import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const configHandler = new Hono().get(
  '/config',
  tbValidator('query', Type.Object({ pid: Type.Optional(Type.String({ examples: [21307] })) })),
  tbValidator(
    'header',
    Type.Object({
      authorization: Type.Optional(Type.String()),
      'cdi-version': Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
