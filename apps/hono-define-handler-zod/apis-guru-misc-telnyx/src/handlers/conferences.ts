import { Hono } from 'hono'
import {
  getConferencesHandler,
  postConferencesHandler,
  getConferencesConferenceIdParticipantsHandler,
  getConferencesIdHandler,
  postConferencesIdActionsDialParticipantHandler,
  postConferencesIdActionsHoldHandler,
  postConferencesIdActionsJoinHandler,
  postConferencesIdActionsLeaveHandler,
  postConferencesIdActionsMuteHandler,
  postConferencesIdActionsPlayHandler,
  postConferencesIdActionsRecordStartHandler,
  postConferencesIdActionsRecordStopHandler,
  postConferencesIdActionsSpeakHandler,
  postConferencesIdActionsStopHandler,
  postConferencesIdActionsUnholdHandler,
  postConferencesIdActionsUnmuteHandler,
  postConferencesIdActionsUpdateHandler,
} from '../routes'

export const conferencesHandler = new Hono()
  .get(
    '/conferences',
    getConferencesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conferences',
    postConferencesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conferences/:conference_id/participants',
    getConferencesConferenceIdParticipantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conferences/:id',
    getConferencesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conferences/:id/actions/dial_participant',
    postConferencesIdActionsDialParticipantHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conferences/:id/actions/hold',
    postConferencesIdActionsHoldHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conferences/:id/actions/join',
    postConferencesIdActionsJoinHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conferences/:id/actions/leave',
    postConferencesIdActionsLeaveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conferences/:id/actions/mute',
    postConferencesIdActionsMuteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conferences/:id/actions/play',
    postConferencesIdActionsPlayHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conferences/:id/actions/record_start',
    postConferencesIdActionsRecordStartHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conferences/:id/actions/record_stop',
    postConferencesIdActionsRecordStopHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conferences/:id/actions/speak',
    postConferencesIdActionsSpeakHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conferences/:id/actions/stop',
    postConferencesIdActionsStopHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conferences/:id/actions/unhold',
    postConferencesIdActionsUnholdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conferences/:id/actions/unmute',
    postConferencesIdActionsUnmuteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conferences/:id/actions/update',
    postConferencesIdActionsUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
