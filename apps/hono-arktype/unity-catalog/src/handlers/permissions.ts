import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SecurableTypeSchema, UpdatePermissionsSchema } from '../components'

export const permissionsHandler = new Hono()
  .get(
    '/permissions/:securable_type/:full_name',
    sValidator('param', type({ securable_type: SecurableTypeSchema, full_name: 'string' })),
    sValidator('query', type({ 'principal?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/permissions/:securable_type/:full_name',
    sValidator('param', type({ securable_type: SecurableTypeSchema, full_name: 'string' })),
    sValidator('json', UpdatePermissionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
