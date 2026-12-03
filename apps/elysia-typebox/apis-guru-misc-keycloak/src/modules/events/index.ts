import { Elysia, t } from 'elysia'
import {
  EventRepresentationSchema,
  RealmEventsConfigRepresentationSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    EventRepresentation: EventRepresentationSchema,
    RealmEventsConfigRepresentation: RealmEventsConfigRepresentationSchema,
  })
  .get('/:realm/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EventsModel.getByRealmEventsParams,
    query: EventsModel.getByRealmEventsQuery,
    response: { '2XX': EventsModel.getByRealmEventsResponse2XX },
    detail: {
      tags: ['Realms Admin'],
      summary:
        'Get events   Returns all events, or filters them based on URL query parameters listed here',
      operationId: 'getByRealmEvents',
    },
  })
  .delete('/:realm/events', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.deleteByRealmEventsParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Delete all events',
      operationId: 'deleteByRealmEvents',
    },
  })
  .get('/:realm/events/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.getByRealmEventsConfigParams,
    response: { '2XX': 'RealmEventsConfigRepresentation' },
    detail: {
      tags: ['Realms Admin'],
      summary:
        'Get the events provider configuration   Returns JSON object with events provider configuration',
      operationId: 'getByRealmEventsConfig',
    },
  })
  .put('/:realm/events/config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventsModel.putByRealmEventsConfigParams,
    body: 'RealmEventsConfigRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Update the events provider   Change the events provider and/or its configuration',
      operationId: 'putByRealmEventsConfig',
    },
  })
