import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DimensionSchema,
  MetricNameSchema,
  InternalServiceFaultSchema,
  InvalidParameterValueExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  TimestampSchema,
  StandardUnitSchema,
} from '../components'

export const actionPutMetricDataHandler = new Hono()
  .get(
    '/#Action=PutMetricData',
    describeRoute({
      operationId: 'GET_PutMetricData',
      description:
        '<p>Publishes metric data points to Amazon CloudWatch. CloudWatch associates the data points with the specified metric. If the specified metric does not exist, CloudWatch creates the metric. When CloudWatch creates a metric, it can take up to fifteen minutes for the metric to appear in calls to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.</p> <p>You can publish either individual data points in the <code>Value</code> field, or arrays of values and the number of times each value occurred during the period by using the <code>Values</code> and <code>Counts</code> fields in the <code>MetricDatum</code> structure. Using the <code>Values</code> and <code>Counts</code> method enables you to publish up to 150 values per metric with one <code>PutMetricData</code> request, and supports retrieving percentile statistics on this data.</p> <p>Each <code>PutMetricData</code> request is limited to 1 MB in size for HTTP POST requests. You can send a payload compressed by gzip. Each request is also limited to no more than 1000 different metrics.</p> <p>Although the <code>Value</code> parameter accepts numbers of type <code>Double</code>, CloudWatch rejects values that are either too small or too large. Values must be in the range of -2^360 to 2^360. In addition, special values (for example, NaN, +Infinity, -Infinity) are not supported.</p> <p>You can use up to 30 dimensions per metric to further clarify what data the metric collects. Each dimension consists of a Name and Value pair. For more information about specifying dimensions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html">Publishing Metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>You specify the time stamp to be associated with each data point. You can specify time stamps that are as much as two weeks before the current date, and as much as 2 hours after the current day and time.</p> <p>Data points with time stamps from 24 hours ago or longer can take at least 48 hours to become available for <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricData.html">GetMetricData</a> or <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricStatistics.html">GetMetricStatistics</a> from the time they are submitted. Data points with time stamps between 3 and 24 hours ago can take as much as 2 hours to become available for for <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricData.html">GetMetricData</a> or <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricStatistics.html">GetMetricStatistics</a>.</p> <p>CloudWatch needs raw data points to calculate percentile statistics. If you publish data using a statistic set instead, you can only retrieve percentile statistics for this data if one of the following conditions is true:</p> <ul> <li> <p>The <code>SampleCount</code> value of the statistic set is 1 and <code>Min</code>, <code>Max</code>, and <code>Sum</code> are all equal.</p> </li> <li> <p>The <code>Min</code> and <code>Max</code> are equal, and <code>Sum</code> is equal to <code>Min</code> multiplied by <code>SampleCount</code>.</p> </li> </ul>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'MissingRequiredParameterException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidParameterCombinationExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'InternalServiceFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InternalServiceFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Namespace: Schema.String.check(
            Schema.isPattern(/[^:].*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          MetricData: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  MetricName: (() => {
                    const M0 = MetricNameSchema
                    const M1 = Schema.Unknown.annotate({ description: 'The name of the metric.' })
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  Dimensions: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(DimensionSchema).check(Schema.isMaxLength(30))),
                    ).check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description: 'The dimensions associated with the metric. ',
                          }),
                        )(input),
                      ),
                    ),
                  ),
                  Timestamp: Schema.optionalKey(
                    (() => {
                      const M0 = TimestampSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The time the metric data was received, expressed as the number of milliseconds since Jan 1, 1970 00:00:00 UTC.',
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
                                  (value) =>
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                    Schema.String.check(
                      Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description:
                                '<p>The value for the metric.</p> <p>Although the parameter accepts numbers of type Double, CloudWatch rejects values that are either too small or too large. Values must be in the range of -2^360 to 2^360. In addition, special values (for example, NaN, +Infinity, -Infinity) are not supported.</p>',
                            }),
                          )(input),
                        ),
                      ),
                  ),
                  StatisticValues: Schema.optionalKey(
                    Schema.Struct({
                      SampleCount: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(
                          Schema.makeFilter((input) =>
                            Schema.is(
                              Schema.Unknown.annotate({
                                description: 'The number of samples used for the statistic set.',
                              }),
                            )(input),
                          ),
                        ),
                      Sum: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(
                          Schema.makeFilter((input) =>
                            Schema.is(
                              Schema.Unknown.annotate({
                                description: 'The sum of values for the sample set.',
                              }),
                            )(input),
                          ),
                        ),
                      Minimum: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(
                          Schema.makeFilter((input) =>
                            Schema.is(
                              Schema.Unknown.annotate({
                                description: 'The minimum value of the sample set.',
                              }),
                            )(input),
                          ),
                        ),
                      Maximum: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(
                          Schema.makeFilter((input) =>
                            Schema.is(
                              Schema.Unknown.annotate({
                                description: 'The maximum value of the sample set.',
                              }),
                            )(input),
                          ),
                        ),
                    })
                      .annotate({
                        description:
                          'Represents a set of statistics that describes a specific metric. ',
                      })
                      .check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description: 'The statistical values for the metric.',
                            }),
                          )(input),
                        ),
                      ),
                  ),
                  Values: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                      ),
                    ).check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              '<p>Array of numbers representing the values for the metric during the period. Each unique value is listed just once in this array, and the corresponding number in the <code>Counts</code> array specifies the number of times that value occurred during the period. You can include up to 150 unique values in each <code>PutMetricData</code> action that specifies a <code>Values</code> array.</p> <p>Although the <code>Values</code> array accepts numbers of type <code>Double</code>, CloudWatch rejects values that are either too small or too large. Values must be in the range of -2^360 to 2^360. In addition, special values (for example, NaN, +Infinity, -Infinity) are not supported.</p>',
                          }),
                        )(input),
                      ),
                    ),
                  ),
                  Counts: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                      ),
                    ).check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              '<p>Array of numbers that is used along with the <code>Values</code> array. Each number in the <code>Count</code> array is the number of times the corresponding value in the <code>Values</code> array occurred during the period. </p> <p>If you omit the <code>Counts</code> array, the default of 1 is used as the value for each count. If you include a <code>Counts</code> array, it must include the same amount of values as the <code>Values</code> array.</p>',
                          }),
                        )(input),
                      ),
                    ),
                  ),
                  Unit: Schema.optionalKey(
                    (() => {
                      const M0 = StandardUnitSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          '<p>When you are using a <code>Put</code> operation, this defines what unit you want to use when storing the metric.</p> <p>In a <code>Get</code> operation, this displays the unit that is used for the metric.</p>',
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
                                  (value) =>
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                  StorageResolution: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                      .check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description:
                                '<p>Valid values are 1 and 60. Setting this to 1 specifies this metric as a high-resolution metric, so that CloudWatch stores the metric with sub-minute resolution down to one second. Setting this to 60 specifies this metric as a regular-resolution metric, which CloudWatch stores at 1-minute resolution. Currently, high resolution is available only for custom metrics. For more information about high-resolution metrics, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html#high-resolution-metrics">High-Resolution Metrics</a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>This field is optional, if you do not specify it the default of 60 is used.</p>',
                            }),
                          )(input),
                        ),
                      ),
                  ),
                }).annotate({
                  description:
                    'Encapsulates the information sent to either create a metric or add new values to be aggregated into an existing metric.',
                }),
              ),
            ),
          ),
          Action: Schema.Literal('PutMetricData'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=PutMetricData',
    describeRoute({
      operationId: 'POST_PutMetricData',
      description:
        '<p>Publishes metric data points to Amazon CloudWatch. CloudWatch associates the data points with the specified metric. If the specified metric does not exist, CloudWatch creates the metric. When CloudWatch creates a metric, it can take up to fifteen minutes for the metric to appear in calls to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.</p> <p>You can publish either individual data points in the <code>Value</code> field, or arrays of values and the number of times each value occurred during the period by using the <code>Values</code> and <code>Counts</code> fields in the <code>MetricDatum</code> structure. Using the <code>Values</code> and <code>Counts</code> method enables you to publish up to 150 values per metric with one <code>PutMetricData</code> request, and supports retrieving percentile statistics on this data.</p> <p>Each <code>PutMetricData</code> request is limited to 1 MB in size for HTTP POST requests. You can send a payload compressed by gzip. Each request is also limited to no more than 1000 different metrics.</p> <p>Although the <code>Value</code> parameter accepts numbers of type <code>Double</code>, CloudWatch rejects values that are either too small or too large. Values must be in the range of -2^360 to 2^360. In addition, special values (for example, NaN, +Infinity, -Infinity) are not supported.</p> <p>You can use up to 30 dimensions per metric to further clarify what data the metric collects. Each dimension consists of a Name and Value pair. For more information about specifying dimensions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html">Publishing Metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>You specify the time stamp to be associated with each data point. You can specify time stamps that are as much as two weeks before the current date, and as much as 2 hours after the current day and time.</p> <p>Data points with time stamps from 24 hours ago or longer can take at least 48 hours to become available for <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricData.html">GetMetricData</a> or <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricStatistics.html">GetMetricStatistics</a> from the time they are submitted. Data points with time stamps between 3 and 24 hours ago can take as much as 2 hours to become available for for <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricData.html">GetMetricData</a> or <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricStatistics.html">GetMetricStatistics</a>.</p> <p>CloudWatch needs raw data points to calculate percentile statistics. If you publish data using a statistic set instead, you can only retrieve percentile statistics for this data if one of the following conditions is true:</p> <ul> <li> <p>The <code>SampleCount</code> value of the statistic set is 1 and <code>Min</code>, <code>Max</code>, and <code>Sum</code> are all equal.</p> </li> <li> <p>The <code>Min</code> and <code>Max</code> are equal, and <code>Sum</code> is equal to <code>Min</code> multiplied by <code>SampleCount</code>.</p> </li> </ul>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'MissingRequiredParameterException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidParameterCombinationExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'InternalServiceFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InternalServiceFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('PutMetricData'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
