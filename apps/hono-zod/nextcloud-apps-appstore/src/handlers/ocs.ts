import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/appstore/api/v1/apps/categories',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/appstore/api/v1/apps',
    sValidator('query', z.object({ details: z.stringbool().default(false).exactOptional() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/appstore/api/v1/apps/enable',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        appId: z.string().meta({ description: '- The app to enable' }),
        groups: z
          .array(z.string())
          .default([])
          .meta({ description: '- The groups to enable the app for' })
          .exactOptional(),
        force: z
          .boolean()
          .default(false)
          .meta({
            description:
              '- Whether to force enable the app even if Nextcloud version requirements are not met',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/appstore/api/v1/apps/disable',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({ appId: z.string().meta({ description: '- The app to disable' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/appstore/api/v1/apps/uninstall',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({ appId: z.string().meta({ description: '- The app to uninstall' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/appstore/api/v1/apps/update',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({ appId: z.string().meta({ description: '- The app to update' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/appstore/api/v1/bundles/enable',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({ bundleId: z.string().meta({ description: '- The bundle to enable' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
