import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ResourceContentionFaultSchema,
  ServiceLinkedRoleFailureSchema,
  XmlStringMaxLen255Schema,
  LimitExceededFaultSchema,
  PolicyARNTypeSchema,
  PredefinedMetricSpecificationSchema,
  PredictiveScalingModeSchema,
  PredictiveScalingMaxCapacityBreachBehaviorSchema,
  XmlStringMaxLen1023Schema,
  XmlStringMaxLen2047Schema,
  MetricNameSchema,
  MetricNamespaceSchema,
  MetricStatisticSchema,
  MetricUnitSchema,
  XmlStringMetricLabelSchema,
  MetricDimensionSchema,
  XmlStringMetricStatSchema,
  PredictiveScalingPredefinedMetricPairSchema,
  PredictiveScalingPredefinedScalingMetricSchema,
  PredictiveScalingPredefinedLoadMetricSchema,
} from '../components'

export const actionPutScalingPolicyHandler = new Hono()
  .get(
    '/#Action=PutScalingPolicy',
    describeRoute({
      operationId: 'GET_PutScalingPolicy',
      description:
        '<p>Creates or updates a scaling policy for an Auto Scaling group. Scaling policies are used to scale an Auto Scaling group based on configurable metrics. If no policies are defined, the dynamic scaling and predictive scaling features are not used. </p> <p>For more information about using dynamic scaling, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html">Target tracking scaling policies</a> and <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html">Step and simple scaling policies</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>For more information about using predictive scaling, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-predictive-scaling.html">Predictive scaling for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>You can view the scaling policies for an Auto Scaling group using the <a>DescribePolicies</a> API call. If you are no longer using a scaling policy, you can delete it by calling the <a>DeletePolicy</a> API.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(PolicyARNTypeSchema)) },
          },
        },
        '480': {
          description: 'LimitExceededFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(LimitExceededFaultSchema)) },
          },
        },
        '481': {
          description: 'ResourceContentionFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceContentionFaultSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceLinkedRoleFailure',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceLinkedRoleFailureSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AutoScalingGroupName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          PolicyName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          PolicyType: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          AdjustmentType: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          MinAdjustmentStep: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({ jsonSchemaDeprecated: true }),
          ),
          MinAdjustmentMagnitude: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          ScalingAdjustment: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          Cooldown: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          MetricAggregationType: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ),
          ),
          StepAdjustments: Schema.optionalKey(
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
                  Schema.Struct({
                    MetricIntervalLowerBound: Schema.optionalKey(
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
                                  'The lower bound for the difference between the alarm threshold and the CloudWatch metric. If the metric value is above the breach threshold, the lower bound is inclusive (the metric must be greater than or equal to the threshold plus the lower bound). Otherwise, it is exclusive (the metric must be greater than the threshold plus the lower bound). A null value indicates negative infinity.',
                              }),
                            )(input),
                          ),
                        ),
                    ),
                    MetricIntervalUpperBound: Schema.optionalKey(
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
                                  '<p>The upper bound for the difference between the alarm threshold and the CloudWatch metric. If the metric value is above the breach threshold, the upper bound is exclusive (the metric must be less than the threshold plus the upper bound). Otherwise, it is inclusive (the metric must be less than or equal to the threshold plus the upper bound). A null value indicates positive infinity.</p> <p>The upper bound must be greater than the lower bound.</p>',
                              }),
                            )(input),
                          ),
                        ),
                    ),
                    ScalingAdjustment: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt())
                      .check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description:
                                'The amount by which to scale, based on the specified adjustment type. A positive value adds to the current capacity while a negative number removes from the current capacity. For exact capacity, you must specify a non-negative value.',
                            }),
                          )(input),
                        ),
                      ),
                  }).annotate({
                    description:
                      '<p>Describes information used to create a step adjustment for a step scaling policy.</p> <p>For the following examples, suppose that you have an alarm with a breach threshold of 50:</p> <ul> <li> <p>To trigger the adjustment when the metric is greater than or equal to 50 and less than 60, specify a lower bound of 0 and an upper bound of 10.</p> </li> <li> <p>To trigger the adjustment when the metric is greater than 40 and less than or equal to 50, specify a lower bound of -10 and an upper bound of 0.</p> </li> </ul> <p>There are a few rules for the step adjustments for your step policy:</p> <ul> <li> <p>The ranges of your step adjustments can\'t overlap or have a gap.</p> </li> <li> <p>At most, one step adjustment can have a null lower bound. If one step adjustment has a negative lower bound, then there must be a step adjustment with a null lower bound.</p> </li> <li> <p>At most, one step adjustment can have a null upper bound. If one step adjustment has a positive upper bound, then there must be a step adjustment with a null upper bound.</p> </li> <li> <p>The upper and lower bound can\'t be null in the same step adjustment.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html#as-scaling-steps">Step adjustments</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                  }),
                ),
              ),
            ),
          ),
          EstimatedInstanceWarmup: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          TargetTrackingConfiguration: Schema.optionalKey(
            Schema.Struct({
              PredefinedMetricSpecification: Schema.optionalKey(
                (() => {
                  const M0 = PredefinedMetricSpecificationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'A predefined metric. You must specify either a predefined metric or a customized metric.',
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
              CustomizedMetricSpecification: Schema.optionalKey(
                Schema.Struct({
                  MetricName: Schema.optionalKey(
                    (() => {
                      const M0 = MetricNameSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The name of the metric. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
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
                  Namespace: Schema.optionalKey(
                    (() => {
                      const M0 = MetricNamespaceSchema
                      const M1 = Schema.Unknown.annotate({
                        description: 'The namespace of the metric.',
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
                      Schema.decodeTo(Schema.Array(MetricDimensionSchema)),
                    ).check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              '<p>The dimensions of the metric.</p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                          }),
                        )(input),
                      ),
                    ),
                  ),
                  Statistic: Schema.optionalKey(
                    (() => {
                      const M0 = MetricStatisticSchema
                      const M1 = Schema.Unknown.annotate({
                        description: 'The statistic of the metric.',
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
                  Unit: Schema.optionalKey(
                    (() => {
                      const M0 = MetricUnitSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The unit of the metric. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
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
                  Metrics: Schema.optionalKey(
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
                          Schema.Struct({
                            Id: (() => {
                              const M0 = XmlStringMaxLen255Schema
                              const M1 = Schema.Unknown.annotate({
                                description:
                                  "A short name that identifies the object's results in the response. This name must be unique among all <code>TargetTrackingMetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                              })
                              const isAll = (
                                input: unknown,
                              ): input is typeof M0.Type & typeof M1.Type =>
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
                                          : Effect.fail(
                                              new SchemaIssue.InvalidValue(undefined, merged),
                                            )
                                      }),
                                    ),
                                  ),
                                  encode: SchemaGetter.passthrough({ strict: false }),
                                }),
                              )
                            })(),
                            Expression: Schema.optionalKey(
                              (() => {
                                const M0 = XmlStringMaxLen2047Schema
                                const M1 = Schema.Unknown.annotate({
                                  description:
                                    '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>TargetTrackingMetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                })
                                const isAll = (
                                  input: unknown,
                                ): input is typeof M0.Type & typeof M1.Type =>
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
                                            : Effect.fail(
                                                new SchemaIssue.InvalidValue(undefined, merged),
                                              )
                                        }),
                                      ),
                                    ),
                                    encode: SchemaGetter.passthrough({ strict: false }),
                                  }),
                                )
                              })(),
                            ),
                            MetricStat: Schema.optionalKey(
                              Schema.Struct({
                                Metric: Schema.Struct({
                                  Namespace: (() => {
                                    const M0 = MetricNamespaceSchema
                                    const M1 = Schema.Unknown.annotate({
                                      description:
                                        'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                    })
                                    const isAll = (
                                      input: unknown,
                                    ): input is typeof M0.Type & typeof M1.Type =>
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
                                                : Effect.fail(
                                                    new SchemaIssue.InvalidValue(undefined, merged),
                                                  )
                                            }),
                                          ),
                                        ),
                                        encode: SchemaGetter.passthrough({ strict: false }),
                                      }),
                                    )
                                  })(),
                                  MetricName: (() => {
                                    const M0 = MetricNameSchema
                                    const M1 = Schema.Unknown.annotate({
                                      description: 'The name of the metric.',
                                    })
                                    const isAll = (
                                      input: unknown,
                                    ): input is typeof M0.Type & typeof M1.Type =>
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
                                                : Effect.fail(
                                                    new SchemaIssue.InvalidValue(undefined, merged),
                                                  )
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
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(Schema.Array(MetricDimensionSchema)),
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Schema.is(
                                          Schema.Unknown.annotate({
                                            description:
                                              '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                          }),
                                        )(input),
                                      ),
                                    ),
                                  ),
                                })
                                  .annotate({ description: 'Represents a specific metric. ' })
                                  .check(
                                    Schema.makeFilter((input) =>
                                      Schema.is(
                                        Schema.Unknown.annotate({
                                          description: 'The metric to use.',
                                        }),
                                      )(input),
                                    ),
                                  ),
                                Stat: (() => {
                                  const M0 = XmlStringMetricStatSchema
                                  const M1 = Schema.Unknown.annotate({
                                    description:
                                      '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metric for scaling is <code>Average</code>.</p>',
                                  })
                                  const isAll = (
                                    input: unknown,
                                  ): input is typeof M0.Type & typeof M1.Type =>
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
                                              : Effect.fail(
                                                  new SchemaIssue.InvalidValue(undefined, merged),
                                                )
                                          }),
                                        ),
                                      ),
                                      encode: SchemaGetter.passthrough({ strict: false }),
                                    }),
                                  )
                                })(),
                                Unit: Schema.optionalKey(
                                  (() => {
                                    const M0 = MetricUnitSchema
                                    const M1 = Schema.Unknown.annotate({
                                      description:
                                        'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                                    })
                                    const isAll = (
                                      input: unknown,
                                    ): input is typeof M0.Type & typeof M1.Type =>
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
                                                : Effect.fail(
                                                    new SchemaIssue.InvalidValue(undefined, merged),
                                                  )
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
                                    '<p>This structure defines the CloudWatch metric to return, along with the statistic and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                                })
                                .check(
                                  Schema.makeFilter((input) =>
                                    Schema.is(
                                      Schema.Unknown.annotate({
                                        description:
                                          '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>TargetTrackingMetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                      }),
                                    )(input),
                                  ),
                                ),
                            ),
                            Label: Schema.optionalKey(
                              (() => {
                                const M0 = XmlStringMetricLabelSchema
                                const M1 = Schema.Unknown.annotate({
                                  description:
                                    'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                                })
                                const isAll = (
                                  input: unknown,
                                ): input is typeof M0.Type & typeof M1.Type =>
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
                                            : Effect.fail(
                                                new SchemaIssue.InvalidValue(undefined, merged),
                                              )
                                        }),
                                      ),
                                    ),
                                    encode: SchemaGetter.passthrough({ strict: false }),
                                  }),
                                )
                              })(),
                            ),
                            ReturnData: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ),
                              )
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Schema.is(
                                      Schema.Unknown.annotate({
                                        description:
                                          '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                                      }),
                                    )(input),
                                  ),
                                ),
                            ),
                          }).annotate({
                            description:
                              'The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.',
                          }),
                        ),
                      ),
                    ).check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              'The metrics to include in the target tracking scaling policy, as a metric data query. This can include both raw metric and metric math expressions.',
                          }),
                        )(input),
                      ),
                    ),
                  ),
                })
                  .annotate({
                    description:
                      '<p>Represents a CloudWatch metric of your choosing for a target tracking scaling policy to use with Amazon EC2 Auto Scaling.</p> <p>To create your customized metric specification:</p> <ul> <li> <p>Add values for each required property from CloudWatch. You can use an existing metric, or a new metric that you create. To use your own metric, you must first publish the metric to CloudWatch. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html">Publish custom metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </li> <li> <p>Choose a metric that changes proportionally with capacity. The value of the metric should increase or decrease in inverse proportion to the number of capacity units. That is, the value of the metric should decrease when capacity increases.</p> </li> </ul> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a>.</p> <note> <p>Each individual service provides information about the metrics, namespace, and dimensions they use. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </note>',
                  })
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            'A customized metric. You must specify either a predefined metric or a customized metric.',
                        }),
                      )(input),
                    ),
                  ),
              ),
              TargetValue: Schema.String.check(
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
                          '<p>The target value for the metric.</p> <note> <p>Some metrics are based on a count instead of a percentage, such as the request count for an Application Load Balancer or the number of messages in an SQS queue. If the scaling policy specifies one of these metrics, specify the target utilization as the optimal average request or message count per instance during any one-minute interval. </p> </note>',
                      }),
                    )(input),
                  ),
                ),
              DisableScaleIn: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            "Indicates whether scaling in by the target tracking scaling policy is disabled. If scaling in is disabled, the target tracking scaling policy doesn't remove instances from the Auto Scaling group. Otherwise, the target tracking scaling policy can remove instances from the Auto Scaling group. The default is <code>false</code>.",
                        }),
                      )(input),
                    ),
                  ),
              ),
            }).annotate({
              description:
                'Represents a target tracking scaling policy configuration to use with Amazon EC2 Auto Scaling.',
            }),
          ),
          Enabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          PredictiveScalingConfiguration: Schema.optionalKey(
            Schema.Struct({
              MetricSpecifications: Schema.Unknown.pipe(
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
                    Schema.Struct({
                      TargetValue: Schema.String.check(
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
                                  '<p>Specifies the target utilization.</p> <note> <p>Some metrics are based on a count instead of a percentage, such as the request count for an Application Load Balancer or the number of messages in an SQS queue. If the scaling policy specifies one of these metrics, specify the target utilization as the optimal average request or message count per instance during any one-minute interval. </p> </note>',
                              }),
                            )(input),
                          ),
                        ),
                      PredefinedMetricPairSpecification: Schema.optionalKey(
                        (() => {
                          const M0 = PredictiveScalingPredefinedMetricPairSchema
                          const M1 = Schema.Unknown.annotate({
                            description:
                              'The predefined metric pair specification from which Amazon EC2 Auto Scaling determines the appropriate scaling metric and load metric to use.',
                          })
                          const isAll = (
                            input: unknown,
                          ): input is typeof M0.Type & typeof M1.Type =>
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
                      PredefinedScalingMetricSpecification: Schema.optionalKey(
                        (() => {
                          const M0 = PredictiveScalingPredefinedScalingMetricSchema
                          const M1 = Schema.Unknown.annotate({
                            description: 'The predefined scaling metric specification.',
                          })
                          const isAll = (
                            input: unknown,
                          ): input is typeof M0.Type & typeof M1.Type =>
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
                      PredefinedLoadMetricSpecification: Schema.optionalKey(
                        (() => {
                          const M0 = PredictiveScalingPredefinedLoadMetricSchema
                          const M1 = Schema.Unknown.annotate({
                            description: 'The predefined load metric specification.',
                          })
                          const isAll = (
                            input: unknown,
                          ): input is typeof M0.Type & typeof M1.Type =>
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
                      CustomizedScalingMetricSpecification: Schema.optionalKey(
                        Schema.Struct({
                          MetricDataQueries: Schema.Unknown.pipe(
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
                                Schema.Struct({
                                  Id: (() => {
                                    const M0 = XmlStringMaxLen255Schema
                                    const M1 = Schema.Unknown.annotate({
                                      description:
                                        "A short name that identifies the object's results in the response. This name must be unique among all <code>MetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                                    })
                                    const isAll = (
                                      input: unknown,
                                    ): input is typeof M0.Type & typeof M1.Type =>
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
                                                : Effect.fail(
                                                    new SchemaIssue.InvalidValue(undefined, merged),
                                                  )
                                            }),
                                          ),
                                        ),
                                        encode: SchemaGetter.passthrough({ strict: false }),
                                      }),
                                    )
                                  })(),
                                  Expression: Schema.optionalKey(
                                    (() => {
                                      const M0 = XmlStringMaxLen1023Schema
                                      const M1 = Schema.Unknown.annotate({
                                        description:
                                          '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                      })
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  MetricStat: Schema.optionalKey(
                                    Schema.Struct({
                                      Metric: Schema.Struct({
                                        Namespace: (() => {
                                          const M0 = MetricNamespaceSchema
                                          const M1 = Schema.Unknown.annotate({
                                            description:
                                              'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                          })
                                          const isAll = (
                                            input: unknown,
                                          ): input is typeof M0.Type & typeof M1.Type =>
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
                                                      : Effect.fail(
                                                          new SchemaIssue.InvalidValue(
                                                            undefined,
                                                            merged,
                                                          ),
                                                        )
                                                  }),
                                                ),
                                              ),
                                              encode: SchemaGetter.passthrough({ strict: false }),
                                            }),
                                          )
                                        })(),
                                        MetricName: (() => {
                                          const M0 = MetricNameSchema
                                          const M1 = Schema.Unknown.annotate({
                                            description: 'The name of the metric.',
                                          })
                                          const isAll = (
                                            input: unknown,
                                          ): input is typeof M0.Type & typeof M1.Type =>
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
                                                      : Effect.fail(
                                                          new SchemaIssue.InvalidValue(
                                                            undefined,
                                                            merged,
                                                          ),
                                                        )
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
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(Schema.Array(MetricDimensionSchema)),
                                          ).check(
                                            Schema.makeFilter((input) =>
                                              Schema.is(
                                                Schema.Unknown.annotate({
                                                  description:
                                                    '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                                }),
                                              )(input),
                                            ),
                                          ),
                                        ),
                                      })
                                        .annotate({ description: 'Represents a specific metric. ' })
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Schema.is(
                                              Schema.Unknown.annotate({
                                                description:
                                                  'The CloudWatch metric to return, including the metric name, namespace, and dimensions. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
                                              }),
                                            )(input),
                                          ),
                                        ),
                                      Stat: (() => {
                                        const M0 = XmlStringMetricStatSchema
                                        const M1 = Schema.Unknown.annotate({
                                          description:
                                            '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metrics for predictive scaling are <code>Average</code> and <code>Sum</code>.</p>',
                                        })
                                        const isAll = (
                                          input: unknown,
                                        ): input is typeof M0.Type & typeof M1.Type =>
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
                                                    : Effect.fail(
                                                        new SchemaIssue.InvalidValue(
                                                          undefined,
                                                          merged,
                                                        ),
                                                      )
                                                }),
                                              ),
                                            ),
                                            encode: SchemaGetter.passthrough({ strict: false }),
                                          }),
                                        )
                                      })(),
                                      Unit: Schema.optionalKey(
                                        (() => {
                                          const M0 = MetricUnitSchema
                                          const M1 = Schema.Unknown.annotate({
                                            description:
                                              'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                                          })
                                          const isAll = (
                                            input: unknown,
                                          ): input is typeof M0.Type & typeof M1.Type =>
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
                                                      : Effect.fail(
                                                          new SchemaIssue.InvalidValue(
                                                            undefined,
                                                            merged,
                                                          ),
                                                        )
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
                                          '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                                      })
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Schema.is(
                                            Schema.Unknown.annotate({
                                              description:
                                                '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                            }),
                                          )(input),
                                        ),
                                      ),
                                  ),
                                  Label: Schema.optionalKey(
                                    (() => {
                                      const M0 = XmlStringMetricLabelSchema
                                      const M1 = Schema.Unknown.annotate({
                                        description:
                                          'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                                      })
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  ReturnData: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    )
                                      .pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      )
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Schema.is(
                                            Schema.Unknown.annotate({
                                              description:
                                                '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                                            }),
                                          )(input),
                                        ),
                                      ),
                                  ),
                                }).annotate({
                                  description:
                                    '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                                }),
                              ),
                            ),
                          ).check(
                            Schema.makeFilter((input) =>
                              Schema.is(
                                Schema.Unknown.annotate({
                                  description:
                                    'One or more metric data queries to provide the data points for a scaling metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
                                }),
                              )(input),
                            ),
                          ),
                        })
                          .annotate({
                            description:
                              'Describes a custom scaling metric for a predictive scaling policy.',
                          })
                          .check(
                            Schema.makeFilter((input) =>
                              Schema.is(
                                Schema.Unknown.annotate({
                                  description: 'The customized scaling metric specification.',
                                }),
                              )(input),
                            ),
                          ),
                      ),
                      CustomizedLoadMetricSpecification: Schema.optionalKey(
                        Schema.Struct({
                          MetricDataQueries: Schema.Unknown.pipe(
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
                                Schema.Struct({
                                  Id: (() => {
                                    const M0 = XmlStringMaxLen255Schema
                                    const M1 = Schema.Unknown.annotate({
                                      description:
                                        "A short name that identifies the object's results in the response. This name must be unique among all <code>MetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                                    })
                                    const isAll = (
                                      input: unknown,
                                    ): input is typeof M0.Type & typeof M1.Type =>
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
                                                : Effect.fail(
                                                    new SchemaIssue.InvalidValue(undefined, merged),
                                                  )
                                            }),
                                          ),
                                        ),
                                        encode: SchemaGetter.passthrough({ strict: false }),
                                      }),
                                    )
                                  })(),
                                  Expression: Schema.optionalKey(
                                    (() => {
                                      const M0 = XmlStringMaxLen1023Schema
                                      const M1 = Schema.Unknown.annotate({
                                        description:
                                          '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                      })
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  MetricStat: Schema.optionalKey(
                                    Schema.Struct({
                                      Metric: Schema.Struct({
                                        Namespace: (() => {
                                          const M0 = MetricNamespaceSchema
                                          const M1 = Schema.Unknown.annotate({
                                            description:
                                              'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                          })
                                          const isAll = (
                                            input: unknown,
                                          ): input is typeof M0.Type & typeof M1.Type =>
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
                                                      : Effect.fail(
                                                          new SchemaIssue.InvalidValue(
                                                            undefined,
                                                            merged,
                                                          ),
                                                        )
                                                  }),
                                                ),
                                              ),
                                              encode: SchemaGetter.passthrough({ strict: false }),
                                            }),
                                          )
                                        })(),
                                        MetricName: (() => {
                                          const M0 = MetricNameSchema
                                          const M1 = Schema.Unknown.annotate({
                                            description: 'The name of the metric.',
                                          })
                                          const isAll = (
                                            input: unknown,
                                          ): input is typeof M0.Type & typeof M1.Type =>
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
                                                      : Effect.fail(
                                                          new SchemaIssue.InvalidValue(
                                                            undefined,
                                                            merged,
                                                          ),
                                                        )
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
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(Schema.Array(MetricDimensionSchema)),
                                          ).check(
                                            Schema.makeFilter((input) =>
                                              Schema.is(
                                                Schema.Unknown.annotate({
                                                  description:
                                                    '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                                }),
                                              )(input),
                                            ),
                                          ),
                                        ),
                                      })
                                        .annotate({ description: 'Represents a specific metric. ' })
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Schema.is(
                                              Schema.Unknown.annotate({
                                                description:
                                                  'The CloudWatch metric to return, including the metric name, namespace, and dimensions. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
                                              }),
                                            )(input),
                                          ),
                                        ),
                                      Stat: (() => {
                                        const M0 = XmlStringMetricStatSchema
                                        const M1 = Schema.Unknown.annotate({
                                          description:
                                            '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metrics for predictive scaling are <code>Average</code> and <code>Sum</code>.</p>',
                                        })
                                        const isAll = (
                                          input: unknown,
                                        ): input is typeof M0.Type & typeof M1.Type =>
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
                                                    : Effect.fail(
                                                        new SchemaIssue.InvalidValue(
                                                          undefined,
                                                          merged,
                                                        ),
                                                      )
                                                }),
                                              ),
                                            ),
                                            encode: SchemaGetter.passthrough({ strict: false }),
                                          }),
                                        )
                                      })(),
                                      Unit: Schema.optionalKey(
                                        (() => {
                                          const M0 = MetricUnitSchema
                                          const M1 = Schema.Unknown.annotate({
                                            description:
                                              'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                                          })
                                          const isAll = (
                                            input: unknown,
                                          ): input is typeof M0.Type & typeof M1.Type =>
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
                                                      : Effect.fail(
                                                          new SchemaIssue.InvalidValue(
                                                            undefined,
                                                            merged,
                                                          ),
                                                        )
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
                                          '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                                      })
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Schema.is(
                                            Schema.Unknown.annotate({
                                              description:
                                                '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                            }),
                                          )(input),
                                        ),
                                      ),
                                  ),
                                  Label: Schema.optionalKey(
                                    (() => {
                                      const M0 = XmlStringMetricLabelSchema
                                      const M1 = Schema.Unknown.annotate({
                                        description:
                                          'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                                      })
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  ReturnData: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    )
                                      .pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      )
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Schema.is(
                                            Schema.Unknown.annotate({
                                              description:
                                                '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                                            }),
                                          )(input),
                                        ),
                                      ),
                                  ),
                                }).annotate({
                                  description:
                                    '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                                }),
                              ),
                            ),
                          ).check(
                            Schema.makeFilter((input) =>
                              Schema.is(
                                Schema.Unknown.annotate({
                                  description:
                                    'One or more metric data queries to provide the data points for a load metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
                                }),
                              )(input),
                            ),
                          ),
                        })
                          .annotate({
                            description:
                              'Describes a custom load metric for a predictive scaling policy.',
                          })
                          .check(
                            Schema.makeFilter((input) =>
                              Schema.is(
                                Schema.Unknown.annotate({
                                  description: 'The customized load metric specification.',
                                }),
                              )(input),
                            ),
                          ),
                      ),
                      CustomizedCapacityMetricSpecification: Schema.optionalKey(
                        Schema.Struct({
                          MetricDataQueries: Schema.Unknown.pipe(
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
                                Schema.Struct({
                                  Id: (() => {
                                    const M0 = XmlStringMaxLen255Schema
                                    const M1 = Schema.Unknown.annotate({
                                      description:
                                        "A short name that identifies the object's results in the response. This name must be unique among all <code>MetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                                    })
                                    const isAll = (
                                      input: unknown,
                                    ): input is typeof M0.Type & typeof M1.Type =>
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
                                                : Effect.fail(
                                                    new SchemaIssue.InvalidValue(undefined, merged),
                                                  )
                                            }),
                                          ),
                                        ),
                                        encode: SchemaGetter.passthrough({ strict: false }),
                                      }),
                                    )
                                  })(),
                                  Expression: Schema.optionalKey(
                                    (() => {
                                      const M0 = XmlStringMaxLen1023Schema
                                      const M1 = Schema.Unknown.annotate({
                                        description:
                                          '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                      })
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  MetricStat: Schema.optionalKey(
                                    Schema.Struct({
                                      Metric: Schema.Struct({
                                        Namespace: (() => {
                                          const M0 = MetricNamespaceSchema
                                          const M1 = Schema.Unknown.annotate({
                                            description:
                                              'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                          })
                                          const isAll = (
                                            input: unknown,
                                          ): input is typeof M0.Type & typeof M1.Type =>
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
                                                      : Effect.fail(
                                                          new SchemaIssue.InvalidValue(
                                                            undefined,
                                                            merged,
                                                          ),
                                                        )
                                                  }),
                                                ),
                                              ),
                                              encode: SchemaGetter.passthrough({ strict: false }),
                                            }),
                                          )
                                        })(),
                                        MetricName: (() => {
                                          const M0 = MetricNameSchema
                                          const M1 = Schema.Unknown.annotate({
                                            description: 'The name of the metric.',
                                          })
                                          const isAll = (
                                            input: unknown,
                                          ): input is typeof M0.Type & typeof M1.Type =>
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
                                                      : Effect.fail(
                                                          new SchemaIssue.InvalidValue(
                                                            undefined,
                                                            merged,
                                                          ),
                                                        )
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
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(Schema.Array(MetricDimensionSchema)),
                                          ).check(
                                            Schema.makeFilter((input) =>
                                              Schema.is(
                                                Schema.Unknown.annotate({
                                                  description:
                                                    '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                                }),
                                              )(input),
                                            ),
                                          ),
                                        ),
                                      })
                                        .annotate({ description: 'Represents a specific metric. ' })
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Schema.is(
                                              Schema.Unknown.annotate({
                                                description:
                                                  'The CloudWatch metric to return, including the metric name, namespace, and dimensions. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
                                              }),
                                            )(input),
                                          ),
                                        ),
                                      Stat: (() => {
                                        const M0 = XmlStringMetricStatSchema
                                        const M1 = Schema.Unknown.annotate({
                                          description:
                                            '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metrics for predictive scaling are <code>Average</code> and <code>Sum</code>.</p>',
                                        })
                                        const isAll = (
                                          input: unknown,
                                        ): input is typeof M0.Type & typeof M1.Type =>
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
                                                    : Effect.fail(
                                                        new SchemaIssue.InvalidValue(
                                                          undefined,
                                                          merged,
                                                        ),
                                                      )
                                                }),
                                              ),
                                            ),
                                            encode: SchemaGetter.passthrough({ strict: false }),
                                          }),
                                        )
                                      })(),
                                      Unit: Schema.optionalKey(
                                        (() => {
                                          const M0 = MetricUnitSchema
                                          const M1 = Schema.Unknown.annotate({
                                            description:
                                              'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                                          })
                                          const isAll = (
                                            input: unknown,
                                          ): input is typeof M0.Type & typeof M1.Type =>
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
                                                      : Effect.fail(
                                                          new SchemaIssue.InvalidValue(
                                                            undefined,
                                                            merged,
                                                          ),
                                                        )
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
                                          '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                                      })
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Schema.is(
                                            Schema.Unknown.annotate({
                                              description:
                                                '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                            }),
                                          )(input),
                                        ),
                                      ),
                                  ),
                                  Label: Schema.optionalKey(
                                    (() => {
                                      const M0 = XmlStringMetricLabelSchema
                                      const M1 = Schema.Unknown.annotate({
                                        description:
                                          'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                                      })
                                      const isAll = (
                                        input: unknown,
                                      ): input is typeof M0.Type & typeof M1.Type =>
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
                                                  : Effect.fail(
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  ReturnData: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    )
                                      .pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      )
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Schema.is(
                                            Schema.Unknown.annotate({
                                              description:
                                                '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                                            }),
                                          )(input),
                                        ),
                                      ),
                                  ),
                                }).annotate({
                                  description:
                                    '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                                }),
                              ),
                            ),
                          ).check(
                            Schema.makeFilter((input) =>
                              Schema.is(
                                Schema.Unknown.annotate({
                                  description:
                                    'One or more metric data queries to provide the data points for a capacity metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
                                }),
                              )(input),
                            ),
                          ),
                        })
                          .annotate({
                            description:
                              'Describes a customized capacity metric for a predictive scaling policy.',
                          })
                          .check(
                            Schema.makeFilter((input) =>
                              Schema.is(
                                Schema.Unknown.annotate({
                                  description: 'The customized capacity metric specification.',
                                }),
                              )(input),
                            ),
                          ),
                      ),
                    }).annotate({
                      description:
                        '<p>This structure specifies the metrics and target utilization settings for a predictive scaling policy. </p> <p>You must specify either a metric pair, or a load metric and a scaling metric individually. Specifying a metric pair instead of individual metrics provides a simpler way to configure metrics for a scaling policy. You choose the metric pair, and the policy automatically knows the correct sum and average statistics to use for the load metric and the scaling metric.</p> <p>Example</p> <ul> <li> <p>You create a predictive scaling policy and specify <code>ALBRequestCount</code> as the value for the metric pair and <code>1000.0</code> as the target value. For this type of metric, you must provide the metric dimension for the corresponding target group, so you also provide a resource label for the Application Load Balancer target group that is attached to your Auto Scaling group.</p> </li> <li> <p>The number of requests the target group receives per minute provides the load metric, and the request count averaged between the members of the target group provides the scaling metric. In CloudWatch, this refers to the <code>RequestCount</code> and <code>RequestCountPerTarget</code> metrics, respectively.</p> </li> <li> <p>For optimal use of predictive scaling, you adhere to the best practice of using a dynamic scaling policy to automatically scale between the minimum capacity and maximum capacity in response to real-time changes in resource utilization.</p> </li> <li> <p>Amazon EC2 Auto Scaling consumes data points for the load metric over the last 14 days and creates an hourly load forecast for predictive scaling. (A minimum of 24 hours of data is required.)</p> </li> <li> <p>After creating the load forecast, Amazon EC2 Auto Scaling determines when to reduce or increase the capacity of your Auto Scaling group in each hour of the forecast period so that the average number of requests received by each instance is as close to 1000 requests per minute as possible at all times.</p> </li> </ul> <p>For information about using custom metrics with predictive scaling, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                    }),
                  ),
                ),
              ).check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Unknown.annotate({
                      description:
                        '<p>This structure includes the metrics and target utilization to use for predictive scaling. </p> <p>This is an array, but we currently only support a single metric specification. That is, you can specify a target value and a single metric pair, or a target value and one scaling metric and one load metric.</p>',
                    }),
                  )(input),
                ),
              ),
              Mode: Schema.optionalKey(
                (() => {
                  const M0 = PredictiveScalingModeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The predictive scaling mode. Defaults to <code>ForecastOnly</code> if not specified.',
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
              SchedulingBufferTime: Schema.optionalKey(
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
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            '<p>The amount of time, in seconds, by which the instance launch time can be advanced. For example, the forecast says to add capacity at 10:00 AM, and you choose to pre-launch instances by 5 minutes. In that case, the instances will be launched at 9:55 AM. The intention is to give resources time to be provisioned. It can take a few minutes to launch an EC2 instance. The actual amount of time required depends on several factors, such as the size of the instance and whether there are startup scripts to complete. </p> <p>The value must be less than the forecast interval duration of 3600 seconds (60 minutes). Defaults to 300 seconds if not specified. </p>',
                        }),
                      )(input),
                    ),
                  ),
              ),
              MaxCapacityBreachBehavior: Schema.optionalKey(
                (() => {
                  const M0 = PredictiveScalingMaxCapacityBreachBehaviorSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>Defines the behavior that should be applied if the forecast capacity approaches or exceeds the maximum capacity of the Auto Scaling group. Defaults to <code>HonorMaxCapacity</code> if not specified.</p> <p>The following are possible values:</p> <ul> <li> <p> <code>HonorMaxCapacity</code> - Amazon EC2 Auto Scaling cannot scale out capacity higher than the maximum capacity. The maximum capacity is enforced as a hard limit. </p> </li> <li> <p> <code>IncreaseMaxCapacity</code> - Amazon EC2 Auto Scaling can scale out capacity higher than the maximum capacity when the forecast capacity is close to or exceeds the maximum capacity. The upper limit is determined by the forecasted capacity and the value for <code>MaxCapacityBuffer</code>.</p> </li> </ul>',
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
              MaxCapacityBuffer: Schema.optionalKey(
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
                  .check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(100),
                  )
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            '<p>The size of the capacity buffer to use when the forecast capacity is close to or exceeds the maximum capacity. The value is specified as a percentage relative to the forecast capacity. For example, if the buffer is 10, this means a 10 percent buffer, such that if the forecast capacity is 50, and the maximum capacity is 40, then the effective maximum capacity is 55.</p> <p>If set to 0, Amazon EC2 Auto Scaling may scale capacity higher than the maximum capacity to equal but not exceed forecast capacity. </p> <p>Required if the <code>MaxCapacityBreachBehavior</code> property is set to <code>IncreaseMaxCapacity</code>, and cannot be used otherwise.</p>',
                        }),
                      )(input),
                    ),
                  ),
              ),
            }).annotate({
              description:
                'Represents a predictive scaling policy configuration to use with Amazon EC2 Auto Scaling.',
            }),
          ),
          Action: Schema.Literal('PutScalingPolicy'),
          Version: Schema.Literal('2011-01-01'),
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
    '/#Action=PutScalingPolicy',
    describeRoute({
      operationId: 'POST_PutScalingPolicy',
      description:
        '<p>Creates or updates a scaling policy for an Auto Scaling group. Scaling policies are used to scale an Auto Scaling group based on configurable metrics. If no policies are defined, the dynamic scaling and predictive scaling features are not used. </p> <p>For more information about using dynamic scaling, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html">Target tracking scaling policies</a> and <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html">Step and simple scaling policies</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>For more information about using predictive scaling, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-predictive-scaling.html">Predictive scaling for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>You can view the scaling policies for an Auto Scaling group using the <a>DescribePolicies</a> API call. If you are no longer using a scaling policy, you can delete it by calling the <a>DeletePolicy</a> API.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(PolicyARNTypeSchema)) },
          },
        },
        '480': {
          description: 'LimitExceededFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(LimitExceededFaultSchema)) },
          },
        },
        '481': {
          description: 'ResourceContentionFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceContentionFaultSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceLinkedRoleFailure',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceLinkedRoleFailureSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('PutScalingPolicy'),
          Version: Schema.Literal('2011-01-01'),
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
