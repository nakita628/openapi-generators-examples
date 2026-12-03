import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateAttendeeRequestItemSchema, TagSchema, ArnSchema } from '../components'

export const meetingsOperationCreateAttendeesHandler = new Hono().post(
  '/meetings#operation=create-attendees',
  sValidator('query', type({ operation: "'create-attendees'" })),
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({
      ClientRequestToken: type('string')
        .and(/[-_a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'The unique identifier for the client request. Use a different token for different meetings.',
        ),
      'ExternalMeetingId?': type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The external meeting ID.'),
      'MeetingHostId?': type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Reserved.'),
      'MediaRegion?': type('string').describe(
        '<p> The Region in which to create the meeting. Default: <code>us-east-1</code> . </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
      ),
      'Tags?': type(type(TagSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('The tag key-value pairs.'),
      'NotificationsConfiguration?': type({
        'SnsTopicArn?': type(ArnSchema).and(type('unknown').describe('The SNS topic ARN.')),
        'SqsQueueArn?': type(ArnSchema).and(type('unknown').describe('The SQS queue ARN.')),
      }).describe(
        ' The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (<code>us-east-1</code>). ',
      ),
      'Attendees?': type(type(CreateAttendeeRequestItemSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe('The request containing the attendees to create.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
