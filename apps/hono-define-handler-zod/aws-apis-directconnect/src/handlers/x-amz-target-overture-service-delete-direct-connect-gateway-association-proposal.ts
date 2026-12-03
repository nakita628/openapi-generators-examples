import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationProposalHandler } from '../routes'

export const xAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationProposalHandler =
  new Hono().post(
    '/#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociationProposal',
    postXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationProposalHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
