import { Hono } from 'hono'
import { postXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlansHandler } from '../routes'

export const xAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlansHandler =
  new Hono().post(
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans',
    postXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlansHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
