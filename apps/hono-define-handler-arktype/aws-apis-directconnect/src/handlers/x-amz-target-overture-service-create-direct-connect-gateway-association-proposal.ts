import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationProposalHandler } from '../routes'

export const xAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationProposalHandler =
  new Hono().post(
    '/#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociationProposal',
    postXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationProposalHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
