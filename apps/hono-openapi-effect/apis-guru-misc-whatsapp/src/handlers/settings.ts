import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApplicationSettingsSchema,
  BackupSettingsRequestBodySchema,
  BackupSettingsResponseSchema,
  BusinessProfileSchema,
  EnableTwoStepRequestBodySchema,
  GetBusinessProfileResponseSchema,
  GetMediaProvidersResponseSchema,
  GetProfileAboutResponseSchema,
  GetProfilePhotoResponseSchema,
  MediaProviderSchema,
  ProfileAboutSchema,
  ResponseSchema,
  RestoreSettingsRequestBodySchema,
} from '../components'

export const settingsHandler = new Hono()
  .post(
    '/settings/account/two-step',
    describeRoute({
      deprecated: false,
      operationId: 'EnableTwoStep',
      responses: { '200': { description: '' } },
      summary: 'Enable-Two-Step',
      tags: ['Two-Step Verification'],
    }),
    validator('json', Schema.toStandardSchemaV1(EnableTwoStepRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/account/two-step',
    describeRoute({
      deprecated: false,
      operationId: 'DisableTwoStep',
      responses: { '200': { description: '' } },
      summary: 'Disable-Two-Step',
      tags: ['Two-Step Verification'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/application',
    describeRoute({
      deprecated: false,
      operationId: 'GetApplicationSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationSettingsSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Get-Application-Settings',
      tags: ['Application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/application',
    describeRoute({
      deprecated: false,
      operationId: 'ResetApplicationSettings',
      responses: { '200': { description: '' } },
      summary: 'Reset-Application-Settings',
      tags: ['Application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/application',
    describeRoute({
      deprecated: false,
      description:
        'If a field is not present in the request, no change is made to that setting. For example, if on_call_pager is not sent with the request, the existing configuration for on_call_pager is unchanged.',
      operationId: 'UpdateApplicationSettings',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ResponseSchema)) },
          },
          description: '',
        },
      },
      summary: 'Update-Application-Settings',
      tags: ['Application'],
    }),
    validator('json', Schema.toStandardSchemaV1(ApplicationSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/application/media/providers',
    describeRoute({
      deprecated: false,
      operationId: 'GetMediaProviders',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetMediaProvidersResponseSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Get-Media-Providers',
      tags: ['Application'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/application/media/providers',
    describeRoute({
      deprecated: false,
      operationId: 'UpdateMediaProviders',
      responses: { '200': { description: '' } },
      summary: 'Update-Media-Providers',
      tags: ['Application'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(MediaProviderSchema).annotate({ description: '' })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/application/media/providers/:ProviderName',
    describeRoute({
      deprecated: false,
      operationId: 'DeleteMediaProviders',
      responses: { '200': { description: '' } },
      summary: 'Delete-Media-Providers',
      tags: ['Application'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ProviderName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/backup',
    describeRoute({
      deprecated: false,
      operationId: 'BackupSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BackupSettingsResponseSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Backup-Settings',
      tags: ['Backup/Restore'],
    }),
    validator('json', Schema.toStandardSchemaV1(BackupSettingsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/business/profile',
    describeRoute({
      deprecated: false,
      operationId: 'GetBusinessProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBusinessProfileResponseSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Get-Business-Profile',
      tags: ['Business Profile'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/business/profile',
    describeRoute({
      deprecated: false,
      operationId: 'updateBusinessProfile',
      responses: { '200': { description: '' } },
      summary: 'Update-Business-Profile',
      tags: ['Business Profile'],
    }),
    validator('json', Schema.toStandardSchemaV1(BusinessProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/profile/about',
    describeRoute({
      deprecated: false,
      operationId: 'GetProfileAbout',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetProfileAboutResponseSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Get-Profile-About',
      tags: ['Profile'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/profile/about',
    describeRoute({
      deprecated: false,
      operationId: 'UpdateProfileAbout',
      responses: { '200': { description: '' } },
      summary: 'Update-Profile-About',
      tags: ['Profile'],
    }),
    validator('json', Schema.toStandardSchemaV1(ProfileAboutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/profile/photo',
    describeRoute({
      deprecated: false,
      operationId: 'GetProfilePhoto',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetProfilePhotoResponseSchema)),
            },
            'image/jpeg': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: '',
        },
      },
      summary: 'Get-Profile-Photo',
      tags: ['Profile'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/profile/photo',
    describeRoute({
      deprecated: false,
      operationId: 'UpdateProfilePhoto',
      responses: { '200': { description: '' } },
      summary: 'Update-Profile-Photo',
      tags: ['Profile'],
    }),
    validator('form', Schema.toStandardSchemaV1(Schema.Struct({ File: Schema.instanceOf(File) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/profile/photo',
    describeRoute({
      operationId: 'DeleteProfilePhoto',
      responses: { '200': { description: '' } },
      summary: 'Delete-Profile-Photo',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/restore',
    describeRoute({
      deprecated: false,
      operationId: 'RestoreSettings',
      responses: { '200': { description: '' } },
      summary: 'Restore-Settings',
      tags: ['Backup/Restore'],
    }),
    validator('json', Schema.toStandardSchemaV1(RestoreSettingsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
