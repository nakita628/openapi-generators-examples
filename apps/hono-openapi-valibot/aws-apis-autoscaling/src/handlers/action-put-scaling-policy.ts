import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        PolicyName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        PolicyType: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
        AdjustmentType: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        MinAdjustmentStep: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        MinAdjustmentMagnitude: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        ScalingAdjustment: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Cooldown: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        MetricAggregationType: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        ),
        StepAdjustments: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.object({
                  MetricIntervalLowerBound: v.optional(
                    v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          'The lower bound for the difference between the alarm threshold and the CloudWatch metric. If the metric value is above the breach threshold, the lower bound is inclusive (the metric must be greater than or equal to the threshold plus the lower bound). Otherwise, it is exclusive (the metric must be greater than the threshold plus the lower bound). A null value indicates negative infinity.',
                        ),
                      ),
                    ]),
                  ),
                  MetricIntervalUpperBound: v.optional(
                    v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          '<p>The upper bound for the difference between the alarm threshold and the CloudWatch metric. If the metric value is above the breach threshold, the upper bound is exclusive (the metric must be less than the threshold plus the upper bound). Otherwise, it is inclusive (the metric must be less than or equal to the threshold plus the upper bound). A null value indicates positive infinity.</p> <p>The upper bound must be greater than the lower bound.</p>',
                        ),
                      ),
                    ]),
                  ),
                  ScalingAdjustment: v.intersect([
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.pipe(
                      v.any(),
                      v.description(
                        'The amount by which to scale, based on the specified adjustment type. A positive value adds to the current capacity while a negative number removes from the current capacity. For exact capacity, you must specify a non-negative value.',
                      ),
                    ),
                  ]),
                }),
                v.description(
                  '<p>Describes information used to create a step adjustment for a step scaling policy.</p> <p>For the following examples, suppose that you have an alarm with a breach threshold of 50:</p> <ul> <li> <p>To trigger the adjustment when the metric is greater than or equal to 50 and less than 60, specify a lower bound of 0 and an upper bound of 10.</p> </li> <li> <p>To trigger the adjustment when the metric is greater than 40 and less than or equal to 50, specify a lower bound of -10 and an upper bound of 0.</p> </li> </ul> <p>There are a few rules for the step adjustments for your step policy:</p> <ul> <li> <p>The ranges of your step adjustments can\'t overlap or have a gap.</p> </li> <li> <p>At most, one step adjustment can have a null lower bound. If one step adjustment has a negative lower bound, then there must be a step adjustment with a null lower bound.</p> </li> <li> <p>At most, one step adjustment can have a null upper bound. If one step adjustment has a positive upper bound, then there must be a step adjustment with a null upper bound.</p> </li> <li> <p>The upper and lower bound can\'t be null in the same step adjustment.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html#as-scaling-steps">Step adjustments</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                ),
              ),
            ),
          ),
        ),
        EstimatedInstanceWarmup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        TargetTrackingConfiguration: v.optional(
          v.pipe(
            v.object({
              PredefinedMetricSpecification: v.optional(
                v.intersect([
                  PredefinedMetricSpecificationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A predefined metric. You must specify either a predefined metric or a customized metric.',
                    ),
                  ),
                ]),
              ),
              CustomizedMetricSpecification: v.optional(
                v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        MetricName: v.intersect([
                          MetricNameSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              'The name of the metric. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
                            ),
                          ),
                        ]),
                        Namespace: v.intersect([
                          MetricNamespaceSchema,
                          v.pipe(v.any(), v.description('The namespace of the metric.')),
                        ]),
                        Dimensions: v.intersect([
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(MetricDimensionSchema),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The dimensions of the metric.</p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                            ),
                          ),
                        ]),
                        Statistic: v.intersect([
                          MetricStatisticSchema,
                          v.pipe(v.any(), v.description('The statistic of the metric.')),
                        ]),
                        Unit: v.intersect([
                          MetricUnitSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              'The unit of the metric. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                            ),
                          ),
                        ]),
                        Metrics: v.intersect([
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.object({
                                  Id: v.intersect([
                                    XmlStringMaxLen255Schema,
                                    v.pipe(
                                      v.any(),
                                      v.description(
                                        "A short name that identifies the object's results in the response. This name must be unique among all <code>TargetTrackingMetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                                      ),
                                    ),
                                  ]),
                                  Expression: v.optional(
                                    v.intersect([
                                      XmlStringMaxLen2047Schema,
                                      v.pipe(
                                        v.any(),
                                        v.description(
                                          '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>TargetTrackingMetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                        ),
                                      ),
                                    ]),
                                  ),
                                  MetricStat: v.optional(
                                    v.intersect([
                                      v.pipe(
                                        v.object({
                                          Metric: v.intersect([
                                            v.pipe(
                                              v.object({
                                                Namespace: v.intersect([
                                                  MetricNamespaceSchema,
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                                    ),
                                                  ),
                                                ]),
                                                MetricName: v.intersect([
                                                  MetricNameSchema,
                                                  v.pipe(
                                                    v.any(),
                                                    v.description('The name of the metric.'),
                                                  ),
                                                ]),
                                                Dimensions: v.optional(
                                                  v.intersect([
                                                    v.pipe(
                                                      v.unknown(),
                                                      v.transform((input) =>
                                                        input === undefined || Array.isArray(input)
                                                          ? input
                                                          : [input],
                                                      ),
                                                      v.array(MetricDimensionSchema),
                                                    ),
                                                    v.pipe(
                                                      v.any(),
                                                      v.description(
                                                        '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                                      ),
                                                    ),
                                                  ]),
                                                ),
                                              }),
                                              v.description('Represents a specific metric. '),
                                            ),
                                            v.pipe(v.any(), v.description('The metric to use.')),
                                          ]),
                                          Stat: v.intersect([
                                            XmlStringMetricStatSchema,
                                            v.pipe(
                                              v.any(),
                                              v.description(
                                                '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metric for scaling is <code>Average</code>.</p>',
                                              ),
                                            ),
                                          ]),
                                          Unit: v.optional(
                                            v.intersect([
                                              MetricUnitSchema,
                                              v.pipe(
                                                v.any(),
                                                v.description(
                                                  'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                                                ),
                                              ),
                                            ]),
                                          ),
                                        }),
                                        v.description(
                                          '<p>This structure defines the CloudWatch metric to return, along with the statistic and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                                        ),
                                      ),
                                      v.pipe(
                                        v.any(),
                                        v.description(
                                          '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>TargetTrackingMetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                        ),
                                      ),
                                    ]),
                                  ),
                                  Label: v.optional(
                                    v.intersect([
                                      XmlStringMetricLabelSchema,
                                      v.pipe(
                                        v.any(),
                                        v.description(
                                          'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                                        ),
                                      ),
                                    ]),
                                  ),
                                  ReturnData: v.optional(
                                    v.intersect([
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      v.pipe(
                                        v.any(),
                                        v.description(
                                          '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                                        ),
                                      ),
                                    ]),
                                  ),
                                }),
                                v.description(
                                  'The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.',
                                ),
                              ),
                            ),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              'The metrics to include in the target tracking scaling policy, as a metric data query. This can include both raw metric and metric math expressions.',
                            ),
                          ),
                        ]),
                      }),
                    ),
                    v.description(
                      '<p>Represents a CloudWatch metric of your choosing for a target tracking scaling policy to use with Amazon EC2 Auto Scaling.</p> <p>To create your customized metric specification:</p> <ul> <li> <p>Add values for each required property from CloudWatch. You can use an existing metric, or a new metric that you create. To use your own metric, you must first publish the metric to CloudWatch. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html">Publish custom metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </li> <li> <p>Choose a metric that changes proportionally with capacity. The value of the metric should increase or decrease in inverse proportion to the number of capacity units. That is, the value of the metric should decrease when capacity increases.</p> </li> </ul> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a>.</p> <note> <p>Each individual service provides information about the metrics, namespace, and dimensions they use. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </note>',
                    ),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'A customized metric. You must specify either a predefined metric or a customized metric.',
                    ),
                  ),
                ]),
              ),
              TargetValue: v.intersect([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The target value for the metric.</p> <note> <p>Some metrics are based on a count instead of a percentage, such as the request count for an Application Load Balancer or the number of messages in an SQS queue. If the scaling policy specifies one of these metrics, specify the target utilization as the optimal average request or message count per instance during any one-minute interval. </p> </note>',
                  ),
                ),
              ]),
              DisableScaleIn: v.optional(
                v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      "Indicates whether scaling in by the target tracking scaling policy is disabled. If scaling in is disabled, the target tracking scaling policy doesn't remove instances from the Auto Scaling group. Otherwise, the target tracking scaling policy can remove instances from the Auto Scaling group. The default is <code>false</code>.",
                    ),
                  ),
                ]),
              ),
            }),
            v.description(
              'Represents a target tracking scaling policy configuration to use with Amazon EC2 Auto Scaling.',
            ),
          ),
        ),
        Enabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        PredictiveScalingConfiguration: v.optional(
          v.pipe(
            v.object({
              MetricSpecifications: v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.object({
                        TargetValue: v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>Specifies the target utilization.</p> <note> <p>Some metrics are based on a count instead of a percentage, such as the request count for an Application Load Balancer or the number of messages in an SQS queue. If the scaling policy specifies one of these metrics, specify the target utilization as the optimal average request or message count per instance during any one-minute interval. </p> </note>',
                            ),
                          ),
                        ]),
                        PredefinedMetricPairSpecification: v.optional(
                          v.intersect([
                            PredictiveScalingPredefinedMetricPairSchema,
                            v.pipe(
                              v.any(),
                              v.description(
                                'The predefined metric pair specification from which Amazon EC2 Auto Scaling determines the appropriate scaling metric and load metric to use.',
                              ),
                            ),
                          ]),
                        ),
                        PredefinedScalingMetricSpecification: v.optional(
                          v.intersect([
                            PredictiveScalingPredefinedScalingMetricSchema,
                            v.pipe(
                              v.any(),
                              v.description('The predefined scaling metric specification.'),
                            ),
                          ]),
                        ),
                        PredefinedLoadMetricSpecification: v.optional(
                          v.intersect([
                            PredictiveScalingPredefinedLoadMetricSchema,
                            v.pipe(
                              v.any(),
                              v.description('The predefined load metric specification.'),
                            ),
                          ]),
                        ),
                        CustomizedScalingMetricSpecification: v.optional(
                          v.intersect([
                            v.pipe(
                              v.object({
                                MetricDataQueries: v.intersect([
                                  v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(
                                      v.pipe(
                                        v.object({
                                          Id: v.intersect([
                                            XmlStringMaxLen255Schema,
                                            v.pipe(
                                              v.any(),
                                              v.description(
                                                "A short name that identifies the object's results in the response. This name must be unique among all <code>MetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                                              ),
                                            ),
                                          ]),
                                          Expression: v.optional(
                                            v.intersect([
                                              XmlStringMaxLen1023Schema,
                                              v.pipe(
                                                v.any(),
                                                v.description(
                                                  '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                                ),
                                              ),
                                            ]),
                                          ),
                                          MetricStat: v.optional(
                                            v.intersect([
                                              v.pipe(
                                                v.object({
                                                  Metric: v.intersect([
                                                    v.pipe(
                                                      v.object({
                                                        Namespace: v.intersect([
                                                          MetricNamespaceSchema,
                                                          v.pipe(
                                                            v.any(),
                                                            v.description(
                                                              'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                                            ),
                                                          ),
                                                        ]),
                                                        MetricName: v.intersect([
                                                          MetricNameSchema,
                                                          v.pipe(
                                                            v.any(),
                                                            v.description(
                                                              'The name of the metric.',
                                                            ),
                                                          ),
                                                        ]),
                                                        Dimensions: v.optional(
                                                          v.intersect([
                                                            v.pipe(
                                                              v.unknown(),
                                                              v.transform((input) =>
                                                                input === undefined ||
                                                                Array.isArray(input)
                                                                  ? input
                                                                  : [input],
                                                              ),
                                                              v.array(MetricDimensionSchema),
                                                            ),
                                                            v.pipe(
                                                              v.any(),
                                                              v.description(
                                                                '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                                              ),
                                                            ),
                                                          ]),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Represents a specific metric. ',
                                                      ),
                                                    ),
                                                    v.pipe(
                                                      v.any(),
                                                      v.description(
                                                        'The CloudWatch metric to return, including the metric name, namespace, and dimensions. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
                                                      ),
                                                    ),
                                                  ]),
                                                  Stat: v.intersect([
                                                    XmlStringMetricStatSchema,
                                                    v.pipe(
                                                      v.any(),
                                                      v.description(
                                                        '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metrics for predictive scaling are <code>Average</code> and <code>Sum</code>.</p>',
                                                      ),
                                                    ),
                                                  ]),
                                                  Unit: v.optional(
                                                    v.intersect([
                                                      MetricUnitSchema,
                                                      v.pipe(
                                                        v.any(),
                                                        v.description(
                                                          'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                                                        ),
                                                      ),
                                                    ]),
                                                  ),
                                                }),
                                                v.description(
                                                  '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                                                ),
                                              ),
                                              v.pipe(
                                                v.any(),
                                                v.description(
                                                  '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                                ),
                                              ),
                                            ]),
                                          ),
                                          Label: v.optional(
                                            v.intersect([
                                              XmlStringMetricLabelSchema,
                                              v.pipe(
                                                v.any(),
                                                v.description(
                                                  'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                                                ),
                                              ),
                                            ]),
                                          ),
                                          ReturnData: v.optional(
                                            v.intersect([
                                              v.pipe(
                                                v.string(),
                                                v.regex(
                                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                ),
                                                v.transform((input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                ),
                                              ),
                                              v.pipe(
                                                v.any(),
                                                v.description(
                                                  '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                                                ),
                                              ),
                                            ]),
                                          ),
                                        }),
                                        v.description(
                                          '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                                        ),
                                      ),
                                    ),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'One or more metric data queries to provide the data points for a scaling metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
                                    ),
                                  ),
                                ]),
                              }),
                              v.description(
                                'Describes a custom scaling metric for a predictive scaling policy.',
                              ),
                            ),
                            v.pipe(
                              v.any(),
                              v.description('The customized scaling metric specification.'),
                            ),
                          ]),
                        ),
                        CustomizedLoadMetricSpecification: v.optional(
                          v.intersect([
                            v.pipe(
                              v.object({
                                MetricDataQueries: v.intersect([
                                  v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(
                                      v.pipe(
                                        v.object({
                                          Id: v.intersect([
                                            XmlStringMaxLen255Schema,
                                            v.pipe(
                                              v.any(),
                                              v.description(
                                                "A short name that identifies the object's results in the response. This name must be unique among all <code>MetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                                              ),
                                            ),
                                          ]),
                                          Expression: v.optional(
                                            v.intersect([
                                              XmlStringMaxLen1023Schema,
                                              v.pipe(
                                                v.any(),
                                                v.description(
                                                  '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                                ),
                                              ),
                                            ]),
                                          ),
                                          MetricStat: v.optional(
                                            v.intersect([
                                              v.pipe(
                                                v.object({
                                                  Metric: v.intersect([
                                                    v.pipe(
                                                      v.object({
                                                        Namespace: v.intersect([
                                                          MetricNamespaceSchema,
                                                          v.pipe(
                                                            v.any(),
                                                            v.description(
                                                              'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                                            ),
                                                          ),
                                                        ]),
                                                        MetricName: v.intersect([
                                                          MetricNameSchema,
                                                          v.pipe(
                                                            v.any(),
                                                            v.description(
                                                              'The name of the metric.',
                                                            ),
                                                          ),
                                                        ]),
                                                        Dimensions: v.optional(
                                                          v.intersect([
                                                            v.pipe(
                                                              v.unknown(),
                                                              v.transform((input) =>
                                                                input === undefined ||
                                                                Array.isArray(input)
                                                                  ? input
                                                                  : [input],
                                                              ),
                                                              v.array(MetricDimensionSchema),
                                                            ),
                                                            v.pipe(
                                                              v.any(),
                                                              v.description(
                                                                '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                                              ),
                                                            ),
                                                          ]),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Represents a specific metric. ',
                                                      ),
                                                    ),
                                                    v.pipe(
                                                      v.any(),
                                                      v.description(
                                                        'The CloudWatch metric to return, including the metric name, namespace, and dimensions. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
                                                      ),
                                                    ),
                                                  ]),
                                                  Stat: v.intersect([
                                                    XmlStringMetricStatSchema,
                                                    v.pipe(
                                                      v.any(),
                                                      v.description(
                                                        '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metrics for predictive scaling are <code>Average</code> and <code>Sum</code>.</p>',
                                                      ),
                                                    ),
                                                  ]),
                                                  Unit: v.optional(
                                                    v.intersect([
                                                      MetricUnitSchema,
                                                      v.pipe(
                                                        v.any(),
                                                        v.description(
                                                          'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                                                        ),
                                                      ),
                                                    ]),
                                                  ),
                                                }),
                                                v.description(
                                                  '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                                                ),
                                              ),
                                              v.pipe(
                                                v.any(),
                                                v.description(
                                                  '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                                ),
                                              ),
                                            ]),
                                          ),
                                          Label: v.optional(
                                            v.intersect([
                                              XmlStringMetricLabelSchema,
                                              v.pipe(
                                                v.any(),
                                                v.description(
                                                  'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                                                ),
                                              ),
                                            ]),
                                          ),
                                          ReturnData: v.optional(
                                            v.intersect([
                                              v.pipe(
                                                v.string(),
                                                v.regex(
                                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                ),
                                                v.transform((input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                ),
                                              ),
                                              v.pipe(
                                                v.any(),
                                                v.description(
                                                  '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                                                ),
                                              ),
                                            ]),
                                          ),
                                        }),
                                        v.description(
                                          '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                                        ),
                                      ),
                                    ),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'One or more metric data queries to provide the data points for a load metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
                                    ),
                                  ),
                                ]),
                              }),
                              v.description(
                                'Describes a custom load metric for a predictive scaling policy.',
                              ),
                            ),
                            v.pipe(
                              v.any(),
                              v.description('The customized load metric specification.'),
                            ),
                          ]),
                        ),
                        CustomizedCapacityMetricSpecification: v.optional(
                          v.intersect([
                            v.pipe(
                              v.object({
                                MetricDataQueries: v.intersect([
                                  v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(
                                      v.pipe(
                                        v.object({
                                          Id: v.intersect([
                                            XmlStringMaxLen255Schema,
                                            v.pipe(
                                              v.any(),
                                              v.description(
                                                "A short name that identifies the object's results in the response. This name must be unique among all <code>MetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                                              ),
                                            ),
                                          ]),
                                          Expression: v.optional(
                                            v.intersect([
                                              XmlStringMaxLen1023Schema,
                                              v.pipe(
                                                v.any(),
                                                v.description(
                                                  '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                                ),
                                              ),
                                            ]),
                                          ),
                                          MetricStat: v.optional(
                                            v.intersect([
                                              v.pipe(
                                                v.object({
                                                  Metric: v.intersect([
                                                    v.pipe(
                                                      v.object({
                                                        Namespace: v.intersect([
                                                          MetricNamespaceSchema,
                                                          v.pipe(
                                                            v.any(),
                                                            v.description(
                                                              'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                                            ),
                                                          ),
                                                        ]),
                                                        MetricName: v.intersect([
                                                          MetricNameSchema,
                                                          v.pipe(
                                                            v.any(),
                                                            v.description(
                                                              'The name of the metric.',
                                                            ),
                                                          ),
                                                        ]),
                                                        Dimensions: v.optional(
                                                          v.intersect([
                                                            v.pipe(
                                                              v.unknown(),
                                                              v.transform((input) =>
                                                                input === undefined ||
                                                                Array.isArray(input)
                                                                  ? input
                                                                  : [input],
                                                              ),
                                                              v.array(MetricDimensionSchema),
                                                            ),
                                                            v.pipe(
                                                              v.any(),
                                                              v.description(
                                                                '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                                              ),
                                                            ),
                                                          ]),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Represents a specific metric. ',
                                                      ),
                                                    ),
                                                    v.pipe(
                                                      v.any(),
                                                      v.description(
                                                        'The CloudWatch metric to return, including the metric name, namespace, and dimensions. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
                                                      ),
                                                    ),
                                                  ]),
                                                  Stat: v.intersect([
                                                    XmlStringMetricStatSchema,
                                                    v.pipe(
                                                      v.any(),
                                                      v.description(
                                                        '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metrics for predictive scaling are <code>Average</code> and <code>Sum</code>.</p>',
                                                      ),
                                                    ),
                                                  ]),
                                                  Unit: v.optional(
                                                    v.intersect([
                                                      MetricUnitSchema,
                                                      v.pipe(
                                                        v.any(),
                                                        v.description(
                                                          'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                                                        ),
                                                      ),
                                                    ]),
                                                  ),
                                                }),
                                                v.description(
                                                  '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                                                ),
                                              ),
                                              v.pipe(
                                                v.any(),
                                                v.description(
                                                  '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                                ),
                                              ),
                                            ]),
                                          ),
                                          Label: v.optional(
                                            v.intersect([
                                              XmlStringMetricLabelSchema,
                                              v.pipe(
                                                v.any(),
                                                v.description(
                                                  'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                                                ),
                                              ),
                                            ]),
                                          ),
                                          ReturnData: v.optional(
                                            v.intersect([
                                              v.pipe(
                                                v.string(),
                                                v.regex(
                                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                ),
                                                v.transform((input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                ),
                                              ),
                                              v.pipe(
                                                v.any(),
                                                v.description(
                                                  '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                                                ),
                                              ),
                                            ]),
                                          ),
                                        }),
                                        v.description(
                                          '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                                        ),
                                      ),
                                    ),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'One or more metric data queries to provide the data points for a capacity metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
                                    ),
                                  ),
                                ]),
                              }),
                              v.description(
                                'Describes a customized capacity metric for a predictive scaling policy.',
                              ),
                            ),
                            v.pipe(
                              v.any(),
                              v.description('The customized capacity metric specification.'),
                            ),
                          ]),
                        ),
                      }),
                      v.description(
                        '<p>This structure specifies the metrics and target utilization settings for a predictive scaling policy. </p> <p>You must specify either a metric pair, or a load metric and a scaling metric individually. Specifying a metric pair instead of individual metrics provides a simpler way to configure metrics for a scaling policy. You choose the metric pair, and the policy automatically knows the correct sum and average statistics to use for the load metric and the scaling metric.</p> <p>Example</p> <ul> <li> <p>You create a predictive scaling policy and specify <code>ALBRequestCount</code> as the value for the metric pair and <code>1000.0</code> as the target value. For this type of metric, you must provide the metric dimension for the corresponding target group, so you also provide a resource label for the Application Load Balancer target group that is attached to your Auto Scaling group.</p> </li> <li> <p>The number of requests the target group receives per minute provides the load metric, and the request count averaged between the members of the target group provides the scaling metric. In CloudWatch, this refers to the <code>RequestCount</code> and <code>RequestCountPerTarget</code> metrics, respectively.</p> </li> <li> <p>For optimal use of predictive scaling, you adhere to the best practice of using a dynamic scaling policy to automatically scale between the minimum capacity and maximum capacity in response to real-time changes in resource utilization.</p> </li> <li> <p>Amazon EC2 Auto Scaling consumes data points for the load metric over the last 14 days and creates an hourly load forecast for predictive scaling. (A minimum of 24 hours of data is required.)</p> </li> <li> <p>After creating the load forecast, Amazon EC2 Auto Scaling determines when to reduce or increase the capacity of your Auto Scaling group in each hour of the forecast period so that the average number of requests received by each instance is as close to 1000 requests per minute as possible at all times.</p> </li> </ul> <p>For information about using custom metrics with predictive scaling, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                      ),
                    ),
                  ),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>This structure includes the metrics and target utilization to use for predictive scaling. </p> <p>This is an array, but we currently only support a single metric specification. That is, you can specify a target value and a single metric pair, or a target value and one scaling metric and one load metric.</p>',
                  ),
                ),
              ]),
              Mode: v.optional(
                v.intersect([
                  PredictiveScalingModeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The predictive scaling mode. Defaults to <code>ForecastOnly</code> if not specified.',
                    ),
                  ),
                ]),
              ),
              SchedulingBufferTime: v.optional(
                v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The amount of time, in seconds, by which the instance launch time can be advanced. For example, the forecast says to add capacity at 10:00 AM, and you choose to pre-launch instances by 5 minutes. In that case, the instances will be launched at 9:55 AM. The intention is to give resources time to be provisioned. It can take a few minutes to launch an EC2 instance. The actual amount of time required depends on several factors, such as the size of the instance and whether there are startup scripts to complete. </p> <p>The value must be less than the forecast interval duration of 3600 seconds (60 minutes). Defaults to 300 seconds if not specified. </p>',
                    ),
                  ),
                ]),
              ),
              MaxCapacityBreachBehavior: v.optional(
                v.intersect([
                  PredictiveScalingMaxCapacityBreachBehaviorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Defines the behavior that should be applied if the forecast capacity approaches or exceeds the maximum capacity of the Auto Scaling group. Defaults to <code>HonorMaxCapacity</code> if not specified.</p> <p>The following are possible values:</p> <ul> <li> <p> <code>HonorMaxCapacity</code> - Amazon EC2 Auto Scaling cannot scale out capacity higher than the maximum capacity. The maximum capacity is enforced as a hard limit. </p> </li> <li> <p> <code>IncreaseMaxCapacity</code> - Amazon EC2 Auto Scaling can scale out capacity higher than the maximum capacity when the forecast capacity is close to or exceeds the maximum capacity. The upper limit is determined by the forecasted capacity and the value for <code>MaxCapacityBuffer</code>.</p> </li> </ul>',
                    ),
                  ),
                ]),
              ),
              MaxCapacityBuffer: v.optional(
                v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                    v.maxValue(100),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The size of the capacity buffer to use when the forecast capacity is close to or exceeds the maximum capacity. The value is specified as a percentage relative to the forecast capacity. For example, if the buffer is 10, this means a 10 percent buffer, such that if the forecast capacity is 50, and the maximum capacity is 40, then the effective maximum capacity is 55.</p> <p>If set to 0, Amazon EC2 Auto Scaling may scale capacity higher than the maximum capacity to equal but not exceed forecast capacity. </p> <p>Required if the <code>MaxCapacityBreachBehavior</code> property is set to <code>IncreaseMaxCapacity</code>, and cannot be used otherwise.</p>',
                    ),
                  ),
                ]),
              ),
            }),
            v.description(
              'Represents a predictive scaling policy configuration to use with Amazon EC2 Auto Scaling.',
            ),
          ),
        ),
        Action: v.literal('PutScalingPolicy'),
        Version: v.literal('2011-01-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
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
      v.object({ Action: v.literal('PutScalingPolicy'), Version: v.literal('2011-01-01') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
