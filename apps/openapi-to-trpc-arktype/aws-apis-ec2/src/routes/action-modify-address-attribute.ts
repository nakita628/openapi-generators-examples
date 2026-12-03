import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyAddressAttributeRouter = t.router({
  getActionModifyAddressAttribute: t.procedure
    .input(
      type({
        AllocationId: 'string',
        'DomainName?': 'string',
        'DryRun?': 'boolean',
        Action: "'ModifyAddressAttribute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyAddressAttribute: t.procedure
    .input(type({ Action: "'ModifyAddressAttribute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
