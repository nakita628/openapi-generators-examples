import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const TimestampSchema = type('string').configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const DoubleSchema = type('number').configure({ ref: 'Double' })

export type Double = typeof DoubleSchema.infer

export const DataPointSchema = type({
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of the specific forecast.'),
  ),
  'Value?': type(DoubleSchema).and(type('unknown').describe('The forecast value.')),
})
  .describe('The forecast value for a specific date. Part of the <a>Forecast</a> object.')
  .configure({ ref: 'DataPoint' })

export type DataPoint = typeof DataPointSchema.infer

export const TimeSeriesSchema = type(DataPointSchema).array().configure({ ref: 'TimeSeries' })

export type TimeSeries = typeof TimeSeriesSchema.infer

export const PredictionsSchema = type({ '[string]': TimeSeriesSchema }).configure({
  ref: 'Predictions',
})

export type Predictions = typeof PredictionsSchema.infer

export const ForecastSchema = type({
  'Predictions?': type(PredictionsSchema).and(
    type('unknown').describe(
      '<p>The forecast.</p> <p>The <i>string</i> of the string-to-array map is one of the following values:</p> <ul> <li> <p>p10</p> </li> <li> <p>p50</p> </li> <li> <p>p90</p> </li> </ul> <p>The default setting is <code>["0.1", "0.5", "0.9"]</code>. Use the optional <code>ForecastTypes</code> parameter of the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateForecast.html">CreateForecast</a> operation to change the values. The values will vary depending on how this is set, with a minimum of <code>1</code> and a maximum of <code>5.</code> </p>',
    ),
  ),
})
  .describe(
    'Provides information about a forecast. Returned as part of the <a>QueryForecast</a> response.',
  )
  .configure({ ref: 'Forecast' })

export type Forecast = typeof ForecastSchema.infer

export const QueryForecastResponseSchema = type({
  'Forecast?': type(ForecastSchema).and(type('unknown').describe('The forecast.')),
}).configure({ ref: 'QueryForecastResponse' })

export type QueryForecastResponse = typeof QueryForecastResponseSchema.infer

export const ArnSchema = type('string')
  .and(/arn:([a-z\d-]+):forecast:.*:.*:.+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'Arn' })

export type Arn = typeof ArnSchema.infer

export const DateTimeSchema = type('string').configure({ ref: 'DateTime' })

export type DateTime = typeof DateTimeSchema.infer

export const AttributeValueSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'AttributeValue' })

export type AttributeValue = typeof AttributeValueSchema.infer

export const FiltersSchema = type({ '[string]': AttributeValueSchema }).configure({
  ref: 'Filters',
})

export type Filters = typeof FiltersSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
  .configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const QueryForecastRequestSchema = type({
  ForecastArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the forecast to query.'),
  ),
  'StartDate?': type(DateTimeSchema).and(
    type('unknown').describe(
      "The start date for the forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T08:00:00.",
    ),
  ),
  'EndDate?': type(DateTimeSchema).and(
    type('unknown').describe(
      "The end date for the forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T20:00:00. ",
    ),
  ),
  Filters: type(FiltersSchema).and(
    type('unknown').describe(
      '<p>The filtering criteria to apply when retrieving the forecast. For example, to get the forecast for <code>client_21</code> in the electricity usage dataset, specify the following:</p> <p> <code>{"item_id" : "client_21"}</code> </p> <p>To get the full forecast, use the <a href="https://docs.aws.amazon.com/en_us/forecast/latest/dg/API_CreateForecastExportJob.html">CreateForecastExportJob</a> operation.</p>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
    ),
  ),
}).configure({ ref: 'QueryForecastRequest' })

export type QueryForecastRequest = typeof QueryForecastRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ResourceInUseExceptionSchema = type('unknown').configure({
  ref: 'ResourceInUseException',
})

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const InvalidInputExceptionSchema = type('unknown').configure({
  ref: 'InvalidInputException',
})

export type InvalidInputException = typeof InvalidInputExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown').configure({
  ref: 'LimitExceededException',
})

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown').configure({
  ref: 'InvalidNextTokenException',
})

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const QueryWhatIfForecastResponseSchema = type({ 'Forecast?': ForecastSchema }).configure({
  ref: 'QueryWhatIfForecastResponse',
})

export type QueryWhatIfForecastResponse = typeof QueryWhatIfForecastResponseSchema.infer

export const LongArnSchema = type('string')
  .and(/arn:([a-z\d-]+):forecast:.*:.*:.+/)
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
  .configure({ ref: 'LongArn' })

export type LongArn = typeof LongArnSchema.infer

export const QueryWhatIfForecastRequestSchema = type({
  WhatIfForecastArn: type(LongArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the what-if forecast to query.'),
  ),
  'StartDate?': type(DateTimeSchema).and(
    type('unknown').describe(
      "The start date for the what-if forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T08:00:00.",
    ),
  ),
  'EndDate?': type(DateTimeSchema).and(
    type('unknown').describe(
      "The end date for the what-if forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T20:00:00. ",
    ),
  ),
  Filters: type(FiltersSchema).and(
    type('unknown').describe(
      '<p>The filtering criteria to apply when retrieving the forecast. For example, to get the forecast for <code>client_21</code> in the electricity usage dataset, specify the following:</p> <p> <code>{"item_id" : "client_21"}</code> </p> <p>To get the full what-if forecast, use the <a href="https://docs.aws.amazon.com/en_us/forecast/latest/dg/API_CreateWhatIfForecastExport.html">CreateForecastExportJob</a> operation.</p>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
    ),
  ),
}).configure({ ref: 'QueryWhatIfForecastRequest' })

export type QueryWhatIfForecastRequest = typeof QueryWhatIfForecastRequestSchema.infer

export const AttributeNameSchema = type('string')
  .and(/^[a-zA-Z0-9\_\-]+$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'AttributeName' })

export type AttributeName = typeof AttributeNameSchema.infer

export const StatisticSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
  .configure({ ref: 'Statistic' })

export type Statistic = typeof StatisticSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
