import { Elysia } from 'elysia'
import {
  ArnSchema,
  DataDestinationSchema,
  ErrorMessageSchema,
  ExplainabilityExportSummarySchema,
  ExplainabilityExportsSchema,
  FilterSchema,
  FilterConditionStringSchema,
  FiltersSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  KMSKeyArnSchema,
  ListExplainabilityExportsRequestSchema,
  ListExplainabilityExportsResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  S3ConfigSchema,
  S3PathSchema,
  StatusSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastListexplainabilityexportsModel } from './model'

export const xAmzTargetAmazonforecastListexplainabilityexports = new Elysia()
  .model({
    Arn: ArnSchema,
    DataDestination: DataDestinationSchema,
    ErrorMessage: ErrorMessageSchema,
    ExplainabilityExportSummary: ExplainabilityExportSummarySchema,
    ExplainabilityExports: ExplainabilityExportsSchema,
    Filter: FilterSchema,
    FilterConditionString: FilterConditionStringSchema,
    Filters: FiltersSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    KMSKeyArn: KMSKeyArnSchema,
    ListExplainabilityExportsRequest: ListExplainabilityExportsRequestSchema,
    ListExplainabilityExportsResponse: ListExplainabilityExportsResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    S3Config: S3ConfigSchema,
    S3Path: S3PathSchema,
    Status: StatusSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonForecast.ListExplainabilityExports',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAmazonforecastListexplainabilityexportsModel.ListExplainabilityExportsQuery,
      headers:
        XAmzTargetAmazonforecastListexplainabilityexportsModel.ListExplainabilityExportsHeaders,
      body: 'ListExplainabilityExportsRequest',
      response: {
        200: 'ListExplainabilityExportsResponse',
        480: 'InvalidNextTokenException',
        481: 'InvalidInputException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns a list of Explainability exports created using the <a>CreateExplainabilityExport</a> operation. This operation returns a summary for each Explainability export. You can filter the list using an array of <a>Filter</a> objects.</p> <p>To retrieve the complete set of properties for a particular Explainability export, use the ARN with the <a>DescribeExplainability</a> operation.</p>',
        operationId: 'ListExplainabilityExports',
      },
    },
  )
