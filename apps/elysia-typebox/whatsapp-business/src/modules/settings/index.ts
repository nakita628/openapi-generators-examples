import { Elysia } from 'elysia'
import {
  AudioSettingsResponseSchema,
  CallHoursSettingsSchema,
  CallIconsSettingsSchema,
  CallingRestrictionsResponseSchema,
  CallingSettingsSchema,
  CallingSettingsRequestSchema,
  CallingSettingsResponseSchema,
  ErrorObjectSchema,
  ErrorResponseSchema,
  PayloadEncryptionSettingsSchema,
  PayloadEncryptionSettingsRequestSchema,
  PayloadEncryptionSettingsResponseSchema,
  PhoneNumberSettingsResponseSchema,
  SipServerInfoSchema,
  SipSettingsResponseSchema,
  StorageConfigurationSettingsSchema,
  StorageConfigurationSettingsRequestSchema,
  StorageConfigurationSettingsResponseSchema,
  UserIdentityChangeSettingsSchema,
  UserIdentityChangeSettingsRequestSchema,
  VideoSettingsResponseSchema,
} from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({
    AudioSettingsResponse: AudioSettingsResponseSchema,
    CallHoursSettings: CallHoursSettingsSchema,
    CallIconsSettings: CallIconsSettingsSchema,
    CallingRestrictionsResponse: CallingRestrictionsResponseSchema,
    CallingSettings: CallingSettingsSchema,
    CallingSettingsRequest: CallingSettingsRequestSchema,
    CallingSettingsResponse: CallingSettingsResponseSchema,
    ErrorObject: ErrorObjectSchema,
    ErrorResponse: ErrorResponseSchema,
    PayloadEncryptionSettings: PayloadEncryptionSettingsSchema,
    PayloadEncryptionSettingsRequest: PayloadEncryptionSettingsRequestSchema,
    PayloadEncryptionSettingsResponse: PayloadEncryptionSettingsResponseSchema,
    PhoneNumberSettingsResponse: PhoneNumberSettingsResponseSchema,
    SipServerInfo: SipServerInfoSchema,
    SipSettingsResponse: SipSettingsResponseSchema,
    StorageConfigurationSettings: StorageConfigurationSettingsSchema,
    StorageConfigurationSettingsRequest: StorageConfigurationSettingsRequestSchema,
    StorageConfigurationSettingsResponse: StorageConfigurationSettingsResponseSchema,
    UserIdentityChangeSettings: UserIdentityChangeSettingsSchema,
    UserIdentityChangeSettingsRequest: UserIdentityChangeSettingsRequestSchema,
    VideoSettingsResponse: VideoSettingsResponseSchema,
  })
  .get('/:Version/:Phone-Number-ID/settings', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.getPhoneNumberSettingsParams,
    query: SettingsModel.getPhoneNumberSettingsQuery,
    headers: SettingsModel.getPhoneNumberSettingsHeaders,
    response: { 200: 'PhoneNumberSettingsResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: {
      tags: ['Settings'],
      summary: 'Get phone number settings',
      description:
        'Retrieve current settings for a WhatsApp Business phone number.\nReturns calling settings, payload encryption settings, and data\nstorage configurations.\n',
      operationId: 'getPhoneNumberSettings',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/:Version/:Phone-Number-ID/settings', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.updatePhoneNumberSettingsParams,
    headers: SettingsModel.updatePhoneNumberSettingsHeaders,
    body: SettingsModel.updatePhoneNumberSettingsBody,
    response: {
      200: SettingsModel.updatePhoneNumberSettingsResponse200,
      400: 'ErrorResponse',
      403: 'ErrorResponse',
    },
    detail: {
      tags: ['Settings'],
      summary: 'Update phone number settings',
      description:
        'Update various settings for a WhatsApp Business phone number.\nYou can configure calling settings, user identity change settings,\npayload encryption, and data storage configurations.\nOnly one feature setting can be specified per request.\n',
      operationId: 'updatePhoneNumberSettings',
      security: [{ bearerAuth: [] }],
    },
  })
