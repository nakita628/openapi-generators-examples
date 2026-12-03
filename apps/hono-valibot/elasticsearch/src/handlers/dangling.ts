import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TypesDurationSchema, TypesUuidSchema } from '../components'

export const danglingHandler = new Hono()
  .post(
    '/_dangling/:index_uuid',
    sValidator('param', v.object({ index_uuid: TypesUuidSchema })),
    sValidator(
      'query',
      v.object({
        accept_data_loss: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_dangling/:index_uuid',
    sValidator('param', v.object({ index_uuid: TypesUuidSchema })),
    sValidator(
      'query',
      v.object({
        accept_data_loss: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_dangling', (c) => { throw new Error('Not implemented') })
