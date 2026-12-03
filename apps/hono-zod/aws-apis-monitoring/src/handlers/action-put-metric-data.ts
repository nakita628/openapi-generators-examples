import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  DimensionSchema,
  MetricNameSchema,
  TimestampSchema,
  StandardUnitSchema,
} from '../components'

export const actionPutMetricDataHandler = new Hono()
  .get(
    '/#Action=PutMetricData',
    sValidator(
      'query',
      z.object({
        Namespace: z
          .string()
          .regex(/[^:].*/)
          .min(1)
          .max(255),
        MetricData: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .object({
                MetricName: z.intersection(
                  MetricNameSchema,
                  z.any().meta({ description: 'The name of the metric.' }),
                ),
                Dimensions: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(DimensionSchema).max(30),
                    ),
                    z.any().meta({ description: 'The dimensions associated with the metric. ' }),
                  )
                  .exactOptional(),
                Timestamp: z
                  .intersection(
                    TimestampSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'The time the metric data was received, expressed as the number of milliseconds since Jan 1, 1970 00:00:00 UTC.',
                      }),
                  )
                  .exactOptional(),
                Value: z
                  .intersection(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          '<p>The value for the metric.</p> <p>Although the parameter accepts numbers of type Double, CloudWatch rejects values that are either too small or too large. Values must be in the range of -2^360 to 2^360. In addition, special values (for example, NaN, +Infinity, -Infinity) are not supported.</p>',
                      }),
                  )
                  .exactOptional(),
                StatisticValues: z
                  .intersection(
                    z
                      .object({
                        SampleCount: z.intersection(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                          z
                            .any()
                            .meta({
                              description: 'The number of samples used for the statistic set.',
                            }),
                        ),
                        Sum: z.intersection(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                          z.any().meta({ description: 'The sum of values for the sample set.' }),
                        ),
                        Minimum: z.intersection(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                          z.any().meta({ description: 'The minimum value of the sample set.' }),
                        ),
                        Maximum: z.intersection(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                          z.any().meta({ description: 'The maximum value of the sample set.' }),
                        ),
                      })
                      .meta({
                        description:
                          'Represents a set of statistics that describes a specific metric. ',
                      }),
                    z.any().meta({ description: 'The statistical values for the metric.' }),
                  )
                  .exactOptional(),
                Values: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        ),
                      ),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          '<p>Array of numbers representing the values for the metric during the period. Each unique value is listed just once in this array, and the corresponding number in the <code>Counts</code> array specifies the number of times that value occurred during the period. You can include up to 150 unique values in each <code>PutMetricData</code> action that specifies a <code>Values</code> array.</p> <p>Although the <code>Values</code> array accepts numbers of type <code>Double</code>, CloudWatch rejects values that are either too small or too large. Values must be in the range of -2^360 to 2^360. In addition, special values (for example, NaN, +Infinity, -Infinity) are not supported.</p>',
                      }),
                  )
                  .exactOptional(),
                Counts: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        ),
                      ),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          '<p>Array of numbers that is used along with the <code>Values</code> array. Each number in the <code>Count</code> array is the number of times the corresponding value in the <code>Values</code> array occurred during the period. </p> <p>If you omit the <code>Counts</code> array, the default of 1 is used as the value for each count. If you include a <code>Counts</code> array, it must include the same amount of values as the <code>Values</code> array.</p>',
                      }),
                  )
                  .exactOptional(),
                Unit: z
                  .intersection(
                    StandardUnitSchema,
                    z
                      .any()
                      .meta({
                        description:
                          '<p>When you are using a <code>Put</code> operation, this defines what unit you want to use when storing the metric.</p> <p>In a <code>Get</code> operation, this displays the unit that is used for the metric.</p>',
                      }),
                  )
                  .exactOptional(),
                StorageResolution: z
                  .intersection(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(1),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          '<p>Valid values are 1 and 60. Setting this to 1 specifies this metric as a high-resolution metric, so that CloudWatch stores the metric with sub-minute resolution down to one second. Setting this to 60 specifies this metric as a regular-resolution metric, which CloudWatch stores at 1-minute resolution. Currently, high resolution is available only for custom metrics. For more information about high-resolution metrics, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html#high-resolution-metrics">High-Resolution Metrics</a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>This field is optional, if you do not specify it the default of 60 is used.</p>',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'Encapsulates the information sent to either create a metric or add new values to be aggregated into an existing metric.',
              }),
          ),
        ),
        Action: z.literal('PutMetricData'),
        Version: z.literal('2010-08-01'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=PutMetricData',
    sValidator(
      'query',
      z.object({ Action: z.literal('PutMetricData'), Version: z.literal('2010-08-01') }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
