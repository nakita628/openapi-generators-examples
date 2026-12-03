import { Hono } from 'hono'
import {
  postMigrationReindexIndexCancelHandler,
  getMigrationReindexIndexStatusHandler,
  postMigrationReindexHandler,
  getMigrationDeprecationsHandler,
  getMigrationSystemFeaturesHandler,
  postMigrationSystemFeaturesHandler,
} from '../routes'

export const migrationHandler = new Hono()
  .post(
    '/_migration/reindex/:index/_cancel',
    postMigrationReindexIndexCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_migration/reindex/:index/_status',
    getMigrationReindexIndexStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_migration/reindex',
    postMigrationReindexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_migration/deprecations',
    getMigrationDeprecationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_migration/system_features',
    getMigrationSystemFeaturesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_migration/system_features',
    postMigrationSystemFeaturesHandler(async (c) => { throw new Error('Not implemented') }),
  )
