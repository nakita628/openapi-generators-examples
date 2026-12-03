import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BatchRequestSchema } from '../components'

export const batchHandler = new Hono().post(
  '/batch',
  sValidator(
    'query',
    v.partial(
      v.object({
        opt_pretty: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        opt_fields: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['body', 'headers', 'status_code'])),
        ),
      }),
    ),
  ),
  sValidator('json', v.partial(v.object({ data: BatchRequestSchema }))),
  (c) => { throw new Error('Not implemented') },
)
