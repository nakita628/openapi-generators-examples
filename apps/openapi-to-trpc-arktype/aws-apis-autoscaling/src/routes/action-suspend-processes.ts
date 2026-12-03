import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionSuspendProcessesRouter = t.router({
  getActionSuspendProcesses: t.procedure
    .input(
      type({
        AutoScalingGroupName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'ScalingProcesses?': type(XmlStringMaxLen255Schema).array(),
        Action: "'SuspendProcesses'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSuspendProcesses: t.procedure
    .input(type({ Action: "'SuspendProcesses'", Version: "'2011-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
