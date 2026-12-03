import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionResetAddressAttributeRouter = t.router({
  getActionResetAddressAttribute: t.procedure
    .input(
      type({
        AllocationId: 'string',
        Attribute: "'domain-name'",
        'DryRun?': 'boolean',
        Action: "'ResetAddressAttribute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetAddressAttribute: t.procedure
    .input(type({ Action: "'ResetAddressAttribute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
