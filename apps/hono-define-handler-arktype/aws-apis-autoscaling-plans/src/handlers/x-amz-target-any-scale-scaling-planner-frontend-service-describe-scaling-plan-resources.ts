import { Hono } from 'hono'
import { postXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResourcesHandler } from '../routes'

export const xAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResourcesHandler =
  new Hono().post(
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources',
    postXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResourcesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
