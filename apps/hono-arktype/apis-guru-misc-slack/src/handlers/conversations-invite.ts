import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const conversationsInviteHandler = new Hono().post(
  '/conversations.invite',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator(
    'form',
    type({
      'channel?': type('string').describe(
        'The ID of the public or private channel to invite user(s) to.',
      ),
      'users?': type('string').describe(
        'A comma separated list of user IDs. Up to 1000 users may be listed.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
