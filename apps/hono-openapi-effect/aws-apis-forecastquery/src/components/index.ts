import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const TimestampSchema = Schema.String.annotate({ identifier: 'Timestamp' })

export type Timestamp = Schema.Schema.Type<typeof TimestampSchema>

export const DoubleSchema = Schema.Number.annotate({ identifier: 'Double' })

export type Double = Schema.Schema.Type<typeof DoubleSchema>

export const DataPointSchema = Schema.Struct({
  Timestamp: Schema.optionalKey(
    (() => {
      const M0 = TimestampSchema
      const M1 = Schema.Unknown.annotate({ description: 'The timestamp of the specific forecast.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Value: Schema.optionalKey(
    (() => {
      const M0 = DoubleSchema
      const M1 = Schema.Unknown.annotate({ description: 'The forecast value.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({
    description: 'The forecast value for a specific date. Part of the <a>Forecast</a> object.',
  })
  .annotate({ identifier: 'DataPoint' })

export type DataPoint = Schema.Schema.Type<typeof DataPointSchema>

export const TimeSeriesSchema = Schema.Array(DataPointSchema).annotate({ identifier: 'TimeSeries' })

export type TimeSeries = Schema.Schema.Type<typeof TimeSeriesSchema>

export const PredictionsSchema = Schema.Record(Schema.String, TimeSeriesSchema).annotate({
  identifier: 'Predictions',
})

export type Predictions = Schema.Schema.Type<typeof PredictionsSchema>

export const ForecastSchema = Schema.Struct({
  Predictions: Schema.optionalKey(
    (() => {
      const M0 = PredictionsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The forecast.</p> <p>The <i>string</i> of the string-to-array map is one of the following values:</p> <ul> <li> <p>p10</p> </li> <li> <p>p50</p> </li> <li> <p>p90</p> </li> </ul> <p>The default setting is <code>["0.1", "0.5", "0.9"]</code>. Use the optional <code>ForecastTypes</code> parameter of the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateForecast.html">CreateForecast</a> operation to change the values. The values will vary depending on how this is set, with a minimum of <code>1</code> and a maximum of <code>5.</code> </p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({
    description:
      'Provides information about a forecast. Returned as part of the <a>QueryForecast</a> response.',
  })
  .annotate({ identifier: 'Forecast' })

export type Forecast = Schema.Schema.Type<typeof ForecastSchema>

export const QueryForecastResponseSchema = Schema.Struct({
  Forecast: Schema.optionalKey(
    (() => {
      const M0 = ForecastSchema
      const M1 = Schema.Unknown.annotate({ description: 'The forecast.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'QueryForecastResponse' })

export type QueryForecastResponse = Schema.Schema.Type<typeof QueryForecastResponseSchema>

export const ArnSchema = Schema.String.check(
  Schema.isPattern(/arn:([a-z\d-]+):forecast:.*:.*:.+/),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ identifier: 'Arn' })

export type Arn = Schema.Schema.Type<typeof ArnSchema>

export const DateTimeSchema = Schema.String.annotate({ identifier: 'DateTime' })

export type DateTime = Schema.Schema.Type<typeof DateTimeSchema>

export const AttributeValueSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ identifier: 'AttributeValue' })

export type AttributeValue = Schema.Schema.Type<typeof AttributeValueSchema>

export const FiltersSchema = Schema.Record(Schema.String, AttributeValueSchema).annotate({
  identifier: 'Filters',
})

export type Filters = Schema.Schema.Type<typeof FiltersSchema>

export const NextTokenSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 3000, {
    expected: 'a string of at most 3000 characters',
  }),
).annotate({ identifier: 'NextToken' })

export type NextToken = Schema.Schema.Type<typeof NextTokenSchema>

export const QueryForecastRequestSchema = Schema.Struct({
  ForecastArn: (() => {
    const M0 = ArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the forecast to query.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  StartDate: Schema.optionalKey(
    (() => {
      const M0 = DateTimeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The start date for the forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T08:00:00.",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  EndDate: Schema.optionalKey(
    (() => {
      const M0 = DateTimeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The end date for the forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T20:00:00. ",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Filters: (() => {
    const M0 = FiltersSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p>The filtering criteria to apply when retrieving the forecast. For example, to get the forecast for <code>client_21</code> in the electricity usage dataset, specify the following:</p> <p> <code>{"item_id" : "client_21"}</code> </p> <p>To get the full forecast, use the <a href="https://docs.aws.amazon.com/en_us/forecast/latest/dg/API_CreateForecastExportJob.html">CreateForecastExportJob</a> operation.</p>',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'QueryForecastRequest' })

export type QueryForecastRequest = Schema.Schema.Type<typeof QueryForecastRequestSchema>

export const ResourceNotFoundExceptionSchema = Schema.Unknown.annotate({
  identifier: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = Schema.Schema.Type<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = Schema.Unknown.annotate({
  identifier: 'ResourceInUseException',
})

export type ResourceInUseException = Schema.Schema.Type<typeof ResourceInUseExceptionSchema>

export const InvalidInputExceptionSchema = Schema.Unknown.annotate({
  identifier: 'InvalidInputException',
})

export type InvalidInputException = Schema.Schema.Type<typeof InvalidInputExceptionSchema>

export const LimitExceededExceptionSchema = Schema.Unknown.annotate({
  identifier: 'LimitExceededException',
})

export type LimitExceededException = Schema.Schema.Type<typeof LimitExceededExceptionSchema>

export const InvalidNextTokenExceptionSchema = Schema.Unknown.annotate({
  identifier: 'InvalidNextTokenException',
})

export type InvalidNextTokenException = Schema.Schema.Type<typeof InvalidNextTokenExceptionSchema>

export const QueryWhatIfForecastResponseSchema = Schema.Struct({
  Forecast: Schema.optionalKey(ForecastSchema),
}).annotate({ identifier: 'QueryWhatIfForecastResponse' })

export type QueryWhatIfForecastResponse = Schema.Schema.Type<
  typeof QueryWhatIfForecastResponseSchema
>

export const LongArnSchema = Schema.String.check(
  Schema.isPattern(/arn:([a-z\d-]+):forecast:.*:.*:.+/),
  Schema.makeFilter((input) => [...input].length <= 300, {
    expected: 'a string of at most 300 characters',
  }),
).annotate({ identifier: 'LongArn' })

export type LongArn = Schema.Schema.Type<typeof LongArnSchema>

export const QueryWhatIfForecastRequestSchema = Schema.Struct({
  WhatIfForecastArn: (() => {
    const M0 = LongArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the what-if forecast to query.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  StartDate: Schema.optionalKey(
    (() => {
      const M0 = DateTimeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The start date for the what-if forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T08:00:00.",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  EndDate: Schema.optionalKey(
    (() => {
      const M0 = DateTimeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The end date for the what-if forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T20:00:00. ",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Filters: (() => {
    const M0 = FiltersSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p>The filtering criteria to apply when retrieving the forecast. For example, to get the forecast for <code>client_21</code> in the electricity usage dataset, specify the following:</p> <p> <code>{"item_id" : "client_21"}</code> </p> <p>To get the full what-if forecast, use the <a href="https://docs.aws.amazon.com/en_us/forecast/latest/dg/API_CreateWhatIfForecastExport.html">CreateForecastExportJob</a> operation.</p>',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'QueryWhatIfForecastRequest' })

export type QueryWhatIfForecastRequest = Schema.Schema.Type<typeof QueryWhatIfForecastRequestSchema>

export const AttributeNameSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9\_\-]+$/),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ identifier: 'AttributeName' })

export type AttributeName = Schema.Schema.Type<typeof AttributeNameSchema>

export const StatisticSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 4, {
    expected: 'a string of at most 4 characters',
  }),
).annotate({ identifier: 'Statistic' })

export type Statistic = Schema.Schema.Type<typeof StatisticSchema>

export const XAmzContentSha256ParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzDateParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzAlgorithmParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzCredentialParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSecurityTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSignatureParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSignedHeadersParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
