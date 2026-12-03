import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateAttendeeRequestItemSchema, TagSchema, ArnSchema } from '../components'

export const meetingsOperationCreateAttendeesHandler = new Hono().post(
  '/meetings#operation=create-attendees',
  sValidator('query', z.object({ operation: z.literal('create-attendees') })),
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      ClientRequestToken: z
        .string()
        .regex(/[-_a-zA-Z0-9]*/)
        .min(2)
        .max(64)
        .meta({
          description:
            'The unique identifier for the client request. Use a different token for different meetings.',
        }),
      ExternalMeetingId: z
        .string()
        .min(2)
        .max(64)
        .meta({ description: 'The external meeting ID.' })
        .exactOptional(),
      MeetingHostId: z.string().min(2).max(64).meta({ description: 'Reserved.' }).exactOptional(),
      MediaRegion: z
        .string()
        .meta({
          description:
            '<p> The Region in which to create the meeting. Default: <code>us-east-1</code> . </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
        })
        .exactOptional(),
      Tags: z
        .array(TagSchema)
        .min(1)
        .max(50)
        .meta({ description: 'The tag key-value pairs.' })
        .exactOptional(),
      NotificationsConfiguration: z
        .object({
          SnsTopicArn: z
            .intersection(ArnSchema, z.any().meta({ description: 'The SNS topic ARN.' }))
            .exactOptional(),
          SqsQueueArn: z
            .intersection(ArnSchema, z.any().meta({ description: 'The SQS queue ARN.' }))
            .exactOptional(),
        })
        .meta({
          description:
            ' The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (<code>us-east-1</code>). ',
        })
        .exactOptional(),
      Attendees: z
        .array(CreateAttendeeRequestItemSchema)
        .min(1)
        .max(10)
        .meta({ description: 'The request containing the attendees to create.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
