import { Elysia } from 'elysia'
import {
  ArnSchema,
  DataDestinationSchema,
  ErrorMessageSchema,
  FilterSchema,
  FilterConditionStringSchema,
  FiltersSchema,
  ForecastExportJobSummarySchema,
  ForecastExportJobsSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  KMSKeyArnSchema,
  ListForecastExportJobsRequestSchema,
  ListForecastExportJobsResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  S3ConfigSchema,
  S3PathSchema,
  StatusSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastListforecastexportjobsModel } from './model'

export const xAmzTargetAmazonforecastListforecastexportjobs = new Elysia()
  .model({
    Arn: ArnSchema,
    DataDestination: DataDestinationSchema,
    ErrorMessage: ErrorMessageSchema,
    Filter: FilterSchema,
    FilterConditionString: FilterConditionStringSchema,
    Filters: FiltersSchema,
    ForecastExportJobSummary: ForecastExportJobSummarySchema,
    ForecastExportJobs: ForecastExportJobsSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    KMSKeyArn: KMSKeyArnSchema,
    ListForecastExportJobsRequest: ListForecastExportJobsRequestSchema,
    ListForecastExportJobsResponse: ListForecastExportJobsResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    S3Config: S3ConfigSchema,
    S3Path: S3PathSchema,
    Status: StatusSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.ListForecastExportJobs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonforecastListforecastexportjobsModel.ListForecastExportJobsQuery,
    headers: XAmzTargetAmazonforecastListforecastexportjobsModel.ListForecastExportJobsHeaders,
    body: 'ListForecastExportJobsRequest',
    response: {
      200: 'ListForecastExportJobsResponse',
      480: 'InvalidNextTokenException',
      481: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of forecast export jobs created using the <a>CreateForecastExportJob</a> operation. For each forecast export job, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). To retrieve the complete set of properties, use the ARN with the <a>DescribeForecastExportJob</a> operation. You can filter the list using an array of <a>Filter</a> objects.',
      operationId: 'ListForecastExportJobs',
    },
  })
