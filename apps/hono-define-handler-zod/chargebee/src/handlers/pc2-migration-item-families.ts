import { Hono } from 'hono'
import {
  postPc2MigrationItemFamiliesPc2MigrationItemFamilyIdDeleteHandler,
  getPc2MigrationItemFamiliesPc2MigrationItemFamilyIdHandler,
  postPc2MigrationItemFamiliesPc2MigrationItemFamilyIdHandler,
  getPc2MigrationItemFamiliesHandler,
  postPc2MigrationItemFamiliesHandler,
} from '../routes'

export const pc2MigrationItemFamiliesHandler = new Hono()
  .post(
    '/pc2_migration_item_families/:pc2-migration-item-family-id/delete',
    postPc2MigrationItemFamiliesPc2MigrationItemFamilyIdDeleteHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/pc2_migration_item_families/:pc2-migration-item-family-id',
    getPc2MigrationItemFamiliesPc2MigrationItemFamilyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pc2_migration_item_families/:pc2-migration-item-family-id',
    postPc2MigrationItemFamiliesPc2MigrationItemFamilyIdHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/pc2_migration_item_families',
    getPc2MigrationItemFamiliesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pc2_migration_item_families',
    postPc2MigrationItemFamiliesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
