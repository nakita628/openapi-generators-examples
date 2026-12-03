import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const platformHandler = new Hono()
  .get(
    '/platform',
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
  .get('/platform/:platformId', sValidator('param', type({ platformId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/platform/:platformId/region',
    sValidator('param', type({ platformId: 'string' })),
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
