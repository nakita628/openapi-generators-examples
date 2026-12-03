import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const conversationsUnarchiveHandler = new Hono().post(
  '/conversations.unarchive',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator(
    'form',
    type({ 'channel?': type('string').describe('ID of conversation to unarchive') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
