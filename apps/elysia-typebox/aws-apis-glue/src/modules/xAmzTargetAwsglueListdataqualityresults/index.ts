import { Elysia } from 'elysia'
import {
  DataQualityResultDescriptionSchema,
  DataQualityResultDescriptionListSchema,
  DataQualityResultFilterCriteriaSchema,
  DataSourceSchema,
  DescriptionStringSchema,
  GlueTableSchema,
  GlueTableAdditionalOptionsSchema,
  HashStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  ListDataQualityResultsRequestSchema,
  ListDataQualityResultsResponseSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  PageSizeSchema,
  PaginationTokenSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueListdataqualityresultsModel } from './model'

export const xAmzTargetAwsglueListdataqualityresults = new Elysia()
  .model({
    DataQualityResultDescription: DataQualityResultDescriptionSchema,
    DataQualityResultDescriptionList: DataQualityResultDescriptionListSchema,
    DataQualityResultFilterCriteria: DataQualityResultFilterCriteriaSchema,
    DataSource: DataSourceSchema,
    DescriptionString: DescriptionStringSchema,
    GlueTable: GlueTableSchema,
    GlueTableAdditionalOptions: GlueTableAdditionalOptionsSchema,
    HashString: HashStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListDataQualityResultsRequest: ListDataQualityResultsRequestSchema,
    ListDataQualityResultsResponse: ListDataQualityResultsResponseSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PageSize: PageSizeSchema,
    PaginationToken: PaginationTokenSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.ListDataQualityResults', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsglueListdataqualityresultsModel.ListDataQualityResultsQuery,
    headers: XAmzTargetAwsglueListdataqualityresultsModel.ListDataQualityResultsHeaders,
    body: 'ListDataQualityResultsRequest',
    response: {
      200: 'ListDataQualityResultsResponse',
      480: 'InvalidInputException',
      481: 'OperationTimeoutException',
      482: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Returns all data quality execution results for your account.',
      operationId: 'ListDataQualityResults',
    },
  })
