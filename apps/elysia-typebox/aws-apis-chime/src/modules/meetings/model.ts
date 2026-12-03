import { t, type UnwrapSchema } from 'elysia'
import {
  ArnSchema,
  CreateAttendeeRequestItemSchema,
  EngineTranscribeMedicalSettingsSchema,
  EngineTranscribeSettingsSchema,
  TagSchema,
  TagKeySchema,
} from '../../components/schemas'

export const MeetingsModel = {
  BatchCreateAttendeeParams: t.Object({
    meetingId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
  }),
  BatchCreateAttendeeQuery: t.Object({ operation: t.Literal('batch-create') }),
  BatchCreateAttendeeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchCreateAttendeeBody: t.Object({
    Attendees: t.Array(CreateAttendeeRequestItemSchema, {
      description: 'The request containing the attendees to create.',
    }),
  }),
  ListAttendeesParams: t.Object({
    meetingId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
  }),
  ListAttendeesQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 99 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAttendeesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAttendeeParams: t.Object({
    meetingId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
  }),
  CreateAttendeeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAttendeeBody: t.Object({
    ExternalUserId: t.String({
      minLength: 2,
      maxLength: 64,
      description:
        'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
    }),
    Tags: t.Optional(
      t.Array(TagSchema, { minItems: 1, maxItems: 10, description: 'The tag key-value pairs.' }),
    ),
  }),
  ListMeetingsQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 99 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListMeetingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMeetingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMeetingBody: t.Object({
    ClientRequestToken: t.String({
      pattern: '[-_a-zA-Z0-9]*',
      minLength: 2,
      maxLength: 64,
      description:
        'The unique identifier for the client request. Use a different token for different meetings.',
    }),
    ExternalMeetingId: t.Optional(
      t.String({ minLength: 2, maxLength: 64, description: 'The external meeting ID.' }),
    ),
    MeetingHostId: t.Optional(t.String({ minLength: 2, maxLength: 64, description: 'Reserved.' })),
    MediaRegion: t.Optional(
      t.String({
        description:
          '<p> The Region in which to create the meeting. Default: <code>us-east-1</code>. </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
      }),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, { minItems: 1, maxItems: 50, description: 'The tag key-value pairs.' }),
    ),
    NotificationsConfiguration: t.Optional(
      t.Object(
        {
          SnsTopicArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
          SqsQueueArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
        },
        {
          description:
            ' The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (<code>us-east-1</code>). ',
        },
      ),
    ),
  }),
  CreateMeetingDialOutParams: t.Object({
    meetingId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
  }),
  CreateMeetingDialOutHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMeetingDialOutBody: t.Object({
    FromPhoneNumber: t.String({
      pattern: '^\\+?[1-9]\\d{1,14}$',
      description: 'Phone number used as the caller ID when the remote party receives a call.',
    }),
    ToPhoneNumber: t.String({
      pattern: '^\\+?[1-9]\\d{1,14}$',
      description: 'Phone number called when inviting someone to a meeting.',
    }),
    JoinToken: t.String({
      pattern: '^[a-zA-Z0-9+/]+$',
      minLength: 2,
      maxLength: 2048,
      description:
        'Token used by the Amazon Chime SDK attendee. Call the <a href="https://docs.aws.amazon.com/chime/latest/APIReference/API_CreateAttendee.html">CreateAttendee</a> action to get a join token.',
    }),
  }),
  GetAttendeeParams: t.Object({
    meetingId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
    attendeeId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
  }),
  GetAttendeeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteAttendeeParams: t.Object({
    meetingId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
    attendeeId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
  }),
  DeleteAttendeeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetMeetingParams: t.Object({
    meetingId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
  }),
  GetMeetingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteMeetingParams: t.Object({
    meetingId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
  }),
  DeleteMeetingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAttendeeTagsParams: t.Object({
    meetingId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
    attendeeId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
  }),
  ListAttendeeTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListMeetingTagsParams: t.Object({
    meetingId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
  }),
  ListMeetingTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartMeetingTranscriptionParams: t.Object({
    meetingId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
  }),
  StartMeetingTranscriptionQuery: t.Object({ operation: t.Literal('start') }),
  StartMeetingTranscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartMeetingTranscriptionBody: t.Object({
    TranscriptionConfiguration: t.Object(
      {
        EngineTranscribeSettings: t.Optional(
          t.Intersect([EngineTranscribeSettingsSchema, t.Unknown()]),
        ),
        EngineTranscribeMedicalSettings: t.Optional(
          t.Intersect([EngineTranscribeMedicalSettingsSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'The configuration for the current transcription operation. Must contain <code>EngineTranscribeSettings</code> or <code>EngineTranscribeMedicalSettings</code>.',
      },
    ),
  }),
  StopMeetingTranscriptionParams: t.Object({
    meetingId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
  }),
  StopMeetingTranscriptionQuery: t.Object({ operation: t.Literal('stop') }),
  StopMeetingTranscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagAttendeeParams: t.Object({
    meetingId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
    attendeeId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
  }),
  TagAttendeeQuery: t.Object({ operation: t.Literal('add') }),
  TagAttendeeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagAttendeeBody: t.Object({
    Tags: t.Array(TagSchema, {
      minItems: 1,
      maxItems: 10,
      description: 'The tag key-value pairs.',
    }),
  }),
  TagMeetingParams: t.Object({
    meetingId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
  }),
  TagMeetingQuery: t.Object({ operation: t.Literal('add') }),
  TagMeetingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagMeetingBody: t.Object({
    Tags: t.Array(TagSchema, {
      minItems: 1,
      maxItems: 50,
      description: 'The tag key-value pairs.',
    }),
  }),
  UntagAttendeeParams: t.Object({
    meetingId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
    attendeeId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
  }),
  UntagAttendeeQuery: t.Object({ operation: t.Literal('delete') }),
  UntagAttendeeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UntagAttendeeBody: t.Object({
    TagKeys: t.Array(TagKeySchema, { minItems: 1, maxItems: 10, description: 'The tag keys.' }),
  }),
  UntagMeetingParams: t.Object({
    meetingId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
  }),
  UntagMeetingQuery: t.Object({ operation: t.Literal('delete') }),
  UntagMeetingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UntagMeetingBody: t.Object({
    TagKeys: t.Array(TagKeySchema, { minItems: 1, maxItems: 50, description: 'The tag keys.' }),
  }),
} as const

export type MeetingsModel = {
  [k in keyof typeof MeetingsModel]: UnwrapSchema<(typeof MeetingsModel)[k]>
}
