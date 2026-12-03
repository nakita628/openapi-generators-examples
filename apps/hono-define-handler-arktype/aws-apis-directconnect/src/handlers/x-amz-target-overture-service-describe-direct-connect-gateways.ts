import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDescribeDirectConnectGatewaysHandler } from '../routes'

export const xAmzTargetOvertureServiceDescribeDirectConnectGatewaysHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeDirectConnectGateways',
  postXAmzTargetOvertureServiceDescribeDirectConnectGatewaysHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
