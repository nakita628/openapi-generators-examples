import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const ocsHandler = new Hono().get(
  '/ocs/v2.php/apps/profile/api/v1/resources/:userId',
  sValidator('param', type({ userId: 'string' })),
  sValidator(
    'header',
    type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
