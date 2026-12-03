import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminConversationsDisconnectSharedHandler = new Hono().post(
  '/admin.conversations.disconnectShared',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      channel_id: z
        .string()
        .meta({ description: 'The channel to be disconnected from some workspaces.' }),
      leaving_team_ids: z
        .string()
        .meta({
          description:
            'The team to be removed from the channel. Currently only a single team id can be specified.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
