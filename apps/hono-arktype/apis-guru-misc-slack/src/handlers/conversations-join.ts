import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const conversationsJoinHandler = new Hono().post(
  '/conversations.join',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator('form', type({ 'channel?': type('string').describe('ID of conversation to join') })),
  (c) => { throw new Error('Not implemented') },
)
