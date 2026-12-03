import { Elysia } from 'elysia'
import {
  CalendarDateSchema,
  CalendarDatePageSchema,
  OffsetInfoSchema,
} from '../../components/schemas'
import { CalendarDatesModel } from './model'

export const calendarDates = new Elysia()
  .model({
    CalendarDate: CalendarDateSchema,
    CalendarDatePage: CalendarDatePageSchema,
    OffsetInfo: OffsetInfoSchema,
  })
  .get('/calendar-dates', ({ query }) => { throw new Error('Not implemented') }, {
    query: CalendarDatesModel.getCalendarDatesQuery,
    response: { default: 'CalendarDatePage' },
    detail: {
      tags: ['dates'],
      description:
        '\nCombines the election and reporting dates with Commission meetings, conferences, outreach, Advisory Opinions, rules, litigation dates and other\nevents into one calendar.\n\nState and report type filtering is no longer available.\n',
      operationId: 'getCalendarDates',
    },
  })
  .get('/calendar-dates/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: CalendarDatesModel.getCalendarDatesExportQuery,
    response: { default: 'CalendarDatePage' },
    detail: {
      tags: ['dates'],
      description:
        '\nReturns CSV or ICS for downloading directly into calendar applications like Google, Outlook or other applications.\n\nCombines the election and reporting dates with Commission meetings, conferences, outreach, Advisory Opinions, rules, litigation dates and other\nevents into one calendar.\n\nState filtering now applies to elections, reports and reporting periods.\n\nPresidential pre-primary report due dates are not shown on even years.\nFilers generally opt to file monthly rather than submit over 50 pre-primary election\nreports. All reporting deadlines are available at /reporting-dates/ for reference.\n\nThis is [the sql function](https://github.com/fecgov/openFEC/blob/develop/data/migrations/V40__omnibus_dates.sql)\nthat creates the calendar.\n\n',
      operationId: 'getCalendarDatesExport',
    },
  })
