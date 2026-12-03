import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeRuntimeConfigurationHandler } from '../routes'

export const xAmzTargetGameLiftDescribeRuntimeConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeRuntimeConfiguration',
  postXAmzTargetGameLiftDescribeRuntimeConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
