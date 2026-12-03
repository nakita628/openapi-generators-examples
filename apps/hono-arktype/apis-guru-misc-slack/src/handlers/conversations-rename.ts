import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const conversationsRenameHandler = new Hono().post(
  '/conversations.rename',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator(
    'form',
    type({
      'channel?': type('string').describe('ID of conversation to rename'),
      'name?': type('string').describe('New name for conversation.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
