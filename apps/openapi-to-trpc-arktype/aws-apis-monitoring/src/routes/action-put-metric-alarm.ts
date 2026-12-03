import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DimensionSchema,
  MetricDataQuerySchema,
  ResourceNameSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionPutMetricAlarmRouter = t.router({
  getActionPutMetricAlarm: t.procedure
    .input(
      type({
        AlarmName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'AlarmDescription?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'ActionsEnabled?': 'boolean',
        'OKActions?': type(type(ResourceNameSchema).array()).and(type('unknown[] <= 5')),
        'AlarmActions?': type(type(ResourceNameSchema).array()).and(type('unknown[] <= 5')),
        'InsufficientDataActions?': type(type(ResourceNameSchema).array()).and(
          type('unknown[] <= 5'),
        ),
        'MetricName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'Namespace?': type('string')
          .and(/[^:].*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'Statistic?': "'SampleCount' | 'Average' | 'Sum' | 'Minimum' | 'Maximum'",
        'ExtendedStatistic?': 'string',
        'Dimensions?': type(type(DimensionSchema).array()).and(type('unknown[] <= 30')),
        'Period?': 'number.integer >= 1',
        'Unit?': type.enumerated(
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
        ),
        EvaluationPeriods: 'number.integer >= 1',
        'DatapointsToAlarm?': 'number.integer >= 1',
        'Threshold?': 'number',
        ComparisonOperator:
          "'GreaterThanOrEqualToThreshold' | 'GreaterThanThreshold' | 'LessThanThreshold' | 'LessThanOrEqualToThreshold' | 'LessThanLowerOrGreaterThanUpperThreshold' | 'LessThanLowerThreshold' | 'GreaterThanUpperThreshold'",
        'TreatMissingData?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'EvaluateLowSampleCountPercentile?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'Metrics?': type(MetricDataQuerySchema).array(),
        'Tags?': type(TagSchema).array(),
        'ThresholdMetricId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        Action: "'PutMetricAlarm'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutMetricAlarm: t.procedure
    .input(type({ Action: "'PutMetricAlarm'", Version: "'2010-08-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
