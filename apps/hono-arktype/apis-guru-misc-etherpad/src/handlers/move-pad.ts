import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const movePadHandler = new Hono()
  .get(
    '/movePad',
    sValidator(
      'query',
      type({ 'sourceID?': 'string', 'destinationID?': 'string', 'force?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/movePad',
    sValidator(
      'query',
      type({ 'sourceID?': 'string', 'destinationID?': 'string', 'force?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
