import { initTRPC } from '@trpc/server'
import { XAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlanRouter } from './x-amz-target-any-scale-scaling-planner-frontend-service-create-scaling-plan'
import { XAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlanRouter } from './x-amz-target-any-scale-scaling-planner-frontend-service-delete-scaling-plan'
import { XAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResourcesRouter } from './x-amz-target-any-scale-scaling-planner-frontend-service-describe-scaling-plan-resources'
import { XAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlansRouter } from './x-amz-target-any-scale-scaling-planner-frontend-service-describe-scaling-plans'
import { XAmzTargetAnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastDataRouter } from './x-amz-target-any-scale-scaling-planner-frontend-service-get-scaling-plan-resource-forecast-data'
import { XAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlanRouter } from './x-amz-target-any-scale-scaling-planner-frontend-service-update-scaling-plan'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlan:
    XAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlanRouter,
  XAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlan:
    XAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlanRouter,
  XAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResources:
    XAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResourcesRouter,
  XAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlans:
    XAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlansRouter,
  XAmzTargetAnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastData:
    XAmzTargetAnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastDataRouter,
  XAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlan:
    XAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlanRouter,
})
