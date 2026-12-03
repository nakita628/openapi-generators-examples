import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { RoleModelPatchSchema, RoleModelPostSchema } from '../components'

export const rolesHandler = new Hono()
  .get('/roles', sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))), (c) => { throw new Error('Not implemented') })
  .post(
    '/roles',
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    sValidator('json', RoleModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:role_id',
    sValidator('param', v.object({ role_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/roles/:role_id', sValidator('param', v.object({ role_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/roles/:role_id',
    sValidator('param', v.object({ role_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    sValidator('json', RoleModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
