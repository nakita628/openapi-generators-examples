import { initTRPC } from '@trpc/server'
import { XAmzTargetMediaStore20170901CreateContainerRouter } from './x-amz-target-media-store20170901-create-container'
import { XAmzTargetMediaStore20170901DeleteContainerRouter } from './x-amz-target-media-store20170901-delete-container'
import { XAmzTargetMediaStore20170901DeleteContainerPolicyRouter } from './x-amz-target-media-store20170901-delete-container-policy'
import { XAmzTargetMediaStore20170901DeleteCorsPolicyRouter } from './x-amz-target-media-store20170901-delete-cors-policy'
import { XAmzTargetMediaStore20170901DeleteLifecyclePolicyRouter } from './x-amz-target-media-store20170901-delete-lifecycle-policy'
import { XAmzTargetMediaStore20170901DeleteMetricPolicyRouter } from './x-amz-target-media-store20170901-delete-metric-policy'
import { XAmzTargetMediaStore20170901DescribeContainerRouter } from './x-amz-target-media-store20170901-describe-container'
import { XAmzTargetMediaStore20170901GetContainerPolicyRouter } from './x-amz-target-media-store20170901-get-container-policy'
import { XAmzTargetMediaStore20170901GetCorsPolicyRouter } from './x-amz-target-media-store20170901-get-cors-policy'
import { XAmzTargetMediaStore20170901GetLifecyclePolicyRouter } from './x-amz-target-media-store20170901-get-lifecycle-policy'
import { XAmzTargetMediaStore20170901GetMetricPolicyRouter } from './x-amz-target-media-store20170901-get-metric-policy'
import { XAmzTargetMediaStore20170901ListContainersRouter } from './x-amz-target-media-store20170901-list-containers'
import { XAmzTargetMediaStore20170901ListTagsForResourceRouter } from './x-amz-target-media-store20170901-list-tags-for-resource'
import { XAmzTargetMediaStore20170901PutContainerPolicyRouter } from './x-amz-target-media-store20170901-put-container-policy'
import { XAmzTargetMediaStore20170901PutCorsPolicyRouter } from './x-amz-target-media-store20170901-put-cors-policy'
import { XAmzTargetMediaStore20170901PutLifecyclePolicyRouter } from './x-amz-target-media-store20170901-put-lifecycle-policy'
import { XAmzTargetMediaStore20170901PutMetricPolicyRouter } from './x-amz-target-media-store20170901-put-metric-policy'
import { XAmzTargetMediaStore20170901StartAccessLoggingRouter } from './x-amz-target-media-store20170901-start-access-logging'
import { XAmzTargetMediaStore20170901StopAccessLoggingRouter } from './x-amz-target-media-store20170901-stop-access-logging'
import { XAmzTargetMediaStore20170901TagResourceRouter } from './x-amz-target-media-store20170901-tag-resource'
import { XAmzTargetMediaStore20170901UntagResourceRouter } from './x-amz-target-media-store20170901-untag-resource'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetMediaStore20170901CreateContainer: XAmzTargetMediaStore20170901CreateContainerRouter,
  XAmzTargetMediaStore20170901DeleteContainer: XAmzTargetMediaStore20170901DeleteContainerRouter,
  XAmzTargetMediaStore20170901DeleteContainerPolicy:
    XAmzTargetMediaStore20170901DeleteContainerPolicyRouter,
  XAmzTargetMediaStore20170901DeleteCorsPolicy: XAmzTargetMediaStore20170901DeleteCorsPolicyRouter,
  XAmzTargetMediaStore20170901DeleteLifecyclePolicy:
    XAmzTargetMediaStore20170901DeleteLifecyclePolicyRouter,
  XAmzTargetMediaStore20170901DeleteMetricPolicy:
    XAmzTargetMediaStore20170901DeleteMetricPolicyRouter,
  XAmzTargetMediaStore20170901DescribeContainer:
    XAmzTargetMediaStore20170901DescribeContainerRouter,
  XAmzTargetMediaStore20170901GetContainerPolicy:
    XAmzTargetMediaStore20170901GetContainerPolicyRouter,
  XAmzTargetMediaStore20170901GetCorsPolicy: XAmzTargetMediaStore20170901GetCorsPolicyRouter,
  XAmzTargetMediaStore20170901GetLifecyclePolicy:
    XAmzTargetMediaStore20170901GetLifecyclePolicyRouter,
  XAmzTargetMediaStore20170901GetMetricPolicy: XAmzTargetMediaStore20170901GetMetricPolicyRouter,
  XAmzTargetMediaStore20170901ListContainers: XAmzTargetMediaStore20170901ListContainersRouter,
  XAmzTargetMediaStore20170901ListTagsForResource:
    XAmzTargetMediaStore20170901ListTagsForResourceRouter,
  XAmzTargetMediaStore20170901PutContainerPolicy:
    XAmzTargetMediaStore20170901PutContainerPolicyRouter,
  XAmzTargetMediaStore20170901PutCorsPolicy: XAmzTargetMediaStore20170901PutCorsPolicyRouter,
  XAmzTargetMediaStore20170901PutLifecyclePolicy:
    XAmzTargetMediaStore20170901PutLifecyclePolicyRouter,
  XAmzTargetMediaStore20170901PutMetricPolicy: XAmzTargetMediaStore20170901PutMetricPolicyRouter,
  XAmzTargetMediaStore20170901StartAccessLogging:
    XAmzTargetMediaStore20170901StartAccessLoggingRouter,
  XAmzTargetMediaStore20170901StopAccessLogging:
    XAmzTargetMediaStore20170901StopAccessLoggingRouter,
  XAmzTargetMediaStore20170901TagResource: XAmzTargetMediaStore20170901TagResourceRouter,
  XAmzTargetMediaStore20170901UntagResource: XAmzTargetMediaStore20170901UntagResourceRouter,
})
