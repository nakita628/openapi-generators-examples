import { t, type UnwrapSchema } from 'elysia'
import { ArnSchema, CreateAttendeeRequestItemSchema, TagSchema } from '../../components/schemas'

export const MeetingsOperationCreateAttendeesModel = {
  CreateMeetingWithAttendeesQuery: t.Object({ operation: t.Literal('create-attendees') }),
  CreateMeetingWithAttendeesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMeetingWithAttendeesBody: t.Object({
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
          '<p> The Region in which to create the meeting. Default: <code>us-east-1</code> . </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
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
    Attendees: t.Optional(
      t.Array(CreateAttendeeRequestItemSchema, {
        minItems: 1,
        maxItems: 10,
        description: 'The request containing the attendees to create.',
      }),
    ),
  }),
} as const

export type MeetingsOperationCreateAttendeesModel = {
  [k in keyof typeof MeetingsOperationCreateAttendeesModel]: UnwrapSchema<
    (typeof MeetingsOperationCreateAttendeesModel)[k]
  >
}
