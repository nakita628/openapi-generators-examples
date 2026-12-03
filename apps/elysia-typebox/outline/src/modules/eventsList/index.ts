import { Elysia } from 'elysia'
import {
  ErrorSchema,
  EventSchema,
  PaginationSchema,
  SortingSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { EventsListModel } from './model'

export const eventsList = new Elysia()
  .model({
    Error: ErrorSchema,
    Event: EventSchema,
    Pagination: PaginationSchema,
    Sorting: SortingSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/events.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: EventsListModel.eventsListBody,
    response: {
      200: EventsListModel.eventsListResponse200,
      401: 'Error',
      403: 'Error',
      429: EventsListModel.eventsListResponse429,
    },
    detail: {
      tags: ['Events'],
      summary: 'List all events',
      description:
        'Events are an audit trail of important events that happen in the knowledge base.',
      operationId: 'eventsList',
    },
  })
