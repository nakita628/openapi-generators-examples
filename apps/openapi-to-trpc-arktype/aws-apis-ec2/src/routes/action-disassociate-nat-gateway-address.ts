import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ElasticIpAssociationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDisassociateNatGatewayAddressRouter = t.router({
  getActionDisassociateNatGatewayAddress: t.procedure
    .input(
      type({
        NatGatewayId: 'string',
        AssociationId: type(type(ElasticIpAssociationIdSchema).and('unknown')).array(),
        'MaxDrainDurationSeconds?': 'number.integer >= 1 & number.integer <= 4000',
        'DryRun?': 'boolean',
        Action: "'DisassociateNatGatewayAddress'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateNatGatewayAddress: t.procedure
    .input(type({ Action: "'DisassociateNatGatewayAddress'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
