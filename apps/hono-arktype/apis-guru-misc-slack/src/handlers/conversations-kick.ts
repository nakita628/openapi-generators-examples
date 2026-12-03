import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const conversationsKickHandler = new Hono().post(
  '/conversations.kick',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator(
    'form',
    type({
      'channel?': type('string').describe('ID of conversation to remove user from.'),
      'user?': type('string').describe('User ID to be removed.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
