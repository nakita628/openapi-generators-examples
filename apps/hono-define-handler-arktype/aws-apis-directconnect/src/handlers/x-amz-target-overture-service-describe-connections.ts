import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDescribeConnectionsHandler } from '../routes'

export const xAmzTargetOvertureServiceDescribeConnectionsHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeConnections',
  postXAmzTargetOvertureServiceDescribeConnectionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
