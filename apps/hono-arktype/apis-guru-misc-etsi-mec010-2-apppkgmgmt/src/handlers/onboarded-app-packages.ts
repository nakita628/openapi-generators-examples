import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const onboardedAppPackagesHandler = new Hono()
  .get(
    '/onboarded_app_packages/:appDId/appd',
    sValidator('param', type({ appDId: 'string' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'all_fields?': 'string',
        'fields?': 'string',
        'exclude_fields?': 'string',
        'exclude_default?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/onboarded_app_packages/:appDId/package_content',
    sValidator('param', type({ appDId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/onboarded_app_packages/:appDId/package_content',
    sValidator('param', type({ appDId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
