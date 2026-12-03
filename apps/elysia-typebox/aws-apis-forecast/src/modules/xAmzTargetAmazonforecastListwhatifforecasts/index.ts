import { Elysia } from 'elysia'
import {
  ArnSchema,
  ErrorMessageSchema,
  FilterSchema,
  FilterConditionStringSchema,
  FiltersSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListWhatIfForecastsRequestSchema,
  ListWhatIfForecastsResponseSchema,
  LongArnSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  StatusSchema,
  StringSchema,
  TimestampSchema,
  WhatIfForecastSummarySchema,
  WhatIfForecastsSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastListwhatifforecastsModel } from './model'

export const xAmzTargetAmazonforecastListwhatifforecasts = new Elysia()
  .model({
    Arn: ArnSchema,
    ErrorMessage: ErrorMessageSchema,
    Filter: FilterSchema,
    FilterConditionString: FilterConditionStringSchema,
    Filters: FiltersSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListWhatIfForecastsRequest: ListWhatIfForecastsRequestSchema,
    ListWhatIfForecastsResponse: ListWhatIfForecastsResponseSchema,
    LongArn: LongArnSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Status: StatusSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    WhatIfForecastSummary: WhatIfForecastSummarySchema,
    WhatIfForecasts: WhatIfForecastsSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.ListWhatIfForecasts', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonforecastListwhatifforecastsModel.ListWhatIfForecastsQuery,
    headers: XAmzTargetAmazonforecastListwhatifforecastsModel.ListWhatIfForecastsHeaders,
    body: 'ListWhatIfForecastsRequest',
    response: {
      200: 'ListWhatIfForecastsResponse',
      480: 'InvalidNextTokenException',
      481: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of what-if forecasts created using the <a>CreateWhatIfForecast</a> operation. For each what-if forecast, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). You can retrieve the complete set of properties by using the what-if forecast ARN with the <a>DescribeWhatIfForecast</a> operation.',
      operationId: 'ListWhatIfForecasts',
    },
  })
