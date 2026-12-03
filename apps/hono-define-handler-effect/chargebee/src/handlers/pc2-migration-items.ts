import { Hono } from 'hono'
import {
  getPc2MigrationItemsPc2MigrationItemIdHandler,
  postPc2MigrationItemsPc2MigrationItemIdHandler,
  postPc2MigrationItemsPc2MigrationItemIdDeleteHandler,
  getPc2MigrationItemsHandler,
  postPc2MigrationItemsHandler,
  getPc2MigrationItemsApplicableItemsHandler,
} from '../routes'

export const pc2MigrationItemsHandler = new Hono()
  .get(
    '/pc2_migration_items/:pc2-migration-item-id',
    getPc2MigrationItemsPc2MigrationItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pc2_migration_items/:pc2-migration-item-id',
    postPc2MigrationItemsPc2MigrationItemIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pc2_migration_items/:pc2-migration-item-id/delete',
    postPc2MigrationItemsPc2MigrationItemIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pc2_migration_items',
    getPc2MigrationItemsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pc2_migration_items',
    postPc2MigrationItemsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pc2_migration_items/applicable_items',
    getPc2MigrationItemsApplicableItemsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
