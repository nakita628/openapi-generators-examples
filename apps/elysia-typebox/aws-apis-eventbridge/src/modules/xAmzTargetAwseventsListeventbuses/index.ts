import { Elysia } from 'elysia'
import {
  EventBusSchema,
  EventBusListSchema,
  EventBusNameSchema,
  InternalExceptionSchema,
  LimitMax100Schema,
  ListEventBusesRequestSchema,
  ListEventBusesResponseSchema,
  NextTokenSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsListeventbusesModel } from './model'

export const xAmzTargetAwseventsListeventbuses = new Elysia()
  .model({
    EventBus: EventBusSchema,
    EventBusList: EventBusListSchema,
    EventBusName: EventBusNameSchema,
    InternalException: InternalExceptionSchema,
    LimitMax100: LimitMax100Schema,
    ListEventBusesRequest: ListEventBusesRequestSchema,
    ListEventBusesResponse: ListEventBusesResponseSchema,
    NextToken: NextTokenSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.ListEventBuses', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsListeventbusesModel.ListEventBusesHeaders,
    body: 'ListEventBusesRequest',
    response: { 200: 'ListEventBusesResponse', 480: 'InternalException' },
    detail: {
      tags: [],
      description:
        'Lists all the event buses in your account, including the default event bus, custom event buses, and partner event buses.',
      operationId: 'ListEventBuses',
    },
  })
