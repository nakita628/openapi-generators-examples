import { Elysia } from 'elysia'
import {
  ConcurrentUpdateExceptionSchema,
  DeleteScalingPolicyRequestSchema,
  DeleteScalingPolicyResponseSchema,
  InternalServiceExceptionSchema,
  ObjectNotFoundExceptionSchema,
  ResourceIdMaxLen1600Schema,
  ScalableDimensionSchema,
  ServiceNamespaceSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAnyscalefrontendserviceDeletescalingpolicyModel } from './model'

export const xAmzTargetAnyscalefrontendserviceDeletescalingpolicy = new Elysia()
  .model({
    ConcurrentUpdateException: ConcurrentUpdateExceptionSchema,
    DeleteScalingPolicyRequest: DeleteScalingPolicyRequestSchema,
    DeleteScalingPolicyResponse: DeleteScalingPolicyResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    ObjectNotFoundException: ObjectNotFoundExceptionSchema,
    ResourceIdMaxLen1600: ResourceIdMaxLen1600Schema,
    ScalableDimension: ScalableDimensionSchema,
    ServiceNamespace: ServiceNamespaceSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAnyscalefrontendserviceDeletescalingpolicyModel.DeleteScalingPolicyHeaders,
    body: 'DeleteScalingPolicyRequest',
    response: {
      200: 'DeleteScalingPolicyResponse',
      480: 'ValidationException',
      481: 'ObjectNotFoundException',
      482: 'ConcurrentUpdateException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified scaling policy for an Application Auto Scaling scalable target.</p> <p>Deleting a step scaling policy deletes the underlying alarm action, but does not delete the CloudWatch alarm associated with the scaling policy, even if it no longer has an associated action.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-step-scaling-policies.html#delete-step-scaling-policy">Delete a step scaling policy</a> and <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-target-tracking.html#delete-target-tracking-policy">Delete a target tracking scaling policy</a> in the <i>Application Auto Scaling User Guide</i>.</p>',
      operationId: 'DeleteScalingPolicy',
    },
  })
