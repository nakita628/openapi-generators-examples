import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UnauthorizedClientExceptionSchema,
  NotFoundExceptionSchema,
  ForbiddenExceptionSchema,
  BadRequestExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottledClientExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ServiceFailureExceptionSchema,
  BatchCreateAttendeeResponseSchema,
  CreateAttendeeRequestItemSchema,
  ResourceLimitExceededExceptionSchema,
  TagSchema,
  CreateAttendeeResponseSchema,
  CreateMeetingResponseSchema,
  ArnSchema,
  CreateMeetingDialOutResponseSchema,
  UnprocessableEntityExceptionSchema,
  GetAttendeeResponseSchema,
  GetMeetingResponseSchema,
  ListAttendeeTagsResponseSchema,
  ListAttendeesResponseSchema,
  ListMeetingTagsResponseSchema,
  ListMeetingsResponseSchema,
  StartMeetingTranscriptionResponseSchema,
  EngineTranscribeSettingsSchema,
  EngineTranscribeMedicalSettingsSchema,
  StopMeetingTranscriptionResponseSchema,
  TagKeySchema,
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

export const meetingsHandler = new Hono()
  .post(
    '/meetings/:meetingId/attendees#operation=batch-create',
    describeRoute({
      operationId: 'BatchCreateAttendee',
      description:
        ' Creates up to 100 new attendees for an active Amazon Chime SDK meeting. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i>. ',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchCreateAttendeeResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meetingId: Type.String({
            pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ operation: Type.Literal('batch-create') })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Attendees: Type.Array(CreateAttendeeRequestItemSchema, {
            description: 'The request containing the attendees to create.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/attendees',
    describeRoute({
      operationId: 'ListAttendees',
      description:
        ' Lists the attendees for the specified Amazon Chime SDK meeting. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i>. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListAttendeesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meetingId: Type.String({
            pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 99,
                () => 'must be <= 99',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/attendees',
    describeRoute({
      operationId: 'CreateAttendee',
      description:
        ' Creates a new attendee for an active Amazon Chime SDK meeting. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i>. ',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateAttendeeResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meetingId: Type.String({
            pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ExternalUserId: Type.String({
            minLength: 2,
            maxLength: 64,
            description:
              'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
          }),
          Tags: Type.Optional(
            Type.Array(TagSchema, {
              minItems: 1,
              maxItems: 10,
              description: 'The tag key-value pairs.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings',
    describeRoute({
      operationId: 'ListMeetings',
      description:
        ' Lists up to 100 active Amazon Chime SDK meetings. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListMeetingsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'next-token': Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 99,
                () => 'must be <= 99',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings',
    describeRoute({
      operationId: 'CreateMeeting',
      description:
        ' Creates a new Amazon Chime SDK meeting in the specified media Region with no initial attendees. For more information about specifying media Regions, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/chime-sdk-meetings-regions.html">Amazon Chime SDK Media Regions</a> in the <i>Amazon Chime SDK Developer Guide</i> . For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i> . ',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateMeetingResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                '<p> The Region in which to create the meeting. Default: <code>us-east-1</code>. </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/dial-outs',
    describeRoute({
      operationId: 'CreateMeetingDialOut',
      description:
        '<p>Uses the join token and call metadata in a meeting request (From number, To number, and so forth) to initiate an outbound call to a public switched telephone network (PSTN) and join them into a Chime meeting. Also ensures that the From number belongs to the customer.</p> <p>To play welcome audio or implement an interactive voice response (IVR), use the <code>CreateSipMediaApplicationCall</code> action with the corresponding SIP media application ID.</p>',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateMeetingDialOutResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meetingId: Type.String({
            pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          FromPhoneNumber: Type.String({
            pattern: '^\\+?[1-9]\\d{1,14}$',
            description:
              'Phone number used as the caller ID when the remote party receives a call.',
          }),
          ToPhoneNumber: Type.String({
            pattern: '^\\+?[1-9]\\d{1,14}$',
            description: 'Phone number called when inviting someone to a meeting.',
          }),
          JoinToken: Type.String({
            pattern: '^[a-zA-Z0-9+/]+$',
            minLength: 2,
            maxLength: 2048,
            description:
              'Token used by the Amazon Chime SDK attendee. Call the <a href="https://docs.aws.amazon.com/chime/latest/APIReference/API_CreateAttendee.html">CreateAttendee</a> action to get a join token.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/attendees/:attendeeId',
    describeRoute({
      operationId: 'GetAttendee',
      description:
        ' Gets the Amazon Chime SDK attendee details for a specified meeting ID and attendee ID. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i> . ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetAttendeeResponseSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meetingId: Type.String({
            pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
          }),
          attendeeId: Type.String({
            pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meetings/:meetingId/attendees/:attendeeId',
    describeRoute({
      operationId: 'DeleteAttendee',
      description:
        'Deletes an attendee from the specified Amazon Chime SDK meeting and deletes their <code>JoinToken</code>. Attendees are automatically deleted when a Amazon Chime SDK meeting is deleted. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i>.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meetingId: Type.String({
            pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
          }),
          attendeeId: Type.String({
            pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId',
    describeRoute({
      operationId: 'GetMeeting',
      description:
        ' Gets the Amazon Chime SDK meeting details for the specified meeting ID. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i> . ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetMeetingResponseSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meetingId: Type.String({
            pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meetings/:meetingId',
    describeRoute({
      operationId: 'DeleteMeeting',
      description:
        'Deletes the specified Amazon Chime SDK meeting. The operation deletes all attendees, disconnects all clients, and prevents new clients from joining the meeting. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i>.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meetingId: Type.String({
            pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/attendees/:attendeeId/tags',
    describeRoute({
      operationId: 'ListAttendeeTags',
      description: 'Lists the tags applied to an Amazon Chime SDK attendee resource.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListAttendeeTagsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meetingId: Type.String({
            pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
          }),
          attendeeId: Type.String({
            pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meetings/:meetingId/tags',
    describeRoute({
      operationId: 'ListMeetingTags',
      description: 'Lists the tags applied to an Amazon Chime SDK meeting resource.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListMeetingTagsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meetingId: Type.String({
            pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/transcription#operation=start',
    describeRoute({
      operationId: 'StartMeetingTranscription',
      description:
        '<p>Starts transcription for the specified <code>meetingId</code>. For more information, refer to <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meeting-transcription.html"> Using Amazon Chime SDK live transcription </a> in the <i>Amazon Chime SDK Developer Guide</i>.</p> <p>If you specify an invalid configuration, a <code>TranscriptFailed</code> event will be sent with the contents of the <code>BadRequestException</code> generated by Amazon Transcribe. For more information on each parameter and which combinations are valid, refer to the <a href="https://docs.aws.amazon.com/transcribe/latest/APIReference/API_streaming_StartStreamTranscription.html">StartStreamTranscription</a> API in the <i>Amazon Transcribe Developer Guide</i>.</p> <important> <p>Amazon Chime SDK live transcription is powered by Amazon Transcribe. Use of Amazon Transcribe is subject to the <a href="https://aws.amazon.com/service-terms/">AWS Service Terms</a>, including the terms specific to the AWS Machine Learning and Artificial Intelligence Services.</p> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StartMeetingTranscriptionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meetingId: Type.String({
            pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ operation: Type.Literal('start') }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          TranscriptionConfiguration: Type.Object(
            {
              EngineTranscribeSettings: Type.Optional(
                Type.Intersect([
                  EngineTranscribeSettingsSchema,
                  Type.Any({
                    description:
                      'The transcription configuration settings passed to Amazon Transcribe.',
                  }),
                ]),
              ),
              EngineTranscribeMedicalSettings: Type.Optional(
                Type.Intersect([
                  EngineTranscribeMedicalSettingsSchema,
                  Type.Any({
                    description:
                      'The transcription configuration settings passed to Amazon Transcribe Medical.',
                  }),
                ]),
              ),
            },
            {
              description:
                'The configuration for the current transcription operation. Must contain <code>EngineTranscribeSettings</code> or <code>EngineTranscribeMedicalSettings</code>.',
            },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/transcription#operation=stop',
    describeRoute({
      operationId: 'StopMeetingTranscription',
      description: 'Stops transcription for the specified <code>meetingId</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StopMeetingTranscriptionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meetingId: Type.String({
            pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ operation: Type.Literal('stop') }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/attendees/:attendeeId/tags#operation=add',
    describeRoute({
      operationId: 'TagAttendee',
      description: 'Applies the specified tags to the specified Amazon Chime SDK attendee.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meetingId: Type.String({
            pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
          }),
          attendeeId: Type.String({
            pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ operation: Type.Literal('add') }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Tags: Type.Array(TagSchema, {
            minItems: 1,
            maxItems: 10,
            description: 'The tag key-value pairs.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/tags#operation=add',
    describeRoute({
      operationId: 'TagMeeting',
      description: 'Applies the specified tags to the specified Amazon Chime SDK meeting.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meetingId: Type.String({
            pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ operation: Type.Literal('add') }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Tags: Type.Array(TagSchema, {
            minItems: 1,
            maxItems: 50,
            description: 'The tag key-value pairs.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/attendees/:attendeeId/tags#operation=delete',
    describeRoute({
      operationId: 'UntagAttendee',
      description: 'Untags the specified tags from the specified Amazon Chime SDK attendee.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meetingId: Type.String({
            pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
          }),
          attendeeId: Type.String({
            pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ operation: Type.Literal('delete') }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          TagKeys: Type.Array(TagKeySchema, {
            minItems: 1,
            maxItems: 10,
            description: 'The tag keys.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meetings/:meetingId/tags#operation=delete',
    describeRoute({
      operationId: 'UntagMeeting',
      description: 'Untags the specified tags from the specified Amazon Chime SDK meeting.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meetingId: Type.String({
            pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}',
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ operation: Type.Literal('delete') }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          TagKeys: Type.Array(TagKeySchema, {
            minItems: 1,
            maxItems: 50,
            description: 'The tag keys.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
