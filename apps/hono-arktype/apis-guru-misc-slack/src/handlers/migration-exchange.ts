import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const migrationExchangeHandler = new Hono().get(
  '/migration.exchange',
  sValidator(
    'query',
    type({
      token: 'string',
      users: 'string',
      'team_id?': 'string',
      'to_old?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
