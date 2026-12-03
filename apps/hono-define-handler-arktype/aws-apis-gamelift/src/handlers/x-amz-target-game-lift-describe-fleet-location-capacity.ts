import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeFleetLocationCapacityHandler } from '../routes'

export const xAmzTargetGameLiftDescribeFleetLocationCapacityHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeFleetLocationCapacity',
  postXAmzTargetGameLiftDescribeFleetLocationCapacityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
