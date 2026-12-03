import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ScheduledUpdateGroupActionRequestSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchPutScheduledUpdateGroupActionRouter = t.router({
  getActionBatchPutScheduledUpdateGroupAction: t.procedure
    .input(
      type({
        AutoScalingGroupName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ScheduledUpdateGroupActions: type(ScheduledUpdateGroupActionRequestSchema).array(),
        Action: "'BatchPutScheduledUpdateGroupAction'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchPutScheduledUpdateGroupAction: t.procedure
    .input(type({ Action: "'BatchPutScheduledUpdateGroupAction'", Version: "'2011-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
