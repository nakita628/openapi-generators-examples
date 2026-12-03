import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuthorizationExceptionSchema,
  BoxBooleanSchema,
  BoxLongSchema,
  InvalidParameterValueExceptionSchema,
  LicenseConfigurationStatusSchema,
  ProductInformationSchema,
  ProductInformationFilterSchema,
  ProductInformationFilterListSchema,
  ProductInformationListSchema,
  RateLimitExceededExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  StringSchema,
  StringListSchema,
  UpdateLicenseConfigurationRequestSchema,
  UpdateLicenseConfigurationResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerUpdatelicenseconfigurationModel } from './model'

export const xAmzTargetAwslicensemanagerUpdatelicenseconfiguration = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    BoxBoolean: BoxBooleanSchema,
    BoxLong: BoxLongSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    LicenseConfigurationStatus: LicenseConfigurationStatusSchema,
    ProductInformation: ProductInformationSchema,
    ProductInformationFilter: ProductInformationFilterSchema,
    ProductInformationFilterList: ProductInformationFilterListSchema,
    ProductInformationList: ProductInformationListSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
    StringList: StringListSchema,
    UpdateLicenseConfigurationRequest: UpdateLicenseConfigurationRequestSchema,
    UpdateLicenseConfigurationResponse: UpdateLicenseConfigurationResponseSchema,
  })
  .post('/#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwslicensemanagerUpdatelicenseconfigurationModel.UpdateLicenseConfigurationHeaders,
    body: 'UpdateLicenseConfigurationRequest',
    response: {
      200: 'UpdateLicenseConfigurationResponse',
      480: 'InvalidParameterValueException',
      481: 'ServerInternalException',
      482: 'AuthorizationException',
      483: 'AccessDeniedException',
      484: 'RateLimitExceededException',
      485: 'ResourceLimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Modifies the attributes of an existing license configuration.',
      operationId: 'UpdateLicenseConfiguration',
    },
  })
