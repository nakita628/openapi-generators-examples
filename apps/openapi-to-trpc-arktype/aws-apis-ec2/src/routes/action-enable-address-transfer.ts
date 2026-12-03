import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionEnableAddressTransferRouter = t.router({
  getActionEnableAddressTransfer: t.procedure
    .input(
      type({
        AllocationId: 'string',
        TransferAccountId: 'string',
        'DryRun?': 'boolean',
        Action: "'EnableAddressTransfer'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableAddressTransfer: t.procedure
    .input(type({ Action: "'EnableAddressTransfer'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
