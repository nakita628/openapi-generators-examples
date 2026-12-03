import { Hono } from 'hono'
import { getExperimentalFeaturesHandler, patchExperimentalFeaturesHandler } from '../routes'

export const experimentalFeaturesHandler = new Hono()
  .get(
    '/experimental-features',
    getExperimentalFeaturesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/experimental-features',
    patchExperimentalFeaturesHandler(async (c) => { throw new Error('Not implemented') }),
  )
