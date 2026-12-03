import { Elysia, t } from 'elysia'
import {
  BadRequestExceptionSchema,
  BusinessCallingSettingsSchema,
  CallingNameSchema,
  ForbiddenExceptionSchema,
  GetGlobalSettingsResponseSchema,
  GetPhoneNumberSettingsResponseSchema,
  Iso8601TimestampSchema,
  ServiceFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  ThrottledClientExceptionSchema,
  UnauthorizedClientExceptionSchema,
  VoiceConnectorSettingsSchema,
} from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    BusinessCallingSettings: BusinessCallingSettingsSchema,
    CallingName: CallingNameSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    GetGlobalSettingsResponse: GetGlobalSettingsResponseSchema,
    GetPhoneNumberSettingsResponse: GetPhoneNumberSettingsResponseSchema,
    Iso8601Timestamp: Iso8601TimestampSchema,
    ServiceFailureException: ServiceFailureExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    ThrottledClientException: ThrottledClientExceptionSchema,
    UnauthorizedClientException: UnauthorizedClientExceptionSchema,
    VoiceConnectorSettings: VoiceConnectorSettingsSchema,
  })
  .get('/settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SettingsModel.GetGlobalSettingsHeaders,
    response: {
      200: 'GetGlobalSettingsResponse',
      480: 'UnauthorizedClientException',
      481: 'ForbiddenException',
      482: 'BadRequestException',
      483: 'ThrottledClientException',
      484: 'ServiceUnavailableException',
      485: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        "Retrieves global settings for the administrator's AWS account, such as Amazon Chime Business Calling and Amazon Chime Voice Connector settings.",
      operationId: 'GetGlobalSettings',
    },
  })
  .put('/settings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SettingsModel.UpdateGlobalSettingsHeaders,
    body: SettingsModel.UpdateGlobalSettingsBody,
    response: {
      204: t.Void(),
      480: 'UnauthorizedClientException',
      481: 'ForbiddenException',
      482: 'BadRequestException',
      483: 'ThrottledClientException',
      484: 'ServiceUnavailableException',
      485: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        "Updates global settings for the administrator's AWS account, such as Amazon Chime Business Calling and Amazon Chime Voice Connector settings.",
      operationId: 'UpdateGlobalSettings',
    },
  })
  .get('/settings/phone-number', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SettingsModel.GetPhoneNumberSettingsHeaders,
    response: {
      200: 'GetPhoneNumberSettingsResponse',
      480: 'UnauthorizedClientException',
      481: 'ForbiddenException',
      482: 'BadRequestException',
      483: 'ThrottledClientException',
      484: 'ServiceUnavailableException',
      485: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        "Retrieves the phone number settings for the administrator's AWS account, such as the default outbound calling name.",
      operationId: 'GetPhoneNumberSettings',
    },
  })
  .put('/settings/phone-number', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SettingsModel.UpdatePhoneNumberSettingsHeaders,
    body: SettingsModel.UpdatePhoneNumberSettingsBody,
    response: {
      204: t.Void(),
      480: 'UnauthorizedClientException',
      481: 'ForbiddenException',
      482: 'BadRequestException',
      483: 'ThrottledClientException',
      484: 'ServiceUnavailableException',
      485: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        "Updates the phone number settings for the administrator's AWS account, such as the default outbound calling name. You can update the default outbound calling name once every seven days. Outbound calling names can take up to 72 hours to update.",
      operationId: 'UpdatePhoneNumberSettings',
    },
  })
