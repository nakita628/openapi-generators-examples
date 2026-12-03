import { initTRPC } from '@trpc/server'
import { XAmzTargetAnyScaleFrontendServiceDeleteScalingPolicyRouter } from './x-amz-target-any-scale-frontend-service-delete-scaling-policy'
import { XAmzTargetAnyScaleFrontendServiceDeleteScheduledActionRouter } from './x-amz-target-any-scale-frontend-service-delete-scheduled-action'
import { XAmzTargetAnyScaleFrontendServiceDeregisterScalableTargetRouter } from './x-amz-target-any-scale-frontend-service-deregister-scalable-target'
import { XAmzTargetAnyScaleFrontendServiceDescribeScalableTargetsRouter } from './x-amz-target-any-scale-frontend-service-describe-scalable-targets'
import { XAmzTargetAnyScaleFrontendServiceDescribeScalingActivitiesRouter } from './x-amz-target-any-scale-frontend-service-describe-scaling-activities'
import { XAmzTargetAnyScaleFrontendServiceDescribeScalingPoliciesRouter } from './x-amz-target-any-scale-frontend-service-describe-scaling-policies'
import { XAmzTargetAnyScaleFrontendServiceDescribeScheduledActionsRouter } from './x-amz-target-any-scale-frontend-service-describe-scheduled-actions'
import { XAmzTargetAnyScaleFrontendServiceListTagsForResourceRouter } from './x-amz-target-any-scale-frontend-service-list-tags-for-resource'
import { XAmzTargetAnyScaleFrontendServicePutScalingPolicyRouter } from './x-amz-target-any-scale-frontend-service-put-scaling-policy'
import { XAmzTargetAnyScaleFrontendServicePutScheduledActionRouter } from './x-amz-target-any-scale-frontend-service-put-scheduled-action'
import { XAmzTargetAnyScaleFrontendServiceRegisterScalableTargetRouter } from './x-amz-target-any-scale-frontend-service-register-scalable-target'
import { XAmzTargetAnyScaleFrontendServiceTagResourceRouter } from './x-amz-target-any-scale-frontend-service-tag-resource'
import { XAmzTargetAnyScaleFrontendServiceUntagResourceRouter } from './x-amz-target-any-scale-frontend-service-untag-resource'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAnyScaleFrontendServiceDeleteScalingPolicy:
    XAmzTargetAnyScaleFrontendServiceDeleteScalingPolicyRouter,
  XAmzTargetAnyScaleFrontendServiceDeleteScheduledAction:
    XAmzTargetAnyScaleFrontendServiceDeleteScheduledActionRouter,
  XAmzTargetAnyScaleFrontendServiceDeregisterScalableTarget:
    XAmzTargetAnyScaleFrontendServiceDeregisterScalableTargetRouter,
  XAmzTargetAnyScaleFrontendServiceDescribeScalableTargets:
    XAmzTargetAnyScaleFrontendServiceDescribeScalableTargetsRouter,
  XAmzTargetAnyScaleFrontendServiceDescribeScalingActivities:
    XAmzTargetAnyScaleFrontendServiceDescribeScalingActivitiesRouter,
  XAmzTargetAnyScaleFrontendServiceDescribeScalingPolicies:
    XAmzTargetAnyScaleFrontendServiceDescribeScalingPoliciesRouter,
  XAmzTargetAnyScaleFrontendServiceDescribeScheduledActions:
    XAmzTargetAnyScaleFrontendServiceDescribeScheduledActionsRouter,
  XAmzTargetAnyScaleFrontendServiceListTagsForResource:
    XAmzTargetAnyScaleFrontendServiceListTagsForResourceRouter,
  XAmzTargetAnyScaleFrontendServicePutScalingPolicy:
    XAmzTargetAnyScaleFrontendServicePutScalingPolicyRouter,
  XAmzTargetAnyScaleFrontendServicePutScheduledAction:
    XAmzTargetAnyScaleFrontendServicePutScheduledActionRouter,
  XAmzTargetAnyScaleFrontendServiceRegisterScalableTarget:
    XAmzTargetAnyScaleFrontendServiceRegisterScalableTargetRouter,
  XAmzTargetAnyScaleFrontendServiceTagResource: XAmzTargetAnyScaleFrontendServiceTagResourceRouter,
  XAmzTargetAnyScaleFrontendServiceUntagResource:
    XAmzTargetAnyScaleFrontendServiceUntagResourceRouter,
})
