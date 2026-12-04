import { Elysia, t } from 'elysia'
import { FeedModel } from './model'

export const feed = new Elysia().get('/feed/v1/calendar/readarr.ics', ({ query }) => { throw new Error('Not implemented') }, {
  query: FeedModel.getFeedV1CalendarReadarrIcsQuery,
  response: { 200: t.Void() },
  detail: { tags: ['CalendarFeed'], operationId: 'getFeedV1CalendarReadarr.ics' },
})
