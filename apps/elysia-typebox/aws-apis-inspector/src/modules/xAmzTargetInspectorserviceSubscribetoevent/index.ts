import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  InspectorEventSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  NoSuchEntityExceptionSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
  SubscribeToEventRequestSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceSubscribetoeventModel } from './model'

export const xAmzTargetInspectorserviceSubscribetoevent = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    InspectorEvent: InspectorEventSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NoSuchEntityException: NoSuchEntityExceptionSchema,
    ServiceTemporarilyUnavailableException: ServiceTemporarilyUnavailableExceptionSchema,
    SubscribeToEventRequest: SubscribeToEventRequestSchema,
  })
  .post('/#X-Amz-Target=InspectorService.SubscribeToEvent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetInspectorserviceSubscribetoeventModel.SubscribeToEventHeaders,
    body: 'SubscribeToEventRequest',
    response: {
      200: t.Void(),
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'LimitExceededException',
      483: 'AccessDeniedException',
      484: 'NoSuchEntityException',
      485: 'ServiceTemporarilyUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Enables the process of sending Amazon Simple Notification Service (SNS) notifications about a specified event to a specified SNS topic.',
      operationId: 'SubscribeToEvent',
    },
  })
