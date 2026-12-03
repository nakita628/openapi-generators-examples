import { Type, type Static } from 'typebox'

export const TimestampSchema = Type.String()

export type Timestamp = Static<typeof TimestampSchema>

export const DoubleSchema = Type.Number()

export type Double = Static<typeof DoubleSchema>

export const DataPointSchema = Type.Object(
  {
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of the specific forecast.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([DoubleSchema, Type.Any({ description: 'The forecast value.' })]),
    ),
  },
  { description: 'The forecast value for a specific date. Part of the <a>Forecast</a> object.' },
)

export type DataPoint = Static<typeof DataPointSchema>

export const TimeSeriesSchema = Type.Array(DataPointSchema)

export type TimeSeries = Static<typeof TimeSeriesSchema>

export const PredictionsSchema = Type.Record(Type.String(), TimeSeriesSchema)

export type Predictions = Static<typeof PredictionsSchema>

export const ForecastSchema = Type.Object(
  {
    Predictions: Type.Optional(
      Type.Intersect([
        PredictionsSchema,
        Type.Any({
          description:
            '<p>The forecast.</p> <p>The <i>string</i> of the string-to-array map is one of the following values:</p> <ul> <li> <p>p10</p> </li> <li> <p>p50</p> </li> <li> <p>p90</p> </li> </ul> <p>The default setting is <code>["0.1", "0.5", "0.9"]</code>. Use the optional <code>ForecastTypes</code> parameter of the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateForecast.html">CreateForecast</a> operation to change the values. The values will vary depending on how this is set, with a minimum of <code>1</code> and a maximum of <code>5.</code> </p>',
        }),
      ]),
    ),
  },
  {
    description:
      'Provides information about a forecast. Returned as part of the <a>QueryForecast</a> response.',
  },
)

export type Forecast = Static<typeof ForecastSchema>

export const QueryForecastResponseSchema = Type.Object({
  Forecast: Type.Optional(
    Type.Intersect([ForecastSchema, Type.Any({ description: 'The forecast.' })]),
  ),
})

export type QueryForecastResponse = Static<typeof QueryForecastResponseSchema>

export const ArnSchema = Type.String({
  pattern: 'arn:([a-z\\d-]+):forecast:.*:.*:.+',
  maxLength: 256,
})

export type Arn = Static<typeof ArnSchema>

export const DateTimeSchema = Type.String()

export type DateTime = Static<typeof DateTimeSchema>

export const AttributeValueSchema = Type.String({ maxLength: 256 })

export type AttributeValue = Static<typeof AttributeValueSchema>

export const FiltersSchema = Type.Record(Type.String(), AttributeValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export type Filters = Static<typeof FiltersSchema>

export const NextTokenSchema = Type.String({ minLength: 1, maxLength: 3000 })

export type NextToken = Static<typeof NextTokenSchema>

export const QueryForecastRequestSchema = Type.Object({
  ForecastArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the forecast to query.' }),
  ]),
  StartDate: Type.Optional(
    Type.Intersect([
      DateTimeSchema,
      Type.Any({
        description:
          "The start date for the forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T08:00:00.",
      }),
    ]),
  ),
  EndDate: Type.Optional(
    Type.Intersect([
      DateTimeSchema,
      Type.Any({
        description:
          "The end date for the forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T20:00:00. ",
      }),
    ]),
  ),
  Filters: Type.Intersect([
    FiltersSchema,
    Type.Any({
      description:
        '<p>The filtering criteria to apply when retrieving the forecast. For example, to get the forecast for <code>client_21</code> in the electricity usage dataset, specify the following:</p> <p> <code>{"item_id" : "client_21"}</code> </p> <p>To get the full forecast, use the <a href="https://docs.aws.amazon.com/en_us/forecast/latest/dg/API_CreateForecastExportJob.html">CreateForecastExportJob</a> operation.</p>',
    }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
      }),
    ]),
  ),
})

export type QueryForecastRequest = Static<typeof QueryForecastRequestSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = Type.Any()

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const InvalidInputExceptionSchema = Type.Any()

export type InvalidInputException = Static<typeof InvalidInputExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any()

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const InvalidNextTokenExceptionSchema = Type.Any()

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const QueryWhatIfForecastResponseSchema = Type.Object({
  Forecast: Type.Optional(ForecastSchema),
})

export type QueryWhatIfForecastResponse = Static<typeof QueryWhatIfForecastResponseSchema>

export const LongArnSchema = Type.String({
  pattern: 'arn:([a-z\\d-]+):forecast:.*:.*:.+',
  maxLength: 300,
})

export type LongArn = Static<typeof LongArnSchema>

export const QueryWhatIfForecastRequestSchema = Type.Object({
  WhatIfForecastArn: Type.Intersect([
    LongArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the what-if forecast to query.' }),
  ]),
  StartDate: Type.Optional(
    Type.Intersect([
      DateTimeSchema,
      Type.Any({
        description:
          "The start date for the what-if forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T08:00:00.",
      }),
    ]),
  ),
  EndDate: Type.Optional(
    Type.Intersect([
      DateTimeSchema,
      Type.Any({
        description:
          "The end date for the what-if forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T20:00:00. ",
      }),
    ]),
  ),
  Filters: Type.Intersect([
    FiltersSchema,
    Type.Any({
      description:
        '<p>The filtering criteria to apply when retrieving the forecast. For example, to get the forecast for <code>client_21</code> in the electricity usage dataset, specify the following:</p> <p> <code>{"item_id" : "client_21"}</code> </p> <p>To get the full what-if forecast, use the <a href="https://docs.aws.amazon.com/en_us/forecast/latest/dg/API_CreateWhatIfForecastExport.html">CreateForecastExportJob</a> operation.</p>',
    }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
      }),
    ]),
  ),
})

export type QueryWhatIfForecastRequest = Static<typeof QueryWhatIfForecastRequestSchema>

export const AttributeNameSchema = Type.String({ pattern: '^[a-zA-Z0-9\\_\\-]+$', maxLength: 256 })

export type AttributeName = Static<typeof AttributeNameSchema>

export const StatisticSchema = Type.String({ maxLength: 4 })

export type Statistic = Static<typeof StatisticSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
