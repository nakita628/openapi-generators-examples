import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RoleModelPatchSchema, RoleModelPostSchema } from '../components'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/roles',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', RoleModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:role_id',
    sValidator('param', z.object({ role_id: z.string() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/roles/:role_id', sValidator('param', z.object({ role_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/roles/:role_id',
    sValidator('param', z.object({ role_id: z.string() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', RoleModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
