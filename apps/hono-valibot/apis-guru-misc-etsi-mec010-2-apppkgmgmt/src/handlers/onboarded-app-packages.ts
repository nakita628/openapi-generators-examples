import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const onboardedAppPackagesHandler = new Hono()
  .get(
    '/onboarded_app_packages/:appDId/appd',
    sValidator('param', v.object({ appDId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.string(),
          all_fields: v.string(),
          fields: v.string(),
          exclude_fields: v.string(),
          exclude_default: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/onboarded_app_packages/:appDId/package_content',
    sValidator('param', v.object({ appDId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/onboarded_app_packages/:appDId/package_content',
    sValidator('param', v.object({ appDId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
