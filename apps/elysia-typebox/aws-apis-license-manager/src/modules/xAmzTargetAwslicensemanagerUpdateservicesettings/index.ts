import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuthorizationExceptionSchema,
  BooleanSchema,
  BoxBooleanSchema,
  InvalidParameterValueExceptionSchema,
  OrganizationConfigurationSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  StringSchema,
  UpdateServiceSettingsRequestSchema,
  UpdateServiceSettingsResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerUpdateservicesettingsModel } from './model'

export const xAmzTargetAwslicensemanagerUpdateservicesettings = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    Boolean: BooleanSchema,
    BoxBoolean: BoxBooleanSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    OrganizationConfiguration: OrganizationConfigurationSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
    UpdateServiceSettingsRequest: UpdateServiceSettingsRequestSchema,
    UpdateServiceSettingsResponse: UpdateServiceSettingsResponseSchema,
  })
  .post('/#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwslicensemanagerUpdateservicesettingsModel.UpdateServiceSettingsHeaders,
    body: 'UpdateServiceSettingsRequest',
    response: {
      200: 'UpdateServiceSettingsResponse',
      480: 'InvalidParameterValueException',
      481: 'ServerInternalException',
      482: 'AuthorizationException',
      483: 'AccessDeniedException',
      484: 'RateLimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Updates License Manager settings for the current Region.',
      operationId: 'UpdateServiceSettings',
    },
  })
