import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
      toStandardSchemaV1(
        Type.Object({
          'filter[name]': Type.Optional(Type.String()),
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
    validator('json', toStandardSchemaV1(CreateConferenceRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ conference_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'filter[muted]': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'filter[on_hold]': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'filter[whispering]': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(ConferenceCallRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(ConferenceHoldRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(JoinConferenceRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(LeaveConferenceRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(ConferenceMuteRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(ConferencePlayRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(StartRecordingRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(StopRecordingRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(ConferenceSpeakRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(ConferenceStopRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(ConferenceUnholdRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(ConferenceUnmuteRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateConferenceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
