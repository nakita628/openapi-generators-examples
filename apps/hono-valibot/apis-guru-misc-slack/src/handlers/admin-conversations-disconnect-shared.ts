import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminConversationsDisconnectSharedHandler = new Hono().post(
  '/admin.conversations.disconnectShared',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      channel_id: v.pipe(
        v.string(),
        v.description('The channel to be disconnected from some workspaces.'),
      ),
      leaving_team_ids: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The team to be removed from the channel. Currently only a single team id can be specified.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
