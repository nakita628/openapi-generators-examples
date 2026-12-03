import { Hono } from 'hono'
import { deleteTenantHandler, patchTenantActivateHandler } from '../routes'

export const tenantHandler = new Hono()
  .delete(
    '/tenant',
    deleteTenantHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tenant/activate',
    patchTenantActivateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
