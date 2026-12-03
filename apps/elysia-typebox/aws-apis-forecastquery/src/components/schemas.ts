import { t } from 'elysia'

export const TimestampSchema = t.String()

export const DoubleSchema = t.Number({ format: 'double' })

export const DataPointSchema = t.Object(
  {
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'The forecast value for a specific date. Part of the <a>Forecast</a> object.' },
)

export const TimeSeriesSchema = t.Array(DataPointSchema)

export const PredictionsSchema = t.Record(t.String(), TimeSeriesSchema)

export const ForecastSchema = t.Object(
  { Predictions: t.Optional(t.Intersect([PredictionsSchema, t.Unknown()])) },
  {
    description:
      'Provides information about a forecast. Returned as part of the <a>QueryForecast</a> response.',
  },
)

export const QueryForecastResponseSchema = t.Object({
  Forecast: t.Optional(t.Intersect([ForecastSchema, t.Unknown()])),
})

export const ArnSchema = t.String({ pattern: 'arn:([a-z\\d-]+):forecast:.*:.*:.+', maxLength: 256 })

export const DateTimeSchema = t.String()

export const AttributeValueSchema = t.String({ maxLength: 256 })

export const FiltersSchema = t.Record(t.String(), AttributeValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const NextTokenSchema = t.String({ minLength: 1, maxLength: 3000 })

export const QueryForecastRequestSchema = t.Object(
  {
    ForecastArn: t.Intersect([ArnSchema, t.Unknown()]),
    StartDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    EndDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Filters: t.Intersect([FiltersSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'QueryForecastRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ResourceInUseExceptionSchema = t.Unknown()

export const InvalidInputExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const QueryWhatIfForecastResponseSchema = t.Object({ Forecast: t.Optional(ForecastSchema) })

export const LongArnSchema = t.String({
  pattern: 'arn:([a-z\\d-]+):forecast:.*:.*:.+',
  maxLength: 300,
})

export const QueryWhatIfForecastRequestSchema = t.Object(
  {
    WhatIfForecastArn: t.Intersect([LongArnSchema, t.Unknown()]),
    StartDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    EndDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Filters: t.Intersect([FiltersSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'QueryWhatIfForecastRequest' },
)

export const AttributeNameSchema = t.String({ pattern: '^[a-zA-Z0-9\\_\\-]+$', maxLength: 256 })

export const StatisticSchema = t.String({ maxLength: 4 })
