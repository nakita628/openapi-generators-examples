import { Elysia } from 'elysia'
import {
  ErrorSchema,
  FreeBusyCalendarSchema,
  FreeBusyGroupSchema,
  FreeBusyRequestSchema,
  FreeBusyRequestItemSchema,
  FreeBusyResponseSchema,
  TimePeriodSchema,
} from '../../components/schemas'
import { FreebusyModel } from './model'

export const freebusy = new Elysia()
  .model({
    Error: ErrorSchema,
    FreeBusyCalendar: FreeBusyCalendarSchema,
    FreeBusyGroup: FreeBusyGroupSchema,
    FreeBusyRequest: FreeBusyRequestSchema,
    FreeBusyRequestItem: FreeBusyRequestItemSchema,
    FreeBusyResponse: FreeBusyResponseSchema,
    TimePeriod: TimePeriodSchema,
  })
  .post('/freeBusy', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: FreebusyModel.calendarFreebusyQueryQuery,
    body: 'FreeBusyRequest',
    response: { 200: 'FreeBusyResponse' },
    detail: {
      tags: ['freebusy'],
      description: 'Returns free/busy information for a set of calendars.',
      operationId: 'calendar.freebusy.query',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.readonly'],
        },
      ],
    },
  })
