import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  InspectorEventSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  NoSuchEntityExceptionSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
  UnsubscribeFromEventRequestSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceUnsubscribefromeventModel } from './model'

export const xAmzTargetInspectorserviceUnsubscribefromevent = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    InspectorEvent: InspectorEventSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NoSuchEntityException: NoSuchEntityExceptionSchema,
    ServiceTemporarilyUnavailableException: ServiceTemporarilyUnavailableExceptionSchema,
    UnsubscribeFromEventRequest: UnsubscribeFromEventRequestSchema,
  })
  .post('/#X-Amz-Target=InspectorService.UnsubscribeFromEvent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetInspectorserviceUnsubscribefromeventModel.UnsubscribeFromEventHeaders,
    body: 'UnsubscribeFromEventRequest',
    response: {
      200: t.Void(),
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'AccessDeniedException',
      483: 'NoSuchEntityException',
      484: 'ServiceTemporarilyUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Disables the process of sending Amazon Simple Notification Service (SNS) notifications about a specified event to a specified SNS topic.',
      operationId: 'UnsubscribeFromEvent',
    },
  })
