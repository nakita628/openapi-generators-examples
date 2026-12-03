import { Hono } from 'hono'
import {
  postCalendarsHandler,
  getCalendarsCalendarIdHandler,
  putCalendarsCalendarIdHandler,
  deleteCalendarsCalendarIdHandler,
  patchCalendarsCalendarIdHandler,
  getCalendarsCalendarIdAclHandler,
  postCalendarsCalendarIdAclHandler,
  postCalendarsCalendarIdAclWatchHandler,
  getCalendarsCalendarIdAclRuleIdHandler,
  putCalendarsCalendarIdAclRuleIdHandler,
  deleteCalendarsCalendarIdAclRuleIdHandler,
  patchCalendarsCalendarIdAclRuleIdHandler,
  postCalendarsCalendarIdClearHandler,
  getCalendarsCalendarIdEventsHandler,
  postCalendarsCalendarIdEventsHandler,
  postCalendarsCalendarIdEventsImportHandler,
  postCalendarsCalendarIdEventsQuickAddHandler,
  postCalendarsCalendarIdEventsWatchHandler,
  getCalendarsCalendarIdEventsEventIdHandler,
  putCalendarsCalendarIdEventsEventIdHandler,
  deleteCalendarsCalendarIdEventsEventIdHandler,
  patchCalendarsCalendarIdEventsEventIdHandler,
  getCalendarsCalendarIdEventsEventIdInstancesHandler,
  postCalendarsCalendarIdEventsEventIdMoveHandler,
} from '../routes'

export const calendarsHandler = new Hono()
  .post(
    '/calendars',
    postCalendarsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/calendars/:calendarId',
    getCalendarsCalendarIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/calendars/:calendarId',
    putCalendarsCalendarIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/calendars/:calendarId',
    deleteCalendarsCalendarIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/calendars/:calendarId',
    patchCalendarsCalendarIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/calendars/:calendarId/acl',
    getCalendarsCalendarIdAclHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calendars/:calendarId/acl',
    postCalendarsCalendarIdAclHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calendars/:calendarId/acl/watch',
    postCalendarsCalendarIdAclWatchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/calendars/:calendarId/acl/:ruleId',
    getCalendarsCalendarIdAclRuleIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/calendars/:calendarId/acl/:ruleId',
    putCalendarsCalendarIdAclRuleIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/calendars/:calendarId/acl/:ruleId',
    deleteCalendarsCalendarIdAclRuleIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/calendars/:calendarId/acl/:ruleId',
    patchCalendarsCalendarIdAclRuleIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calendars/:calendarId/clear',
    postCalendarsCalendarIdClearHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/calendars/:calendarId/events',
    getCalendarsCalendarIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calendars/:calendarId/events',
    postCalendarsCalendarIdEventsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calendars/:calendarId/events/import',
    postCalendarsCalendarIdEventsImportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calendars/:calendarId/events/quickAdd',
    postCalendarsCalendarIdEventsQuickAddHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calendars/:calendarId/events/watch',
    postCalendarsCalendarIdEventsWatchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/calendars/:calendarId/events/:eventId',
    getCalendarsCalendarIdEventsEventIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/calendars/:calendarId/events/:eventId',
    putCalendarsCalendarIdEventsEventIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/calendars/:calendarId/events/:eventId',
    deleteCalendarsCalendarIdEventsEventIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/calendars/:calendarId/events/:eventId',
    patchCalendarsCalendarIdEventsEventIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/calendars/:calendarId/events/:eventId/instances',
    getCalendarsCalendarIdEventsEventIdInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calendars/:calendarId/events/:eventId/move',
    postCalendarsCalendarIdEventsEventIdMoveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
