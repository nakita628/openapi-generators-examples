import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuthorizationExceptionSchema,
  DeleteLicenseConfigurationRequestSchema,
  DeleteLicenseConfigurationResponseSchema,
  InvalidParameterValueExceptionSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerDeletelicenseconfigurationModel } from './model'

export const xAmzTargetAwslicensemanagerDeletelicenseconfiguration = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    DeleteLicenseConfigurationRequest: DeleteLicenseConfigurationRequestSchema,
    DeleteLicenseConfigurationResponse: DeleteLicenseConfigurationResponseSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwslicensemanagerDeletelicenseconfigurationModel.DeleteLicenseConfigurationHeaders,
    body: 'DeleteLicenseConfigurationRequest',
    response: {
      200: 'DeleteLicenseConfigurationResponse',
      480: 'InvalidParameterValueException',
      481: 'ServerInternalException',
      482: 'AuthorizationException',
      483: 'AccessDeniedException',
      484: 'RateLimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified license configuration.</p> <p>You cannot delete a license configuration that is in use.</p>',
      operationId: 'DeleteLicenseConfiguration',
    },
  })
