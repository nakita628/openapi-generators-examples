import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const appendChatMessageHandler = new Hono()
  .get(
    '/appendChatMessage',
    sValidator(
      'query',
      type({ 'padID?': 'string', 'text?': 'string', 'authorID?': 'string', 'time?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appendChatMessage',
    sValidator(
      'query',
      type({ 'padID?': 'string', 'text?': 'string', 'authorID?': 'string', 'time?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
