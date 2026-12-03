import { Elysia, t } from 'elysia'
import {
  ApiErrorResponseSchema,
  EventResponseSchema,
  EventsListSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    ApiErrorResponse: ApiErrorResponseSchema,
    EventResponse: EventResponseSchema,
    EventsList: EventsListSchema,
  })
  .get('/events', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EventsModel.list_eventsQuery,
    headers: EventsModel.list_eventsHeaders,
    response: { 200: 'EventsList' },
    detail: {
      tags: ['Events'],
      summary: 'List Events',
      description:
        'Returns a paginated list of events in the descending order of their occurrence. Optional query parameters may be used for filtering results',
      operationId: 'list_events',
    },
  })
  .delete('/events', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EventsModel.delete_eventsQuery,
    headers: EventsModel.delete_eventsHeaders,
    response: { 200: EventsModel.delete_eventsResponse200, 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Events'],
      summary: 'Delete Events',
      description: 'Delete all or a subset of events filtered using the optional query parameters',
      operationId: 'delete_events',
    },
  })
  .get('/events/:eventId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventsModel.get_eventParams,
    headers: EventsModel.get_eventHeaders,
    response: { 200: 'EventResponse' },
    detail: {
      tags: ['Events'],
      summary: 'Get Event',
      description: 'Lookup an event by its event ID',
      operationId: 'get_event',
    },
  })
  .delete('/events/:eventId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventsModel.delete_eventParams,
    headers: EventsModel.delete_eventHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'Delete Event',
      description: 'Delete an event by its event ID',
      operationId: 'delete_event',
    },
  })
