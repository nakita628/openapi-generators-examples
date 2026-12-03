import { Elysia, t } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  DeactivateEventSourceRequestSchema,
  EventSourceNameSchema,
  InternalExceptionSchema,
  InvalidStateExceptionSchema,
  OperationDisabledExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsDeactivateeventsourceModel } from './model'

export const xAmzTargetAwseventsDeactivateeventsource = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeactivateEventSourceRequest: DeactivateEventSourceRequestSchema,
    EventSourceName: EventSourceNameSchema,
    InternalException: InternalExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    OperationDisabledException: OperationDisabledExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.DeactivateEventSource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsDeactivateeventsourceModel.DeactivateEventSourceHeaders,
    body: 'DeactivateEventSourceRequest',
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'ConcurrentModificationException',
      482: 'InvalidStateException',
      483: 'InternalException',
      484: 'OperationDisabledException',
    },
    detail: {
      tags: [],
      description:
        '<p>You can use this operation to temporarily stop receiving events from the specified partner event source. The matching event bus is not deleted. </p> <p>When you deactivate a partner event source, the source goes into PENDING state. If it remains in PENDING state for more than two weeks, it is deleted.</p> <p>To activate a deactivated partner event source, use <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_ActivateEventSource.html">ActivateEventSource</a>.</p>',
      operationId: 'DeactivateEventSource',
    },
  })
