import { Hono } from 'hono'
import {
  postMeetingsMeetingIdAttendeesOperationBatchCreateHandler,
  getMeetingsMeetingIdAttendeesHandler,
  postMeetingsMeetingIdAttendeesHandler,
  getMeetingsHandler,
  postMeetingsHandler,
  postMeetingsMeetingIdDialOutsHandler,
  getMeetingsMeetingIdAttendeesAttendeeIdHandler,
  deleteMeetingsMeetingIdAttendeesAttendeeIdHandler,
  getMeetingsMeetingIdHandler,
  deleteMeetingsMeetingIdHandler,
  getMeetingsMeetingIdAttendeesAttendeeIdTagsHandler,
  getMeetingsMeetingIdTagsHandler,
  postMeetingsMeetingIdTranscriptionOperationStartHandler,
  postMeetingsMeetingIdTranscriptionOperationStopHandler,
  postMeetingsMeetingIdAttendeesAttendeeIdTagsOperationAddHandler,
  postMeetingsMeetingIdTagsOperationAddHandler,
  postMeetingsMeetingIdAttendeesAttendeeIdTagsOperationDeleteHandler,
  postMeetingsMeetingIdTagsOperationDeleteHandler,
} from '../routes'

export const meetingsHandler = new Hono()
  .post(
    '/meetings/:meetingId/attendees#operation=batch-create',
    postMeetingsMeetingIdAttendeesOperationBatchCreateHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/meetings/:meetingId/attendees',
    getMeetingsMeetingIdAttendeesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/meetings/:meetingId/attendees',
    postMeetingsMeetingIdAttendeesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/meetings',
    getMeetingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/meetings',
    postMeetingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/meetings/:meetingId/dial-outs',
    postMeetingsMeetingIdDialOutsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/meetings/:meetingId/attendees/:attendeeId',
    getMeetingsMeetingIdAttendeesAttendeeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/meetings/:meetingId/attendees/:attendeeId',
    deleteMeetingsMeetingIdAttendeesAttendeeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/meetings/:meetingId',
    getMeetingsMeetingIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/meetings/:meetingId',
    deleteMeetingsMeetingIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/meetings/:meetingId/attendees/:attendeeId/tags',
    getMeetingsMeetingIdAttendeesAttendeeIdTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/meetings/:meetingId/tags',
    getMeetingsMeetingIdTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/meetings/:meetingId/transcription#operation=start',
    postMeetingsMeetingIdTranscriptionOperationStartHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/meetings/:meetingId/transcription#operation=stop',
    postMeetingsMeetingIdTranscriptionOperationStopHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/meetings/:meetingId/attendees/:attendeeId/tags#operation=add',
    postMeetingsMeetingIdAttendeesAttendeeIdTagsOperationAddHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/meetings/:meetingId/tags#operation=add',
    postMeetingsMeetingIdTagsOperationAddHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/meetings/:meetingId/attendees/:attendeeId/tags#operation=delete',
    postMeetingsMeetingIdAttendeesAttendeeIdTagsOperationDeleteHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/meetings/:meetingId/tags#operation=delete',
    postMeetingsMeetingIdTagsOperationDeleteHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
