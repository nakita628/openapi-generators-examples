import { Elysia, t } from 'elysia'
import { EventsModel } from './model'

export const events = new Elysia().get('/events', ({ query }) => { throw new Error('Not implemented') }, {
  query: EventsModel.getEventsQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['resources'],
    summary: 'Lists road events',
    description:
      'The events resource provides information about road events (e.g. accidents, construction, special events). The response is a list of event elements matching the filtering parameters if any are provided. ',
    operationId: 'getEvents',
  },
})
