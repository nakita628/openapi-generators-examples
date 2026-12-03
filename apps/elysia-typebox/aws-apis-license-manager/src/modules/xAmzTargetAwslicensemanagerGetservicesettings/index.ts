import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuthorizationExceptionSchema,
  BooleanSchema,
  BoxBooleanSchema,
  GetServiceSettingsRequestSchema,
  GetServiceSettingsResponseSchema,
  OrganizationConfigurationSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerGetservicesettingsModel } from './model'

export const xAmzTargetAwslicensemanagerGetservicesettings = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    Boolean: BooleanSchema,
    BoxBoolean: BoxBooleanSchema,
    GetServiceSettingsRequest: GetServiceSettingsRequestSchema,
    GetServiceSettingsResponse: GetServiceSettingsResponseSchema,
    OrganizationConfiguration: OrganizationConfigurationSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AWSLicenseManager.GetServiceSettings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwslicensemanagerGetservicesettingsModel.GetServiceSettingsHeaders,
    body: 'GetServiceSettingsRequest',
    response: {
      200: 'GetServiceSettingsResponse',
      480: 'ServerInternalException',
      481: 'AuthorizationException',
      482: 'AccessDeniedException',
      483: 'RateLimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Gets the License Manager settings for the current Region.',
      operationId: 'GetServiceSettings',
    },
  })
