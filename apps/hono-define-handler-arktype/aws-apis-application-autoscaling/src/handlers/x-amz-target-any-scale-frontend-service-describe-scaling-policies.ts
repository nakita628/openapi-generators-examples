import { Hono } from 'hono'
import { postXAmzTargetAnyScaleFrontendServiceDescribeScalingPoliciesHandler } from '../routes'

export const xAmzTargetAnyScaleFrontendServiceDescribeScalingPoliciesHandler = new Hono().post(
  '/#X-Amz-Target=AnyScaleFrontendService.DescribeScalingPolicies',
  postXAmzTargetAnyScaleFrontendServiceDescribeScalingPoliciesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
