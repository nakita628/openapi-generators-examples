import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const loginHandler = new Hono().post(
  '/login',
  tbValidator(
    'json',
    Type.Object({
      email: Type.Optional(Type.String({ examples: ['aijaz@example.org'] })),
      password: Type.Optional(Type.String({ examples: ['hunter2'] })),
      source: Type.Optional(
        Type.Union([Type.Literal('iOS'), Type.Literal('android'), Type.Literal('web')]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
