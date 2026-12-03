import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SecurableTypeSchema, UpdatePermissionsSchema } from '../components'

export const permissionsHandler = new Hono()
  .get(
    '/permissions/:securable_type/:full_name',
    sValidator('param', z.object({ securable_type: SecurableTypeSchema, full_name: z.string() })),
    sValidator('query', z.object({ principal: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/permissions/:securable_type/:full_name',
    sValidator('param', z.object({ securable_type: SecurableTypeSchema, full_name: z.string() })),
    sValidator('json', UpdatePermissionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
