import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const conversationsLeaveHandler = new Hono().post(
  '/conversations.leave',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator('form', type({ 'channel?': type('string').describe('Conversation to leave') })),
  (c) => { throw new Error('Not implemented') },
)
