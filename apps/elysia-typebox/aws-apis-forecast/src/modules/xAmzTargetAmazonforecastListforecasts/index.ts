import { Elysia } from 'elysia'
import {
  ArnSchema,
  BooleanSchema,
  ErrorMessageSchema,
  FilterSchema,
  FilterConditionStringSchema,
  FiltersSchema,
  ForecastSummarySchema,
  ForecastsSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListForecastsRequestSchema,
  ListForecastsResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  StatusSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastListforecastsModel } from './model'

export const xAmzTargetAmazonforecastListforecasts = new Elysia()
  .model({
    Arn: ArnSchema,
    Boolean: BooleanSchema,
    ErrorMessage: ErrorMessageSchema,
    Filter: FilterSchema,
    FilterConditionString: FilterConditionStringSchema,
    Filters: FiltersSchema,
    ForecastSummary: ForecastSummarySchema,
    Forecasts: ForecastsSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListForecastsRequest: ListForecastsRequestSchema,
    ListForecastsResponse: ListForecastsResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Status: StatusSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.ListForecasts', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonforecastListforecastsModel.ListForecastsQuery,
    headers: XAmzTargetAmazonforecastListforecastsModel.ListForecastsHeaders,
    body: 'ListForecastsRequest',
    response: {
      200: 'ListForecastsResponse',
      480: 'InvalidNextTokenException',
      481: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of forecasts created using the <a>CreateForecast</a> operation. For each forecast, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). To retrieve the complete set of properties, specify the ARN with the <a>DescribeForecast</a> operation. You can filter the list using an array of <a>Filter</a> objects.',
      operationId: 'ListForecasts',
    },
  })
