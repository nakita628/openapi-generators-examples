import { Elysia } from 'elysia'
import {
  CreateEventRequestSchema,
  CreateEventResponseSchema,
  EventSchema,
  EventSummarySchema,
  ListEventsResponseSchema,
  RemoveEventResponseSchema,
  SendEventRequestSchema,
  SendEventResponseSchema,
  UpdateEventRequestSchema,
  UpdateEventResponseSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    CreateEventRequest: CreateEventRequestSchema,
    CreateEventResponse: CreateEventResponseSchema,
    Event: EventSchema,
    EventSummary: EventSummarySchema,
    ListEventsResponse: ListEventsResponseSchema,
    RemoveEventResponse: RemoveEventResponseSchema,
    SendEventRequest: SendEventRequestSchema,
    SendEventResponse: SendEventResponseSchema,
    UpdateEventRequest: UpdateEventRequestSchema,
    UpdateEventResponse: UpdateEventResponseSchema,
  })
  .get('/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.eventsListQuery,
    response: { 200: 'ListEventsResponse' },
    detail: { tags: ['Events'], summary: 'Retrieve a list of events', operationId: 'events/list' },
  })
  .post('/events', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateEventRequest',
    response: { 201: 'CreateEventResponse' },
    detail: { tags: ['Events'], summary: 'Create an event', operationId: 'events/create' },
  })
  .post('/events/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendEventRequest',
    response: { 202: 'SendEventResponse' },
    detail: { tags: ['Events'], summary: 'Send an event', operationId: 'events/send' },
  })
  .get('/events/:identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.eventsGetParams,
    response: { 200: 'Event' },
    detail: { tags: ['Events'], summary: 'Retrieve a single event', operationId: 'events/get' },
  })
  .delete('/events/:identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.eventsRemoveParams,
    response: { 200: 'RemoveEventResponse' },
    detail: { tags: ['Events'], summary: 'Delete an event', operationId: 'events/remove' },
  })
  .patch('/events/:identifier', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventsModel.eventsUpdateParams,
    body: 'UpdateEventRequest',
    response: { 200: 'UpdateEventResponse' },
    detail: { tags: ['Events'], summary: 'Update an event', operationId: 'events/update' },
  })
