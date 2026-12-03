import { Elysia, t } from 'elysia'
import { DiscoursePostEventModel } from './model'

export const discoursePostEvent = new Elysia()
  .get('/discourse-post-event/events.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: DiscoursePostEventModel.listEventsQuery,
    response: { 200: DiscoursePostEventModel.listEventsResponse200 },
    detail: { tags: ['Events'], summary: 'List calendar events', operationId: 'listEvents' },
  })
  .get('/discourse-post-event/events.ics', ({ query }) => { throw new Error('Not implemented') }, {
    query: DiscoursePostEventModel.exportEventsICSQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'Export calendar events in iCalendar format',
      operationId: 'exportEventsICS',
    },
  })
