import { t, type UnwrapSchema } from 'elysia'
import { DimensionSchema } from '../../components/schemas'

export const ActionGetmetricstatisticsModel = {
  GET_GetMetricStatisticsQuery: t.Object({
    Namespace: t.String({ pattern: '[^:].*', minLength: 1, maxLength: 255 }),
    MetricName: t.String({ minLength: 1, maxLength: 255 }),
    Dimensions: t.Optional(t.Array(DimensionSchema, { maxItems: 30 })),
    StartTime: t.Date(),
    EndTime: t.Date(),
    Period: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
    Statistics: t.Optional(
      t.Array(
        t.UnionEnum(['SampleCount', 'Average', 'Sum', 'Minimum', 'Maximum'], {
          default: undefined,
        }),
        { minItems: 1, maxItems: 5 },
      ),
    ),
    ExtendedStatistics: t.Optional(t.Array(t.String(), { minItems: 1, maxItems: 10 })),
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
    Action: t.Literal('GetMetricStatistics'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_GetMetricStatisticsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetMetricStatisticsQuery: t.Object({
    Action: t.Literal('GetMetricStatistics'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_GetMetricStatisticsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetmetricstatisticsModel = {
  [k in keyof typeof ActionGetmetricstatisticsModel]: UnwrapSchema<
    (typeof ActionGetmetricstatisticsModel)[k]
  >
}
