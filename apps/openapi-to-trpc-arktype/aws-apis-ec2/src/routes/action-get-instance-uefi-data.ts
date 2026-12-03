import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetInstanceUefiDataRouter = t.router({
  getActionGetInstanceUefiData: t.procedure
    .input(
      type({
        InstanceId: 'string',
        'DryRun?': 'boolean',
        Action: "'GetInstanceUefiData'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetInstanceUefiData: t.procedure
    .input(type({ Action: "'GetInstanceUefiData'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
