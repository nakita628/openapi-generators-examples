import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisassociateAddressRouter = t.router({
  getActionDisassociateAddress: t.procedure
    .input(
      type({
        'AssociationId?': 'string',
        'PublicIp?': 'string',
        'DryRun?': 'boolean',
        Action: "'DisassociateAddress'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateAddress: t.procedure
    .input(type({ Action: "'DisassociateAddress'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
