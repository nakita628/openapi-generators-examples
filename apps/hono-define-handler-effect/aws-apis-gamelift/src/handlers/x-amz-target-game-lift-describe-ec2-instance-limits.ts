import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeEC2InstanceLimitsHandler } from '../routes'

export const xAmzTargetGameLiftDescribeEc2InstanceLimitsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeEC2InstanceLimits',
  postXAmzTargetGameLiftDescribeEC2InstanceLimitsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
