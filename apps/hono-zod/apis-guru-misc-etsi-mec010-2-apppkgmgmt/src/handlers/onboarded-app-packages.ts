import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const onboardedAppPackagesHandler = new Hono()
  .get(
    '/onboarded_app_packages/:appDId/appd',
    sValidator('param', z.object({ appDId: z.string() })),
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        all_fields: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        exclude_fields: z.string().exactOptional(),
        exclude_default: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/onboarded_app_packages/:appDId/package_content',
    sValidator('param', z.object({ appDId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/onboarded_app_packages/:appDId/package_content',
    sValidator('param', z.object({ appDId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
