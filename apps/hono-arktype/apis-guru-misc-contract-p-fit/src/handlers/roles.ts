import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RoleModelPatchSchema, RoleModelPostSchema } from '../components'

export const rolesHandler = new Hono()
  .get('/roles', sValidator('header', type({ 'x-fields?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/roles',
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', RoleModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:role_id',
    sValidator('param', type({ role_id: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/roles/:role_id', sValidator('param', type({ role_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/roles/:role_id',
    sValidator('param', type({ role_id: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', RoleModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
