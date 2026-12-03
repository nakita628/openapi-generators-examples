import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AppPkgInfoModificationsSchema, CreateAppPkgSchema } from '../components'

export const appPackagesHandler = new Hono()
  .get(
    '/app_packages',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String()),
        all_fields: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        exclude_fields: Type.Optional(Type.String()),
        exclude_default: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/app_packages', tbValidator('json', CreateAppPkgSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/app_packages/:appPkgId',
    tbValidator('param', Type.Object({ appPkgId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/app_packages/:appPkgId',
    tbValidator('param', Type.Object({ appPkgId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/app_packages/:appPkgId',
    tbValidator('param', Type.Object({ appPkgId: Type.String() })),
    tbValidator('json', AppPkgInfoModificationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app_packages/:appPkgId/appd',
    tbValidator('param', Type.Object({ appPkgId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String()),
        all_fields: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        exclude_fields: Type.Optional(Type.String()),
        exclude_default: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app_packages/:appPkgId/package_content',
    tbValidator('param', Type.Object({ appPkgId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/app_packages/:appPkgId/package_content',
    tbValidator('param', Type.Object({ appPkgId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
