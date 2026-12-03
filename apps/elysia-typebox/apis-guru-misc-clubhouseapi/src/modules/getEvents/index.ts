import { Elysia, t } from 'elysia'
import { GetEventsModel } from './model'

export const getEvents = new Elysia().get('/get_events', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetEventsModel.getGet_eventsQuery,
  response: { 200: t.Void() },
  detail: { tags: [], summary: 'the Upcoming for You page', operationId: 'getGet_events' },
})
