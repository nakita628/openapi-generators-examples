import { Elysia } from 'elysia'
import { EventSchema } from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({ Event: EventSchema })
  .get('/events/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.getEventsByIdParams,
    response: { 200: 'Event' },
    detail: { tags: ['Events'], operationId: 'getEventsById' },
  })
