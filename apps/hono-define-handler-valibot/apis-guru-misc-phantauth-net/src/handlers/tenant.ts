import { Hono } from 'hono'
import { getTenantTenantnameHandler } from '../routes'

export const tenantHandler = new Hono().get(
  '/tenant/:tenantname',
  getTenantTenantnameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
