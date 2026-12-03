import { Hono } from 'hono'
import { postXAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlanHandler } from '../routes'

export const xAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlanHandler =
  new Hono().post(
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan',
    postXAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlanHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
