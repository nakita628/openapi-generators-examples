import { Elysia, t } from 'elysia'
import {
  BatchAcceptedResponseSchema,
  BatchEventsResponseSchema,
  GetEventsListSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    BatchAcceptedResponse: BatchAcceptedResponseSchema,
    BatchEventsResponse: BatchEventsResponseSchema,
    GetEventsList: GetEventsListSchema,
  })
  .get('/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.getEventsQuery,
    response: {
      200: 'GetEventsList',
      400: EventsModel.getEventsResponse400,
      401: EventsModel.getEventsResponse401,
      500: EventsModel.getEventsResponse500,
    },
    detail: {
      tags: ['Event'],
      summary: 'Get events',
      description: 'Retrieve a list of events filtered by various criteria.',
      operationId: 'getEvents',
    },
  })
  .post('/events', ({ body }) => { throw new Error('Not implemented') }, {
    body: EventsModel.createEventBody,
    response: {
      204: t.Void(),
      400: EventsModel.createEventResponse400,
      401: EventsModel.createEventResponse401,
    },
    detail: {
      tags: ['Event'],
      summary: 'Create an event',
      description: "Create an event to track a contact's interaction.",
      operationId: 'createEvent',
    },
  })
  .post('/events/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: EventsModel.createBatchEventsBody,
    response: {
      202: 'BatchAcceptedResponse',
      207: 'BatchEventsResponse',
      400: 'BatchEventsResponse',
      401: EventsModel.createBatchEventsResponse401,
    },
    detail: {
      tags: ['Event'],
      summary: 'Create events in batch',
      description: "Create multiple events to track contacts' interactions in a single request.",
      operationId: 'createBatchEvents',
    },
  })
