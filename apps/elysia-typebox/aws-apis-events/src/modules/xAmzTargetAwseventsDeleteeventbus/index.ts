import { Elysia, t } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  DeleteEventBusRequestSchema,
  EventBusNameSchema,
  InternalExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsDeleteeventbusModel } from './model'

export const xAmzTargetAwseventsDeleteeventbus = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteEventBusRequest: DeleteEventBusRequestSchema,
    EventBusName: EventBusNameSchema,
    InternalException: InternalExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.DeleteEventBus', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsDeleteeventbusModel.DeleteEventBusHeaders,
    body: 'DeleteEventBusRequest',
    response: { 200: t.Void(), 480: 'InternalException', 481: 'ConcurrentModificationException' },
    detail: {
      tags: [],
      description:
        "Deletes the specified custom event bus or partner event bus. All rules associated with this event bus need to be deleted. You can't delete your account's default event bus.",
      operationId: 'DeleteEventBus',
    },
  })
