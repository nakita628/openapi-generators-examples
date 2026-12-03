import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const teamIntegrationLogsHandler = new Hono().get(
  '/team.integrationLogs',
  sValidator(
    'query',
    type({
      token: 'string',
      'app_id?': 'string',
      'change_type?': 'string',
      'count?': 'string',
      'page?': 'string',
      'service_id?': 'string',
      'user?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
