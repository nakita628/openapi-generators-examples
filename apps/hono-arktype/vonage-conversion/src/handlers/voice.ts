import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const voiceHandler = new Hono().post(
  '/voice',
  sValidator(
    'query',
    type({ 'message-id': 'string', delivered: 'true | false | 0 | 1', timestamp: 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
