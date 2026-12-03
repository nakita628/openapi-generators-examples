import { Elysia } from 'elysia'
import {
  ArnSchema,
  DataDestinationSchema,
  ErrorMessageSchema,
  FilterSchema,
  FilterConditionStringSchema,
  FiltersSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  KMSKeyArnSchema,
  ListPredictorBacktestExportJobsRequestSchema,
  ListPredictorBacktestExportJobsResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  PredictorBacktestExportJobSummarySchema,
  PredictorBacktestExportJobsSchema,
  S3ConfigSchema,
  S3PathSchema,
  StatusSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastListpredictorbacktestexportjobsModel } from './model'

export const xAmzTargetAmazonforecastListpredictorbacktestexportjobs = new Elysia()
  .model({
    Arn: ArnSchema,
    DataDestination: DataDestinationSchema,
    ErrorMessage: ErrorMessageSchema,
    Filter: FilterSchema,
    FilterConditionString: FilterConditionStringSchema,
    Filters: FiltersSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    KMSKeyArn: KMSKeyArnSchema,
    ListPredictorBacktestExportJobsRequest: ListPredictorBacktestExportJobsRequestSchema,
    ListPredictorBacktestExportJobsResponse: ListPredictorBacktestExportJobsResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    PredictorBacktestExportJobSummary: PredictorBacktestExportJobSummarySchema,
    PredictorBacktestExportJobs: PredictorBacktestExportJobsSchema,
    S3Config: S3ConfigSchema,
    S3Path: S3PathSchema,
    Status: StatusSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonForecast.ListPredictorBacktestExportJobs',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazonforecastListpredictorbacktestexportjobsModel.ListPredictorBacktestExportJobsQuery,
      headers:
        XAmzTargetAmazonforecastListpredictorbacktestexportjobsModel.ListPredictorBacktestExportJobsHeaders,
      body: 'ListPredictorBacktestExportJobsRequest',
      response: {
        200: 'ListPredictorBacktestExportJobsResponse',
        480: 'InvalidNextTokenException',
        481: 'InvalidInputException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns a list of predictor backtest export jobs created using the <a>CreatePredictorBacktestExportJob</a> operation. This operation returns a summary for each backtest export job. You can filter the list using an array of <a>Filter</a> objects.</p> <p>To retrieve the complete set of properties for a particular backtest export job, use the ARN with the <a>DescribePredictorBacktestExportJob</a> operation.</p>',
        operationId: 'ListPredictorBacktestExportJobs',
      },
    },
  )
