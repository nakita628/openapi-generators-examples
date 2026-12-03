import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuthorizationExceptionSchema,
  InvalidParameterValueExceptionSchema,
  InvalidResourceStateExceptionSchema,
  LicenseSpecificationSchema,
  LicenseSpecificationsSchema,
  LicenseUsageExceptionSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  StringSchema,
  UpdateLicenseSpecificationsForResourceRequestSchema,
  UpdateLicenseSpecificationsForResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerUpdatelicensespecificationsforresourceModel } from './model'

export const xAmzTargetAwslicensemanagerUpdatelicensespecificationsforresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    InvalidResourceStateException: InvalidResourceStateExceptionSchema,
    LicenseSpecification: LicenseSpecificationSchema,
    LicenseSpecifications: LicenseSpecificationsSchema,
    LicenseUsageException: LicenseUsageExceptionSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
    UpdateLicenseSpecificationsForResourceRequest:
      UpdateLicenseSpecificationsForResourceRequestSchema,
    UpdateLicenseSpecificationsForResourceResponse:
      UpdateLicenseSpecificationsForResourceResponseSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwslicensemanagerUpdatelicensespecificationsforresourceModel.UpdateLicenseSpecificationsForResourceHeaders,
      body: 'UpdateLicenseSpecificationsForResourceRequest',
      response: {
        200: 'UpdateLicenseSpecificationsForResourceResponse',
        480: 'InvalidParameterValueException',
        481: 'InvalidResourceStateException',
        482: 'LicenseUsageException',
        483: 'ServerInternalException',
        484: 'AuthorizationException',
        485: 'AccessDeniedException',
        486: 'RateLimitExceededException',
      },
      detail: {
        tags: [],
        description:
          '<p>Adds or removes the specified license configurations for the specified Amazon Web Services resource.</p> <p>You can update the license specifications of AMIs, instances, and hosts. You cannot update the license specifications for launch templates and CloudFormation templates, as they send license configurations to the operation that creates the resource.</p>',
        operationId: 'UpdateLicenseSpecificationsForResource',
      },
    },
  )
