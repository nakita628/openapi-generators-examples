import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InstanceEventWindowTimeRangeRequestSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyInstanceEventWindowRouter = t.router({
  getActionModifyInstanceEventWindow: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'Name?': 'string',
        InstanceEventWindowId: 'string',
        'TimeRange?': type(InstanceEventWindowTimeRangeRequestSchema).array(),
        'CronExpression?': 'string',
        Action: "'ModifyInstanceEventWindow'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstanceEventWindow: t.procedure
    .input(type({ Action: "'ModifyInstanceEventWindow'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
