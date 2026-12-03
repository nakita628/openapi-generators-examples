import { Elysia } from 'elysia'
import { ErrorSchema, EventSchema, EventListSchema } from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({ Error: ErrorSchema, Event: EventSchema, EventList: EventListSchema })
  .get('/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.list_eventsQuery,
    response: { 200: 'EventList', default: 'Error' },
    detail: { tags: [], summary: 'List Events', operationId: 'list_events' },
  })
  .get('/events/:event_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.retrieve_an_eventParams,
    response: { 200: 'Event', default: 'Error' },
    detail: { tags: [], summary: 'Retrieve an Event', operationId: 'retrieve_an_event' },
  })
