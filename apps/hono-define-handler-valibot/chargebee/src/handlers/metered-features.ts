import { Hono } from 'hono'
import {
  postMeteredFeaturesMeteredFeatureIdReactivateCommandHandler,
  postMeteredFeaturesMeteredFeatureIdDeleteHandler,
  postMeteredFeaturesHandler,
  postMeteredFeaturesMeteredFeatureIdArchiveCommandHandler,
} from '../routes'

export const meteredFeaturesHandler = new Hono()
  .post(
    '/metered_features/:metered-feature-id/reactivate_command',
    postMeteredFeaturesMeteredFeatureIdReactivateCommandHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metered_features/:metered-feature-id/delete',
    postMeteredFeaturesMeteredFeatureIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metered_features',
    postMeteredFeaturesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metered_features/:metered-feature-id/archive_command',
    postMeteredFeaturesMeteredFeatureIdArchiveCommandHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
