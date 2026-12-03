import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDescribeHostedConnectionsHandler } from '../routes'

export const xAmzTargetOvertureServiceDescribeHostedConnectionsHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeHostedConnections',
  postXAmzTargetOvertureServiceDescribeHostedConnectionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
