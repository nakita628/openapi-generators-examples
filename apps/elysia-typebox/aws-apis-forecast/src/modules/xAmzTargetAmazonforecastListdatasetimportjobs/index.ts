import { Elysia } from 'elysia'
import {
  ArnSchema,
  DataSourceSchema,
  DatasetImportJobSummarySchema,
  DatasetImportJobsSchema,
  ErrorMessageSchema,
  FilterSchema,
  FilterConditionStringSchema,
  FiltersSchema,
  ImportModeSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  KMSKeyArnSchema,
  ListDatasetImportJobsRequestSchema,
  ListDatasetImportJobsResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  S3ConfigSchema,
  S3PathSchema,
  StatusSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastListdatasetimportjobsModel } from './model'

export const xAmzTargetAmazonforecastListdatasetimportjobs = new Elysia()
  .model({
    Arn: ArnSchema,
    DataSource: DataSourceSchema,
    DatasetImportJobSummary: DatasetImportJobSummarySchema,
    DatasetImportJobs: DatasetImportJobsSchema,
    ErrorMessage: ErrorMessageSchema,
    Filter: FilterSchema,
    FilterConditionString: FilterConditionStringSchema,
    Filters: FiltersSchema,
    ImportMode: ImportModeSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    KMSKeyArn: KMSKeyArnSchema,
    ListDatasetImportJobsRequest: ListDatasetImportJobsRequestSchema,
    ListDatasetImportJobsResponse: ListDatasetImportJobsResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    S3Config: S3ConfigSchema,
    S3Path: S3PathSchema,
    Status: StatusSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.ListDatasetImportJobs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonforecastListdatasetimportjobsModel.ListDatasetImportJobsQuery,
    headers: XAmzTargetAmazonforecastListdatasetimportjobsModel.ListDatasetImportJobsHeaders,
    body: 'ListDatasetImportJobsRequest',
    response: {
      200: 'ListDatasetImportJobsResponse',
      480: 'InvalidNextTokenException',
      481: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of dataset import jobs created using the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a> operation. For each import job, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). You can retrieve the complete set of properties by using the ARN with the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDatasetImportJob.html">DescribeDatasetImportJob</a> operation. You can filter the list by providing an array of <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_Filter.html">Filter</a> objects.',
      operationId: 'ListDatasetImportJobs',
    },
  })
