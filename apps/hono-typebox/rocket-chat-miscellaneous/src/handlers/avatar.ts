import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const avatarHandler = new Hono().get(
  '/avatar/contact/:contactId',
  tbValidator('param', Type.Object({ contactId: Type.String() })),
  tbValidator(
    'query',
    Type.Object({
      rc_uid: Type.Optional(Type.String()),
      rc_token: Type.Optional(Type.String()),
      format: Type.Optional(Type.String({ examples: ['png'] })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
