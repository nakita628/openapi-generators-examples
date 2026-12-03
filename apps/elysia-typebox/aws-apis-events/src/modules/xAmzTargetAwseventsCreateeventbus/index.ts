import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  CreateEventBusRequestSchema,
  CreateEventBusResponseSchema,
  EventBusNameSchema,
  EventSourceNameSchema,
  InternalExceptionSchema,
  InvalidStateExceptionSchema,
  LimitExceededExceptionSchema,
  OperationDisabledExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsCreateeventbusModel } from './model'

export const xAmzTargetAwseventsCreateeventbus = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    CreateEventBusRequest: CreateEventBusRequestSchema,
    CreateEventBusResponse: CreateEventBusResponseSchema,
    EventBusName: EventBusNameSchema,
    EventSourceName: EventSourceNameSchema,
    InternalException: InternalExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    OperationDisabledException: OperationDisabledExceptionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.CreateEventBus', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsCreateeventbusModel.CreateEventBusHeaders,
    body: 'CreateEventBusRequest',
    response: {
      200: 'CreateEventBusResponse',
      480: 'ResourceAlreadyExistsException',
      481: 'ResourceNotFoundException',
      482: 'InvalidStateException',
      483: 'InternalException',
      484: 'ConcurrentModificationException',
      485: 'LimitExceededException',
      486: 'OperationDisabledException',
    },
    detail: {
      tags: [],
      description:
        'Creates a new event bus within your account. This can be a custom event bus which you can use to receive events from your custom applications and services, or it can be a partner event bus which can be matched to a partner event source.',
      operationId: 'CreateEventBus',
    },
  })
