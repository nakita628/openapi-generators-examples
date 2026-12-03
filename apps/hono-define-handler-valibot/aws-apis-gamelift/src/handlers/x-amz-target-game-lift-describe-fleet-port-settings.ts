import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeFleetPortSettingsHandler } from '../routes'

export const xAmzTargetGameLiftDescribeFleetPortSettingsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeFleetPortSettings',
  postXAmzTargetGameLiftDescribeFleetPortSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
