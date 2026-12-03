import { Elysia, t } from 'elysia'
import {
  ActivateEventSourceRequestSchema,
  ConcurrentModificationExceptionSchema,
  EventSourceNameSchema,
  InternalExceptionSchema,
  InvalidStateExceptionSchema,
  OperationDisabledExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsActivateeventsourceModel } from './model'

export const xAmzTargetAwseventsActivateeventsource = new Elysia()
  .model({
    ActivateEventSourceRequest: ActivateEventSourceRequestSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    EventSourceName: EventSourceNameSchema,
    InternalException: InternalExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    OperationDisabledException: OperationDisabledExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.ActivateEventSource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsActivateeventsourceModel.ActivateEventSourceHeaders,
    body: 'ActivateEventSourceRequest',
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
        'Activates a partner event source that has been deactivated. Once activated, your matching event bus will start receiving events from the event source.',
      operationId: 'ActivateEventSource',
    },
  })
