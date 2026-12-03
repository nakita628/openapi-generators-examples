import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeGameServerInstancesHandler } from '../routes'

export const xAmzTargetGameLiftDescribeGameServerInstancesHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeGameServerInstances',
  postXAmzTargetGameLiftDescribeGameServerInstancesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
