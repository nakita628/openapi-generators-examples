import { Hono } from 'hono'
import {
  postAppsLicensingV1ProductProductIdSkuSkuIdUserHandler,
  getAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdHandler,
  putAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdHandler,
  deleteAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdHandler,
  patchAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdHandler,
  getAppsLicensingV1ProductProductIdSkuSkuIdUsersHandler,
  getAppsLicensingV1ProductProductIdUsersHandler,
} from '../routes'

export const appsHandler = new Hono()
  .post(
    '/apps/licensing/v1/product/:productId/sku/:skuId/user',
    postAppsLicensingV1ProductProductIdSkuSkuIdUserHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/licensing/v1/product/:productId/sku/:skuId/user/:userId',
    getAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apps/licensing/v1/product/:productId/sku/:skuId/user/:userId',
    putAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apps/licensing/v1/product/:productId/sku/:skuId/user/:userId',
    deleteAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apps/licensing/v1/product/:productId/sku/:skuId/user/:userId',
    patchAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apps/licensing/v1/product/:productId/sku/:skuId/users',
    getAppsLicensingV1ProductProductIdSkuSkuIdUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/licensing/v1/product/:productId/users',
    getAppsLicensingV1ProductProductIdUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
