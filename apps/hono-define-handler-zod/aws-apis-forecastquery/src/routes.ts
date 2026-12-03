import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const TimestampSchema = z.string()

export type Timestamp = z.infer<typeof TimestampSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const DataPointSchema = z
  .object({
    Timestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp of the specific forecast.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(DoubleSchema, z.any().meta({ description: 'The forecast value.' }))
      .exactOptional(),
  })
  .meta({
    description: 'The forecast value for a specific date. Part of the <a>Forecast</a> object.',
  })

export type DataPoint = z.infer<typeof DataPointSchema>

export const TimeSeriesSchema = z.array(DataPointSchema)

export type TimeSeries = z.infer<typeof TimeSeriesSchema>

export const PredictionsSchema = z.record(z.string(), TimeSeriesSchema)

export type Predictions = z.infer<typeof PredictionsSchema>

export const ForecastSchema = z
  .object({
    Predictions: z
      .intersection(
        PredictionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The forecast.</p> <p>The <i>string</i> of the string-to-array map is one of the following values:</p> <ul> <li> <p>p10</p> </li> <li> <p>p50</p> </li> <li> <p>p90</p> </li> </ul> <p>The default setting is <code>["0.1", "0.5", "0.9"]</code>. Use the optional <code>ForecastTypes</code> parameter of the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateForecast.html">CreateForecast</a> operation to change the values. The values will vary depending on how this is set, with a minimum of <code>1</code> and a maximum of <code>5.</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about a forecast. Returned as part of the <a>QueryForecast</a> response.',
  })

export type Forecast = z.infer<typeof ForecastSchema>

export const QueryForecastResponseSchema = z.object({
  Forecast: z
    .intersection(ForecastSchema, z.any().meta({ description: 'The forecast.' }))
    .exactOptional(),
})

export type QueryForecastResponse = z.infer<typeof QueryForecastResponseSchema>

export const ArnSchema = z
  .string()
  .regex(/arn:([a-z\d-]+):forecast:.*:.*:.+/)
  .max(256)

export type Arn = z.infer<typeof ArnSchema>

export const DateTimeSchema = z.string()

export type DateTime = z.infer<typeof DateTimeSchema>

export const AttributeValueSchema = z.string().max(256)

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const FiltersSchema = z.record(z.string(), AttributeValueSchema)

export type Filters = z.infer<typeof FiltersSchema>

export const NextTokenSchema = z.string().min(1).max(3000)

export type NextToken = z.infer<typeof NextTokenSchema>

export const QueryForecastRequestSchema = z.object({
  ForecastArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the forecast to query.' }),
  ),
  StartDate: z
    .intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            "The start date for the forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T08:00:00.",
        }),
    )
    .exactOptional(),
  EndDate: z
    .intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            "The end date for the forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T20:00:00. ",
        }),
    )
    .exactOptional(),
  Filters: z.intersection(
    FiltersSchema,
    z
      .any()
      .meta({
        description:
          '<p>The filtering criteria to apply when retrieving the forecast. For example, to get the forecast for <code>client_21</code> in the electricity usage dataset, specify the following:</p> <p> <code>{"item_id" : "client_21"}</code> </p> <p>To get the full forecast, use the <a href="https://docs.aws.amazon.com/en_us/forecast/latest/dg/API_CreateForecastExportJob.html">CreateForecastExportJob</a> operation.</p>',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
    )
    .exactOptional(),
})

export type QueryForecastRequest = z.infer<typeof QueryForecastRequestSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const InvalidInputExceptionSchema = z.any()

export type InvalidInputException = z.infer<typeof InvalidInputExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const QueryWhatIfForecastResponseSchema = z.object({
  Forecast: ForecastSchema.exactOptional(),
})

export type QueryWhatIfForecastResponse = z.infer<typeof QueryWhatIfForecastResponseSchema>

export const LongArnSchema = z
  .string()
  .regex(/arn:([a-z\d-]+):forecast:.*:.*:.+/)
  .max(300)

export type LongArn = z.infer<typeof LongArnSchema>

export const QueryWhatIfForecastRequestSchema = z.object({
  WhatIfForecastArn: z.intersection(
    LongArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the what-if forecast to query.' }),
  ),
  StartDate: z
    .intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            "The start date for the what-if forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T08:00:00.",
        }),
    )
    .exactOptional(),
  EndDate: z
    .intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            "The end date for the what-if forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T20:00:00. ",
        }),
    )
    .exactOptional(),
  Filters: z.intersection(
    FiltersSchema,
    z
      .any()
      .meta({
        description:
          '<p>The filtering criteria to apply when retrieving the forecast. For example, to get the forecast for <code>client_21</code> in the electricity usage dataset, specify the following:</p> <p> <code>{"item_id" : "client_21"}</code> </p> <p>To get the full what-if forecast, use the <a href="https://docs.aws.amazon.com/en_us/forecast/latest/dg/API_CreateWhatIfForecastExport.html">CreateForecastExportJob</a> operation.</p>',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
    )
    .exactOptional(),
})

export type QueryWhatIfForecastRequest = z.infer<typeof QueryWhatIfForecastRequestSchema>

export const AttributeNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\_\-]+$/)
  .max(256)

export type AttributeName = z.infer<typeof AttributeNameSchema>

export const StatisticSchema = z.string().max(4)

export type Statistic = z.infer<typeof StatisticSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAmazonForecastRuntimeQueryForecastHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecastRuntime.QueryForecast'),
  }),
  json: QueryForecastRequestSchema,
  response: QueryForecastResponseSchema,
})

export const postXAmzTargetAmazonForecastRuntimeQueryWhatIfForecastHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecastRuntime.QueryWhatIfForecast'),
  }),
  json: QueryWhatIfForecastRequestSchema,
  response: QueryWhatIfForecastResponseSchema,
})
