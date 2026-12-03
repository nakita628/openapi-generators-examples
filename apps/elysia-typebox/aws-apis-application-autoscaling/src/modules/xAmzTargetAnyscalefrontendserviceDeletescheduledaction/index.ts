import { Elysia } from 'elysia'
import {
  ConcurrentUpdateExceptionSchema,
  DeleteScheduledActionRequestSchema,
  DeleteScheduledActionResponseSchema,
  InternalServiceExceptionSchema,
  ObjectNotFoundExceptionSchema,
  ResourceIdMaxLen1600Schema,
  ScalableDimensionSchema,
  ServiceNamespaceSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAnyscalefrontendserviceDeletescheduledactionModel } from './model'

export const xAmzTargetAnyscalefrontendserviceDeletescheduledaction = new Elysia()
  .model({
    ConcurrentUpdateException: ConcurrentUpdateExceptionSchema,
    DeleteScheduledActionRequest: DeleteScheduledActionRequestSchema,
    DeleteScheduledActionResponse: DeleteScheduledActionResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    ObjectNotFoundException: ObjectNotFoundExceptionSchema,
    ResourceIdMaxLen1600: ResourceIdMaxLen1600Schema,
    ScalableDimension: ScalableDimensionSchema,
    ServiceNamespace: ServiceNamespaceSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAnyscalefrontendserviceDeletescheduledactionModel.DeleteScheduledActionHeaders,
    body: 'DeleteScheduledActionRequest',
    response: {
      200: 'DeleteScheduledActionResponse',
      480: 'ValidationException',
      481: 'ObjectNotFoundException',
      482: 'ConcurrentUpdateException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified scheduled action for an Application Auto Scaling scalable target.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/scheduled-scaling-additional-cli-commands.html#delete-scheduled-action">Delete a scheduled action</a> in the <i>Application Auto Scaling User Guide</i>.</p>',
      operationId: 'DeleteScheduledAction',
    },
  })
