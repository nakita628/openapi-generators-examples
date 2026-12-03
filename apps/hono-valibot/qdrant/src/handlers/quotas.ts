import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { QuotaConfigSchema } from '../components'

export const quotasHandler = new Hono()
  .get('/quotas', (c) => { throw new Error('Not implemented') })
  .put(
    '/quotas',
    sValidator(
      'query',
      v.object({
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', QuotaConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
