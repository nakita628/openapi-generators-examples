import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const copyPadHandler = new Hono()
  .get(
    '/copyPad',
    sValidator(
      'query',
      type({ 'sourceID?': 'string', 'destinationID?': 'string', 'force?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/copyPad',
    sValidator(
      'query',
      type({ 'sourceID?': 'string', 'destinationID?': 'string', 'force?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
