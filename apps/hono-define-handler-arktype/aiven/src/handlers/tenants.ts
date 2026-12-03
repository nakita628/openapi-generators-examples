import { Hono } from 'hono'
import {
  getTenantsTenantPrivatelinkAvailabilityHandler,
  getTenantsTenantStaticIpAvailabilityHandler,
  getTenantsTenantOsAvailablePluginsHandler,
  getTenantsTenantPgAvailableExtensionsHandler,
} from '../routes'

export const tenantsHandler = new Hono()
  .get(
    '/tenants/:tenant/privatelink-availability',
    getTenantsTenantPrivatelinkAvailabilityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tenants/:tenant/static-ip-availability',
    getTenantsTenantStaticIpAvailabilityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tenants/:tenant/os-available-plugins',
    getTenantsTenantOsAvailablePluginsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tenants/:tenant/pg-available-extensions',
    getTenantsTenantPgAvailableExtensionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
