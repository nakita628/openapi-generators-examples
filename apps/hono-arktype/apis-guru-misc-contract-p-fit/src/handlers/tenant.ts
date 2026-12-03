import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TenantModelPatchSchema } from '../components'

export const tenantHandler = new Hono()
  .delete('/tenant', (c) => { throw new Error('Not implemented') })
  .patch(
    '/tenant/activate',
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', TenantModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
