import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const channelHandler = new Hono()
  .get(
    '/channel',
    sValidator(
      'query',
      type({
        'platformId?': 'string',
        'regionId?': 'string',
        'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'date?': type('string').and(/date/),
        'scheduleStart?': type('string').and(/date-time/),
        'scheduleEnd?': type('string').and(/date-time/),
        'scheduleUpdatedSince?': type('string').and(/date-time/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel/:channelId',
    sValidator('param', type({ channelId: 'string' })),
    sValidator(
      'query',
      type({
        'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
