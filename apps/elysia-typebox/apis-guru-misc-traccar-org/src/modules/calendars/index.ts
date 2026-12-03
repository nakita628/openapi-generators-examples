import { Elysia, t } from 'elysia'
import { CalendarSchema } from '../../components/schemas'
import { CalendarsModel } from './model'

export const calendars = new Elysia()
  .model({ Calendar: CalendarSchema })
  .get('/calendars', ({ query }) => { throw new Error('Not implemented') }, {
    query: CalendarsModel.getCalendarsQuery,
    response: { 200: CalendarsModel.getCalendarsResponse200 },
    detail: {
      tags: ['Calendars'],
      summary: 'Fetch a list of Calendars',
      description: 'Without params, it returns a list of Calendars the user has access to',
      operationId: 'getCalendars',
    },
  })
  .post('/calendars', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Calendar',
    response: { 200: 'Calendar' },
    detail: { tags: ['Calendars'], summary: 'Create a Calendar', operationId: 'postCalendars' },
  })
  .put('/calendars/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.putCalendarsByIdParams,
    body: 'Calendar',
    response: { 200: 'Calendar' },
    detail: { tags: ['Calendars'], summary: 'Update a Calendar', operationId: 'putCalendarsById' },
  })
  .delete('/calendars/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.deleteCalendarsByIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Calendars'],
      summary: 'Delete a Calendar',
      operationId: 'deleteCalendarsById',
    },
  })
