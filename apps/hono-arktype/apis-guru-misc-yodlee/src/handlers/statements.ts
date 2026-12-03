import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const statementsHandler = new Hono().get(
  '/statements',
  sValidator(
    'query',
    type({
      'accountId?': 'string',
      'container?': 'string',
      'fromDate?': 'string',
      'isLatest?': 'string',
      'status?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
