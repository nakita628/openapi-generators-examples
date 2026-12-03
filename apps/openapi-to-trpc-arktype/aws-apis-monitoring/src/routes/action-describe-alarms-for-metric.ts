import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DimensionSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAlarmsForMetricRouter = t.router({
  getActionDescribeAlarmsForMetric: t.procedure
    .input(
      type({
        MetricName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        Namespace: type('string')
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
        Action: "'DescribeAlarmsForMetric'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAlarmsForMetric: t.procedure
    .input(type({ Action: "'DescribeAlarmsForMetric'", Version: "'2010-08-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
