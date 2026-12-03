import { Hono } from 'hono'
import {
  getPastMeetingsMeetingIdFilesHandler,
  getPastMeetingsMeetingIdInstancesHandler,
  getPastMeetingsMeetingIdPollsHandler,
  getPastMeetingsMeetingUUIDHandler,
  getPastMeetingsMeetingUUIDParticipantsHandler,
} from '../routes'

export const pastMeetingsHandler = new Hono()
  .get(
    '/past_meetings/:meetingId/files',
    getPastMeetingsMeetingIdFilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/past_meetings/:meetingId/instances',
    getPastMeetingsMeetingIdInstancesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/past_meetings/:meetingId/polls',
    getPastMeetingsMeetingIdPollsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/past_meetings/:meetingUUID',
    getPastMeetingsMeetingUUIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/past_meetings/:meetingUUID/participants',
    getPastMeetingsMeetingUUIDParticipantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
