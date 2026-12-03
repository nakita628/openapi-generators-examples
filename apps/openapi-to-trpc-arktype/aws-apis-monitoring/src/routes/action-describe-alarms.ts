import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AlarmNameSchema, AlarmTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAlarmsRouter = t.router({
  getActionDescribeAlarms: t.procedure
    .input(
      type({
        'AlarmNames?': type(type(AlarmNameSchema).array()).and(type('unknown[] <= 100')),
        'AlarmNamePrefix?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'AlarmTypes?': type(AlarmTypeSchema).array(),
        'ChildrenOfAlarmName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'ParentsOfAlarmName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'StateValue?': "'OK' | 'ALARM' | 'INSUFFICIENT_DATA'",
        'ActionPrefix?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'MaxRecords?': 'number.integer >= 1 & number.integer <= 100',
        'NextToken?': 'string',
        Action: "'DescribeAlarms'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAlarms: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeAlarms'",
        Version: "'2010-08-01'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
