import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const teamAccessLogsHandler = new Hono().get(
  '/team.accessLogs',
  sValidator(
    'query',
    type({ token: 'string', 'before?': 'string', 'count?': 'string', 'page?': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
