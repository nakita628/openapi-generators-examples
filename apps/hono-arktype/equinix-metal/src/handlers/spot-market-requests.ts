import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const spotMarketRequestsHandler = new Hono()
  .get(
    '/spot-market-requests/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spot-market-requests/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'force_termination?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
