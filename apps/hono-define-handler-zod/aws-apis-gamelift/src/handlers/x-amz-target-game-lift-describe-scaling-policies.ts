import { Hono } from 'hono'
import { postXAmzTargetGameLiftDescribeScalingPoliciesHandler } from '../routes'

export const xAmzTargetGameLiftDescribeScalingPoliciesHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeScalingPolicies',
  postXAmzTargetGameLiftDescribeScalingPoliciesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
