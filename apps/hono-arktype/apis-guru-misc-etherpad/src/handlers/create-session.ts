import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const createSessionHandler = new Hono()
  .get(
    '/createSession',
    sValidator(
      'query',
      type({ 'groupID?': 'string', 'authorID?': 'string', 'validUntil?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createSession',
    sValidator(
      'query',
      type({ 'groupID?': 'string', 'authorID?': 'string', 'validUntil?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
