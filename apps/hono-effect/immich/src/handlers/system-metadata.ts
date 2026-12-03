import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AdminOnboardingUpdateDtoSchema } from '../components'

export const systemMetadataHandler = new Hono()
  .get('/system-metadata/admin-onboarding', (c) => { throw new Error('Not implemented') })
  .post(
    '/system-metadata/admin-onboarding',
    sValidator('json', Schema.toStandardSchemaV1(AdminOnboardingUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/system-metadata/reverse-geocoding-state', (c) => { throw new Error('Not implemented') })
  .get('/system-metadata/version-check-state', (c) => { throw new Error('Not implemented') })
