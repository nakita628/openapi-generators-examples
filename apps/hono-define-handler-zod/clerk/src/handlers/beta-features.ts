import { Hono } from 'hono'
import { patchBetaFeaturesInstanceSettingsHandler, putBetaFeaturesDomainHandler } from '../routes'

export const betaFeaturesHandler = new Hono()
  .patch(
    '/beta_features/instance_settings',
    patchBetaFeaturesInstanceSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/beta_features/domain',
    putBetaFeaturesDomainHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
