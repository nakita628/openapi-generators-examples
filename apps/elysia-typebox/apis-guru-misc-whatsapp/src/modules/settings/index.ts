import { Elysia, t } from 'elysia'
import {
  ApplicationSettingsSchema,
  BackupSettingsSchema,
  BackupSettingsRequestBodySchema,
  BackupSettingsResponseSchema,
  BasicSchema,
  BusinessProfileSchema,
  BusinessSettingsSchema,
  BusinessSettingsBusinessSchema,
  ConfigSchema,
  ConfigBasicSchema,
  ConfigBearerSchema,
  EnableTwoStepRequestBodySchema,
  ErrorSchema,
  GetBusinessProfileResponseSchema,
  GetMediaProvidersResponseSchema,
  GetProfileAboutResponseSchema,
  GetProfilePhotoResponseSchema,
  MediaSchema,
  MediaProviderSchema,
  MediaProviderSettingsSchema,
  MediaProviderSettingsApplicationSchema,
  MediaProviderSettingsApplicationMediaSchema,
  MetaSchema,
  ProfileAboutSchema,
  ProfileAboutSettingsSchema,
  ProfileAboutSettingsProfileSchema,
  ProfilePhotoSettingsSchema,
  ResponseSchema,
  RestoreSettingsRequestBodySchema,
  WebhooksSchema,
} from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({
    ApplicationSettings: ApplicationSettingsSchema,
    BackupSettings: BackupSettingsSchema,
    BackupSettingsRequestBody: BackupSettingsRequestBodySchema,
    BackupSettingsResponse: BackupSettingsResponseSchema,
    Basic: BasicSchema,
    BusinessProfile: BusinessProfileSchema,
    BusinessSettings: BusinessSettingsSchema,
    BusinessSettingsBusiness: BusinessSettingsBusinessSchema,
    Config: ConfigSchema,
    ConfigBasic: ConfigBasicSchema,
    ConfigBearer: ConfigBearerSchema,
    EnableTwoStepRequestBody: EnableTwoStepRequestBodySchema,
    Error: ErrorSchema,
    GetBusinessProfileResponse: GetBusinessProfileResponseSchema,
    GetMediaProvidersResponse: GetMediaProvidersResponseSchema,
    GetProfileAboutResponse: GetProfileAboutResponseSchema,
    GetProfilePhotoResponse: GetProfilePhotoResponseSchema,
    Media: MediaSchema,
    MediaProvider: MediaProviderSchema,
    MediaProviderSettings: MediaProviderSettingsSchema,
    MediaProviderSettingsApplication: MediaProviderSettingsApplicationSchema,
    MediaProviderSettingsApplicationMedia: MediaProviderSettingsApplicationMediaSchema,
    Meta: MetaSchema,
    ProfileAbout: ProfileAboutSchema,
    ProfileAboutSettings: ProfileAboutSettingsSchema,
    ProfileAboutSettingsProfile: ProfileAboutSettingsProfileSchema,
    ProfilePhotoSettings: ProfilePhotoSettingsSchema,
    Response: ResponseSchema,
    RestoreSettingsRequestBody: RestoreSettingsRequestBodySchema,
    Webhooks: WebhooksSchema,
  })
  .post('/settings/account/two-step', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EnableTwoStepRequestBody',
    response: { 200: t.Void() },
    detail: {
      tags: ['Two-Step Verification'],
      summary: 'Enable-Two-Step',
      operationId: 'EnableTwoStep',
    },
  })
  .delete('/settings/account/two-step', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Two-Step Verification'],
      summary: 'Disable-Two-Step',
      operationId: 'DisableTwoStep',
    },
  })
  .get('/settings/application', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApplicationSettings' },
    detail: {
      tags: ['Application'],
      summary: 'Get-Application-Settings',
      operationId: 'GetApplicationSettings',
    },
  })
  .delete('/settings/application', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Application'],
      summary: 'Reset-Application-Settings',
      operationId: 'ResetApplicationSettings',
    },
  })
  .patch('/settings/application', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApplicationSettings',
    response: { 200: 'Response' },
    detail: {
      tags: ['Application'],
      summary: 'Update-Application-Settings',
      description:
        'If a field is not present in the request, no change is made to that setting. For example, if on_call_pager is not sent with the request, the existing configuration for on_call_pager is unchanged.',
      operationId: 'UpdateApplicationSettings',
      callbacks: {
        incomingWebhook: {
          '{$request.body#/webhooks.url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': { schema: { $ref: '#/components/schemas/Webhook-Event' } },
                },
              },
              responses: { '200': { description: 'OK' } },
            },
          },
        },
      },
    },
  })
  .get('/settings/application/media/providers', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetMediaProvidersResponse' },
    detail: {
      tags: ['Application'],
      summary: 'Get-Media-Providers',
      operationId: 'GetMediaProviders',
    },
  })
  .post('/settings/application/media/providers', ({ body }) => { throw new Error('Not implemented') }, {
    body: SettingsModel.UpdateMediaProvidersBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Application'],
      summary: 'Update-Media-Providers',
      operationId: 'UpdateMediaProviders',
    },
  })
  .delete('/settings/application/media/providers/:ProviderName', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.DeleteMediaProvidersParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Application'],
      summary: 'Delete-Media-Providers',
      operationId: 'DeleteMediaProviders',
    },
  })
  .post('/settings/backup', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BackupSettingsRequestBody',
    response: { 200: 'BackupSettingsResponse' },
    detail: { tags: ['Backup/Restore'], summary: 'Backup-Settings', operationId: 'BackupSettings' },
  })
  .get('/settings/business/profile', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetBusinessProfileResponse' },
    detail: {
      tags: ['Business Profile'],
      summary: 'Get-Business-Profile',
      operationId: 'GetBusinessProfile',
    },
  })
  .post('/settings/business/profile', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BusinessProfile',
    response: { 200: t.Void() },
    detail: {
      tags: ['Business Profile'],
      summary: 'Update-Business-Profile',
      operationId: 'updateBusinessProfile',
    },
  })
  .get('/settings/profile/about', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetProfileAboutResponse' },
    detail: { tags: ['Profile'], summary: 'Get-Profile-About', operationId: 'GetProfileAbout' },
  })
  .patch('/settings/profile/about', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProfileAbout',
    response: { 200: t.Void() },
    detail: {
      tags: ['Profile'],
      summary: 'Update-Profile-About',
      operationId: 'UpdateProfileAbout',
    },
  })
  .get('/settings/profile/photo', ({ query }) => { throw new Error('Not implemented') }, {
    query: SettingsModel.GetProfilePhotoQuery,
    response: { 200: 'GetProfilePhotoResponse' },
    detail: { tags: ['Profile'], summary: 'Get-Profile-Photo', operationId: 'GetProfilePhoto' },
  })
  .post('/settings/profile/photo', ({ body }) => { throw new Error('Not implemented') }, {
    body: SettingsModel.UpdateProfilePhotoBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Profile'],
      summary: 'Update-Profile-Photo',
      operationId: 'UpdateProfilePhoto',
    },
  })
  .delete('/settings/profile/photo', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: [], summary: 'Delete-Profile-Photo', operationId: 'DeleteProfilePhoto' },
  })
  .post('/settings/restore', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RestoreSettingsRequestBody',
    response: { 200: t.Void() },
    detail: {
      tags: ['Backup/Restore'],
      summary: 'Restore-Settings',
      operationId: 'RestoreSettings',
    },
  })
