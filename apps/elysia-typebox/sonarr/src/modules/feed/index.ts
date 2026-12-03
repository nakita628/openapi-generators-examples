import { Elysia, t } from 'elysia'
import { FeedModel } from './model'

export const feed = new Elysia().get('/feed/v3/calendar/sonarr.ics', ({ query }) => { throw new Error('Not implemented') }, {
  query: FeedModel.getFeedV3CalendarSonarrIcsQuery,
  response: { 200: t.Void() },
  detail: { tags: ['CalendarFeed'], operationId: 'getFeedV3CalendarSonarr.ics' },
})
