import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDescribeVirtualGatewaysHandler } from '../routes'

export const xAmzTargetOvertureServiceDescribeVirtualGatewaysHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeVirtualGateways',
  postXAmzTargetOvertureServiceDescribeVirtualGatewaysHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
