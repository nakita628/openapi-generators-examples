import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AnswerRequestSchema,
  BridgeRequestSchema,
  CallRequestSchema,
  EnqueueRequestSchema,
  GatherUsingAudioRequestSchema,
  GatherUsingSpeakRequestSchema,
  HangupRequestSchema,
  LeaveQueueRequestSchema,
  PauseRecordingRequestSchema,
  PlayAudioUrlRequestSchema,
  PlaybackStopRequestSchema,
  ReferRequestSchema,
  RejectRequestSchema,
  ResumeRecordingRequestSchema,
  SendDTMFRequestSchema,
  SpeakRequestSchema,
  StartForkingRequestSchema,
  StartRecordingRequestSchema,
  StopForkingRequestSchema,
  StopGatherRequestSchema,
  StopRecordingRequestSchema,
  TranscriptionStartRequestSchema,
  TranscriptionStopRequestSchema,
  TransferCallRequestSchema,
} from '../components'

export const callsHandler = new Hono()
  .post('/calls', tbValidator('json', CallRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/calls/:call_control_id',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/answer',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', AnswerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/bridge',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', BridgeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/enqueue',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', EnqueueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/fork_start',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', StartForkingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/fork_stop',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', StopForkingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/gather_stop',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', StopGatherRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/gather_using_audio',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', GatherUsingAudioRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/gather_using_speak',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', GatherUsingSpeakRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/hangup',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', HangupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/leave_queue',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', LeaveQueueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/playback_start',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', PlayAudioUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/playback_stop',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', PlaybackStopRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/record_pause',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', PauseRecordingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/record_resume',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', ResumeRecordingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/record_start',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', StartRecordingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/record_stop',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', StopRecordingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/refer',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', ReferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/reject',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', RejectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/send_dtmf',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', SendDTMFRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/speak',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', SpeakRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/transcription_start',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', TranscriptionStartRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/transcription_stop',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', TranscriptionStopRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/transfer',
    tbValidator('param', Type.Object({ call_control_id: Type.String() })),
    tbValidator('json', TransferCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
