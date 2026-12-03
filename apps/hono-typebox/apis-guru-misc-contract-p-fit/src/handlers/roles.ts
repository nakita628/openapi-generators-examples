import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { RoleModelPatchSchema, RoleModelPostSchema } from '../components'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/roles',
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    tbValidator('json', RoleModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:role_id',
    tbValidator('param', Type.Object({ role_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:role_id',
    tbValidator('param', Type.Object({ role_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/roles/:role_id',
    tbValidator('param', Type.Object({ role_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    tbValidator('json', RoleModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
