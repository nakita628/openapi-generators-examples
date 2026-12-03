import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const copyPadWithoutHistoryHandler = new Hono()
  .get(
    '/copyPadWithoutHistory',
    sValidator(
      'query',
      type({ 'sourceID?': 'string', 'destinationID?': 'string', 'force?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/copyPadWithoutHistory',
    sValidator(
      'query',
      type({ 'sourceID?': 'string', 'destinationID?': 'string', 'force?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
