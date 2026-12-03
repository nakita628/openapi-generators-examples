import { Hono } from 'hono'
import {
  getFeatureFlags202609AppIdFlagsAllHandler,
  getFeatureFlags202609AppIdFlagsFlagNameHandler,
  putFeatureFlags202609AppIdFlagsFlagNameHandler,
  deleteFeatureFlags202609AppIdFlagsFlagNameHandler,
  getFeatureFlags202609AppIdFlagsFlagNamePortalsHandler,
  postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchDeleteHandler,
  postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchUpsertHandler,
  getFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdHandler,
  putFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdHandler,
  deleteFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdHandler,
} from '../routes'

export const featureFlagsHandler = new Hono()
  .get(
    '/feature-flags/2026-09/:appId/flags/all',
    getFeatureFlags202609AppIdFlagsAllHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/feature-flags/2026-09/:appId/flags/:flagName',
    getFeatureFlags202609AppIdFlagsFlagNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/feature-flags/2026-09/:appId/flags/:flagName',
    putFeatureFlags202609AppIdFlagsFlagNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/feature-flags/2026-09/:appId/flags/:flagName',
    deleteFeatureFlags202609AppIdFlagsFlagNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/feature-flags/2026-09/:appId/flags/:flagName/portals',
    getFeatureFlags202609AppIdFlagsFlagNamePortalsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/feature-flags/2026-09/:appId/flags/:flagName/portals/batch/delete',
    postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchDeleteHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/feature-flags/2026-09/:appId/flags/:flagName/portals/batch/upsert',
    postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchUpsertHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/feature-flags/2026-09/:appId/flags/:flagName/portals/:portalId',
    getFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/feature-flags/2026-09/:appId/flags/:flagName/portals/:portalId',
    putFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/feature-flags/2026-09/:appId/flags/:flagName/portals/:portalId',
    deleteFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
