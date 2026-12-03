import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminConversationsDisconnectSharedHandler = new Hono().post(
  '/admin.conversations.disconnectShared',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      channel_id: Type.String({
        description: 'The channel to be disconnected from some workspaces.',
      }),
      leaving_team_ids: Type.Optional(
        Type.String({
          description:
            'The team to be removed from the channel. Currently only a single team id can be specified.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
