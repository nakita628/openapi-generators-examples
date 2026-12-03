import { Hono } from 'hono'
import {
  getFeaturesHandler,
  postFeaturesHandler,
  postFeaturesFeatureIdDeleteHandler,
  getFeaturesFeatureIdHandler,
  postFeaturesFeatureIdHandler,
  postFeaturesFeatureIdArchiveCommandHandler,
  postFeaturesFeatureIdActivateCommandHandler,
  postFeaturesFeatureIdReactivateCommandHandler,
  getFeaturesFeatureIdItemEntitlementsHandler,
  postFeaturesFeatureIdItemEntitlementsHandler,
} from '../routes'

export const featuresHandler = new Hono()
  .get(
    '/features',
    getFeaturesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/features',
    postFeaturesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/features/:feature-id/delete',
    postFeaturesFeatureIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/features/:feature-id',
    getFeaturesFeatureIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/features/:feature-id',
    postFeaturesFeatureIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/features/:feature-id/archive_command',
    postFeaturesFeatureIdArchiveCommandHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/features/:feature-id/activate_command',
    postFeaturesFeatureIdActivateCommandHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/features/:feature-id/reactivate_command',
    postFeaturesFeatureIdReactivateCommandHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/features/:feature-id/item_entitlements',
    getFeaturesFeatureIdItemEntitlementsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/features/:feature-id/item_entitlements',
    postFeaturesFeatureIdItemEntitlementsHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
