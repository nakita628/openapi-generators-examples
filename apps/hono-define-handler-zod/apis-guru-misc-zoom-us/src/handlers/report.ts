import { Hono } from 'hono'
import {
  getReportActivitiesHandler,
  getReportCloudRecordingHandler,
  getReportDailyHandler,
  getReportMeetingsMeetingIdHandler,
  getReportMeetingsMeetingIdParticipantsHandler,
  getReportMeetingsMeetingIdPollsHandler,
  getReportOperationlogsHandler,
  getReportTelephoneHandler,
  getReportUsersHandler,
  getReportUsersUserIdMeetingsHandler,
  getReportWebinarsWebinarIdHandler,
  getReportWebinarsWebinarIdParticipantsHandler,
  getReportWebinarsWebinarIdPollsHandler,
  getReportWebinarsWebinarIdQaHandler,
} from '../routes'

export const reportHandler = new Hono()
  .get(
    '/report/activities',
    getReportActivitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/cloud_recording',
    getReportCloudRecordingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/daily',
    getReportDailyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/meetings/:meetingId',
    getReportMeetingsMeetingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/meetings/:meetingId/participants',
    getReportMeetingsMeetingIdParticipantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/meetings/:meetingId/polls',
    getReportMeetingsMeetingIdPollsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/operationlogs',
    getReportOperationlogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/telephone',
    getReportTelephoneHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/users',
    getReportUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/users/:userId/meetings',
    getReportUsersUserIdMeetingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/webinars/:webinarId',
    getReportWebinarsWebinarIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/webinars/:webinarId/participants',
    getReportWebinarsWebinarIdParticipantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/webinars/:webinarId/polls',
    getReportWebinarsWebinarIdPollsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/webinars/:webinarId/qa',
    getReportWebinarsWebinarIdQaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
