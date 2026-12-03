import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DataSourceIdSchema,
  DataSourceNameSchema,
  DataSourceStatusSchema,
  DataSourceSummarySchema,
  DataSourceSummaryListSchema,
  DataSourceTypeSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  LanguageCodeSchema,
  ListDataSourcesRequestSchema,
  ListDataSourcesResponseSchema,
  MaxResultsIntegerForListDataSourcesRequestSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceListdatasourcesModel } from './model'

export const xAmzTargetAwskendrafrontendserviceListdatasources = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DataSourceId: DataSourceIdSchema,
    DataSourceName: DataSourceNameSchema,
    DataSourceStatus: DataSourceStatusSchema,
    DataSourceSummary: DataSourceSummarySchema,
    DataSourceSummaryList: DataSourceSummaryListSchema,
    DataSourceType: DataSourceTypeSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    LanguageCode: LanguageCodeSchema,
    ListDataSourcesRequest: ListDataSourcesRequestSchema,
    ListDataSourcesResponse: ListDataSourcesResponseSchema,
    MaxResultsIntegerForListDataSourcesRequest: MaxResultsIntegerForListDataSourcesRequestSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.ListDataSources',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwskendrafrontendserviceListdatasourcesModel.ListDataSourcesQuery,
      headers: XAmzTargetAwskendrafrontendserviceListdatasourcesModel.ListDataSourcesHeaders,
      body: 'ListDataSourcesRequest',
      response: {
        200: 'ListDataSourcesResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'AccessDeniedException',
        483: 'ThrottlingException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Lists the data source connectors that you have created.',
        operationId: 'ListDataSources',
      },
    },
  )
