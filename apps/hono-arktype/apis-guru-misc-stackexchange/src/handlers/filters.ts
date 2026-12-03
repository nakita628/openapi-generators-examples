import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const filtersHandler = new Hono()
  .get(
    '/filters/create',
    sValidator(
      'query',
      type({
        'base?': 'string',
        'exclude?': 'string',
        'include?': 'string',
        'unsafe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/filters/:filters', sValidator('param', type({ filters: 'string' })), (c) => { throw new Error('Not implemented') })
