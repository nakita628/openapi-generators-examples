import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeFleetCapacityHandler } from '../routes'

export const xAmzTargetGameLiftDescribeFleetCapacityHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeFleetCapacity',
  postXAmzTargetGameLiftDescribeFleetCapacityHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
