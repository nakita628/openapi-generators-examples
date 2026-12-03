import { Elysia, t } from 'elysia'
import {
  AdminOnboardingUpdateDtoSchema,
  ReverseGeocodingStateResponseDtoSchema,
  VersionCheckStateResponseDtoSchema,
} from '../../components/schemas'
import { SystemMetadataModel } from './model'

export const systemMetadata = new Elysia()
  .model({
    AdminOnboardingUpdateDto: AdminOnboardingUpdateDtoSchema,
    ReverseGeocodingStateResponseDto: ReverseGeocodingStateResponseDtoSchema,
    VersionCheckStateResponseDto: VersionCheckStateResponseDtoSchema,
  })
  .get('/system-metadata/admin-onboarding', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AdminOnboardingUpdateDto' },
    detail: {
      tags: ['System metadata'],
      summary: 'Retrieve admin onboarding',
      description: 'Retrieve the current admin onboarding status.',
      operationId: 'getAdminOnboarding',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/system-metadata/admin-onboarding', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminOnboardingUpdateDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['System metadata'],
      summary: 'Update admin onboarding',
      description: 'Update the admin onboarding status.',
      operationId: 'updateAdminOnboarding',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/system-metadata/reverse-geocoding-state', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ReverseGeocodingStateResponseDto' },
    detail: {
      tags: ['System metadata'],
      summary: 'Retrieve reverse geocoding state',
      description: 'Retrieve the current state of the reverse geocoding import.',
      operationId: 'getReverseGeocodingState',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/system-metadata/version-check-state', () => { throw new Error('Not implemented') }, {
    response: { 200: 'VersionCheckStateResponseDto' },
    detail: {
      tags: ['System metadata'],
      summary: 'Retrieve version check state',
      description: 'Retrieve the current state of the version check process.',
      operationId: 'getVersionCheckState',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
