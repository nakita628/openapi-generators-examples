import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const TimestampSchema = v.pipe(v.string(), v.metadata({ ref: 'Timestamp' }))

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const DoubleSchema = v.pipe(v.number(), v.metadata({ ref: 'Double' }))

export type Double = v.InferOutput<typeof DoubleSchema>

export const DataPointSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Timestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The timestamp of the specific forecast.')),
        ]),
        Value: v.intersect([DoubleSchema, v.pipe(v.any(), v.description('The forecast value.'))]),
      }),
    ),
    v.description('The forecast value for a specific date. Part of the <a>Forecast</a> object.'),
  ),
  v.metadata({ ref: 'DataPoint' }),
)

export type DataPoint = v.InferOutput<typeof DataPointSchema>

export const TimeSeriesSchema = v.pipe(v.array(DataPointSchema), v.metadata({ ref: 'TimeSeries' }))

export type TimeSeries = v.InferOutput<typeof TimeSeriesSchema>

export const PredictionsSchema = v.pipe(
  v.record(v.string(), TimeSeriesSchema),
  v.metadata({ ref: 'Predictions' }),
)

export type Predictions = v.InferOutput<typeof PredictionsSchema>

export const ForecastSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Predictions: v.intersect([
          PredictionsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The forecast.</p> <p>The <i>string</i> of the string-to-array map is one of the following values:</p> <ul> <li> <p>p10</p> </li> <li> <p>p50</p> </li> <li> <p>p90</p> </li> </ul> <p>The default setting is <code>["0.1", "0.5", "0.9"]</code>. Use the optional <code>ForecastTypes</code> parameter of the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateForecast.html">CreateForecast</a> operation to change the values. The values will vary depending on how this is set, with a minimum of <code>1</code> and a maximum of <code>5.</code> </p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides information about a forecast. Returned as part of the <a>QueryForecast</a> response.',
    ),
  ),
  v.metadata({ ref: 'Forecast' }),
)

export type Forecast = v.InferOutput<typeof ForecastSchema>

export const QueryForecastResponseSchema = v.pipe(
  v.partial(
    v.object({
      Forecast: v.intersect([ForecastSchema, v.pipe(v.any(), v.description('The forecast.'))]),
    }),
  ),
  v.metadata({ ref: 'QueryForecastResponse' }),
)

export type QueryForecastResponse = v.InferOutput<typeof QueryForecastResponseSchema>

export const ArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):forecast:.*:.*:.+/), v.maxCodePoints(256)),
  v.metadata({ ref: 'Arn' }),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const DateTimeSchema = v.pipe(v.string(), v.metadata({ ref: 'DateTime' }))

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const AttributeValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'AttributeValue' }),
)

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const FiltersSchema = v.pipe(
  v.record(v.string(), AttributeValueSchema),
  v.metadata({ ref: 'Filters' }),
)

export type Filters = v.InferOutput<typeof FiltersSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3000)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const QueryForecastRequestSchema = v.pipe(
  v.object({
    ForecastArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the forecast to query.')),
    ]),
    StartDate: v.optional(
      v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The start date for the forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T08:00:00.",
          ),
        ),
      ]),
    ),
    EndDate: v.optional(
      v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The end date for the forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T20:00:00. ",
          ),
        ),
      ]),
    ),
    Filters: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The filtering criteria to apply when retrieving the forecast. For example, to get the forecast for <code>client_21</code> in the electricity usage dataset, specify the following:</p> <p> <code>{"item_id" : "client_21"}</code> </p> <p>To get the full forecast, use the <a href="https://docs.aws.amazon.com/en_us/forecast/latest/dg/API_CreateForecastExportJob.html">CreateForecastExportJob</a> operation.</p>',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'QueryForecastRequest' }),
)

export type QueryForecastRequest = v.InferOutput<typeof QueryForecastRequestSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceInUseException' }),
)

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const InvalidInputExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidInputException' }),
)

export type InvalidInputException = v.InferOutput<typeof InvalidInputExceptionSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const InvalidNextTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidNextTokenException' }),
)

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const QueryWhatIfForecastResponseSchema = v.pipe(
  v.partial(v.object({ Forecast: ForecastSchema })),
  v.metadata({ ref: 'QueryWhatIfForecastResponse' }),
)

export type QueryWhatIfForecastResponse = v.InferOutput<typeof QueryWhatIfForecastResponseSchema>

export const LongArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):forecast:.*:.*:.+/), v.maxCodePoints(300)),
  v.metadata({ ref: 'LongArn' }),
)

export type LongArn = v.InferOutput<typeof LongArnSchema>

export const QueryWhatIfForecastRequestSchema = v.pipe(
  v.object({
    WhatIfForecastArn: v.intersect([
      LongArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the what-if forecast to query.'),
      ),
    ]),
    StartDate: v.optional(
      v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The start date for the what-if forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T08:00:00.",
          ),
        ),
      ]),
    ),
    EndDate: v.optional(
      v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The end date for the what-if forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T20:00:00. ",
          ),
        ),
      ]),
    ),
    Filters: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The filtering criteria to apply when retrieving the forecast. For example, to get the forecast for <code>client_21</code> in the electricity usage dataset, specify the following:</p> <p> <code>{"item_id" : "client_21"}</code> </p> <p>To get the full what-if forecast, use the <a href="https://docs.aws.amazon.com/en_us/forecast/latest/dg/API_CreateWhatIfForecastExport.html">CreateForecastExportJob</a> operation.</p>',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'QueryWhatIfForecastRequest' }),
)

export type QueryWhatIfForecastRequest = v.InferOutput<typeof QueryWhatIfForecastRequestSchema>

export const AttributeNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\_\-]+$/), v.maxCodePoints(256)),
  v.metadata({ ref: 'AttributeName' }),
)

export type AttributeName = v.InferOutput<typeof AttributeNameSchema>

export const StatisticSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(4)),
  v.metadata({ ref: 'Statistic' }),
)

export type Statistic = v.InferOutput<typeof StatisticSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
