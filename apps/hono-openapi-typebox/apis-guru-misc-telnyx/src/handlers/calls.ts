import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
  CallControlCommandResponseResponse,
  GenericErrorResponseResponse,
  RetrieveCallStatusResponseResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const callsHandler = new Hono()
  .post(
    '/calls',
    describeRoute({
      description:
        'Dial a number or SIP URI from a given connection. A successful response will include a `call_leg_id` which can be used to correlate the command with subsequent webhooks.\n\n**Expected Webhooks:**\n\n- `call.initiated`\n- `call.answered` or `call.hangup`\n- `call.machine.detection.ended` if `answering_machine_detection` was requested\n- `call.machine.greeting.ended` if `answering_machine_detection` was set to `detect_beep`, `greeting_end` or `detect_words`',
      operationId: 'callDial',
      responses: {
        '200': RetrieveCallStatusResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Dial',
      tags: ['Call Commands'],
    }),
    validator('json', toStandardSchemaV1(CallRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calls/:call_control_id',
    describeRoute({
      description: 'Returns the status of a call (data is available 10 minutes after call ended).',
      operationId: 'retrieveCallStatus',
      responses: {
        '200': RetrieveCallStatusResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a call status',
      tags: ['Call Information'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/answer',
    describeRoute({
      description:
        'Answer an incoming call. You must issue this command before executing subsequent commands on an incoming call.\n\n**Expected Webhooks:**\n\n- `call.answered`\n',
      operationId: 'callAnswer',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Answer call',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(AnswerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/bridge',
    describeRoute({
      description:
        'Bridge two call control calls.\n\n**Expected Webhooks:**\n\n- `call.bridged` for Leg A\n- `call.bridged` for Leg B\n',
      operationId: 'callBridge',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Bridge calls',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(BridgeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/enqueue',
    describeRoute({
      description: 'Put the call in a queue.',
      operationId: 'callEnqueue',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Enqueue call',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(EnqueueRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/fork_start',
    describeRoute({
      description:
        'Call forking allows you to stream the media from a call to a specific target in realtime. \nThis stream can be used to enable realtime audio analysis to support a \nvariety of use cases, including fraud detection, or the creation of AI-generated audio responses. \nRequests must specify either the `target` attribute or the `rx` and `tx` attributes.\n\n**Expected Webhooks:**\n\n- `call.fork.started`\n- `call.fork.stopped`\n\n**Simple Telnyx RTP Encapsulation Protocol (STREP)**\n\n*Note: This header/encapsulation is not used when the `rx` and `tx`\nparameters have been specified; it only applies when media is forked\nusing the `target` attribute.*\n\nIf the destination for forked media is specified using the "target"\nattribute, the RTP will be encapsulated in an extra Telnyx protocol,\nwhich adds a 24 byte header to the RTP payload in each packet. The STREP\nheader includes the Call Control `call_leg_id` for stream\nidentification, along with bits that represent the direction (inbound or\noutbound) of the media. This 24-byte header sits between the UDP header\nand the RTP header.\n\nThe STREP header makes it possible to fork RTP for multiple calls (or\ntwo RTP streams for the same call) to the same IP:port, where the\nstreams can be demultiplexed by your application using the information\nin the header. Of course, it\'s still possible to ignore this header\ncompletely, for example, if sending forked media for different calls to\ndifferent ports or IP addresses. In this case, simply strip 24 bytes\n(or use the second byte to find the header length) from the received UDP\npayload to get the RTP (RTP header and payload).\n\n```\nSTREP Specification\n\n  0                   1                   2                   3\n  0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1\n +-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+\n |1 1|Version|L|D|    HeaderLen  |  reserved (2 bytes)           |\n +-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+\n |       reserved (4 bytes, for UDP ports or anything else)      |\n +-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+\n |               The call_leg_id                                 |\n |                   from Call Control                           |\n |                       (128 bits / 16 bytes)                   |\n |                           (this is binary data)               |\n +-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+\n\n 11\n   Static bits 11, always set to 11 to easily distinguish forked media\n   from RTP (10) and T.38 media (usually 00) and SIP (which begins\n   with a capital letter, so begins with bits 01). This is a magic number.\n\n Version\n   Four bits to indicate the version number of the protocol, starting at 0001.\n\n L\n   One bit to represent the leg of the call (A or B).\n   0 represents the A (first) leg of the call.\n   1 represents the B (second) leg of the call.\n\n D\n   One bit to represent the direction of this RTP stream.\n   0 represents media received by Telnyx.\n   1 represents media transmitted by Telnyx.\n\n HeaderLen (1 byte)\n   The length of the header in bytes.\n   Note that this value does not include the length of the payload. The total\n   size of the RTP can be calculated by subtracting the HeaderLen from the UDP\n   length (minus 8 for the UDP header).\n   In version 1, this value will always be 24.\n\n Reserved (6 bytes)\n   Reserved for future use and to make sure that the header is a multiple of 32 bits\n\n Call Leg ID\n   A 128-bit identifier for the call leg.\n   This is the call_leg_id from Call Control.\n```\n',
      operationId: 'callForkStart',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Forking start',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(StartForkingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/fork_stop',
    describeRoute({
      description: 'Stop forking a call.\n\n**Expected Webhooks:**\n\n- `call.fork.stopped`\n',
      operationId: 'callForkStop',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Forking stop',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(StopForkingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/gather_stop',
    describeRoute({
      description: 'Stop current gather.\n\n**Expected Webhooks:**\n\n- `call.gather.ended`\n',
      operationId: 'callGatherStop',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Gather stop',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(StopGatherRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/gather_using_audio',
    describeRoute({
      description:
        "Play an audio file on the call until the required DTMF signals are gathered to build interactive menus.\n\nYou can pass a list of valid digits along with an 'invalid_audio_url', which will be played back at the beginning of each prompt. Playback will be interrupted when a DTMF signal is received. The [Answer](/docs/api/v2/call-control/Call-Commands#CallControlAnswer) command must be issued before the `gather_using_audio` command.\n\n**Expected Webhooks:**\n\n- `call.playback.started`\n- `call.playback.ended`\n- `call.dtmf.received` (you may receive many of these webhooks)\n- `call.gather.ended`\n",
      operationId: 'callGatherUsingAudio',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Gather using audio',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(GatherUsingAudioRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/gather_using_speak',
    describeRoute({
      description:
        "Convert text to speech and play it on the call until the required DTMF signals are gathered to build interactive menus.\n\nYou can pass a list of valid digits along with an 'invalid_payload', which will be played back at the beginning of each prompt. Speech will be interrupted when a DTMF signal is received. The [Answer](/docs/api/v2/call-control/Call-Commands#CallControlAnswer) command must be issued before the `gather_using_speak` command.\n\n**Expected Webhooks:**\n\n- `call.dtmf.received` (you may receive many of these webhooks)\n- `call.gather.ended`\n",
      operationId: 'callGatherUsingSpeak',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Gather using speak',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(GatherUsingSpeakRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/hangup',
    describeRoute({
      description:
        'Hang up the call.\n\n**Expected Webhooks:**\n\n- `call.hangup`\n- `call.recording.saved`\n',
      operationId: 'callHangup',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Hangup call',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(HangupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/leave_queue',
    describeRoute({
      description: 'Removes the call from a queue.',
      operationId: 'leaveQueue',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Remove call from a queue',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(LeaveQueueRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/playback_start',
    describeRoute({
      description:
        'Play an audio file on the call. If multiple play audio commands are issued consecutively,\nthe audio files will be placed in a queue awaiting playback.\n\n*Notes:*\n\n- When `overlay` is enabled, `target_legs` is limited to `self`.\n- A customer cannot Play Audio with `overlay=true` unless there is a Play Audio with `overlay=false` actively playing.\n\n**Expected Webhooks:**\n\n- `call.playback.started`\n- `call.playback.ended`\n',
      operationId: 'callPlaybackStart',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Play audio URL',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(PlayAudioUrlRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/playback_stop',
    describeRoute({
      description:
        'Stop audio being played on the call.\n\n**Expected Webhooks:**\n\n- `call.playback.ended` or `call.speak.ended`\n',
      operationId: 'callPlaybackStop',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Stop audio playback',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(PlaybackStopRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/record_pause',
    describeRoute({
      description:
        'Pause recording the call. Recording can be resumed via Resume recording command.\n\n**Expected Webhooks:**\n\nThere are no webhooks associated with this command.\n',
      operationId: 'callRecordPause',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Record pause',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(PauseRecordingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/record_resume',
    describeRoute({
      description:
        'Resume recording the call.\n\n**Expected Webhooks:**\n\nThere are no webhooks associated with this command.\n',
      operationId: 'callRecordResume',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Record resume',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(ResumeRecordingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/record_start',
    describeRoute({
      description:
        'Start recording the call. Recording will stop on call hang-up, or can be initiated via the Stop Recording command.\n\n**Expected Webhooks:**\n\n- `call.recording.saved`\n',
      operationId: 'callRecordStart',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Recording start',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(StartRecordingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/record_stop',
    describeRoute({
      description:
        'Stop recording the call.\n\n**Expected Webhooks:**\n\n- `call.recording.saved`\n',
      operationId: 'callRecordStop',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Recording stop',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(StopRecordingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/refer',
    describeRoute({
      description:
        'Initiate a SIP Refer on a Call Control call. You can initiate a SIP Refer at any point in the duration of a call.\n\n**Expected Webhooks:**\n\n- `call.refer.started`\n- `call.refer.completed`\n- `call.refer.failed`\n',
      operationId: 'callRefer',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'SIP Refer a call',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(ReferRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/reject',
    describeRoute({
      description: 'Reject an incoming call.\n\n**Expected Webhooks:**\n\n- `call.hangup`\n',
      operationId: 'callReject',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Reject a call',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(RejectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/send_dtmf',
    describeRoute({
      description:
        'Sends DTMF tones from this leg. DTMF tones will be heard by the other end of the call.\n\n**Expected Webhooks:**\n\nThere are no webhooks associated with this command.\n',
      operationId: 'callSendDTMF',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Send DTMF',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(SendDTMFRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/speak',
    describeRoute({
      description:
        'Convert text to speech and play it back on the call. If multiple speak text commands are issued consecutively, the audio files will be placed in a queue awaiting playback.\n\n**Expected Webhooks:**\n\n- `call.speak.started`\n- `call.speak.ended`\n',
      operationId: 'callSpeak',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Speak text',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(SpeakRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/transcription_start',
    describeRoute({
      description:
        'Start real-time transcription. Transcription will stop on call hang-up, or can be initiated via the Transcription stop command.',
      operationId: 'callTranscriptionStart',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Transcription start',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(TranscriptionStartRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/transcription_stop',
    describeRoute({
      description: 'Stop real-time transcription.',
      operationId: 'callTranscriptionStop',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Transcription stop',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(TranscriptionStopRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_control_id/actions/transfer',
    describeRoute({
      description:
        'Transfer a call to a new destination. If the transfer is unsuccessful, a `call.hangup` webhook for the other call (Leg B) will be sent indicating that the transfer could not be completed. The original call will remain active and may be issued additional commands, potentially transfering the call to an alternate destination.\n\n**Expected Webhooks:**\n\n- `call.initiated`\n- `call.bridged` to Leg B\n- `call.answered` or `call.hangup`\n- `call.machine.detection.ended` if `answering_machine_detection` was requested\n- `call.machine.greeting.ended` if `answering_machine_detection` was set to `detect_beep`, `greeting_end` or `detect_words`',
      operationId: 'callTransfer',
      responses: {
        '200': CallControlCommandResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Transfer call',
      tags: ['Call Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_control_id: Type.String() }))),
    validator('json', toStandardSchemaV1(TransferCallRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
