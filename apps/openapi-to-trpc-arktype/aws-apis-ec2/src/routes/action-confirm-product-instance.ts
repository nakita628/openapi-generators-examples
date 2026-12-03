import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionConfirmProductInstanceRouter = t.router({
  getActionConfirmProductInstance: t.procedure
    .input(
      type({
        InstanceId: 'string',
        ProductCode: 'string',
        'DryRun?': 'boolean',
        Action: "'ConfirmProductInstance'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionConfirmProductInstance: t.procedure
    .input(type({ Action: "'ConfirmProductInstance'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
