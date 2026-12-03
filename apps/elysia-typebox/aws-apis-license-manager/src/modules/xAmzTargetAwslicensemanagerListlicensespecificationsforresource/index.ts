import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuthorizationExceptionSchema,
  BoxIntegerSchema,
  InvalidParameterValueExceptionSchema,
  LicenseSpecificationSchema,
  LicenseSpecificationsSchema,
  ListLicenseSpecificationsForResourceRequestSchema,
  ListLicenseSpecificationsForResourceResponseSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerListlicensespecificationsforresourceModel } from './model'

export const xAmzTargetAwslicensemanagerListlicensespecificationsforresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    BoxInteger: BoxIntegerSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    LicenseSpecification: LicenseSpecificationSchema,
    LicenseSpecifications: LicenseSpecificationsSchema,
    ListLicenseSpecificationsForResourceRequest: ListLicenseSpecificationsForResourceRequestSchema,
    ListLicenseSpecificationsForResourceResponse:
      ListLicenseSpecificationsForResourceResponseSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwslicensemanagerListlicensespecificationsforresourceModel.ListLicenseSpecificationsForResourceHeaders,
      body: 'ListLicenseSpecificationsForResourceRequest',
      response: {
        200: 'ListLicenseSpecificationsForResourceResponse',
        480: 'InvalidParameterValueException',
        481: 'ServerInternalException',
        482: 'AuthorizationException',
        483: 'AccessDeniedException',
        484: 'RateLimitExceededException',
      },
      detail: {
        tags: [],
        description: 'Describes the license configurations for the specified resource.',
        operationId: 'ListLicenseSpecificationsForResource',
      },
    },
  )
