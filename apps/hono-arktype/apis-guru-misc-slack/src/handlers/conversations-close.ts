import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const conversationsCloseHandler = new Hono().post(
  '/conversations.close',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator('form', type({ 'channel?': type('string').describe('Conversation to close.') })),
  (c) => { throw new Error('Not implemented') },
)
