import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SecurableTypeSchema, UpdatePermissionsSchema } from '../components'

export const permissionsHandler = new Hono()
  .get(
    '/permissions/:securable_type/:full_name',
    tbValidator(
      'param',
      Type.Object({ securable_type: SecurableTypeSchema, full_name: Type.String() }),
    ),
    tbValidator('query', Type.Object({ principal: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/permissions/:securable_type/:full_name',
    tbValidator(
      'param',
      Type.Object({ securable_type: SecurableTypeSchema, full_name: Type.String() }),
    ),
    tbValidator('json', UpdatePermissionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
