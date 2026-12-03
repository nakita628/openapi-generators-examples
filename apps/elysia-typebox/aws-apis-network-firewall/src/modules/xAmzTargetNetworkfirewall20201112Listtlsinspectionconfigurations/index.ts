import { Elysia } from 'elysia'
import {
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  ListTLSInspectionConfigurationsRequestSchema,
  ListTLSInspectionConfigurationsResponseSchema,
  PaginationMaxResultsSchema,
  PaginationTokenSchema,
  ResourceArnSchema,
  ResourceNameSchema,
  TLSInspectionConfigurationMetadataSchema,
  TLSInspectionConfigurationsSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetNetworkfirewall20201112ListtlsinspectionconfigurationsModel } from './model'

export const xAmzTargetNetworkfirewall20201112Listtlsinspectionconfigurations = new Elysia()
  .model({
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListTLSInspectionConfigurationsRequest: ListTLSInspectionConfigurationsRequestSchema,
    ListTLSInspectionConfigurationsResponse: ListTLSInspectionConfigurationsResponseSchema,
    PaginationMaxResults: PaginationMaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceArn: ResourceArnSchema,
    ResourceName: ResourceNameSchema,
    TLSInspectionConfigurationMetadata: TLSInspectionConfigurationMetadataSchema,
    TLSInspectionConfigurations: TLSInspectionConfigurationsSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetNetworkfirewall20201112ListtlsinspectionconfigurationsModel.ListTLSInspectionConfigurationsQuery,
      headers:
        XAmzTargetNetworkfirewall20201112ListtlsinspectionconfigurationsModel.ListTLSInspectionConfigurationsHeaders,
      body: 'ListTLSInspectionConfigurationsRequest',
      response: {
        200: 'ListTLSInspectionConfigurationsResponse',
        480: 'InvalidRequestException',
        481: 'InternalServerError',
        482: 'ThrottlingException',
      },
      detail: {
        tags: [],
        description:
          'Retrieves the metadata for the TLS inspection configurations that you have defined. Depending on your setting for max results and the number of TLS inspection configurations, a single call might not return the full list.',
        operationId: 'ListTLSInspectionConfigurations',
      },
    },
  )
