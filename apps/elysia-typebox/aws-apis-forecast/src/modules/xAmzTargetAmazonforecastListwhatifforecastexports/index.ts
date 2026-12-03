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
  ListWhatIfForecastExportsRequestSchema,
  ListWhatIfForecastExportsResponseSchema,
  LongArnSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  S3ConfigSchema,
  S3PathSchema,
  StatusSchema,
  StringSchema,
  TimestampSchema,
  WhatIfForecastArnListForExportSchema,
  WhatIfForecastExportSummarySchema,
  WhatIfForecastExportsSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastListwhatifforecastexportsModel } from './model'

export const xAmzTargetAmazonforecastListwhatifforecastexports = new Elysia()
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
    ListWhatIfForecastExportsRequest: ListWhatIfForecastExportsRequestSchema,
    ListWhatIfForecastExportsResponse: ListWhatIfForecastExportsResponseSchema,
    LongArn: LongArnSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    S3Config: S3ConfigSchema,
    S3Path: S3PathSchema,
    Status: StatusSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    WhatIfForecastArnListForExport: WhatIfForecastArnListForExportSchema,
    WhatIfForecastExportSummary: WhatIfForecastExportSummarySchema,
    WhatIfForecastExports: WhatIfForecastExportsSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAmazonforecastListwhatifforecastexportsModel.ListWhatIfForecastExportsQuery,
      headers:
        XAmzTargetAmazonforecastListwhatifforecastexportsModel.ListWhatIfForecastExportsHeaders,
      body: 'ListWhatIfForecastExportsRequest',
      response: {
        200: 'ListWhatIfForecastExportsResponse',
        480: 'InvalidNextTokenException',
        481: 'InvalidInputException',
      },
      detail: {
        tags: [],
        description:
          'Returns a list of what-if forecast exports created using the <a>CreateWhatIfForecastExport</a> operation. For each what-if forecast export, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). You can retrieve the complete set of properties by using the what-if forecast export ARN with the <a>DescribeWhatIfForecastExport</a> operation.',
        operationId: 'ListWhatIfForecastExports',
      },
    },
  )
