import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SecurableTypeSchema, UpdatePermissionsSchema } from '../components'

export const permissionsHandler = new Hono()
  .get(
    '/permissions/:securable_type/:full_name',
    sValidator('param', v.object({ securable_type: SecurableTypeSchema, full_name: v.string() })),
    sValidator('query', v.partial(v.object({ principal: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/permissions/:securable_type/:full_name',
    sValidator('param', v.object({ securable_type: SecurableTypeSchema, full_name: v.string() })),
    sValidator('json', UpdatePermissionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
