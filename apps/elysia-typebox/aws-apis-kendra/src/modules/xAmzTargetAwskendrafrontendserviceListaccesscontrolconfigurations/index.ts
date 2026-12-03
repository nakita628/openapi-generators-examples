import { Elysia } from 'elysia'
import {
  AccessControlConfigurationIdSchema,
  AccessControlConfigurationSummarySchema,
  AccessControlConfigurationSummaryListSchema,
  AccessDeniedExceptionSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  ListAccessControlConfigurationsRequestSchema,
  ListAccessControlConfigurationsResponseSchema,
  MaxResultsIntegerForListAccessControlConfigurationsRequestSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceListaccesscontrolconfigurationsModel } from './model'

export const xAmzTargetAwskendrafrontendserviceListaccesscontrolconfigurations = new Elysia()
  .model({
    AccessControlConfigurationId: AccessControlConfigurationIdSchema,
    AccessControlConfigurationSummary: AccessControlConfigurationSummarySchema,
    AccessControlConfigurationSummaryList: AccessControlConfigurationSummaryListSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListAccessControlConfigurationsRequest: ListAccessControlConfigurationsRequestSchema,
    ListAccessControlConfigurationsResponse: ListAccessControlConfigurationsResponseSchema,
    MaxResultsIntegerForListAccessControlConfigurationsRequest:
      MaxResultsIntegerForListAccessControlConfigurationsRequestSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.ListAccessControlConfigurations',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwskendrafrontendserviceListaccesscontrolconfigurationsModel.ListAccessControlConfigurationsQuery,
      headers:
        XAmzTargetAwskendrafrontendserviceListaccesscontrolconfigurationsModel.ListAccessControlConfigurationsHeaders,
      body: 'ListAccessControlConfigurationsRequest',
      response: {
        200: 'ListAccessControlConfigurationsResponse',
        480: 'ValidationException',
        481: 'ThrottlingException',
        482: 'ResourceNotFoundException',
        483: 'AccessDeniedException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Lists one or more access control configurations for an index. This includes user and group access information for your documents. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
        operationId: 'ListAccessControlConfigurations',
      },
    },
  )
