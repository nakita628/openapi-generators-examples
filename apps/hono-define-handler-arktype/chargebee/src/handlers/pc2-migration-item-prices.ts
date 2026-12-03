import { Hono } from 'hono'
import {
  getPc2MigrationItemPricesHandler,
  postPc2MigrationItemPricesPc2MigrationItemPriceIdDeleteHandler,
  getPc2MigrationItemPricesPc2MigrationItemPriceIdHandler,
  postPc2MigrationItemPricesPc2MigrationItemPriceIdHandler,
} from '../routes'

export const pc2MigrationItemPricesHandler = new Hono()
  .get(
    '/pc2_migration_item_prices',
    getPc2MigrationItemPricesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pc2_migration_item_prices/:pc2-migration-item-price-id/delete',
    postPc2MigrationItemPricesPc2MigrationItemPriceIdDeleteHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/pc2_migration_item_prices/:pc2-migration-item-price-id',
    getPc2MigrationItemPricesPc2MigrationItemPriceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pc2_migration_item_prices/:pc2-migration-item-price-id',
    postPc2MigrationItemPricesPc2MigrationItemPriceIdHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
