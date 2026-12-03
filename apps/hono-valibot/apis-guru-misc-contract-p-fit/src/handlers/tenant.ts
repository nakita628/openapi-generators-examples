import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TenantModelPatchSchema } from '../components'

export const tenantHandler = new Hono()
  .delete('/tenant', (c) => { throw new Error('Not implemented') })
  .patch(
    '/tenant/activate',
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    sValidator('json', TenantModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
