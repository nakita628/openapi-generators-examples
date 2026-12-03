import { Hono } from 'hono'
import { postXAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlanHandler } from '../routes'

export const xAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlanHandler =
  new Hono().post(
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan',
    postXAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlanHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
