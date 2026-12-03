import { t, type UnwrapSchema } from 'elysia'
import { DimensionSchema } from '../../components/schemas'

export const ActionDescribealarmsformetricModel = {
  GET_DescribeAlarmsForMetricQuery: t.Object({
    MetricName: t.String({ minLength: 1, maxLength: 255 }),
    Namespace: t.String({ pattern: '[^:].*', minLength: 1, maxLength: 255 }),
    Statistic: t.Optional(
      t.UnionEnum(['SampleCount', 'Average', 'Sum', 'Minimum', 'Maximum'], { default: undefined }),
    ),
    ExtendedStatistic: t.Optional(t.String()),
    Dimensions: t.Optional(t.Array(DimensionSchema, { maxItems: 30 })),
    Period: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    Unit: t.Optional(
      t.UnionEnum(
        [
          'Seconds',
          'Microseconds',
          'Milliseconds',
          'Bytes',
          'Kilobytes',
          'Megabytes',
          'Gigabytes',
          'Terabytes',
          'Bits',
          'Kilobits',
          'Megabits',
          'Gigabits',
          'Terabits',
          'Percent',
          'Count',
          'Bytes/Second',
          'Kilobytes/Second',
          'Megabytes/Second',
          'Gigabytes/Second',
          'Terabytes/Second',
          'Bits/Second',
          'Kilobits/Second',
          'Megabits/Second',
          'Gigabits/Second',
          'Terabits/Second',
          'Count/Second',
          'None',
        ],
        { default: undefined },
      ),
    ),
    Action: t.Literal('DescribeAlarmsForMetric'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_DescribeAlarmsForMetricHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeAlarmsForMetricQuery: t.Object({
    Action: t.Literal('DescribeAlarmsForMetric'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_DescribeAlarmsForMetricHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribealarmsformetricModel = {
  [k in keyof typeof ActionDescribealarmsformetricModel]: UnwrapSchema<
    (typeof ActionDescribealarmsformetricModel)[k]
  >
}
