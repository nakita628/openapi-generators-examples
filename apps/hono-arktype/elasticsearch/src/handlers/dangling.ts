import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TypesDurationSchema, TypesUuidSchema } from '../components'

export const danglingHandler = new Hono()
  .post(
    '/_dangling/:index_uuid',
    sValidator('param', type({ index_uuid: TypesUuidSchema })),
    sValidator(
      'query',
      type({
        'accept_data_loss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_dangling/:index_uuid',
    sValidator('param', type({ index_uuid: TypesUuidSchema })),
    sValidator(
      'query',
      type({
        'accept_data_loss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_dangling', (c) => { throw new Error('Not implemented') })
