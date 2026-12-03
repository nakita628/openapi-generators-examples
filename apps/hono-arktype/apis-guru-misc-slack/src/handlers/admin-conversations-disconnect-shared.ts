import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminConversationsDisconnectSharedHandler = new Hono().post(
  '/admin.conversations.disconnectShared',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      channel_id: type('string').describe('The channel to be disconnected from some workspaces.'),
      'leaving_team_ids?': type('string').describe(
        'The team to be removed from the channel. Currently only a single team id can be specified.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
