import { Elysia } from 'elysia'
import {
  AttributeValueSchema,
  DataPointSchema,
  DateTimeSchema,
  DoubleSchema,
  FiltersSchema,
  ForecastSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  LimitExceededExceptionSchema,
  LongArnSchema,
  NextTokenSchema,
  PredictionsSchema,
  QueryWhatIfForecastRequestSchema,
  QueryWhatIfForecastResponseSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TimeSeriesSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastruntimeQuerywhatifforecastModel } from './model'

export const xAmzTargetAmazonforecastruntimeQuerywhatifforecast = new Elysia()
  .model({
    AttributeValue: AttributeValueSchema,
    DataPoint: DataPointSchema,
    DateTime: DateTimeSchema,
    Double: DoubleSchema,
    Filters: FiltersSchema,
    Forecast: ForecastSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    LongArn: LongArnSchema,
    NextToken: NextTokenSchema,
    Predictions: PredictionsSchema,
    QueryWhatIfForecastRequest: QueryWhatIfForecastRequestSchema,
    QueryWhatIfForecastResponse: QueryWhatIfForecastResponseSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TimeSeries: TimeSeriesSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AmazonForecastRuntime.QueryWhatIfForecast', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonforecastruntimeQuerywhatifforecastModel.QueryWhatIfForecastHeaders,
    body: 'QueryWhatIfForecastRequest',
    response: {
      200: 'QueryWhatIfForecastResponse',
      480: 'ResourceNotFoundException',
      481: 'ResourceInUseException',
      482: 'InvalidInputException',
      483: 'LimitExceededException',
      484: 'InvalidNextTokenException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a what-if forecast.',
      operationId: 'QueryWhatIfForecast',
    },
  })
