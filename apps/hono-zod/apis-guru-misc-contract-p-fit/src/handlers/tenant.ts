import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TenantModelPatchSchema } from '../components'

export const tenantHandler = new Hono()
  .delete('/tenant', (c) => { throw new Error('Not implemented') })
  .patch(
    '/tenant/activate',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', TenantModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
