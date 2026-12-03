import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const scheduleHandler = new Hono().get(
  '/schedule',
  sValidator(
    'query',
    type({
      channelId: 'string',
      start: type('string').and(/date-time/),
      'end?': type('string').and(/date-time/),
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
