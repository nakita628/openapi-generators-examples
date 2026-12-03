import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ArnSchema,
  BatchCreateAttendeeResponseSchema,
  CreateAttendeeRequestItemSchema,
  CreateAttendeeResponseSchema,
  CreateMeetingDialOutResponseSchema,
  CreateMeetingResponseSchema,
  EngineTranscribeMedicalSettingsSchema,
  EngineTranscribeSettingsSchema,
  GetAttendeeResponseSchema,
  GetMeetingResponseSchema,
  ListAttendeeTagsResponseSchema,
  ListAttendeesResponseSchema,
  ListMeetingTagsResponseSchema,
  ListMeetingsResponseSchema,
  StartMeetingTranscriptionResponseSchema,
  StopMeetingTranscriptionResponseSchema,
  TagKeySchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const meetingsRouter = t.router({
  postMeetingsMeetingIdAttendeesOperationBatchCreate: t.procedure
    .input(
      type({
        meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        operation: "'batch-create'",
        Attendees: type(CreateAttendeeRequestItemSchema)
          .array()
          .describe('The request containing the attendees to create.'),
      }),
    )
    .output(BatchCreateAttendeeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdAttendees: t.procedure
    .input(
      type({
        meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 99',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListAttendeesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdAttendees: t.procedure
    .input(
      type({
        meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ExternalUserId: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
          ),
        'Tags?': type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe('The tag key-value pairs.'),
      }),
    )
    .output(CreateAttendeeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetings: t.procedure
    .input(
      type({
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 99',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListMeetingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetings: t.procedure
    .input(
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
          '<p> The Region in which to create the meeting. Default: <code>us-east-1</code>. </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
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
      }),
    )
    .output(CreateMeetingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdDialOuts: t.procedure
    .input(
      type({
        meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        FromPhoneNumber: type('string')
          .and(/^\+?[1-9]\d{1,14}$/)
          .describe('Phone number used as the caller ID when the remote party receives a call.'),
        ToPhoneNumber: type('string')
          .and(/^\+?[1-9]\d{1,14}$/)
          .describe('Phone number called when inviting someone to a meeting.'),
        JoinToken: type('string')
          .and(/^[a-zA-Z0-9+\/]+$/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'Token used by the Amazon Chime SDK attendee. Call the <a href="https://docs.aws.amazon.com/chime/latest/APIReference/API_CreateAttendee.html">CreateAttendee</a> action to get a join token.',
          ),
      }),
    )
    .output(CreateMeetingDialOutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdAttendeesAttendeeId: t.procedure
    .input(
      type({
        meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        attendeeId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      }),
    )
    .output(GetAttendeeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeetingsMeetingIdAttendeesAttendeeId: t.procedure
    .input(
      type({
        meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        attendeeId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingId: t.procedure
    .input(
      type({
        meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      }),
    )
    .output(GetMeetingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeetingsMeetingId: t.procedure
    .input(
      type({
        meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdAttendeesAttendeeIdTags: t.procedure
    .input(
      type({
        meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        attendeeId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      }),
    )
    .output(ListAttendeeTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdTags: t.procedure
    .input(
      type({
        meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      }),
    )
    .output(ListMeetingTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdTranscriptionOperationStart: t.procedure
    .input(
      type({
        meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        operation: "'start'",
        TranscriptionConfiguration: type({
          'EngineTranscribeSettings?': type(EngineTranscribeSettingsSchema).and(
            type('unknown').describe(
              'The transcription configuration settings passed to Amazon Transcribe.',
            ),
          ),
          'EngineTranscribeMedicalSettings?': type(EngineTranscribeMedicalSettingsSchema).and(
            type('unknown').describe(
              'The transcription configuration settings passed to Amazon Transcribe Medical.',
            ),
          ),
        }).describe(
          'The configuration for the current transcription operation. Must contain <code>EngineTranscribeSettings</code> or <code>EngineTranscribeMedicalSettings</code>.',
        ),
      }),
    )
    .output(StartMeetingTranscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdTranscriptionOperationStop: t.procedure
    .input(
      type({
        meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        operation: "'stop'",
      }),
    )
    .output(StopMeetingTranscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdAttendeesAttendeeIdTagsOperationAdd: t.procedure
    .input(
      type({
        meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        attendeeId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        operation: "'add'",
        Tags: type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe('The tag key-value pairs.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdTagsOperationAdd: t.procedure
    .input(
      type({
        meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        operation: "'add'",
        Tags: type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('The tag key-value pairs.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdAttendeesAttendeeIdTagsOperationDelete: t.procedure
    .input(
      type({
        meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        attendeeId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        operation: "'delete'",
        TagKeys: type(type(TagKeySchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe('The tag keys.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdTagsOperationDelete: t.procedure
    .input(
      type({
        meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        operation: "'delete'",
        TagKeys: type(type(TagKeySchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('The tag keys.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
