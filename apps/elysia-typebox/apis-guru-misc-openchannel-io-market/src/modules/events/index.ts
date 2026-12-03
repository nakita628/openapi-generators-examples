import { Elysia, t } from 'elysia'
import { EventsModel } from './model'

export const events = new Elysia().get('/events/:eventId', ({ params }) => { throw new Error('Not implemented') }, {
  params: EventsModel.getEventsByEventIdParams,
  response: { 400: t.Void(), 404: t.Void(), default: t.Void() },
  detail: {
    tags: ['events : Find events'],
    summary: 'Returns an event',
    description:
      '- Results are returned for the market provided within the basic authentication credentials\n',
    operationId: 'getEventsByEventId',
  },
})
