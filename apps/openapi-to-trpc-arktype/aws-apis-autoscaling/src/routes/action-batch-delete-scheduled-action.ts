import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionBatchDeleteScheduledActionRouter = t.router({
  getActionBatchDeleteScheduledAction: t.procedure
    .input(
      type({
        AutoScalingGroupName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ScheduledActionNames: type(XmlStringMaxLen255Schema).array(),
        Action: "'BatchDeleteScheduledAction'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchDeleteScheduledAction: t.procedure
    .input(type({ Action: "'BatchDeleteScheduledAction'", Version: "'2011-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
