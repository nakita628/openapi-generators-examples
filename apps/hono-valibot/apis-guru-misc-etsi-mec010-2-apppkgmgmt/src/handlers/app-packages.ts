import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AppPkgInfoModificationsSchema, CreateAppPkgSchema } from '../components'

export const appPackagesHandler = new Hono()
  .get(
    '/app_packages',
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
  .post('/app_packages', sValidator('json', CreateAppPkgSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/app_packages/:appPkgId',
    sValidator('param', v.object({ appPkgId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/app_packages/:appPkgId',
    sValidator('param', v.object({ appPkgId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/app_packages/:appPkgId',
    sValidator('param', v.object({ appPkgId: v.string() })),
    sValidator('json', AppPkgInfoModificationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app_packages/:appPkgId/appd',
    sValidator('param', v.object({ appPkgId: v.string() })),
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
    '/app_packages/:appPkgId/package_content',
    sValidator('param', v.object({ appPkgId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/app_packages/:appPkgId/package_content',
    sValidator('param', v.object({ appPkgId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
