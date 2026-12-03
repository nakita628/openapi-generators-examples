import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const conversationsSetPurposeHandler = new Hono().post(
  '/conversations.setPurpose',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator(
    'form',
    type({
      'channel?': type('string').describe('Conversation to set the purpose of'),
      'purpose?': type('string').describe('A new, specialer purpose'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
