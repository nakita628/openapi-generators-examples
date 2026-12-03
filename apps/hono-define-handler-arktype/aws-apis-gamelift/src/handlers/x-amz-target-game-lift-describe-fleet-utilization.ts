import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeFleetUtilizationHandler } from '../routes'

export const xAmzTargetGameLiftDescribeFleetUtilizationHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeFleetUtilization',
  postXAmzTargetGameLiftDescribeFleetUtilizationHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
