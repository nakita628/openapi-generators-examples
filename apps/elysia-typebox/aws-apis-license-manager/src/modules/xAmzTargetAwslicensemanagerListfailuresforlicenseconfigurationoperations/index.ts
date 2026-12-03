import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuthorizationExceptionSchema,
  BoxIntegerSchema,
  DateTimeSchema,
  InvalidParameterValueExceptionSchema,
  LicenseOperationFailureSchema,
  LicenseOperationFailureListSchema,
  ListFailuresForLicenseConfigurationOperationsRequestSchema,
  ListFailuresForLicenseConfigurationOperationsResponseSchema,
  MetadataSchema,
  MetadataListSchema,
  RateLimitExceededExceptionSchema,
  ResourceTypeSchema,
  ServerInternalExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerListfailuresforlicenseconfigurationoperationsModel } from './model'

export const xAmzTargetAwslicensemanagerListfailuresforlicenseconfigurationoperations = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    BoxInteger: BoxIntegerSchema,
    DateTime: DateTimeSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    LicenseOperationFailure: LicenseOperationFailureSchema,
    LicenseOperationFailureList: LicenseOperationFailureListSchema,
    ListFailuresForLicenseConfigurationOperationsRequest:
      ListFailuresForLicenseConfigurationOperationsRequestSchema,
    ListFailuresForLicenseConfigurationOperationsResponse:
      ListFailuresForLicenseConfigurationOperationsResponseSchema,
    Metadata: MetadataSchema,
    MetadataList: MetadataListSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ResourceType: ResourceTypeSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwslicensemanagerListfailuresforlicenseconfigurationoperationsModel.ListFailuresForLicenseConfigurationOperationsHeaders,
      body: 'ListFailuresForLicenseConfigurationOperationsRequest',
      response: {
        200: 'ListFailuresForLicenseConfigurationOperationsResponse',
        480: 'InvalidParameterValueException',
        481: 'ServerInternalException',
        482: 'AuthorizationException',
        483: 'AccessDeniedException',
        484: 'RateLimitExceededException',
      },
      detail: {
        tags: [],
        description: 'Lists the license configuration operations that failed.',
        operationId: 'ListFailuresForLicenseConfigurationOperations',
      },
    },
  )
