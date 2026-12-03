import { Hono } from 'hono'
import {
  getPricingConfigHandler,
  getPricingMigrationHandler,
  getPricingPipelineCatalogHandler,
  getPricingPipelineCatalogPriceTableIdHandler,
  putPricingPipelineCatalogPriceTableIdHandler,
  getPricingPricesItemIdHandler,
  putPricingPricesItemIdHandler,
  deletePricingPricesItemIdHandler,
  getPricingPricesItemIdComputedPriceTableIdHandler,
  getPricingPricesItemIdFixedHandler,
  getPricingPricesItemIdFixedPriceTableIdHandler,
  postPricingPricesItemIdFixedPriceTableIdHandler,
  deletePricingPricesItemIdFixedPriceTableIdHandler,
  getPricingTablesHandler,
} from '../routes'

export const pricingHandler = new Hono()
  .get(
    '/pricing/config',
    getPricingConfigHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pricing/migration',
    getPricingMigrationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pricing/pipeline/catalog',
    getPricingPipelineCatalogHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pricing/pipeline/catalog/:priceTableId',
    getPricingPipelineCatalogPriceTableIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/pricing/pipeline/catalog/:priceTableId',
    putPricingPipelineCatalogPriceTableIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pricing/prices/:itemId',
    getPricingPricesItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/pricing/prices/:itemId',
    putPricingPricesItemIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/pricing/prices/:itemId',
    deletePricingPricesItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pricing/prices/:itemId/computed/:priceTableId',
    getPricingPricesItemIdComputedPriceTableIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pricing/prices/:itemId/fixed',
    getPricingPricesItemIdFixedHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pricing/prices/:itemId/fixed/:priceTableId',
    getPricingPricesItemIdFixedPriceTableIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pricing/prices/:itemId/fixed/:priceTableId',
    postPricingPricesItemIdFixedPriceTableIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/pricing/prices/:itemId/fixed/:priceTableId',
    deletePricingPricesItemIdFixedPriceTableIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pricing/tables',
    getPricingTablesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
