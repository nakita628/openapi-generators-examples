import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AdminOnboardingUpdateDtoSchema } from '../components'

export const systemMetadataHandler = new Hono()
  .get('/system-metadata/admin-onboarding', (c) => { throw new Error('Not implemented') })
  .post(
    '/system-metadata/admin-onboarding',
    tbValidator('json', AdminOnboardingUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/system-metadata/reverse-geocoding-state', (c) => { throw new Error('Not implemented') })
  .get('/system-metadata/version-check-state', (c) => { throw new Error('Not implemented') })
