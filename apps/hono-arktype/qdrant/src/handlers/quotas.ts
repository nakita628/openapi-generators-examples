import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { QuotaConfigSchema } from '../components'

export const quotasHandler = new Hono()
  .get('/quotas', (c) => { throw new Error('Not implemented') })
  .put(
    '/quotas',
    sValidator(
      'query',
      type({
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', QuotaConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
