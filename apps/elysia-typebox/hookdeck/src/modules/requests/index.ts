import { Elysia } from 'elysia'
import {
  APIErrorResponseSchema,
  AttemptErrorCodesSchema,
  EventSchema,
  EventPaginatedResultSchema,
  EventStatusSchema,
  FilteredMetaSchema,
  IgnoredEventSchema,
  IgnoredEventCauseSchema,
  IgnoredEventPaginatedResultSchema,
  OperatorsSchema,
  OrderByDirectionSchema,
  RawBodySchema,
  RequestSchema,
  RequestPaginatedResultSchema,
  RequestRejectionCauseSchema,
  RetryRequestSchema,
  SeekPaginationSchema,
  ShortEventDataSchema,
  TransformationFailedMetaSchema,
} from '../../components/schemas'
import { RequestsModel } from './model'

export const requests = new Elysia()
  .model({
    APIErrorResponse: APIErrorResponseSchema,
    AttemptErrorCodes: AttemptErrorCodesSchema,
    Event: EventSchema,
    EventPaginatedResult: EventPaginatedResultSchema,
    EventStatus: EventStatusSchema,
    FilteredMeta: FilteredMetaSchema,
    IgnoredEvent: IgnoredEventSchema,
    IgnoredEventCause: IgnoredEventCauseSchema,
    IgnoredEventPaginatedResult: IgnoredEventPaginatedResultSchema,
    Operators: OperatorsSchema,
    OrderByDirection: OrderByDirectionSchema,
    RawBody: RawBodySchema,
    Request: RequestSchema,
    RequestPaginatedResult: RequestPaginatedResultSchema,
    RequestRejectionCause: RequestRejectionCauseSchema,
    RetryRequest: RetryRequestSchema,
    SeekPagination: SeekPaginationSchema,
    ShortEventData: ShortEventDataSchema,
    TransformationFailedMeta: TransformationFailedMetaSchema,
  })
  .get('/requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: RequestsModel.getRequestsQuery,
    response: { 200: 'RequestPaginatedResult', 400: 'APIErrorResponse', 422: 'APIErrorResponse' },
    detail: { tags: ['Requests'], summary: 'Get requests', operationId: 'getRequests' },
  })
  .get('/requests/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.getRequestParams,
    response: { 200: 'Request', 404: 'APIErrorResponse' },
    detail: { tags: ['Requests'], summary: 'Get a request', operationId: 'getRequest' },
  })
  .get('/requests/:id/raw_body', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.getRequestRawBodyParams,
    response: { 200: 'RawBody', 404: 'APIErrorResponse' },
    detail: {
      tags: ['Requests'],
      summary: 'Get a request raw body data',
      operationId: 'getRequestRawBody',
    },
  })
  .post('/requests/:id/retry', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.retryRequestParams,
    body: RequestsModel.retryRequestBody,
    response: {
      200: 'RetryRequest',
      400: 'APIErrorResponse',
      404: 'APIErrorResponse',
      422: 'APIErrorResponse',
    },
    detail: { tags: ['Requests'], summary: 'Retry a request', operationId: 'retryRequest' },
  })
  .get('/requests/:id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.getRequestEventsParams,
    query: RequestsModel.getRequestEventsQuery,
    response: {
      200: 'EventPaginatedResult',
      400: 'APIErrorResponse',
      404: 'APIErrorResponse',
      422: 'APIErrorResponse',
    },
    detail: { tags: ['Requests'], summary: 'Get request events', operationId: 'getRequestEvents' },
  })
  .get('/requests/:id/ignored_events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.getRequestIgnoredEventsParams,
    query: RequestsModel.getRequestIgnoredEventsQuery,
    response: {
      200: 'IgnoredEventPaginatedResult',
      400: 'APIErrorResponse',
      404: 'APIErrorResponse',
      422: 'APIErrorResponse',
    },
    detail: {
      tags: ['Requests'],
      summary: 'Get request ignored events',
      operationId: 'getRequestIgnoredEvents',
    },
  })
