import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteInstanceEventWindowRouter = t.router({
  getActionDeleteInstanceEventWindow: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'ForceDelete?': 'boolean',
        InstanceEventWindowId: 'string',
        Action: "'DeleteInstanceEventWindow'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteInstanceEventWindow: t.procedure
    .input(type({ Action: "'DeleteInstanceEventWindow'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
