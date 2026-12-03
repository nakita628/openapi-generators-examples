import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeVpcPeeringConnectionsHandler } from '../routes'

export const xAmzTargetGameLiftDescribeVpcPeeringConnectionsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeVpcPeeringConnections',
  postXAmzTargetGameLiftDescribeVpcPeeringConnectionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
