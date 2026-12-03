import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  ErrorItemSchema,
  ErrorResponseSchema,
  ErrorResponseTypeSchema,
  EventSchema,
  EventDataSchema,
  EventIdSchema,
  EventTypeNameSchema,
  MetaSchema,
  PaginatedMetaSchema,
  PaginationSchema,
  TimestampSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    ErrorItem: ErrorItemSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseType: ErrorResponseTypeSchema,
    Event: EventSchema,
    EventData: EventDataSchema,
    EventId: EventIdSchema,
    EventTypeName: EventTypeNameSchema,
    Meta: MetaSchema,
    PaginatedMeta: PaginatedMetaSchema,
    Pagination: PaginationSchema,
    Timestamp: TimestampSchema,
  })
  .get('/events', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EventsModel.listEventsQuery,
    headers: EventsModel.listEventsHeaders,
    response: { 200: EventsModel.listEventsResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Events'],
      summary: 'List events',
      description:
        'Returns a paginated list of events that have occurred in the last 90 days. Use the query parameters to page through results.\n\nEvents older than 90 days aren\'t retained.\n\nThis is sometimes referred to as "the event stream."',
      operationId: 'list-events',
    },
  })
