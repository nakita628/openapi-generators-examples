import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const appsUHandler = new Hono()
  .get(
    '/apps_u/guest_entry_by_custom_path/:custom_path',
    sValidator('param', type({ custom_path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps_u/public_app_by_custom_path/:custom_path',
    sValidator('param', type({ custom_path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps_u/embed_token_by_custom_path/:custom_path',
    sValidator('param', type({ custom_path: 'string' })),
    sValidator(
      'query',
      type({
        'sdk_consent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
