import { t, type UnwrapSchema } from 'elysia'
import {
  ConferenceSchema,
  ConferenceCommandResultSchema,
  PaginationMetaSchema,
  ParticipantSchema,
} from '../../components/schemas'

export const ConferencesModel = {
  listConferencesQuery: t.Object({
    'filter[name]': t.Optional(t.String()),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listConferencesResponse200: t.Object(
    { data: t.Optional(t.Array(ConferenceSchema)), meta: t.Optional(PaginationMetaSchema) },
    { title: 'List Conferences Response' },
  ),
  createConferenceResponse200: t.Object(
    { data: t.Optional(ConferenceSchema) },
    { title: 'Conference Response' },
  ),
  listConferenceParticipantsParams: t.Object({ conference_id: t.String() }),
  listConferenceParticipantsQuery: t.Object({
    'filter[muted]': t.Optional(t.Boolean()),
    'filter[on_hold]': t.Optional(t.Boolean()),
    'filter[whispering]': t.Optional(t.Boolean()),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listConferenceParticipantsResponse200: t.Object(
    { data: t.Optional(t.Array(ParticipantSchema)), meta: t.Optional(PaginationMetaSchema) },
    { title: 'List Participants Response' },
  ),
  retrieveConferenceParams: t.Object({ conference_id: t.String() }),
  retrieveConferenceResponse200: t.Object(
    { data: t.Optional(ConferenceSchema) },
    { title: 'Conference Response' },
  ),
  conferenceDialParticipantInParams: t.Object({ conference_id: t.String() }),
  conferenceDialParticipantInResponse200: t.Object(
    { data: t.Optional(ConferenceCommandResultSchema) },
    { title: 'Conference Command Response' },
  ),
  conferenceHoldParticipantsParams: t.Object({ conference_id: t.String() }),
  conferenceHoldParticipantsResponse200: t.Object(
    { data: t.Optional(ConferenceCommandResultSchema) },
    { title: 'Conference Command Response' },
  ),
  conferenceJoinParams: t.Object({ conference_id: t.String() }),
  conferenceJoinResponse200: t.Object(
    { data: t.Optional(ConferenceCommandResultSchema) },
    { title: 'Conference Command Response' },
  ),
  conferenceLeaveParams: t.Object({ conference_id: t.String() }),
  conferenceLeaveResponse200: t.Object(
    { data: t.Optional(ConferenceCommandResultSchema) },
    { title: 'Conference Command Response' },
  ),
  conferenceMuteParticipantsParams: t.Object({ conference_id: t.String() }),
  conferenceMuteParticipantsResponse200: t.Object(
    { data: t.Optional(ConferenceCommandResultSchema) },
    { title: 'Conference Command Response' },
  ),
  conferencePlayAudioParams: t.Object({ conference_id: t.String() }),
  conferencePlayAudioResponse200: t.Object(
    { data: t.Optional(ConferenceCommandResultSchema) },
    { title: 'Conference Command Response' },
  ),
  conferenceStartRecordingParams: t.Object({ conference_id: t.String() }),
  conferenceStartRecordingResponse200: t.Object(
    { data: t.Optional(ConferenceCommandResultSchema) },
    { title: 'Conference Command Response' },
  ),
  conferenceStopRecordingParams: t.Object({ conference_id: t.String() }),
  conferenceStopRecordingResponse200: t.Object(
    { data: t.Optional(ConferenceCommandResultSchema) },
    { title: 'Conference Command Response' },
  ),
  conferenceSpeakTextParams: t.Object({ conference_id: t.String() }),
  conferenceSpeakTextResponse200: t.Object(
    { data: t.Optional(ConferenceCommandResultSchema) },
    { title: 'Conference Command Response' },
  ),
  conferenceStopAudioParams: t.Object({ conference_id: t.String() }),
  conferenceStopAudioResponse200: t.Object(
    { data: t.Optional(ConferenceCommandResultSchema) },
    { title: 'Conference Command Response' },
  ),
  conferenceUnholdParticipantsParams: t.Object({ conference_id: t.String() }),
  conferenceUnholdParticipantsResponse200: t.Object(
    { data: t.Optional(ConferenceCommandResultSchema) },
    { title: 'Conference Command Response' },
  ),
  conferenceUnmuteParticipantsParams: t.Object({ conference_id: t.String() }),
  conferenceUnmuteParticipantsResponse200: t.Object(
    { data: t.Optional(ConferenceCommandResultSchema) },
    { title: 'Conference Command Response' },
  ),
  conferenceUpdateParams: t.Object({ conference_id: t.String() }),
  conferenceUpdateResponse200: t.Object(
    { data: t.Optional(ConferenceCommandResultSchema) },
    { title: 'Conference Command Response' },
  ),
} as const

export type ConferencesModel = {
  [k in keyof typeof ConferencesModel]: UnwrapSchema<(typeof ConferencesModel)[k]>
}
