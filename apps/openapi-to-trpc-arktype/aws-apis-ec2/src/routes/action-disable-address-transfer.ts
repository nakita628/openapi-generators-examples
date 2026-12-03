import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisableAddressTransferRouter = t.router({
  getActionDisableAddressTransfer: t.procedure
    .input(
      type({
        AllocationId: 'string',
        'DryRun?': 'boolean',
        Action: "'DisableAddressTransfer'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableAddressTransfer: t.procedure
    .input(type({ Action: "'DisableAddressTransfer'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
