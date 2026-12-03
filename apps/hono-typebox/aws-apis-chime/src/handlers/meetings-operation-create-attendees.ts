import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateAttendeeRequestItemSchema, TagSchema, ArnSchema } from '../components'

export const meetingsOperationCreateAttendeesHandler = new Hono().post(
  '/meetings#operation=create-attendees',
  tbValidator('query', Type.Object({ operation: Type.Literal('create-attendees') })),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      ClientRequestToken: Type.String({
        pattern: '[-_a-zA-Z0-9]*',
        minLength: 2,
        maxLength: 64,
        description:
          'The unique identifier for the client request. Use a different token for different meetings.',
      }),
      ExternalMeetingId: Type.Optional(
        Type.String({ minLength: 2, maxLength: 64, description: 'The external meeting ID.' }),
      ),
      MeetingHostId: Type.Optional(
        Type.String({ minLength: 2, maxLength: 64, description: 'Reserved.' }),
      ),
      MediaRegion: Type.Optional(
        Type.String({
          description:
            '<p> The Region in which to create the meeting. Default: <code>us-east-1</code> . </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
        }),
      ),
      Tags: Type.Optional(
        Type.Array(TagSchema, {
          minItems: 1,
          maxItems: 50,
          description: 'The tag key-value pairs.',
        }),
      ),
      NotificationsConfiguration: Type.Optional(
        Type.Object(
          {
            SnsTopicArn: Type.Optional(
              Type.Intersect([ArnSchema, Type.Any({ description: 'The SNS topic ARN.' })]),
            ),
            SqsQueueArn: Type.Optional(
              Type.Intersect([ArnSchema, Type.Any({ description: 'The SQS queue ARN.' })]),
            ),
          },
          {
            description:
              ' The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (<code>us-east-1</code>). ',
          },
        ),
      ),
      Attendees: Type.Optional(
        Type.Array(CreateAttendeeRequestItemSchema, {
          minItems: 1,
          maxItems: 10,
          description: 'The request containing the attendees to create.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
