import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const conversationsInviteHandler = new Hono().post(
  '/conversations.invite',
  tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
  tbValidator(
    'form',
    Type.Object({
      channel: Type.Optional(
        Type.String({
          description: 'The ID of the public or private channel to invite user(s) to.',
        }),
      ),
      users: Type.Optional(
        Type.String({
          description: 'A comma separated list of user IDs. Up to 1000 users may be listed.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
