import { Elysia } from 'elysia'
import {
  ErrorSchema,
  EventSchema,
  EventListSchema,
  HrefSchema,
  MetaSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    Error: ErrorSchema,
    Event: EventSchema,
    EventList: EventListSchema,
    Href: HrefSchema,
    Meta: MetaSchema,
  })
  .get('/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.findEventsQuery,
    response: { 200: 'EventList', 401: 'Error' },
    detail: {
      tags: ['Events'],
      summary: "Retrieve current user's events",
      description: 'Returns a list of the current user’s events',
      operationId: 'findEvents',
    },
  })
  .get('/events/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EventsModel.findEventByIdParams,
    query: EventsModel.findEventByIdQuery,
    response: { 200: 'Event', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Events'],
      summary: 'Retrieve an event',
      description: 'Returns a single event if the user has access',
      operationId: 'findEventById',
    },
  })
