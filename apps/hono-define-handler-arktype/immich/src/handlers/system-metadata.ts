import { Hono } from 'hono'
import {
  getSystemMetadataAdminOnboardingHandler,
  postSystemMetadataAdminOnboardingHandler,
  getSystemMetadataReverseGeocodingStateHandler,
  getSystemMetadataVersionCheckStateHandler,
} from '../routes'

export const systemMetadataHandler = new Hono()
  .get(
    '/system-metadata/admin-onboarding',
    getSystemMetadataAdminOnboardingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/system-metadata/admin-onboarding',
    postSystemMetadataAdminOnboardingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system-metadata/reverse-geocoding-state',
    getSystemMetadataReverseGeocodingStateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system-metadata/version-check-state',
    getSystemMetadataVersionCheckStateHandler(async (c) => { throw new Error('Not implemented') }),
  )
