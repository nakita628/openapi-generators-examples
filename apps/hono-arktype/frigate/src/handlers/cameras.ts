import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const camerasHandler = new Hono().delete(
  '/cameras/:camera_name',
  sValidator('param', type({ camera_name: 'string' })),
  sValidator(
    'query',
    type({
      'delete_exports?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
