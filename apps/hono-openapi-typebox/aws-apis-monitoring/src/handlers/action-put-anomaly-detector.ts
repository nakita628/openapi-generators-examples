import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DimensionSchema,
  NamespaceSchema,
  MetricNameSchema,
  DimensionsSchema,
  AnomalyDetectorMetricStatSchema,
  InternalServiceFaultSchema,
  InvalidParameterValueExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  LimitExceededExceptionSchema,
  PutAnomalyDetectorOutputSchema,
  AnomalyDetectorExcludedTimeRangesSchema,
  AnomalyDetectorMetricTimezoneSchema,
  AccountIdSchema,
  StandardUnitSchema,
  MetricLabelSchema,
  MetricSchema,
  MetricIdSchema,
  MetricExpressionSchema,
  StatSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const actionPutAnomalyDetectorHandler = new Hono()
  .get(
    '/#Action=PutAnomalyDetector',
    describeRoute({
      operationId: 'GET_PutAnomalyDetector',
      description:
        '<p>Creates an anomaly detection model for a CloudWatch metric. You can use the model to display a band of expected normal values when the metric is graphed.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html">CloudWatch Anomaly Detection</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(PutAnomalyDetectorOutputSchema)) },
          },
        },
        '480': {
          description: 'LimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServiceFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InternalServiceFaultSchema)) },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'MissingRequiredParameterException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(MissingRequiredParameterExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Namespace: Type.Optional(
            Type.String({ pattern: '[^:].*', minLength: 1, maxLength: 255 }),
          ),
          MetricName: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
          Dimensions: Type.Optional(Type.Array(DimensionSchema, { maxItems: 30 })),
          Stat: Type.Optional(
            Type.String({
              pattern:
                '(SampleCount|Average|Sum|Minimum|Maximum|IQM|(p|tc|tm|ts|wm)(\\d{1,2}(\\.\\d{0,10})?|100)|[ou]\\d+(\\.\\d*)?)(_E|_L|_H)?|(TM|TC|TS|WM)\\(((((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?:((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%|((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%:(((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?)\\)|(TM|TC|TS|WM|PR)\\(((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)):((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?|((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?:(\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))\\)',
              maxLength: 50,
            }),
          ),
          Configuration: Type.Optional(
            Type.Object(
              {
                ExcludedTimeRanges: Type.Optional(
                  Type.Intersect([
                    AnomalyDetectorExcludedTimeRangesSchema,
                    Type.Any({
                      description:
                        "An array of time ranges to exclude from use when the anomaly detection model is trained. Use this to make sure that events that could cause unusual values for the metric, such as deployments, aren't used when CloudWatch creates the model.",
                    }),
                  ]),
                ),
                MetricTimezone: Type.Optional(
                  Type.Intersect([
                    AnomalyDetectorMetricTimezoneSchema,
                    Type.Any({
                      description:
                        '<p>The time zone to use for the metric. This is useful to enable the model to automatically account for daylight savings time changes if the metric is sensitive to such time changes.</p> <p>To specify a time zone, use the name of the time zone as specified in the standard tz database. For more information, see <a href="https://en.wikipedia.org/wiki/Tz_database">tz database</a>.</p>',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'The configuration specifies details about how the anomaly detection model is to be trained, including time ranges to exclude from use for training the model and the time zone to use for the metric.',
              },
            ),
          ),
          SingleMetricAnomalyDetector: Type.Optional(
            Type.Object(
              {
                Namespace: Type.Optional(
                  Type.Intersect([
                    NamespaceSchema,
                    Type.Any({
                      description:
                        'The namespace of the metric to create the anomaly detection model for.',
                    }),
                  ]),
                ),
                MetricName: Type.Optional(
                  Type.Intersect([
                    MetricNameSchema,
                    Type.Any({
                      description:
                        'The name of the metric to create the anomaly detection model for.',
                    }),
                  ]),
                ),
                Dimensions: Type.Optional(
                  Type.Intersect([
                    DimensionsSchema,
                    Type.Any({
                      description:
                        'The metric dimensions to create the anomaly detection model for.',
                    }),
                  ]),
                ),
                Stat: Type.Optional(
                  Type.Intersect([
                    AnomalyDetectorMetricStatSchema,
                    Type.Any({
                      description:
                        'The statistic to use for the metric and anomaly detection model.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Designates the CloudWatch metric and statistic that provides the time series the anomaly detector uses as input.',
              },
            ),
          ),
          MetricMathAnomalyDetector: Type.Optional(
            Type.Object(
              {
                MetricDataQueries: Type.Optional(
                  Type.Intersect([
                    Type.Array(
                      Type.Object(
                        {
                          Id: Type.Intersect([
                            MetricIdSchema,
                            Type.Any({
                              description:
                                'A short name used to tie this object to the results in the response. This name must be unique within a single call to <code>GetMetricData</code>. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscore. The first character must be a lowercase letter.',
                            }),
                          ]),
                          MetricStat: Type.Optional(
                            Type.Intersect([
                              Type.Object(
                                {
                                  Metric: Type.Intersect([
                                    MetricSchema,
                                    Type.Any({
                                      description:
                                        'The metric to return, including the metric name, namespace, and dimensions.',
                                    }),
                                  ]),
                                  Period: Type.Intersect([
                                    Codec(
                                      Type.Refine(
                                        Type.Refine(
                                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                          (value) => Number.isSafeInteger(Number(value)),
                                          () => 'must be a safe integer',
                                        ),
                                        (value) => Number(value) >= 1,
                                        () => 'must be >= 1',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    Type.Any({
                                      description:
                                        '<p>The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a <code>PutMetricData</code> call that includes a <code>StorageResolution</code> of 1 second.</p> <p>If the <code>StartTime</code> parameter specifies a time stamp that is greater than 3 hours ago, you must specify the period as follows or no data points in that time range is returned:</p> <ul> <li> <p>Start time between 3 hours and 15 days ago - Use a multiple of 60 seconds (1 minute).</p> </li> <li> <p>Start time between 15 and 63 days ago - Use a multiple of 300 seconds (5 minutes).</p> </li> <li> <p>Start time greater than 63 days ago - Use a multiple of 3600 seconds (1 hour).</p> </li> </ul>',
                                    }),
                                  ]),
                                  Stat: Type.Intersect([
                                    StatSchema,
                                    Type.Any({
                                      description:
                                        'The statistic to return. It can include any CloudWatch statistic or extended statistic.',
                                    }),
                                  ]),
                                  Unit: Type.Optional(
                                    Type.Intersect([
                                      StandardUnitSchema,
                                      Type.Any({
                                        description:
                                          '<p>When you are using a <code>Put</code> operation, this defines what unit you want to use when storing the metric.</p> <p>In a <code>Get</code> operation, if you omit <code>Unit</code> then all data that was collected with any unit is returned, along with the corresponding units that were specified when the data was reported to CloudWatch. If you specify a unit, the operation returns only data that was collected with that unit specified. If you specify a unit that does not match the data collected, the results of the operation are null. CloudWatch does not perform unit conversions.</p>',
                                      }),
                                    ]),
                                  ),
                                },
                                {
                                  description:
                                    'This structure defines the metric to be returned, along with the statistics, period, and units.',
                                },
                              ),
                              Type.Any({
                                description:
                                  '<p>The metric to be returned, along with statistics, period, and units. Use this parameter only if this object is retrieving a metric and not performing a math expression on returned data.</p> <p>Within one MetricDataQuery object, you must specify either <code>Expression</code> or <code>MetricStat</code> but not both.</p>',
                              }),
                            ]),
                          ),
                          Expression: Type.Optional(
                            Type.Intersect([
                              MetricExpressionSchema,
                              Type.Any({
                                description:
                                  '<p>This field can contain either a Metrics Insights query, or a metric math expression to be performed on the returned data. For more information about Metrics Insights queries, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-metrics-insights-querylanguage">Metrics Insights query components and syntax</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>A math expression can use the <code>Id</code> of the other metrics or queries to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. For more information about metric math expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax">Metric Math Syntax and Functions</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>Within each MetricDataQuery object, you must specify either <code>Expression</code> or <code>MetricStat</code> but not both.</p>',
                              }),
                            ]),
                          ),
                          Label: Type.Optional(
                            Type.Intersect([
                              MetricLabelSchema,
                              Type.Any({
                                description:
                                  '<p>A human-readable label for this metric or expression. This is especially useful if this is an expression, so that you know what the value represents. If the metric or expression is shown in a CloudWatch dashboard widget, the label is shown. If Label is omitted, CloudWatch generates a default.</p> <p>You can put dynamic expressions into a label, so that it is more descriptive. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph-dynamic-labels.html">Using Dynamic Labels</a>.</p>',
                              }),
                            ]),
                          ),
                          ReturnData: Type.Optional(
                            Type.Intersect([
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                              Type.Any({
                                description:
                                  '<p>When used in <code>GetMetricData</code>, this option indicates whether to return the timestamps and raw data values of this metric. If you are performing this call just to do math expressions and do not also need the raw data returned, you can specify <code>false</code>. If you omit this, the default of <code>true</code> is used.</p> <p>When used in <code>PutMetricAlarm</code>, specify <code>true</code> for the one expression result to use as the alarm. For all other metrics and expressions in the same <code>PutMetricAlarm</code> operation, specify <code>ReturnData</code> as False.</p>',
                              }),
                            ]),
                          ),
                          Period: Type.Optional(
                            Type.Intersect([
                              Codec(
                                Type.Refine(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                  (value) => Number(value) >= 1,
                                  () => 'must be >= 1',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              Type.Any({
                                description:
                                  'The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a <code>PutMetricData</code> operation that includes a <code>StorageResolution of 1 second</code>.',
                              }),
                            ]),
                          ),
                          AccountId: Type.Optional(
                            Type.Intersect([
                              AccountIdSchema,
                              Type.Any({
                                description:
                                  '<p>The ID of the account where the metrics are located.</p> <p>If you are performing a <code>GetMetricData</code> operation in a monitoring account, use this to specify which account to retrieve this metric from.</p> <p>If you are performing a <code>PutMetricAlarm</code> operation, use this to specify which account contains the metric that the alarm is watching.</p>',
                              }),
                            ]),
                          ),
                        },
                        {
                          description:
                            '<p>This structure is used in both <code>GetMetricData</code> and <code>PutMetricAlarm</code>. The supported use of this structure is different for those two operations.</p> <p>When used in <code>GetMetricData</code>, it indicates the metric data to return, and whether this call is just retrieving a batch set of data for one metric, or is performing a Metrics Insights query or a math expression. A single <code>GetMetricData</code> call can include up to 500 <code>MetricDataQuery</code> structures.</p> <p>When used in <code>PutMetricAlarm</code>, it enables you to create an alarm based on a metric math expression. Each <code>MetricDataQuery</code> in the array specifies either a metric to retrieve, or a math expression to be performed on retrieved metrics. A single <code>PutMetricAlarm</code> call can include up to 20 <code>MetricDataQuery</code> structures in the array. The 20 structures can include as many as 10 structures that contain a <code>MetricStat</code> parameter to retrieve a metric, and as many as 10 structures that contain the <code>Expression</code> parameter to perform a math expression. Of those <code>Expression</code> structures, one must have <code>true</code> as the value for <code>ReturnData</code>. The result of this expression is the value the alarm watches.</p> <p>Any expression used in a <code>PutMetricAlarm</code> operation must return a single time series. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax">Metric Math Syntax and Functions</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>Some of the parameters of this structure also have different uses whether you are using this structure in a <code>GetMetricData</code> operation or a <code>PutMetricAlarm</code> operation. These differences are explained in the following parameter list.</p>',
                        },
                      ),
                    ),
                    Type.Any({
                      description:
                        'An array of metric data query structures that enables you to create an anomaly detector based on the result of a metric math expression. Each item in <code>MetricDataQueries</code> gets a metric or performs a math expression. One item in <code>MetricDataQueries</code> is the expression that provides the time series that the anomaly detector uses as input. Designate the expression by setting <code>ReturnData</code> to <code>true</code> for this object in the array. For all other expressions and metrics, set <code>ReturnData</code> to <code>false</code>. The designated expression must return a single time series.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Indicates the CloudWatch math expression that provides the time series the anomaly detector uses as input. The designated math expression must return a single time series.',
              },
            ),
          ),
          Action: Type.Literal('PutAnomalyDetector'),
          Version: Type.Literal('2010-08-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=PutAnomalyDetector',
    describeRoute({
      operationId: 'POST_PutAnomalyDetector',
      description:
        '<p>Creates an anomaly detection model for a CloudWatch metric. You can use the model to display a band of expected normal values when the metric is graphed.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html">CloudWatch Anomaly Detection</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(PutAnomalyDetectorOutputSchema)) },
          },
        },
        '480': {
          description: 'LimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServiceFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InternalServiceFaultSchema)) },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'MissingRequiredParameterException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(MissingRequiredParameterExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('PutAnomalyDetector'),
          Version: Type.Literal('2010-08-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
