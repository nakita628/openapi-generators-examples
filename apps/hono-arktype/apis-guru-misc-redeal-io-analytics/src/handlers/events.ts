import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const eventsHandler = new Hono().get(
  '/events',
  sValidator(
    'query',
    type({
      'company?': 'string',
      'site?': 'string',
      'deal?': 'string',
      'type?': "'all' | 'clicks' | 'contacts'",
      'nexttoken?': 'string',
      'queryexecutionid?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
