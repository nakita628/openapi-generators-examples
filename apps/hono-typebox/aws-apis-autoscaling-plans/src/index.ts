import { Hono } from 'hono'
import {
  xAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlanHandler,
  xAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlanHandler,
  xAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResourcesHandler,
  xAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlansHandler,
  xAmzTargetAnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastDataHandler,
  xAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlanHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', xAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlanHandler)
  .route('/', xAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlanHandler)
  .route('/', xAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResourcesHandler)
  .route('/', xAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlansHandler)
  .route(
    '/',
    xAmzTargetAnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastDataHandler,
  )
  .route('/', xAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlanHandler)

export default app
