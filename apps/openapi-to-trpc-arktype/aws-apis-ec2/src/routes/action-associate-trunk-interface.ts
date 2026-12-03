import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAssociateTrunkInterfaceRouter = t.router({
  getActionAssociateTrunkInterface: t.procedure
    .input(
      type({
        BranchInterfaceId: 'string',
        TrunkInterfaceId: 'string',
        'VlanId?': 'number.integer',
        'GreKey?': 'number.integer',
        'ClientToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'AssociateTrunkInterface'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateTrunkInterface: t.procedure
    .input(type({ Action: "'AssociateTrunkInterface'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
