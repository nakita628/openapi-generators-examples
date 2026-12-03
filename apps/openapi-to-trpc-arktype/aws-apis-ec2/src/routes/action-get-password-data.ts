import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetPasswordDataRouter = t.router({
  getActionGetPasswordData: t.procedure
    .input(
      type({
        InstanceId: 'string',
        'DryRun?': 'boolean',
        Action: "'GetPasswordData'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetPasswordData: t.procedure
    .input(type({ Action: "'GetPasswordData'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
