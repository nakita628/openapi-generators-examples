import { Elysia } from 'elysia'
import {
  APIErrorResponseSchema,
  AttemptErrorCodesSchema,
  EventSchema,
  EventPaginatedResultSchema,
  EventStatusSchema,
  OperatorsSchema,
  OrderByDirectionSchema,
  RawBodySchema,
  RetriedEventSchema,
  SeekPaginationSchema,
  ShortEventDataSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    APIErrorResponse: APIErrorResponseSchema,
    AttemptErrorCodes: AttemptErrorCodesSchema,
    Event: EventSchema,
    EventPaginatedResult: EventPaginatedResultSchema,
    EventStatus: EventStatusSchema,
    Operators: OperatorsSchema,
    OrderByDirection: OrderByDirectionSchema,
    RawBody: RawBodySchema,
    RetriedEvent: RetriedEventSchema,
    SeekPagination: SeekPaginationSchema,
    ShortEventData: ShortEventDataSchema,
  })
  .get('/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.getEventsQuery,
    response: { 200: 'EventPaginatedResult', 400: 'APIErrorResponse', 422: 'APIErrorResponse' },
    detail: { tags: ['Events'], summary: 'Get events', operationId: 'getEvents' },
  })
  .get('/events/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.getEventParams,
    response: { 200: 'Event', 404: 'APIErrorResponse' },
    detail: { tags: ['Events'], summary: 'Get an event', operationId: 'getEvent' },
  })
  .get('/events/:id/raw_body', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.getEventRawBodyParams,
    response: { 200: 'RawBody', 404: 'APIErrorResponse' },
    detail: {
      tags: ['Events'],
      summary: 'Get a event raw body data',
      operationId: 'getEventRawBody',
    },
  })
  .post('/events/:id/retry', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.retryEventParams,
    response: { 200: 'RetriedEvent', 404: 'APIErrorResponse' },
    detail: { tags: ['Events'], summary: 'Retry an event', operationId: 'retryEvent' },
  })
  .put('/events/:id/mute', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.muteEventParams,
    response: { 200: 'Event', 404: 'APIErrorResponse' },
    detail: { tags: ['Events'], summary: 'Mute an event', operationId: 'muteEvent' },
  })
