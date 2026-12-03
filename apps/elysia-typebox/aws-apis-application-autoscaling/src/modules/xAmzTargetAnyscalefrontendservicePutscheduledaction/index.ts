import { Elysia } from 'elysia'
import {
  ConcurrentUpdateExceptionSchema,
  InternalServiceExceptionSchema,
  LimitExceededExceptionSchema,
  ObjectNotFoundExceptionSchema,
  PutScheduledActionRequestSchema,
  PutScheduledActionResponseSchema,
  ResourceCapacitySchema,
  ResourceIdMaxLen1600Schema,
  ScalableDimensionSchema,
  ScalableTargetActionSchema,
  ScheduledActionNameSchema,
  ServiceNamespaceSchema,
  TimestampTypeSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAnyscalefrontendservicePutscheduledactionModel } from './model'

export const xAmzTargetAnyscalefrontendservicePutscheduledaction = new Elysia()
  .model({
    ConcurrentUpdateException: ConcurrentUpdateExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ObjectNotFoundException: ObjectNotFoundExceptionSchema,
    PutScheduledActionRequest: PutScheduledActionRequestSchema,
    PutScheduledActionResponse: PutScheduledActionResponseSchema,
    ResourceCapacity: ResourceCapacitySchema,
    ResourceIdMaxLen1600: ResourceIdMaxLen1600Schema,
    ScalableDimension: ScalableDimensionSchema,
    ScalableTargetAction: ScalableTargetActionSchema,
    ScheduledActionName: ScheduledActionNameSchema,
    ServiceNamespace: ServiceNamespaceSchema,
    TimestampType: TimestampTypeSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAnyscalefrontendservicePutscheduledactionModel.PutScheduledActionHeaders,
    body: 'PutScheduledActionRequest',
    response: {
      200: 'PutScheduledActionResponse',
      480: 'ValidationException',
      481: 'LimitExceededException',
      482: 'ObjectNotFoundException',
      483: 'ConcurrentUpdateException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates or updates a scheduled action for an Application Auto Scaling scalable target. </p> <p>Each scalable target is identified by a service namespace, resource ID, and scalable dimension. A scheduled action applies to the scalable target identified by those three attributes. You cannot create a scheduled action until you have registered the resource as a scalable target.</p> <p>When you specify start and end times with a recurring schedule using a cron expression or rates, they form the boundaries for when the recurring action starts and stops.</p> <p>To update a scheduled action, specify the parameters that you want to change. If you don\'t specify start and end times, the old values are deleted.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-scheduled-scaling.html">Scheduled scaling</a> in the <i>Application Auto Scaling User Guide</i>.</p> <note> <p>If a scalable target is deregistered, the scalable target is no longer available to run scheduled actions. Any scheduled actions that were specified for the scalable target are deleted.</p> </note>',
      operationId: 'PutScheduledAction',
    },
  })
