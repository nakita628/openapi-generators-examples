import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeFleetLocationAttributesHandler } from '../routes'

export const xAmzTargetGameLiftDescribeFleetLocationAttributesHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeFleetLocationAttributes',
  postXAmzTargetGameLiftDescribeFleetLocationAttributesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
