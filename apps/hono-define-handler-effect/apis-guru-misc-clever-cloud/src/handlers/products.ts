import { Hono } from 'hono'
import {
  getProductsAddonprovidersHandler,
  getProductsAddonprovidersProviderIdHandler,
  getProductsAddonprovidersProviderIdVersionsHandler,
  getProductsCountriesHandler,
  getProductsCountrycodesHandler,
  getProductsInstancesHandler,
  getProductsInstancesTypeVersionHandler,
  getProductsMfaKindsHandler,
  getProductsPackagesHandler,
  getProductsPricesHandler,
  getProductsZonesHandler,
} from '../routes'

export const productsHandler = new Hono()
  .get(
    '/products/addonproviders',
    getProductsAddonprovidersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/addonproviders/:provider_id',
    getProductsAddonprovidersProviderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/addonproviders/:provider_id/versions',
    getProductsAddonprovidersProviderIdVersionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/countries',
    getProductsCountriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/countrycodes',
    getProductsCountrycodesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/instances',
    getProductsInstancesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/instances/:type-:version',
    getProductsInstancesTypeVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/mfa_kinds',
    getProductsMfaKindsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/packages',
    getProductsPackagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/prices',
    getProductsPricesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/zones',
    getProductsZonesHandler(async (c) => { throw new Error('Not implemented') }),
  )
