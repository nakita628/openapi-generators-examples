import { Elysia, t } from 'elysia'
import {
  ConferenceSchema,
  ConferenceCallRequestSchema,
  ConferenceCommandResultSchema,
  ConferenceHoldRequestSchema,
  ConferenceMuteRequestSchema,
  ConferencePlayRequestSchema,
  ConferenceSpeakRequestSchema,
  ConferenceStopRequestSchema,
  ConferenceUnholdRequestSchema,
  ConferenceUnmuteRequestSchema,
  CreateConferenceRequestSchema,
  JoinConferenceRequestSchema,
  LeaveConferenceRequestSchema,
  LoopcountSchema,
  PaginationMetaSchema,
  ParticipantSchema,
  StartRecordingRequestSchema,
  StopRecordingRequestSchema,
  UpdateConferenceRequestSchema,
} from '../../components/schemas'
import { ConferencesModel } from './model'

export const conferences = new Elysia()
  .model({
    Conference: ConferenceSchema,
    ConferenceCallRequest: ConferenceCallRequestSchema,
    ConferenceCommandResult: ConferenceCommandResultSchema,
    ConferenceHoldRequest: ConferenceHoldRequestSchema,
    ConferenceMuteRequest: ConferenceMuteRequestSchema,
    ConferencePlayRequest: ConferencePlayRequestSchema,
    ConferenceSpeakRequest: ConferenceSpeakRequestSchema,
    ConferenceStopRequest: ConferenceStopRequestSchema,
    ConferenceUnholdRequest: ConferenceUnholdRequestSchema,
    ConferenceUnmuteRequest: ConferenceUnmuteRequestSchema,
    CreateConferenceRequest: CreateConferenceRequestSchema,
    JoinConferenceRequest: JoinConferenceRequestSchema,
    LeaveConferenceRequest: LeaveConferenceRequestSchema,
    Loopcount: LoopcountSchema,
    PaginationMeta: PaginationMetaSchema,
    Participant: ParticipantSchema,
    StartRecordingRequest: StartRecordingRequestSchema,
    StopRecordingRequest: StopRecordingRequestSchema,
    UpdateConferenceRequest: UpdateConferenceRequestSchema,
  })
  .get('/conferences', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConferencesModel.listConferencesQuery,
    response: { 200: ConferencesModel.listConferencesResponse200, 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Conference Commands'],
      summary: 'List conferences',
      description:
        'Lists conferences. Conferences are created on demand, and will expire after all participants have left the conference or after 4 hours regardless of the number of active participants. Conferences are listed in descending order by `expires_at`.',
      operationId: 'listConferences',
    },
  })
  .post('/conferences', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateConferenceRequest',
    response: { 200: ConferencesModel.createConferenceResponse200, 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Conference Commands'],
      summary: 'Create conference',
      description:
        'Create a conference from an existing call leg using a `call_control_id` and a conference name. Upon creating the conference, the call will be automatically bridged to the conference. Conferences will expire after all participants have left the conference or after 4 hours regardless of the number of active participants.\n\n**Expected Webhooks:**\n\n- `conference.created`\n- `conference.participant.joined`\n- `conference.participant.left`\n- `conference.ended`\n- `conference.recording.saved`\n- `conference.floor.changed`\n',
      operationId: 'createConference',
      callbacks: {
        conferenceCreated: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/ConferenceCreatedEvent' },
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
        conferenceEnded: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/ConferenceEndedEvent' },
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
        conferenceFloorChanged: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/ConferenceFloorChangedEvent' },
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
        conferenceParticipantJoined: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/ConferenceParticipantJoinedEvent' },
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
        conferenceParticipantLeft: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/ConferenceParticipantLeftEvent' },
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
  .get('/conferences/:conference_id/participants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConferencesModel.listConferenceParticipantsParams,
    query: ConferencesModel.listConferenceParticipantsQuery,
    response: {
      200: ConferencesModel.listConferenceParticipantsResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Conference Commands'],
      summary: 'List conference participants',
      description: 'Lists conference participants',
      operationId: 'listConferenceParticipants',
    },
  })
  .get('/conferences/:conference_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConferencesModel.retrieveConferenceParams,
    response: { 200: ConferencesModel.retrieveConferenceResponse200, 404: t.Void() },
    detail: {
      tags: ['Conference Commands'],
      summary: 'Retrieve a conference',
      description: 'Retrieve an existing conference',
      operationId: 'retrieveConference',
    },
  })
  .post('/conferences/:conference_id/actions/dial_participant', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConferencesModel.conferenceDialParticipantInParams,
    body: 'ConferenceCallRequest',
    response: {
      200: ConferencesModel.conferenceDialParticipantInResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Conference Commands'],
      summary: 'Dial a new participant into a conference',
      description:
        'Dials a phone number and, when the call is answered, automatically joins them into the specified conference.\n\n**Expected Webhooks:**\n\n- `call.hangup`\n- `call.answered`\n- `conference.participant.joined`\n- `conference.participant.left`\n',
      operationId: 'conferenceDialParticipantIn',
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
        conferenceParticipantJoined: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/ConferenceParticipantJoinedEvent' },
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
        conferenceParticipantLeft: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/ConferenceParticipantLeftEvent' },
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
  .post('/conferences/:conference_id/actions/hold', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConferencesModel.conferenceHoldParticipantsParams,
    body: 'ConferenceHoldRequest',
    response: {
      200: ConferencesModel.conferenceHoldParticipantsResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Conference Commands'],
      summary: 'Hold conference participants',
      description: 'Hold a list of participants in a conference call',
      operationId: 'conferenceHoldParticipants',
    },
  })
  .post('/conferences/:conference_id/actions/join', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConferencesModel.conferenceJoinParams,
    body: 'JoinConferenceRequest',
    response: { 200: ConferencesModel.conferenceJoinResponse200, 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Conference Commands'],
      summary: 'Join a conference',
      description:
        'Join an existing call leg to a conference. Issue the Join Conference command with the conference ID in the path and the `call_control_id` of the leg you wish to join to the conference as an attribute.\n\n**Expected Webhooks:**\n\n- `conference.participant.joined`\n- `conference.participant.left`\n',
      operationId: 'conferenceJoin',
      callbacks: {
        conferenceParticipantJoined: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/ConferenceParticipantJoinedEvent' },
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
        conferenceParticipantLeft: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/ConferenceParticipantLeftEvent' },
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
  .post('/conferences/:conference_id/actions/leave', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConferencesModel.conferenceLeaveParams,
    body: 'LeaveConferenceRequest',
    response: { 200: ConferencesModel.conferenceLeaveResponse200, 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Conference Commands'],
      summary: 'Leave a conference',
      description:
        'Removes a call leg from a conference and moves it back to parked state. **Expected Webhooks:**\n\n- `conference.participant.left`\n',
      operationId: 'conferenceLeave',
      callbacks: {
        conferenceParticipantLeft: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/ConferenceParticipantLeftEvent' },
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
  .post('/conferences/:conference_id/actions/mute', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConferencesModel.conferenceMuteParticipantsParams,
    body: 'ConferenceMuteRequest',
    response: {
      200: ConferencesModel.conferenceMuteParticipantsResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Conference Commands'],
      summary: 'Mute conference participants',
      description: 'Mute a list of participants in a conference call',
      operationId: 'conferenceMuteParticipants',
    },
  })
  .post('/conferences/:conference_id/actions/play', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConferencesModel.conferencePlayAudioParams,
    body: 'ConferencePlayRequest',
    response: {
      200: ConferencesModel.conferencePlayAudioResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Conference Commands'],
      summary: 'Play audio to conference participants',
      description: 'Play audio to all or some participants on a conference call.',
      operationId: 'conferencePlayAudio',
      callbacks: {
        conferenceParticipantPlaybackEnded: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: {
                      $ref: '#/components/schemas/ConferenceParticipantPlaybackEndedEvent',
                    },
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
        conferenceParticipantPlaybackStarted: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: {
                      $ref: '#/components/schemas/ConferenceParticipantPlaybackStartedEvent',
                    },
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
        conferencePlaybackEnded: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/ConferencePlaybackEndedEvent' },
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
        conferencePlaybackStarted: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/ConferencePlaybackStartedEvent' },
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
  .post('/conferences/:conference_id/actions/record_start', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConferencesModel.conferenceStartRecordingParams,
    body: 'StartRecordingRequest',
    response: {
      200: ConferencesModel.conferenceStartRecordingResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Conference Commands'],
      summary: 'Conference recording start',
      description:
        'Start recording the conference. Recording will stop on conference end, or via the Stop Recording command.\n\n**Expected Webhooks:**\n\n- `conference.recording.saved`',
      operationId: 'conferenceStartRecording',
    },
  })
  .post('/conferences/:conference_id/actions/record_stop', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConferencesModel.conferenceStopRecordingParams,
    body: 'StopRecordingRequest',
    response: {
      200: ConferencesModel.conferenceStopRecordingResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Conference Commands'],
      summary: 'Conference recording stop',
      description:
        'Stop recording the conference.\n\n**Expected Webhooks:**\n\n- `conference.recording.saved`\n',
      operationId: 'conferenceStopRecording',
      callbacks: {
        conferenceRecordingSaved: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/ConferenceRecordingSavedEvent' },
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
  .post('/conferences/:conference_id/actions/speak', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConferencesModel.conferenceSpeakTextParams,
    body: 'ConferenceSpeakRequest',
    response: {
      200: ConferencesModel.conferenceSpeakTextResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Conference Commands'],
      summary: 'Speak text to conference participants',
      description: 'Convert text to speech and play it to all or some participants.',
      operationId: 'conferenceSpeakText',
      callbacks: {
        conferenceParticipantSpeakEnded: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/ConferenceParticipantSpeakEndedEvent' },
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
        conferenceParticipantSpeakStarted: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/ConferenceParticipantSpeakStartedEvent' },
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
        conferenceSpeakEnded: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/ConferenceSpeakEndedEvent' },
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
        conferenceSpeakStarted: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/ConferenceSpeakStartedEvent' },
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
  .post('/conferences/:conference_id/actions/stop', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConferencesModel.conferenceStopAudioParams,
    body: 'ConferenceStopRequest',
    response: {
      200: ConferencesModel.conferenceStopAudioResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Conference Commands'],
      summary: 'Stop audio being played on the conference',
      description: 'Stop audio being played to all or some participants on a conference call.',
      operationId: 'conferenceStopAudio',
      callbacks: {
        conferenceParticipantPlaybackEnded: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: {
                      $ref: '#/components/schemas/ConferenceParticipantPlaybackEndedEvent',
                    },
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
  .post('/conferences/:conference_id/actions/unhold', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConferencesModel.conferenceUnholdParticipantsParams,
    body: 'ConferenceUnholdRequest',
    response: {
      200: ConferencesModel.conferenceUnholdParticipantsResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Conference Commands'],
      summary: 'Unhold conference participants',
      description: 'Unhold a list of participants in a conference call',
      operationId: 'conferenceUnholdParticipants',
    },
  })
  .post('/conferences/:conference_id/actions/unmute', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConferencesModel.conferenceUnmuteParticipantsParams,
    body: 'ConferenceUnmuteRequest',
    response: {
      200: ConferencesModel.conferenceUnmuteParticipantsResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Conference Commands'],
      summary: 'Unmute conference participants',
      description: 'Unmute a list of participants in a conference call',
      operationId: 'conferenceUnmuteParticipants',
    },
  })
  .post('/conferences/:conference_id/actions/update', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConferencesModel.conferenceUpdateParams,
    body: 'UpdateConferenceRequest',
    response: { 200: ConferencesModel.conferenceUpdateResponse200, 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Conference Commands'],
      summary: 'Update conference participant',
      description: 'Update conference participant supervisor_role',
      operationId: 'conferenceUpdate',
    },
  })
