import { Hono } from 'hono'
import {
  postVendorAddonsHandler,
  getVendorAppsAddonIdLogscollectorHandler,
  getVendorAppsHandler,
  getVendorAppsAddonIdHandler,
  putVendorAppsAddonIdHandler,
  postVendorAppsAddonIdConsumptionsHandler,
  putVendorAppsAddonIdMigrationCallbackHandler,
} from '../routes'

export const vendorHandler = new Hono()
  .post(
    '/vendor//addons',
    postVendorAddonsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vendor//apps/:addonId/logscollector',
    getVendorAppsAddonIdLogscollectorHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vendor/apps',
    getVendorAppsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vendor/apps/:addonId',
    getVendorAppsAddonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/vendor/apps/:addonId',
    putVendorAppsAddonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vendor/apps/:addonId/consumptions',
    postVendorAppsAddonIdConsumptionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/vendor/apps/:addonId/migration_callback',
    putVendorAppsAddonIdMigrationCallbackHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
