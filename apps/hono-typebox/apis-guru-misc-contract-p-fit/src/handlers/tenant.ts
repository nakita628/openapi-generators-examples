import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TenantModelPatchSchema } from '../components'

export const tenantHandler = new Hono()
  .delete('/tenant', (c) => { throw new Error('Not implemented') })
  .patch(
    '/tenant/activate',
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    tbValidator('json', TenantModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
