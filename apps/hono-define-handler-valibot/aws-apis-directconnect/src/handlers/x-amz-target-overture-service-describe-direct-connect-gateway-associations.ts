import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationsHandler } from '../routes'

export const xAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationsHandler =
  new Hono().post(
    '/#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociations',
    postXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
