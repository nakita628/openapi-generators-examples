import { Elysia, t } from 'elysia'
import { WeekSchema } from '../../components/schemas'
import { CalendarModel } from './model'

export const calendar = new Elysia()
  .model({ Week: WeekSchema })
  .get('/calendar', ({ query }) => { throw new Error('Not implemented') }, {
    query: CalendarModel.getCalendarQuery,
    response: { 200: CalendarModel.getCalendarResponse200, 400: t.Void() },
    detail: {
      tags: ['games'],
      summary: 'Season calendar',
      description: 'Get calendar of weeks by season',
      operationId: 'getCalendar',
    },
  })
