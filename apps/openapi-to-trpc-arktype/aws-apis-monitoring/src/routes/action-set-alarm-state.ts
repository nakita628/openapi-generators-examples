import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionSetAlarmStateRouter = t.router({
  getActionSetAlarmState: t.procedure
    .input(
      type({
        AlarmName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        StateValue: "'OK' | 'ALARM' | 'INSUFFICIENT_DATA'",
        StateReason: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1023 || ctx.mustBe('at most 1023 characters')),
        'StateReasonData?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters')),
        Action: "'SetAlarmState'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetAlarmState: t.procedure
    .input(type({ Action: "'SetAlarmState'", Version: "'2010-08-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
