import { Hono } from 'hono'
import {
  postCallsHandler,
  getCallsCallControlIdHandler,
  postCallsCallControlIdActionsAnswerHandler,
  postCallsCallControlIdActionsBridgeHandler,
  postCallsCallControlIdActionsEnqueueHandler,
  postCallsCallControlIdActionsForkStartHandler,
  postCallsCallControlIdActionsForkStopHandler,
  postCallsCallControlIdActionsGatherStopHandler,
  postCallsCallControlIdActionsGatherUsingAudioHandler,
  postCallsCallControlIdActionsGatherUsingSpeakHandler,
  postCallsCallControlIdActionsHangupHandler,
  postCallsCallControlIdActionsLeaveQueueHandler,
  postCallsCallControlIdActionsPlaybackStartHandler,
  postCallsCallControlIdActionsPlaybackStopHandler,
  postCallsCallControlIdActionsRecordPauseHandler,
  postCallsCallControlIdActionsRecordResumeHandler,
  postCallsCallControlIdActionsRecordStartHandler,
  postCallsCallControlIdActionsRecordStopHandler,
  postCallsCallControlIdActionsReferHandler,
  postCallsCallControlIdActionsRejectHandler,
  postCallsCallControlIdActionsSendDtmfHandler,
  postCallsCallControlIdActionsSpeakHandler,
  postCallsCallControlIdActionsTranscriptionStartHandler,
  postCallsCallControlIdActionsTranscriptionStopHandler,
  postCallsCallControlIdActionsTransferHandler,
} from '../routes'

export const callsHandler = new Hono()
  .post(
    '/calls',
    postCallsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/calls/:call_control_id',
    getCallsCallControlIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/answer',
    postCallsCallControlIdActionsAnswerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/bridge',
    postCallsCallControlIdActionsBridgeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/enqueue',
    postCallsCallControlIdActionsEnqueueHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/fork_start',
    postCallsCallControlIdActionsForkStartHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/fork_stop',
    postCallsCallControlIdActionsForkStopHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/gather_stop',
    postCallsCallControlIdActionsGatherStopHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/gather_using_audio',
    postCallsCallControlIdActionsGatherUsingAudioHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/gather_using_speak',
    postCallsCallControlIdActionsGatherUsingSpeakHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/hangup',
    postCallsCallControlIdActionsHangupHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/leave_queue',
    postCallsCallControlIdActionsLeaveQueueHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/playback_start',
    postCallsCallControlIdActionsPlaybackStartHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/playback_stop',
    postCallsCallControlIdActionsPlaybackStopHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/record_pause',
    postCallsCallControlIdActionsRecordPauseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/record_resume',
    postCallsCallControlIdActionsRecordResumeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/record_start',
    postCallsCallControlIdActionsRecordStartHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/record_stop',
    postCallsCallControlIdActionsRecordStopHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/refer',
    postCallsCallControlIdActionsReferHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/reject',
    postCallsCallControlIdActionsRejectHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/send_dtmf',
    postCallsCallControlIdActionsSendDtmfHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/speak',
    postCallsCallControlIdActionsSpeakHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/transcription_start',
    postCallsCallControlIdActionsTranscriptionStartHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/transcription_stop',
    postCallsCallControlIdActionsTranscriptionStopHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/:call_control_id/actions/transfer',
    postCallsCallControlIdActionsTransferHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
