import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceAcceptDirectConnectGatewayAssociationProposalHandler } from '../routes'

export const xAmzTargetOvertureServiceAcceptDirectConnectGatewayAssociationProposalHandler =
  new Hono().post(
    '/#X-Amz-Target=OvertureService.AcceptDirectConnectGatewayAssociationProposal',
    postXAmzTargetOvertureServiceAcceptDirectConnectGatewayAssociationProposalHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
