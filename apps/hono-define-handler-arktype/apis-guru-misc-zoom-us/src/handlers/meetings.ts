import { Hono } from 'hono'
import {
  getMeetingsMeetingIdHandler,
  deleteMeetingsMeetingIdHandler,
  patchMeetingsMeetingIdHandler,
  postMeetingsMeetingIdBatchPollsHandler,
  getMeetingsMeetingIdInvitationHandler,
  getMeetingsMeetingIdLivestreamHandler,
  patchMeetingsMeetingIdLivestreamHandler,
  patchMeetingsMeetingIdLivestreamStatusHandler,
  getMeetingsMeetingIdPollsHandler,
  postMeetingsMeetingIdPollsHandler,
  getMeetingsMeetingIdPollsPollIdHandler,
  putMeetingsMeetingIdPollsPollIdHandler,
  deleteMeetingsMeetingIdPollsPollIdHandler,
  getMeetingsMeetingIdRecordingsHandler,
  deleteMeetingsMeetingIdRecordingsHandler,
  getMeetingsMeetingIdRecordingsRegistrantsHandler,
  postMeetingsMeetingIdRecordingsRegistrantsHandler,
  getMeetingsMeetingIdRecordingsRegistrantsQuestionsHandler,
  patchMeetingsMeetingIdRecordingsRegistrantsQuestionsHandler,
  putMeetingsMeetingIdRecordingsRegistrantsStatusHandler,
  getMeetingsMeetingIdRecordingsSettingsHandler,
  patchMeetingsMeetingIdRecordingsSettingsHandler,
  putMeetingsMeetingIdRecordingsStatusHandler,
  deleteMeetingsMeetingIdRecordingsRecordingIdHandler,
  putMeetingsMeetingIdRecordingsRecordingIdStatusHandler,
  getMeetingsMeetingIdRegistrantsHandler,
  postMeetingsMeetingIdRegistrantsHandler,
  getMeetingsMeetingIdRegistrantsQuestionsHandler,
  patchMeetingsMeetingIdRegistrantsQuestionsHandler,
  putMeetingsMeetingIdRegistrantsStatusHandler,
  deleteMeetingsMeetingIdRegistrantsRegistrantIdHandler,
  putMeetingsMeetingIdStatusHandler,
} from '../routes'

export const meetingsHandler = new Hono()
  .get(
    '/meetings/:meetingId',
    getMeetingsMeetingIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/meetings/:meetingId',
    deleteMeetingsMeetingIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/meetings/:meetingId',
    patchMeetingsMeetingIdHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/meetings/:meetingId/batch_polls',
    postMeetingsMeetingIdBatchPollsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/meetings/:meetingId/invitation',
    getMeetingsMeetingIdInvitationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/meetings/:meetingId/livestream',
    getMeetingsMeetingIdLivestreamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/meetings/:meetingId/livestream',
    patchMeetingsMeetingIdLivestreamHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/meetings/:meetingId/livestream/status',
    patchMeetingsMeetingIdLivestreamStatusHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/meetings/:meetingId/polls',
    getMeetingsMeetingIdPollsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/meetings/:meetingId/polls',
    postMeetingsMeetingIdPollsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/meetings/:meetingId/polls/:pollId',
    getMeetingsMeetingIdPollsPollIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/meetings/:meetingId/polls/:pollId',
    putMeetingsMeetingIdPollsPollIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/meetings/:meetingId/polls/:pollId',
    deleteMeetingsMeetingIdPollsPollIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/meetings/:meetingId/recordings',
    getMeetingsMeetingIdRecordingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/meetings/:meetingId/recordings',
    deleteMeetingsMeetingIdRecordingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/meetings/:meetingId/recordings/registrants',
    getMeetingsMeetingIdRecordingsRegistrantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/meetings/:meetingId/recordings/registrants',
    postMeetingsMeetingIdRecordingsRegistrantsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/meetings/:meetingId/recordings/registrants/questions',
    getMeetingsMeetingIdRecordingsRegistrantsQuestionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/meetings/:meetingId/recordings/registrants/questions',
    patchMeetingsMeetingIdRecordingsRegistrantsQuestionsHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/meetings/:meetingId/recordings/registrants/status',
    putMeetingsMeetingIdRecordingsRegistrantsStatusHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/meetings/:meetingId/recordings/settings',
    getMeetingsMeetingIdRecordingsSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/meetings/:meetingId/recordings/settings',
    patchMeetingsMeetingIdRecordingsSettingsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/meetings/:meetingId/recordings/status',
    putMeetingsMeetingIdRecordingsStatusHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/meetings/:meetingId/recordings/:recordingId',
    deleteMeetingsMeetingIdRecordingsRecordingIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/meetings/:meetingId/recordings/:recordingId/status',
    putMeetingsMeetingIdRecordingsRecordingIdStatusHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/meetings/:meetingId/registrants',
    getMeetingsMeetingIdRegistrantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/meetings/:meetingId/registrants',
    postMeetingsMeetingIdRegistrantsHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/meetings/:meetingId/registrants/questions',
    getMeetingsMeetingIdRegistrantsQuestionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/meetings/:meetingId/registrants/questions',
    patchMeetingsMeetingIdRegistrantsQuestionsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/meetings/:meetingId/registrants/status',
    putMeetingsMeetingIdRegistrantsStatusHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/meetings/:meetingId/registrants/:registrantId',
    deleteMeetingsMeetingIdRegistrantsRegistrantIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/meetings/:meetingId/status',
    putMeetingsMeetingIdStatusHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
