import { Hono } from 'hono'
import { postXAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlanHandler } from '../routes'

export const xAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlanHandler =
  new Hono().post(
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan',
    postXAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlanHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
