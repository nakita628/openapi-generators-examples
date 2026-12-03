import { Hono } from 'hono'
import {
  postScheduler202609MeetingsCalendarHandler,
  getScheduler202609MeetingsMeetingLinksHandler,
  postScheduler202609MeetingsMeetingLinksBookHandler,
  getScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlugHandler,
  getScheduler202609MeetingsMeetingLinksBookSlugHandler,
} from '../routes'

export const schedulerHandler = new Hono()
  .post(
    '/scheduler/2026-09/meetings/calendar',
    postScheduler202609MeetingsCalendarHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scheduler/2026-09/meetings/meeting-links',
    getScheduler202609MeetingsMeetingLinksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scheduler/2026-09/meetings/meeting-links/book',
    postScheduler202609MeetingsMeetingLinksBookHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scheduler/2026-09/meetings/meeting-links/book/availability-page/:slug',
    getScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlugHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/scheduler/2026-09/meetings/meeting-links/book/:slug',
    getScheduler202609MeetingsMeetingLinksBookSlugHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
