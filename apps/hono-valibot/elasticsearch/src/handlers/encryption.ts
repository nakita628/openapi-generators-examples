import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TypesDurationSchema } from '../components'

export const encryptionHandler = new Hono().post(
  '/_encryption/_reset',
  sValidator(
    'query',
    v.object({
      accept_data_loss: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      master_timeout: v.optional(TypesDurationSchema, '30s'),
      timeout: v.optional(TypesDurationSchema, '30s'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
