import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConferenceCallRequestSchema,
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
  StartRecordingRequestSchema,
  StopRecordingRequestSchema,
  UpdateConferenceRequestSchema,
  ConferenceCommandResponseResponse,
  ConferenceResponseResponse,
  ListConferencesResponseResponse,
  ListParticipantsResponseResponse,
  NotFoundResponseResponse,
  UnauthorizedResponseResponse,
  UnprocessableEntityResponseResponse,
} from '../components'

export const conferencesHandler = new Hono()
  .get(
    '/conferences',
    describeRoute({
      description:
        'Lists conferences. Conferences are created on demand, and will expire after all participants have left the conference or after 4 hours regardless of the number of active participants. Conferences are listed in descending order by `expires_at`.',
      operationId: 'listConferences',
      responses: {
        '200': ListConferencesResponseResponse,
        '401': UnauthorizedResponseResponse,
        '422': UnprocessableEntityResponseResponse,
      },
      summary: 'List conferences',
      tags: ['Conference Commands'],
    }),
    validator(
      'query',
      v.object({
        'filter[name]': v.optional(v.string()),
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences',
    describeRoute({
      description:
        'Create a conference from an existing call leg using a `call_control_id` and a conference name. Upon creating the conference, the call will be automatically bridged to the conference. Conferences will expire after all participants have left the conference or after 4 hours regardless of the number of active participants.\n\n**Expected Webhooks:**\n\n- `conference.created`\n- `conference.participant.joined`\n- `conference.participant.left`\n- `conference.ended`\n- `conference.recording.saved`\n- `conference.floor.changed`\n',
      operationId: 'createConference',
      responses: {
        '200': ConferenceResponseResponse,
        '401': UnauthorizedResponseResponse,
        '422': UnprocessableEntityResponseResponse,
      },
      summary: 'Create conference',
      tags: ['Conference Commands'],
    }),
    validator('json', CreateConferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conferences/:conference_id/participants',
    describeRoute({
      description: 'Lists conference participants',
      operationId: 'listConferenceParticipants',
      responses: {
        '200': ListParticipantsResponseResponse,
        '401': UnauthorizedResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableEntityResponseResponse,
      },
      summary: 'List conference participants',
      tags: ['Conference Commands'],
    }),
    validator('param', v.object({ conference_id: v.string() })),
    validator(
      'query',
      v.object({
        'filter[muted]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'filter[on_hold]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'filter[whispering]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conferences/:id',
    describeRoute({
      description: 'Retrieve an existing conference',
      operationId: 'retrieveConference',
      responses: { '200': ConferenceResponseResponse, '404': NotFoundResponseResponse },
      summary: 'Retrieve a conference',
      tags: ['Conference Commands'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/dial_participant',
    describeRoute({
      description:
        'Dials a phone number and, when the call is answered, automatically joins them into the specified conference.\n\n**Expected Webhooks:**\n\n- `call.hangup`\n- `call.answered`\n- `conference.participant.joined`\n- `conference.participant.left`\n',
      operationId: 'conferenceDialParticipantIn',
      responses: {
        '200': ConferenceCommandResponseResponse,
        '401': UnauthorizedResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableEntityResponseResponse,
      },
      summary: 'Dial a new participant into a conference',
      tags: ['Conference Commands'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', ConferenceCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/hold',
    describeRoute({
      description: 'Hold a list of participants in a conference call',
      operationId: 'conferenceHoldParticipants',
      responses: {
        '200': ConferenceCommandResponseResponse,
        '401': UnauthorizedResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableEntityResponseResponse,
      },
      summary: 'Hold conference participants',
      tags: ['Conference Commands'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', ConferenceHoldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/join',
    describeRoute({
      description:
        'Join an existing call leg to a conference. Issue the Join Conference command with the conference ID in the path and the `call_control_id` of the leg you wish to join to the conference as an attribute.\n\n**Expected Webhooks:**\n\n- `conference.participant.joined`\n- `conference.participant.left`\n',
      operationId: 'conferenceJoin',
      responses: {
        '200': ConferenceCommandResponseResponse,
        '401': UnauthorizedResponseResponse,
        '422': UnprocessableEntityResponseResponse,
      },
      summary: 'Join a conference',
      tags: ['Conference Commands'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', JoinConferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/leave',
    describeRoute({
      description:
        'Removes a call leg from a conference and moves it back to parked state. **Expected Webhooks:**\n\n- `conference.participant.left`\n',
      operationId: 'conferenceLeave',
      responses: {
        '200': ConferenceCommandResponseResponse,
        '401': UnauthorizedResponseResponse,
        '422': UnprocessableEntityResponseResponse,
      },
      summary: 'Leave a conference',
      tags: ['Conference Commands'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', LeaveConferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/mute',
    describeRoute({
      description: 'Mute a list of participants in a conference call',
      operationId: 'conferenceMuteParticipants',
      responses: {
        '200': ConferenceCommandResponseResponse,
        '401': UnauthorizedResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableEntityResponseResponse,
      },
      summary: 'Mute conference participants',
      tags: ['Conference Commands'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', ConferenceMuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/play',
    describeRoute({
      description: 'Play audio to all or some participants on a conference call.',
      operationId: 'conferencePlayAudio',
      responses: {
        '200': ConferenceCommandResponseResponse,
        '401': UnauthorizedResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableEntityResponseResponse,
      },
      summary: 'Play audio to conference participants',
      tags: ['Conference Commands'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', ConferencePlayRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/record_start',
    describeRoute({
      description:
        'Start recording the conference. Recording will stop on conference end, or via the Stop Recording command.\n\n**Expected Webhooks:**\n\n- `conference.recording.saved`',
      operationId: 'conferenceStartRecording',
      responses: {
        '200': ConferenceCommandResponseResponse,
        '401': UnauthorizedResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableEntityResponseResponse,
      },
      summary: 'Conference recording start',
      tags: ['Conference Commands'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', StartRecordingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/record_stop',
    describeRoute({
      description:
        'Stop recording the conference.\n\n**Expected Webhooks:**\n\n- `conference.recording.saved`\n',
      operationId: 'conferenceStopRecording',
      responses: {
        '200': ConferenceCommandResponseResponse,
        '401': UnauthorizedResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableEntityResponseResponse,
      },
      summary: 'Conference recording stop',
      tags: ['Conference Commands'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', StopRecordingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/speak',
    describeRoute({
      description: 'Convert text to speech and play it to all or some participants.',
      operationId: 'conferenceSpeakText',
      responses: {
        '200': ConferenceCommandResponseResponse,
        '401': UnauthorizedResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableEntityResponseResponse,
      },
      summary: 'Speak text to conference participants',
      tags: ['Conference Commands'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', ConferenceSpeakRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/stop',
    describeRoute({
      description: 'Stop audio being played to all or some participants on a conference call.',
      operationId: 'conferenceStopAudio',
      responses: {
        '200': ConferenceCommandResponseResponse,
        '401': UnauthorizedResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableEntityResponseResponse,
      },
      summary: 'Stop audio being played on the conference',
      tags: ['Conference Commands'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', ConferenceStopRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/unhold',
    describeRoute({
      description: 'Unhold a list of participants in a conference call',
      operationId: 'conferenceUnholdParticipants',
      responses: {
        '200': ConferenceCommandResponseResponse,
        '401': UnauthorizedResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableEntityResponseResponse,
      },
      summary: 'Unhold conference participants',
      tags: ['Conference Commands'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', ConferenceUnholdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/unmute',
    describeRoute({
      description: 'Unmute a list of participants in a conference call',
      operationId: 'conferenceUnmuteParticipants',
      responses: {
        '200': ConferenceCommandResponseResponse,
        '401': UnauthorizedResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableEntityResponseResponse,
      },
      summary: 'Unmute conference participants',
      tags: ['Conference Commands'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', ConferenceUnmuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/update',
    describeRoute({
      description: 'Update conference participant supervisor_role',
      operationId: 'conferenceUpdate',
      responses: {
        '200': ConferenceCommandResponseResponse,
        '401': UnauthorizedResponseResponse,
        '422': UnprocessableEntityResponseResponse,
      },
      summary: 'Update conference participant',
      tags: ['Conference Commands'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', UpdateConferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
