import { Elysia } from 'elysia'
import {
  ConcurrentUpdateExceptionSchema,
  DeleteScalingPlanRequestSchema,
  DeleteScalingPlanResponseSchema,
  InternalServiceExceptionSchema,
  ObjectNotFoundExceptionSchema,
  ScalingPlanNameSchema,
  ScalingPlanVersionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAnyscalescalingplannerfrontendserviceDeletescalingplanModel } from './model'

export const xAmzTargetAnyscalescalingplannerfrontendserviceDeletescalingplan = new Elysia()
  .model({
    ConcurrentUpdateException: ConcurrentUpdateExceptionSchema,
    DeleteScalingPlanRequest: DeleteScalingPlanRequestSchema,
    DeleteScalingPlanResponse: DeleteScalingPlanResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    ObjectNotFoundException: ObjectNotFoundExceptionSchema,
    ScalingPlanName: ScalingPlanNameSchema,
    ScalingPlanVersion: ScalingPlanVersionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAnyscalescalingplannerfrontendserviceDeletescalingplanModel.DeleteScalingPlanHeaders,
      body: 'DeleteScalingPlanRequest',
      response: {
        200: 'DeleteScalingPlanResponse',
        480: 'ValidationException',
        481: 'ObjectNotFoundException',
        482: 'ConcurrentUpdateException',
        483: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description:
          '<p>Deletes the specified scaling plan.</p> <p>Deleting a scaling plan deletes the underlying <a>ScalingInstruction</a> for all of the scalable resources that are covered by the plan.</p> <p>If the plan has launched resources or has scaling activities in progress, you must delete those resources separately.</p>',
        operationId: 'DeleteScalingPlan',
      },
    },
  )
