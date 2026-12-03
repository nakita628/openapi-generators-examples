import { initTRPC, TRPCError } from '@trpc/server'
import {
  AcceptDirectConnectGatewayAssociationProposalRequestSchema,
  AcceptDirectConnectGatewayAssociationProposalResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceAcceptDirectConnectGatewayAssociationProposalRouter =
  t.router({
    postXAmzTargetOvertureServiceAcceptDirectConnectGatewayAssociationProposal: t.procedure
      .input(AcceptDirectConnectGatewayAssociationProposalRequestSchema)
      .output(AcceptDirectConnectGatewayAssociationProposalResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
