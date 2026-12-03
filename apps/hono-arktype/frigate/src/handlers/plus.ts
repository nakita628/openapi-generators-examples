import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const plusHandler = new Hono()
  .get(
    '/plus/models',
    sValidator(
      'query',
      type({
        'filterByCurrentModelDetector?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/plus/validate', (c) => { throw new Error('Not implemented') })
