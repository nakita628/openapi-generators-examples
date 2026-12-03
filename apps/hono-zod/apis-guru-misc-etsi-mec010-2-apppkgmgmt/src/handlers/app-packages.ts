import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AppPkgInfoModificationsSchema, CreateAppPkgSchema } from '../components'

export const appPackagesHandler = new Hono()
  .get(
    '/app_packages',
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
  .post('/app_packages', sValidator('json', CreateAppPkgSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/app_packages/:appPkgId',
    sValidator('param', z.object({ appPkgId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/app_packages/:appPkgId',
    sValidator('param', z.object({ appPkgId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/app_packages/:appPkgId',
    sValidator('param', z.object({ appPkgId: z.string() })),
    sValidator('json', AppPkgInfoModificationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app_packages/:appPkgId/appd',
    sValidator('param', z.object({ appPkgId: z.string() })),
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
    '/app_packages/:appPkgId/package_content',
    sValidator('param', z.object({ appPkgId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/app_packages/:appPkgId/package_content',
    sValidator('param', z.object({ appPkgId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
