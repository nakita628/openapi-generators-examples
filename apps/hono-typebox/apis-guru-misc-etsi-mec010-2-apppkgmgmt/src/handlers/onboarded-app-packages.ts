import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const onboardedAppPackagesHandler = new Hono()
  .get(
    '/onboarded_app_packages/:appDId/appd',
    tbValidator('param', Type.Object({ appDId: Type.String() })),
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
    '/onboarded_app_packages/:appDId/package_content',
    tbValidator('param', Type.Object({ appDId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/onboarded_app_packages/:appDId/package_content',
    tbValidator('param', Type.Object({ appDId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
