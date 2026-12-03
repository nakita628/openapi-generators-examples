import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationProposalsHandler } from '../routes'

export const xAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationProposalsHandler =
  new Hono().post(
    '/#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociationProposals',
    postXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationProposalsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
