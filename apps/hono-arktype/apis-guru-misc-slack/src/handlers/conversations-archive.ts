import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const conversationsArchiveHandler = new Hono().post(
  '/conversations.archive',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator(
    'form',
    type({ 'channel?': type('string').describe('ID of conversation to archive') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
