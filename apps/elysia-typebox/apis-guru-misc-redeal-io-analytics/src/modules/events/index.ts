import { Elysia, t } from 'elysia'
import { EventRecordSchema } from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({ EventRecord: EventRecordSchema })
  .get('/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.getEventsQuery,
    response: { 200: EventsModel.getEventsResponse200, 400: t.Void() },
    detail: {
      tags: ['developers'],
      summary: 'get events for analytics',
      description:
        'By passing in the company, site or deal Id a set of user interaction event records is returned. For pagination of a large result set use queryexecutionid and nexttoken instead.\n',
      operationId: 'getEvents',
    },
  })
