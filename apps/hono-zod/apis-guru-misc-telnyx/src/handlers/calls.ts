import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .post('/calls', sValidator('json', CallRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/calls/:call_control_id',
    sValidator('param', z.object({ call_control_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/answer',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', AnswerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/bridge',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', BridgeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/enqueue',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', EnqueueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/fork_start',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', StartForkingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/fork_stop',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', StopForkingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/gather_stop',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', StopGatherRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/gather_using_audio',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', GatherUsingAudioRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/gather_using_speak',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', GatherUsingSpeakRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/hangup',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', HangupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/leave_queue',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', LeaveQueueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/playback_start',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', PlayAudioUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/playback_stop',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', PlaybackStopRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/record_pause',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', PauseRecordingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/record_resume',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', ResumeRecordingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/record_start',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', StartRecordingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/record_stop',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', StopRecordingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/refer',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', ReferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/reject',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', RejectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/send_dtmf',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', SendDTMFRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/speak',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', SpeakRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/transcription_start',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', TranscriptionStartRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/transcription_stop',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', TranscriptionStopRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/transfer',
    sValidator('param', z.object({ call_control_id: z.string() })),
    sValidator('json', TransferCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
