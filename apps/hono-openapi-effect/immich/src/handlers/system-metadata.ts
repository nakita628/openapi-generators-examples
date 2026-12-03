import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AdminOnboardingUpdateDtoSchema,
  ReverseGeocodingStateResponseDtoSchema,
  VersionCheckStateResponseDtoSchema,
} from '../components'

export const systemMetadataHandler = new Hono()
  .get(
    '/system-metadata/admin-onboarding',
    describeRoute({
      description: 'Retrieve the current admin onboarding status.',
      operationId: 'getAdminOnboarding',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminOnboardingUpdateDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve admin onboarding',
      tags: ['System metadata'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system-metadata/admin-onboarding',
    describeRoute({
      description: 'Update the admin onboarding status.',
      operationId: 'updateAdminOnboarding',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update admin onboarding',
      tags: ['System metadata'],
    }),
    validator('json', Schema.toStandardSchemaV1(AdminOnboardingUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system-metadata/reverse-geocoding-state',
    describeRoute({
      description: 'Retrieve the current state of the reverse geocoding import.',
      operationId: 'getReverseGeocodingState',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReverseGeocodingStateResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve reverse geocoding state',
      tags: ['System metadata'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system-metadata/version-check-state',
    describeRoute({
      description: 'Retrieve the current state of the version check process.',
      operationId: 'getVersionCheckState',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VersionCheckStateResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve version check state',
      tags: ['System metadata'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
