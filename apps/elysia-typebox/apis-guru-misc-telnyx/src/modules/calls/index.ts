import { Elysia } from 'elysia'
import {
  AnswerRequestSchema,
  BridgeRequestSchema,
  CallSchema,
  CallControlCommandResultSchema,
  CallRequestSchema,
  CustomSipHeaderSchema,
  EnqueueRequestSchema,
  ErrorSchema,
  ErrorsSchema,
  GatherUsingAudioRequestSchema,
  GatherUsingSpeakRequestSchema,
  HangupRequestSchema,
  LeaveQueueRequestSchema,
  LoopcountSchema,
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
} from '../../components/schemas'
import { CallsModel } from './model'

export const calls = new Elysia()
  .model({
    AnswerRequest: AnswerRequestSchema,
    BridgeRequest: BridgeRequestSchema,
    Call: CallSchema,
    CallControlCommandResult: CallControlCommandResultSchema,
    CallRequest: CallRequestSchema,
    CustomSipHeader: CustomSipHeaderSchema,
    EnqueueRequest: EnqueueRequestSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    GatherUsingAudioRequest: GatherUsingAudioRequestSchema,
    GatherUsingSpeakRequest: GatherUsingSpeakRequestSchema,
    HangupRequest: HangupRequestSchema,
    LeaveQueueRequest: LeaveQueueRequestSchema,
    Loopcount: LoopcountSchema,
    PauseRecordingRequest: PauseRecordingRequestSchema,
    PlayAudioUrlRequest: PlayAudioUrlRequestSchema,
    PlaybackStopRequest: PlaybackStopRequestSchema,
    ReferRequest: ReferRequestSchema,
    RejectRequest: RejectRequestSchema,
    ResumeRecordingRequest: ResumeRecordingRequestSchema,
    SendDTMFRequest: SendDTMFRequestSchema,
    SpeakRequest: SpeakRequestSchema,
    StartForkingRequest: StartForkingRequestSchema,
    StartRecordingRequest: StartRecordingRequestSchema,
    StopForkingRequest: StopForkingRequestSchema,
    StopGatherRequest: StopGatherRequestSchema,
    StopRecordingRequest: StopRecordingRequestSchema,
    TranscriptionStartRequest: TranscriptionStartRequestSchema,
    TranscriptionStopRequest: TranscriptionStopRequestSchema,
    TransferCallRequest: TransferCallRequestSchema,
  })
  .post('/calls', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CallRequest',
    response: { 200: CallsModel.callDialResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Dial',
      description:
        'Dial a number or SIP URI from a given connection. A successful response will include a `call_leg_id` which can be used to correlate the command with subsequent webhooks.\n\n**Expected Webhooks:**\n\n- `call.initiated`\n- `call.answered` or `call.hangup`\n- `call.machine.detection.ended` if `answering_machine_detection` was requested\n- `call.machine.greeting.ended` if `answering_machine_detection` was set to `detect_beep`, `greeting_end` or `detect_words`',
      operationId: 'callDial',
      callbacks: {
        callAnswered: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallAnsweredEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        callHangup: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': { schema: { $ref: '#/components/schemas/CallHangupEvent' } },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        callInitiated: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallInitiatedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        callMachineDetectionEnded: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallMachineDetectionEndedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        callMachineGreetingEnded: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallMachineGreetingEndedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .get('/calls/:call_control_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CallsModel.retrieveCallStatusParams,
    response: { 200: CallsModel.retrieveCallStatusResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Information'],
      summary: 'Retrieve a call status',
      description: 'Returns the status of a call (data is available 10 minutes after call ended).',
      operationId: 'retrieveCallStatus',
    },
  })
  .post('/calls/:call_control_id/actions/answer', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.callAnswerParams,
    body: 'AnswerRequest',
    response: { 200: CallsModel.callAnswerResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Answer call',
      description:
        'Answer an incoming call. You must issue this command before executing subsequent commands on an incoming call.\n\n**Expected Webhooks:**\n\n- `call.answered`\n',
      operationId: 'callAnswer',
      callbacks: {
        callAnswered: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallAnsweredEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .post('/calls/:call_control_id/actions/bridge', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.callBridgeParams,
    body: 'BridgeRequest',
    response: { 200: CallsModel.callBridgeResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Bridge calls',
      description:
        'Bridge two call control calls.\n\n**Expected Webhooks:**\n\n- `call.bridged` for Leg A\n- `call.bridged` for Leg B\n',
      operationId: 'callBridge',
      callbacks: {
        callBridged: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': { schema: { $ref: '#/components/schemas/CallBridgedEvent' } },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .post('/calls/:call_control_id/actions/enqueue', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.callEnqueueParams,
    body: 'EnqueueRequest',
    response: { 200: CallsModel.callEnqueueResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Enqueue call',
      description: 'Put the call in a queue.',
      operationId: 'callEnqueue',
      callbacks: {
        callEnqueued: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallEnqueuedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        callLeftQueue: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallLeftQueueEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .post('/calls/:call_control_id/actions/fork_start', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.callForkStartParams,
    body: 'StartForkingRequest',
    response: { 200: CallsModel.callForkStartResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Forking start',
      description:
        'Call forking allows you to stream the media from a call to a specific target in realtime. \nThis stream can be used to enable realtime audio analysis to support a \nvariety of use cases, including fraud detection, or the creation of AI-generated audio responses. \nRequests must specify either the `target` attribute or the `rx` and `tx` attributes.\n\n**Expected Webhooks:**\n\n- `call.fork.started`\n- `call.fork.stopped`\n\n**Simple Telnyx RTP Encapsulation Protocol (STREP)**\n\n*Note: This header/encapsulation is not used when the `rx` and `tx`\nparameters have been specified; it only applies when media is forked\nusing the `target` attribute.*\n\nIf the destination for forked media is specified using the "target"\nattribute, the RTP will be encapsulated in an extra Telnyx protocol,\nwhich adds a 24 byte header to the RTP payload in each packet. The STREP\nheader includes the Call Control `call_leg_id` for stream\nidentification, along with bits that represent the direction (inbound or\noutbound) of the media. This 24-byte header sits between the UDP header\nand the RTP header.\n\nThe STREP header makes it possible to fork RTP for multiple calls (or\ntwo RTP streams for the same call) to the same IP:port, where the\nstreams can be demultiplexed by your application using the information\nin the header. Of course, it\'s still possible to ignore this header\ncompletely, for example, if sending forked media for different calls to\ndifferent ports or IP addresses. In this case, simply strip 24 bytes\n(or use the second byte to find the header length) from the received UDP\npayload to get the RTP (RTP header and payload).\n\n```\nSTREP Specification\n\n  0                   1                   2                   3\n  0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1\n +-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+\n |1 1|Version|L|D|    HeaderLen  |  reserved (2 bytes)           |\n +-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+\n |       reserved (4 bytes, for UDP ports or anything else)      |\n +-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+\n |               The call_leg_id                                 |\n |                   from Call Control                           |\n |                       (128 bits / 16 bytes)                   |\n |                           (this is binary data)               |\n +-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+\n\n 11\n   Static bits 11, always set to 11 to easily distinguish forked media\n   from RTP (10) and T.38 media (usually 00) and SIP (which begins\n   with a capital letter, so begins with bits 01). This is a magic number.\n\n Version\n   Four bits to indicate the version number of the protocol, starting at 0001.\n\n L\n   One bit to represent the leg of the call (A or B).\n   0 represents the A (first) leg of the call.\n   1 represents the B (second) leg of the call.\n\n D\n   One bit to represent the direction of this RTP stream.\n   0 represents media received by Telnyx.\n   1 represents media transmitted by Telnyx.\n\n HeaderLen (1 byte)\n   The length of the header in bytes.\n   Note that this value does not include the length of the payload. The total\n   size of the RTP can be calculated by subtracting the HeaderLen from the UDP\n   length (minus 8 for the UDP header).\n   In version 1, this value will always be 24.\n\n Reserved (6 bytes)\n   Reserved for future use and to make sure that the header is a multiple of 32 bits\n\n Call Leg ID\n   A 128-bit identifier for the call leg.\n   This is the call_leg_id from Call Control.\n```\n',
      operationId: 'callForkStart',
      callbacks: {
        callForkStarted: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallForkStartedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        callForkStopped: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallForkStoppedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .post('/calls/:call_control_id/actions/fork_stop', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.callForkStopParams,
    body: 'StopForkingRequest',
    response: { 200: CallsModel.callForkStopResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Forking stop',
      description: 'Stop forking a call.\n\n**Expected Webhooks:**\n\n- `call.fork.stopped`\n',
      operationId: 'callForkStop',
      callbacks: {
        callForkStopped: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallForkStoppedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .post('/calls/:call_control_id/actions/gather_stop', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.callGatherStopParams,
    body: 'StopGatherRequest',
    response: { 200: CallsModel.callGatherStopResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Gather stop',
      description: 'Stop current gather.\n\n**Expected Webhooks:**\n\n- `call.gather.ended`\n',
      operationId: 'callGatherStop',
      callbacks: {
        callGatherEnded: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallGatherEndedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .post('/calls/:call_control_id/actions/gather_using_audio', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.callGatherUsingAudioParams,
    body: 'GatherUsingAudioRequest',
    response: { 200: CallsModel.callGatherUsingAudioResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Gather using audio',
      description:
        "Play an audio file on the call until the required DTMF signals are gathered to build interactive menus.\n\nYou can pass a list of valid digits along with an 'invalid_audio_url', which will be played back at the beginning of each prompt. Playback will be interrupted when a DTMF signal is received. The [Answer](/docs/api/v2/call-control/Call-Commands#CallControlAnswer) command must be issued before the `gather_using_audio` command.\n\n**Expected Webhooks:**\n\n- `call.playback.started`\n- `call.playback.ended`\n- `call.dtmf.received` (you may receive many of these webhooks)\n- `call.gather.ended`\n",
      operationId: 'callGatherUsingAudio',
      callbacks: {
        callDtmfReceived: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallDtmfReceivedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        callGatherEnded: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallGatherEndedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        callPlaybackEnded: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallPlaybackEndedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        callPlaybackStarted: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallPlaybackStartedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .post('/calls/:call_control_id/actions/gather_using_speak', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.callGatherUsingSpeakParams,
    body: 'GatherUsingSpeakRequest',
    response: { 200: CallsModel.callGatherUsingSpeakResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Gather using speak',
      description:
        "Convert text to speech and play it on the call until the required DTMF signals are gathered to build interactive menus.\n\nYou can pass a list of valid digits along with an 'invalid_payload', which will be played back at the beginning of each prompt. Speech will be interrupted when a DTMF signal is received. The [Answer](/docs/api/v2/call-control/Call-Commands#CallControlAnswer) command must be issued before the `gather_using_speak` command.\n\n**Expected Webhooks:**\n\n- `call.dtmf.received` (you may receive many of these webhooks)\n- `call.gather.ended`\n",
      operationId: 'callGatherUsingSpeak',
      callbacks: {
        callDtmfReceived: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallDtmfReceivedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        callGatherEnded: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallGatherEndedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .post('/calls/:call_control_id/actions/hangup', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.callHangupParams,
    body: 'HangupRequest',
    response: { 200: CallsModel.callHangupResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Hangup call',
      description:
        'Hang up the call.\n\n**Expected Webhooks:**\n\n- `call.hangup`\n- `call.recording.saved`\n',
      operationId: 'callHangup',
      callbacks: {
        callHangup: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': { schema: { $ref: '#/components/schemas/CallHangupEvent' } },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        callRecordingSaved: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallRecordingSavedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .post('/calls/:call_control_id/actions/leave_queue', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.leaveQueueParams,
    body: 'LeaveQueueRequest',
    response: { 200: CallsModel.leaveQueueResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Remove call from a queue',
      description: 'Removes the call from a queue.',
      operationId: 'leaveQueue',
      callbacks: {
        callLeftQueue: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallLeftQueueEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .post('/calls/:call_control_id/actions/playback_start', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.callPlaybackStartParams,
    body: 'PlayAudioUrlRequest',
    response: { 200: CallsModel.callPlaybackStartResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Play audio URL',
      description:
        'Play an audio file on the call. If multiple play audio commands are issued consecutively,\nthe audio files will be placed in a queue awaiting playback.\n\n*Notes:*\n\n- When `overlay` is enabled, `target_legs` is limited to `self`.\n- A customer cannot Play Audio with `overlay=true` unless there is a Play Audio with `overlay=false` actively playing.\n\n**Expected Webhooks:**\n\n- `call.playback.started`\n- `call.playback.ended`\n',
      operationId: 'callPlaybackStart',
      callbacks: {
        callPlaybackEnded: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallPlaybackEndedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        callPlaybackStarted: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallPlaybackStartedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .post('/calls/:call_control_id/actions/playback_stop', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.callPlaybackStopParams,
    body: 'PlaybackStopRequest',
    response: { 200: CallsModel.callPlaybackStopResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Stop audio playback',
      description:
        'Stop audio being played on the call.\n\n**Expected Webhooks:**\n\n- `call.playback.ended` or `call.speak.ended`\n',
      operationId: 'callPlaybackStop',
      callbacks: {
        callPlaybackEnded: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallPlaybackEndedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        callSpeakEnded: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallSpeakEndedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .post('/calls/:call_control_id/actions/record_pause', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.callRecordPauseParams,
    body: 'PauseRecordingRequest',
    response: { 200: CallsModel.callRecordPauseResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Record pause',
      description:
        'Pause recording the call. Recording can be resumed via Resume recording command.\n\n**Expected Webhooks:**\n\nThere are no webhooks associated with this command.\n',
      operationId: 'callRecordPause',
    },
  })
  .post('/calls/:call_control_id/actions/record_resume', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.callRecordResumeParams,
    body: 'ResumeRecordingRequest',
    response: { 200: CallsModel.callRecordResumeResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Record resume',
      description:
        'Resume recording the call.\n\n**Expected Webhooks:**\n\nThere are no webhooks associated with this command.\n',
      operationId: 'callRecordResume',
    },
  })
  .post('/calls/:call_control_id/actions/record_start', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.callRecordStartParams,
    body: 'StartRecordingRequest',
    response: { 200: CallsModel.callRecordStartResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Recording start',
      description:
        'Start recording the call. Recording will stop on call hang-up, or can be initiated via the Stop Recording command.\n\n**Expected Webhooks:**\n\n- `call.recording.saved`\n',
      operationId: 'callRecordStart',
    },
  })
  .post('/calls/:call_control_id/actions/record_stop', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.callRecordStopParams,
    body: 'StopRecordingRequest',
    response: { 200: CallsModel.callRecordStopResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Recording stop',
      description:
        'Stop recording the call.\n\n**Expected Webhooks:**\n\n- `call.recording.saved`\n',
      operationId: 'callRecordStop',
      callbacks: {
        callRecordingSaved: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallRecordingSavedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .post('/calls/:call_control_id/actions/refer', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.callReferParams,
    body: 'ReferRequest',
    response: { 200: CallsModel.callReferResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'SIP Refer a call',
      description:
        'Initiate a SIP Refer on a Call Control call. You can initiate a SIP Refer at any point in the duration of a call.\n\n**Expected Webhooks:**\n\n- `call.refer.started`\n- `call.refer.completed`\n- `call.refer.failed`\n',
      operationId: 'callRefer',
      callbacks: {
        callReferCompleted: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallReferCompletedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        callReferFailed: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallReferFailedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        callReferStarted: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallReferStartedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .post('/calls/:call_control_id/actions/reject', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.callRejectParams,
    body: 'RejectRequest',
    response: { 200: CallsModel.callRejectResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Reject a call',
      description: 'Reject an incoming call.\n\n**Expected Webhooks:**\n\n- `call.hangup`\n',
      operationId: 'callReject',
      callbacks: {
        callHangup: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': { schema: { $ref: '#/components/schemas/CallHangupEvent' } },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .post('/calls/:call_control_id/actions/send_dtmf', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.callSendDTMFParams,
    body: 'SendDTMFRequest',
    response: { 200: CallsModel.callSendDTMFResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Send DTMF',
      description:
        'Sends DTMF tones from this leg. DTMF tones will be heard by the other end of the call.\n\n**Expected Webhooks:**\n\nThere are no webhooks associated with this command.\n',
      operationId: 'callSendDTMF',
    },
  })
  .post('/calls/:call_control_id/actions/speak', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.callSpeakParams,
    body: 'SpeakRequest',
    response: { 200: CallsModel.callSpeakResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Speak text',
      description:
        'Convert text to speech and play it back on the call. If multiple speak text commands are issued consecutively, the audio files will be placed in a queue awaiting playback.\n\n**Expected Webhooks:**\n\n- `call.speak.started`\n- `call.speak.ended`\n',
      operationId: 'callSpeak',
      callbacks: {
        callSpeakEnded: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallSpeakEndedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        callSpeakStarted: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallSpeakStartedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .post('/calls/:call_control_id/actions/transcription_start', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.callTranscriptionStartParams,
    body: 'TranscriptionStartRequest',
    response: { 200: CallsModel.callTranscriptionStartResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Transcription start',
      description:
        'Start real-time transcription. Transcription will stop on call hang-up, or can be initiated via the Transcription stop command.',
      operationId: 'callTranscriptionStart',
      callbacks: {
        transcription: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/TranscriptionEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .post('/calls/:call_control_id/actions/transcription_stop', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.callTranscriptionStopParams,
    body: 'TranscriptionStopRequest',
    response: { 200: CallsModel.callTranscriptionStopResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Transcription stop',
      description: 'Stop real-time transcription.',
      operationId: 'callTranscriptionStop',
    },
  })
  .post('/calls/:call_control_id/actions/transfer', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.callTransferParams,
    body: 'TransferCallRequest',
    response: { 200: CallsModel.callTransferResponse200, default: 'Errors' },
    detail: {
      tags: ['Call Commands'],
      summary: 'Transfer call',
      description:
        'Transfer a call to a new destination. If the transfer is unsuccessful, a `call.hangup` webhook for the other call (Leg B) will be sent indicating that the transfer could not be completed. The original call will remain active and may be issued additional commands, potentially transfering the call to an alternate destination.\n\n**Expected Webhooks:**\n\n- `call.initiated`\n- `call.bridged` to Leg B\n- `call.answered` or `call.hangup`\n- `call.machine.detection.ended` if `answering_machine_detection` was requested\n- `call.machine.greeting.ended` if `answering_machine_detection` was set to `detect_beep`, `greeting_end` or `detect_words`',
      operationId: 'callTransfer',
      callbacks: {
        callAnswered: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallAnsweredEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        callBridged: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': { schema: { $ref: '#/components/schemas/CallBridgedEvent' } },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        callHangup: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': { schema: { $ref: '#/components/schemas/CallHangupEvent' } },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        callInitiated: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/CallInitiatedEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
