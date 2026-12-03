import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeFleetLocationUtilizationHandler } from '../routes'

export const xAmzTargetGameLiftDescribeFleetLocationUtilizationHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeFleetLocationUtilization',
  postXAmzTargetGameLiftDescribeFleetLocationUtilizationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
