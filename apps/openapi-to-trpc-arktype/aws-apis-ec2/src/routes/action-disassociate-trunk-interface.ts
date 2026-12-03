import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisassociateTrunkInterfaceRouter = t.router({
  getActionDisassociateTrunkInterface: t.procedure
    .input(
      type({
        AssociationId: 'string',
        'ClientToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'DisassociateTrunkInterface'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateTrunkInterface: t.procedure
    .input(type({ Action: "'DisassociateTrunkInterface'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
