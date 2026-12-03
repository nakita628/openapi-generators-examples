import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'text/xml': { schema: resolver(PolicyARNTypeSchema) } },
        },
        '480': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '481': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
        '482': {
          description: 'ServiceLinkedRoleFailure',
          content: { 'text/xml': { schema: resolver(ServiceLinkedRoleFailureSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        AutoScalingGroupName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        PolicyName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'PolicyType?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'AdjustmentType?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'MinAdjustmentStep?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'MinAdjustmentMagnitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ScalingAdjustment?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Cooldown?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'MetricAggregationType?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        'StepAdjustments?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'MetricIntervalLowerBound?': type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
              ).and(
                type('unknown').describe(
                  'The lower bound for the difference between the alarm threshold and the CloudWatch metric. If the metric value is above the breach threshold, the lower bound is inclusive (the metric must be greater than or equal to the threshold plus the lower bound). Otherwise, it is exclusive (the metric must be greater than the threshold plus the lower bound). A null value indicates negative infinity.',
                ),
              ),
              'MetricIntervalUpperBound?': type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
              ).and(
                type('unknown').describe(
                  '<p>The upper bound for the difference between the alarm threshold and the CloudWatch metric. If the metric value is above the breach threshold, the upper bound is exclusive (the metric must be less than the threshold plus the upper bound). Otherwise, it is inclusive (the metric must be less than or equal to the threshold plus the upper bound). A null value indicates positive infinity.</p> <p>The upper bound must be greater than the lower bound.</p>',
                ),
              ),
              ScalingAdjustment: type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).and(
                type('unknown').describe(
                  'The amount by which to scale, based on the specified adjustment type. A positive value adds to the current capacity while a negative number removes from the current capacity. For exact capacity, you must specify a non-negative value.',
                ),
              ),
            }).describe(
              '<p>Describes information used to create a step adjustment for a step scaling policy.</p> <p>For the following examples, suppose that you have an alarm with a breach threshold of 50:</p> <ul> <li> <p>To trigger the adjustment when the metric is greater than or equal to 50 and less than 60, specify a lower bound of 0 and an upper bound of 10.</p> </li> <li> <p>To trigger the adjustment when the metric is greater than 40 and less than or equal to 50, specify a lower bound of -10 and an upper bound of 0.</p> </li> </ul> <p>There are a few rules for the step adjustments for your step policy:</p> <ul> <li> <p>The ranges of your step adjustments can\'t overlap or have a gap.</p> </li> <li> <p>At most, one step adjustment can have a null lower bound. If one step adjustment has a negative lower bound, then there must be a step adjustment with a null lower bound.</p> </li> <li> <p>At most, one step adjustment can have a null upper bound. If one step adjustment has a positive upper bound, then there must be a step adjustment with a null upper bound.</p> </li> <li> <p>The upper and lower bound can\'t be null in the same step adjustment.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html#as-scaling-steps">Step adjustments</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
            ),
          ).array(),
        ),
        'EstimatedInstanceWarmup?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'TargetTrackingConfiguration?': type({
          'PredefinedMetricSpecification?': type(PredefinedMetricSpecificationSchema).and(
            type('unknown').describe(
              'A predefined metric. You must specify either a predefined metric or a customized metric.',
            ),
          ),
          'CustomizedMetricSpecification?': type(
            type({
              'MetricName?': type(MetricNameSchema).and(
                type('unknown').describe(
                  'The name of the metric. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
                ),
              ),
              'Namespace?': type(MetricNamespaceSchema).and(
                type('unknown').describe('The namespace of the metric.'),
              ),
              'Dimensions?': type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(MetricDimensionSchema).array(),
                ),
              ).and(
                type('unknown').describe(
                  '<p>The dimensions of the metric.</p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                ),
              ),
              'Statistic?': type(MetricStatisticSchema).and(
                type('unknown').describe('The statistic of the metric.'),
              ),
              'Unit?': type(MetricUnitSchema).and(
                type('unknown').describe(
                  'The unit of the metric. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                ),
              ),
              'Metrics?': type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      Id: type(XmlStringMaxLen255Schema).and(
                        type('unknown').describe(
                          "A short name that identifies the object's results in the response. This name must be unique among all <code>TargetTrackingMetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                        ),
                      ),
                      'Expression?': type(XmlStringMaxLen2047Schema).and(
                        type('unknown').describe(
                          '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>TargetTrackingMetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                        ),
                      ),
                      'MetricStat?': type(
                        type({
                          Metric: type(
                            type({
                              Namespace: type(MetricNamespaceSchema).and(
                                type('unknown').describe(
                                  'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                ),
                              ),
                              MetricName: type(MetricNameSchema).and(
                                type('unknown').describe('The name of the metric.'),
                              ),
                              'Dimensions?': type(
                                type('unknown').pipe(
                                  (data) =>
                                    data === undefined || Array.isArray(data) ? data : [data],
                                  type(MetricDimensionSchema).array(),
                                ),
                              ).and(
                                type('unknown').describe(
                                  '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                ),
                              ),
                            }).describe('Represents a specific metric. '),
                          ).and(type('unknown').describe('The metric to use.')),
                          Stat: type(XmlStringMetricStatSchema).and(
                            type('unknown').describe(
                              '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metric for scaling is <code>Average</code>.</p>',
                            ),
                          ),
                          'Unit?': type(MetricUnitSchema).and(
                            type('unknown').describe(
                              'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                            ),
                          ),
                        }).describe(
                          '<p>This structure defines the CloudWatch metric to return, along with the statistic and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                        ),
                      ).and(
                        type('unknown').describe(
                          '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>TargetTrackingMetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                        ),
                      ),
                      'Label?': type(XmlStringMetricLabelSchema).and(
                        type('unknown').describe(
                          'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                        ),
                      ),
                      'ReturnData?': type(
                        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                        ),
                      ).and(
                        type('unknown').describe(
                          '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                        ),
                      ),
                    }).describe(
                      'The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.',
                    ),
                  ).array(),
                ),
              ).and(
                type('unknown').describe(
                  'The metrics to include in the target tracking scaling policy, as a metric data query. This can include both raw metric and metric math expressions.',
                ),
              ),
            }).describe(
              '<p>Represents a CloudWatch metric of your choosing for a target tracking scaling policy to use with Amazon EC2 Auto Scaling.</p> <p>To create your customized metric specification:</p> <ul> <li> <p>Add values for each required property from CloudWatch. You can use an existing metric, or a new metric that you create. To use your own metric, you must first publish the metric to CloudWatch. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html">Publish custom metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </li> <li> <p>Choose a metric that changes proportionally with capacity. The value of the metric should increase or decrease in inverse proportion to the number of capacity units. That is, the value of the metric should decrease when capacity increases.</p> </li> </ul> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a>.</p> <note> <p>Each individual service provides information about the metrics, namespace, and dimensions they use. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </note>',
            ),
          ).and(
            type('unknown').describe(
              'A customized metric. You must specify either a predefined metric or a customized metric.',
            ),
          ),
          TargetValue: type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).and(
            type('unknown').describe(
              '<p>The target value for the metric.</p> <note> <p>Some metrics are based on a count instead of a percentage, such as the request count for an Application Load Balancer or the number of messages in an SQS queue. If the scaling policy specifies one of these metrics, specify the target utilization as the optimal average request or message count per instance during any one-minute interval. </p> </note>',
            ),
          ),
          'DisableScaleIn?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              "Indicates whether scaling in by the target tracking scaling policy is disabled. If scaling in is disabled, the target tracking scaling policy doesn't remove instances from the Auto Scaling group. Otherwise, the target tracking scaling policy can remove instances from the Auto Scaling group. The default is <code>false</code>.",
            ),
          ),
        }).describe(
          'Represents a target tracking scaling policy configuration to use with Amazon EC2 Auto Scaling.',
        ),
        'Enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'PredictiveScalingConfiguration?': type({
          MetricSpecifications: type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  TargetValue: type(
                    type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                  ).and(
                    type('unknown').describe(
                      '<p>Specifies the target utilization.</p> <note> <p>Some metrics are based on a count instead of a percentage, such as the request count for an Application Load Balancer or the number of messages in an SQS queue. If the scaling policy specifies one of these metrics, specify the target utilization as the optimal average request or message count per instance during any one-minute interval. </p> </note>',
                    ),
                  ),
                  'PredefinedMetricPairSpecification?': type(
                    PredictiveScalingPredefinedMetricPairSchema,
                  ).and(
                    type('unknown').describe(
                      'The predefined metric pair specification from which Amazon EC2 Auto Scaling determines the appropriate scaling metric and load metric to use.',
                    ),
                  ),
                  'PredefinedScalingMetricSpecification?': type(
                    PredictiveScalingPredefinedScalingMetricSchema,
                  ).and(type('unknown').describe('The predefined scaling metric specification.')),
                  'PredefinedLoadMetricSpecification?': type(
                    PredictiveScalingPredefinedLoadMetricSchema,
                  ).and(type('unknown').describe('The predefined load metric specification.')),
                  'CustomizedScalingMetricSpecification?': type(
                    type({
                      MetricDataQueries: type(
                        type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({
                              Id: type(XmlStringMaxLen255Schema).and(
                                type('unknown').describe(
                                  "A short name that identifies the object's results in the response. This name must be unique among all <code>MetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                                ),
                              ),
                              'Expression?': type(XmlStringMaxLen1023Schema).and(
                                type('unknown').describe(
                                  '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                ),
                              ),
                              'MetricStat?': type(
                                type({
                                  Metric: type(
                                    type({
                                      Namespace: type(MetricNamespaceSchema).and(
                                        type('unknown').describe(
                                          'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                        ),
                                      ),
                                      MetricName: type(MetricNameSchema).and(
                                        type('unknown').describe('The name of the metric.'),
                                      ),
                                      'Dimensions?': type(
                                        type('unknown').pipe(
                                          (data) =>
                                            data === undefined || Array.isArray(data)
                                              ? data
                                              : [data],
                                          type(MetricDimensionSchema).array(),
                                        ),
                                      ).and(
                                        type('unknown').describe(
                                          '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                        ),
                                      ),
                                    }).describe('Represents a specific metric. '),
                                  ).and(
                                    type('unknown').describe(
                                      'The CloudWatch metric to return, including the metric name, namespace, and dimensions. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
                                    ),
                                  ),
                                  Stat: type(XmlStringMetricStatSchema).and(
                                    type('unknown').describe(
                                      '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metrics for predictive scaling are <code>Average</code> and <code>Sum</code>.</p>',
                                    ),
                                  ),
                                  'Unit?': type(MetricUnitSchema).and(
                                    type('unknown').describe(
                                      'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                                    ),
                                  ),
                                }).describe(
                                  '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                                ),
                              ).and(
                                type('unknown').describe(
                                  '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                ),
                              ),
                              'Label?': type(XmlStringMetricLabelSchema).and(
                                type('unknown').describe(
                                  'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                                ),
                              ),
                              'ReturnData?': type(
                                type(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                              ).and(
                                type('unknown').describe(
                                  '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                                ),
                              ),
                            }).describe(
                              '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                            ),
                          ).array(),
                        ),
                      ).and(
                        type('unknown').describe(
                          'One or more metric data queries to provide the data points for a scaling metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
                        ),
                      ),
                    }).describe(
                      'Describes a custom scaling metric for a predictive scaling policy.',
                    ),
                  ).and(type('unknown').describe('The customized scaling metric specification.')),
                  'CustomizedLoadMetricSpecification?': type(
                    type({
                      MetricDataQueries: type(
                        type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({
                              Id: type(XmlStringMaxLen255Schema).and(
                                type('unknown').describe(
                                  "A short name that identifies the object's results in the response. This name must be unique among all <code>MetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                                ),
                              ),
                              'Expression?': type(XmlStringMaxLen1023Schema).and(
                                type('unknown').describe(
                                  '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                ),
                              ),
                              'MetricStat?': type(
                                type({
                                  Metric: type(
                                    type({
                                      Namespace: type(MetricNamespaceSchema).and(
                                        type('unknown').describe(
                                          'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                        ),
                                      ),
                                      MetricName: type(MetricNameSchema).and(
                                        type('unknown').describe('The name of the metric.'),
                                      ),
                                      'Dimensions?': type(
                                        type('unknown').pipe(
                                          (data) =>
                                            data === undefined || Array.isArray(data)
                                              ? data
                                              : [data],
                                          type(MetricDimensionSchema).array(),
                                        ),
                                      ).and(
                                        type('unknown').describe(
                                          '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                        ),
                                      ),
                                    }).describe('Represents a specific metric. '),
                                  ).and(
                                    type('unknown').describe(
                                      'The CloudWatch metric to return, including the metric name, namespace, and dimensions. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
                                    ),
                                  ),
                                  Stat: type(XmlStringMetricStatSchema).and(
                                    type('unknown').describe(
                                      '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metrics for predictive scaling are <code>Average</code> and <code>Sum</code>.</p>',
                                    ),
                                  ),
                                  'Unit?': type(MetricUnitSchema).and(
                                    type('unknown').describe(
                                      'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                                    ),
                                  ),
                                }).describe(
                                  '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                                ),
                              ).and(
                                type('unknown').describe(
                                  '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                ),
                              ),
                              'Label?': type(XmlStringMetricLabelSchema).and(
                                type('unknown').describe(
                                  'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                                ),
                              ),
                              'ReturnData?': type(
                                type(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                              ).and(
                                type('unknown').describe(
                                  '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                                ),
                              ),
                            }).describe(
                              '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                            ),
                          ).array(),
                        ),
                      ).and(
                        type('unknown').describe(
                          'One or more metric data queries to provide the data points for a load metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
                        ),
                      ),
                    }).describe('Describes a custom load metric for a predictive scaling policy.'),
                  ).and(type('unknown').describe('The customized load metric specification.')),
                  'CustomizedCapacityMetricSpecification?': type(
                    type({
                      MetricDataQueries: type(
                        type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({
                              Id: type(XmlStringMaxLen255Schema).and(
                                type('unknown').describe(
                                  "A short name that identifies the object's results in the response. This name must be unique among all <code>MetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                                ),
                              ),
                              'Expression?': type(XmlStringMaxLen1023Schema).and(
                                type('unknown').describe(
                                  '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                ),
                              ),
                              'MetricStat?': type(
                                type({
                                  Metric: type(
                                    type({
                                      Namespace: type(MetricNamespaceSchema).and(
                                        type('unknown').describe(
                                          'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                        ),
                                      ),
                                      MetricName: type(MetricNameSchema).and(
                                        type('unknown').describe('The name of the metric.'),
                                      ),
                                      'Dimensions?': type(
                                        type('unknown').pipe(
                                          (data) =>
                                            data === undefined || Array.isArray(data)
                                              ? data
                                              : [data],
                                          type(MetricDimensionSchema).array(),
                                        ),
                                      ).and(
                                        type('unknown').describe(
                                          '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                        ),
                                      ),
                                    }).describe('Represents a specific metric. '),
                                  ).and(
                                    type('unknown').describe(
                                      'The CloudWatch metric to return, including the metric name, namespace, and dimensions. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
                                    ),
                                  ),
                                  Stat: type(XmlStringMetricStatSchema).and(
                                    type('unknown').describe(
                                      '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metrics for predictive scaling are <code>Average</code> and <code>Sum</code>.</p>',
                                    ),
                                  ),
                                  'Unit?': type(MetricUnitSchema).and(
                                    type('unknown').describe(
                                      'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                                    ),
                                  ),
                                }).describe(
                                  '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                                ),
                              ).and(
                                type('unknown').describe(
                                  '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                ),
                              ),
                              'Label?': type(XmlStringMetricLabelSchema).and(
                                type('unknown').describe(
                                  'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                                ),
                              ),
                              'ReturnData?': type(
                                type(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                              ).and(
                                type('unknown').describe(
                                  '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                                ),
                              ),
                            }).describe(
                              '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                            ),
                          ).array(),
                        ),
                      ).and(
                        type('unknown').describe(
                          'One or more metric data queries to provide the data points for a capacity metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
                        ),
                      ),
                    }).describe(
                      'Describes a customized capacity metric for a predictive scaling policy.',
                    ),
                  ).and(type('unknown').describe('The customized capacity metric specification.')),
                }).describe(
                  '<p>This structure specifies the metrics and target utilization settings for a predictive scaling policy. </p> <p>You must specify either a metric pair, or a load metric and a scaling metric individually. Specifying a metric pair instead of individual metrics provides a simpler way to configure metrics for a scaling policy. You choose the metric pair, and the policy automatically knows the correct sum and average statistics to use for the load metric and the scaling metric.</p> <p>Example</p> <ul> <li> <p>You create a predictive scaling policy and specify <code>ALBRequestCount</code> as the value for the metric pair and <code>1000.0</code> as the target value. For this type of metric, you must provide the metric dimension for the corresponding target group, so you also provide a resource label for the Application Load Balancer target group that is attached to your Auto Scaling group.</p> </li> <li> <p>The number of requests the target group receives per minute provides the load metric, and the request count averaged between the members of the target group provides the scaling metric. In CloudWatch, this refers to the <code>RequestCount</code> and <code>RequestCountPerTarget</code> metrics, respectively.</p> </li> <li> <p>For optimal use of predictive scaling, you adhere to the best practice of using a dynamic scaling policy to automatically scale between the minimum capacity and maximum capacity in response to real-time changes in resource utilization.</p> </li> <li> <p>Amazon EC2 Auto Scaling consumes data points for the load metric over the last 14 days and creates an hourly load forecast for predictive scaling. (A minimum of 24 hours of data is required.)</p> </li> <li> <p>After creating the load forecast, Amazon EC2 Auto Scaling determines when to reduce or increase the capacity of your Auto Scaling group in each hour of the forecast period so that the average number of requests received by each instance is as close to 1000 requests per minute as possible at all times.</p> </li> </ul> <p>For information about using custom metrics with predictive scaling, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                ),
              ).array(),
            ),
          ).and(
            type('unknown').describe(
              '<p>This structure includes the metrics and target utilization to use for predictive scaling. </p> <p>This is an array, but we currently only support a single metric specification. That is, you can specify a target value and a single metric pair, or a target value and one scaling metric and one load metric.</p>',
            ),
          ),
          'Mode?': type(PredictiveScalingModeSchema).and(
            type('unknown').describe(
              'The predictive scaling mode. Defaults to <code>ForecastOnly</code> if not specified.',
            ),
          ),
          'SchedulingBufferTime?': type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
          ).and(
            type('unknown').describe(
              '<p>The amount of time, in seconds, by which the instance launch time can be advanced. For example, the forecast says to add capacity at 10:00 AM, and you choose to pre-launch instances by 5 minutes. In that case, the instances will be launched at 9:55 AM. The intention is to give resources time to be provisioned. It can take a few minutes to launch an EC2 instance. The actual amount of time required depends on several factors, such as the size of the instance and whether there are startup scripts to complete. </p> <p>The value must be less than the forecast interval duration of 3600 seconds (60 minutes). Defaults to 300 seconds if not specified. </p>',
            ),
          ),
          'MaxCapacityBreachBehavior?': type(PredictiveScalingMaxCapacityBreachBehaviorSchema).and(
            type('unknown').describe(
              '<p>Defines the behavior that should be applied if the forecast capacity approaches or exceeds the maximum capacity of the Auto Scaling group. Defaults to <code>HonorMaxCapacity</code> if not specified.</p> <p>The following are possible values:</p> <ul> <li> <p> <code>HonorMaxCapacity</code> - Amazon EC2 Auto Scaling cannot scale out capacity higher than the maximum capacity. The maximum capacity is enforced as a hard limit. </p> </li> <li> <p> <code>IncreaseMaxCapacity</code> - Amazon EC2 Auto Scaling can scale out capacity higher than the maximum capacity when the forecast capacity is close to or exceeds the maximum capacity. The upper limit is determined by the forecasted capacity and the value for <code>MaxCapacityBuffer</code>.</p> </li> </ul>',
            ),
          ),
          'MaxCapacityBuffer?': type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0 & number.integer <= 100'),
          ).and(
            type('unknown').describe(
              '<p>The size of the capacity buffer to use when the forecast capacity is close to or exceeds the maximum capacity. The value is specified as a percentage relative to the forecast capacity. For example, if the buffer is 10, this means a 10 percent buffer, such that if the forecast capacity is 50, and the maximum capacity is 40, then the effective maximum capacity is 55.</p> <p>If set to 0, Amazon EC2 Auto Scaling may scale capacity higher than the maximum capacity to equal but not exceed forecast capacity. </p> <p>Required if the <code>MaxCapacityBreachBehavior</code> property is set to <code>IncreaseMaxCapacity</code>, and cannot be used otherwise.</p>',
            ),
          ),
        }).describe(
          'Represents a predictive scaling policy configuration to use with Amazon EC2 Auto Scaling.',
        ),
        Action: "'PutScalingPolicy'",
        Version: "'2011-01-01'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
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
          content: { 'text/xml': { schema: resolver(PolicyARNTypeSchema) } },
        },
        '480': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '481': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
        '482': {
          description: 'ServiceLinkedRoleFailure',
          content: { 'text/xml': { schema: resolver(ServiceLinkedRoleFailureSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'PutScalingPolicy'", Version: "'2011-01-01'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
