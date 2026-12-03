import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UnauthorizedClientExceptionSchema,
  NotFoundExceptionSchema,
  ForbiddenExceptionSchema,
  BadRequestExceptionSchema,
  ThrottledClientExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ServiceFailureExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  BatchCreateChannelMembershipResponseSchema,
  ChimeArnSchema,
  TagSchema,
  ConflictExceptionSchema,
  CreateChannelResponseSchema,
  CreateChannelBanResponseSchema,
  CreateChannelMembershipResponseSchema,
  CreateChannelModeratorResponseSchema,
  DescribeChannelResponseSchema,
  DescribeChannelBanResponseSchema,
  DescribeChannelMembershipResponseSchema,
  DescribeChannelMembershipForAppInstanceUserResponseSchema,
  DescribeChannelModeratedByAppInstanceUserResponseSchema,
  DescribeChannelModeratorResponseSchema,
  GetChannelMessageResponseSchema,
  ListChannelBansResponseSchema,
  ListChannelMembershipsResponseSchema,
  ListChannelMessagesResponseSchema,
  ListChannelModeratorsResponseSchema,
  RedactChannelMessageResponseSchema,
  SendChannelMessageResponseSchema,
  UpdateChannelResponseSchema,
  UpdateChannelMessageResponseSchema,
  UpdateChannelReadMarkerResponseSchema,
} from '../components'

export const channelsHandler = new Hono()
  .post(
    '/channels/:channelArn/memberships#operation=batch-create',
    describeRoute({
      operationId: 'BatchCreateChannelMembership',
      description: 'Adds a specified number of users to a channel.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(BatchCreateChannelMembershipResponseSchema) },
          },
        },
        '480': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
        '481': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '485': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    ),
    validator('query', z.object({ operation: z.literal('batch-create') })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Type: z
          .enum(['DEFAULT', 'HIDDEN'])
          .meta({
            description:
              'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
          })
          .exactOptional(),
        MemberArns: z
          .array(ChimeArnSchema)
          .min(1)
          .max(100)
          .meta({ description: 'The ARNs of the members you want to add to the channel.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels',
    describeRoute({
      operationId: 'CreateChannel',
      description:
        "<p>Creates a channel to which you can add users and send messages.</p> <p> <b>Restriction</b>: You can't change a channel's privacy.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>",
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateChannelResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': { schema: resolver(ResourceLimitExceededExceptionSchema) },
          },
        },
        '485': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '487': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        AppInstanceArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .meta({ description: 'The ARN of the channel request.' }),
        Name: z
          .string()
          .regex(
            /[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/,
          )
          .min(1)
          .max(256)
          .meta({ description: 'The name of the channel.' }),
        Mode: z
          .enum(['UNRESTRICTED', 'RESTRICTED'])
          .meta({
            description:
              'The channel mode: <code>UNRESTRICTED</code> or <code>RESTRICTED</code>. Administrators, moderators, and channel members can add themselves and other members to unrestricted channels. Only administrators and moderators can add members to restricted channels.',
          })
          .exactOptional(),
        Privacy: z
          .enum(['PUBLIC', 'PRIVATE'])
          .meta({
            description:
              "The channel's privacy level: <code>PUBLIC</code> or <code>PRIVATE</code>. Private channels aren't discoverable by users outside the channel. Public channels are discoverable by anyone in the <code>AppInstance</code>.",
          })
          .exactOptional(),
        Metadata: z
          .string()
          .regex(/.*/)
          .min(0)
          .max(1024)
          .meta({ description: 'The metadata of the creation request. Limited to 1KB and UTF-8.' })
          .exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/[-_a-zA-Z0-9]*/)
          .min(2)
          .max(64)
          .meta({
            description: 'The client token for the request. An <code>Idempotency</code> token.',
          }),
        Tags: z
          .array(TagSchema)
          .min(1)
          .max(50)
          .meta({ description: 'The tags for the creation request.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channelArn/bans',
    describeRoute({
      operationId: 'ListChannelBans',
      description:
        '<p>Lists all the users banned from a particular channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListChannelBansResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '483': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    ),
    validator(
      'query',
      z.object({
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:channelArn/bans',
    describeRoute({
      operationId: 'CreateChannelBan',
      description:
        "<p>Permanently bans a member from a channel. Moderators can't add banned members to a channel. To undo a ban, you first have to <code>DeleteChannelBan</code>, and then <code>CreateChannelMembership</code>. Bans are cleaned up when you delete users or channels.</p> <p>If you ban a user who is already part of a channel, that user is automatically kicked from the channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>",
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateChannelBanResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': { schema: resolver(ResourceLimitExceededExceptionSchema) },
          },
        },
        '485': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '487': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        MemberArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .meta({ description: 'The ARN of the member being banned.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channelArn/memberships',
    describeRoute({
      operationId: 'ListChannelMemberships',
      description:
        '<p>Lists all channel memberships in a channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListChannelMembershipsResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '483': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    ),
    validator(
      'query',
      z.object({
        type: z.enum(['DEFAULT', 'HIDDEN']).exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:channelArn/memberships',
    describeRoute({
      operationId: 'CreateChannelMembership',
      description:
        '<p>Adds a user to a channel. The <code>InvitedBy</code> response field is derived from the request header. A channel member can:</p> <ul> <li> <p>List messages</p> </li> <li> <p>Send messages</p> </li> <li> <p>Receive messages</p> </li> <li> <p>Edit their own messages</p> </li> <li> <p>Leave the channel</p> </li> </ul> <p>Privacy settings impact this action as follows:</p> <ul> <li> <p>Public Channels: You do not need to be a member to list messages, but you must be a member to send messages.</p> </li> <li> <p>Private Channels: You must be a member to list or send messages.</p> </li> </ul> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateChannelMembershipResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': { schema: resolver(ResourceLimitExceededExceptionSchema) },
          },
        },
        '485': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '487': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        MemberArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .meta({ description: 'The ARN of the member you want to add to the channel.' }),
        Type: z
          .enum(['DEFAULT', 'HIDDEN'])
          .meta({
            description:
              'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channelArn/moderators',
    describeRoute({
      operationId: 'ListChannelModerators',
      description:
        '<p>Lists all the moderators for a channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListChannelModeratorsResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '483': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    ),
    validator(
      'query',
      z.object({
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:channelArn/moderators',
    describeRoute({
      operationId: 'CreateChannelModerator',
      description:
        '<p>Creates a new <code>ChannelModerator</code>. A channel moderator can:</p> <ul> <li> <p>Add and remove other members of the channel.</p> </li> <li> <p>Add and remove other moderators of the channel.</p> </li> <li> <p>Add and remove user bans for the channel.</p> </li> <li> <p>Redact messages in the channel.</p> </li> <li> <p>List messages in the channel.</p> </li> </ul> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateChannelModeratorResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': { schema: resolver(ResourceLimitExceededExceptionSchema) },
          },
        },
        '485': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '487': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        ChannelModeratorArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .meta({ description: 'The ARN of the moderator.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channelArn',
    describeRoute({
      operationId: 'DescribeChannel',
      description:
        '<p>Returns the full details of a channel in an Amazon Chime <code>AppInstance</code>.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeChannelResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '483': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:channelArn',
    describeRoute({
      operationId: 'UpdateChannel',
      description:
        "<p>Update a channel's attributes.</p> <p> <b>Restriction</b>: You can't change a channel's privacy. </p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateChannelResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Name: z
          .string()
          .regex(
            /[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]*/,
          )
          .min(1)
          .max(256)
          .meta({ description: 'The name of the channel.' }),
        Mode: z
          .enum(['UNRESTRICTED', 'RESTRICTED'])
          .meta({ description: 'The mode of the update request.' }),
        Metadata: z
          .string()
          .regex(/.*/)
          .min(0)
          .max(1024)
          .meta({ description: 'The metadata for the update request.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:channelArn',
    describeRoute({
      operationId: 'DeleteChannel',
      description:
        '<p>Immediately makes a channel and its memberships inaccessible and marks them for deletion. This is an irreversible process.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '483': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channelArn/bans/:memberArn',
    describeRoute({
      operationId: 'DescribeChannelBan',
      description:
        '<p>Returns the full details of a channel ban.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeChannelBanResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        memberArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:channelArn/bans/:memberArn',
    describeRoute({
      operationId: 'DeleteChannelBan',
      description:
        "<p>Removes a user from a channel's ban list.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>",
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '483': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        memberArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channelArn/memberships/:memberArn',
    describeRoute({
      operationId: 'DescribeChannelMembership',
      description:
        "<p>Returns the full details of a user's channel membership.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeChannelMembershipResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        memberArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:channelArn/memberships/:memberArn',
    describeRoute({
      operationId: 'DeleteChannelMembership',
      description:
        '<p>Removes a member from a channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        memberArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channelArn/messages/:messageId',
    describeRoute({
      operationId: 'GetChannelMessage',
      description:
        '<p>Gets the full details of a channel message.</p> <note> <p>The x-amz-chime-bearer request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetChannelMessageResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        messageId: z
          .string()
          .regex(/[-_a-zA-Z0-9]*/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:channelArn/messages/:messageId',
    describeRoute({
      operationId: 'UpdateChannelMessage',
      description:
        '<p>Updates the content of a message.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateChannelMessageResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        messageId: z
          .string()
          .regex(/[-_a-zA-Z0-9]*/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Content: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(4096)
          .meta({ description: 'The content of the message being updated.' })
          .exactOptional(),
        Metadata: z
          .string()
          .regex(/.*/)
          .min(0)
          .max(1024)
          .meta({ description: 'The metadata of the message being updated.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:channelArn/messages/:messageId',
    describeRoute({
      operationId: 'DeleteChannelMessage',
      description:
        '<p>Deletes a channel message. Only admins can perform this action. Deletion makes messages inaccessible immediately. A background process deletes any revisions created by <code>UpdateChannelMessage</code>.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '483': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        messageId: z
          .string()
          .regex(/[-_a-zA-Z0-9]*/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channelArn/moderators/:channelModeratorArn',
    describeRoute({
      operationId: 'DescribeChannelModerator',
      description:
        '<p>Returns the full details of a single ChannelModerator.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeChannelModeratorResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        channelModeratorArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:channelArn/moderators/:channelModeratorArn',
    describeRoute({
      operationId: 'DeleteChannelModerator',
      description:
        '<p>Deletes a channel moderator.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '483': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        channelModeratorArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channelArn#scope=app-instance-user-membership&app-instance-user-arn',
    describeRoute({
      operationId: 'DescribeChannelMembershipForAppInstanceUser',
      description:
        '<p> Returns the details of a channel based on the membership of the specified <code>AppInstanceUser</code>.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeChannelMembershipForAppInstanceUserResponseSchema),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '483': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    ),
    validator(
      'query',
      z.object({
        'app-instance-user-arn': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        scope: z.literal('app-instance-user-membership'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channelArn#scope=app-instance-user-moderated-channel&app-instance-user-arn',
    describeRoute({
      operationId: 'DescribeChannelModeratedByAppInstanceUser',
      description:
        '<p>Returns the full details of a channel moderated by the specified <code>AppInstanceUser</code>.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeChannelModeratedByAppInstanceUserResponseSchema),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '483': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    ),
    validator(
      'query',
      z.object({
        'app-instance-user-arn': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        scope: z.literal('app-instance-user-moderated-channel'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channelArn/messages',
    describeRoute({
      operationId: 'ListChannelMessages',
      description:
        '<p>List all the messages in a channel. Returns a paginated list of <code>ChannelMessages</code>. By default, sorted by creation timestamp in descending order.</p> <note> <p>Redacted messages appear in the results as empty, since they are only redacted, not deleted. Deleted messages do not appear in the results. This action always returns the latest version of an edited message.</p> <p>Also, the x-amz-chime-bearer request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListChannelMessagesResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '483': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    ),
    validator(
      'query',
      z.object({
        'sort-order': z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        'not-before': z.iso.datetime({ offset: true }).exactOptional(),
        'not-after': z.iso.datetime({ offset: true }).exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:channelArn/messages',
    describeRoute({
      operationId: 'SendChannelMessage',
      description:
        '<p>Sends a message to a particular channel that the member is a part of.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> <p>Also, <code>STANDARD</code> messages can contain 4KB of data and the 1KB of metadata. <code>CONTROL</code> messages can contain 30 bytes of data and no metadata.</p> </note>',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SendChannelMessageResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Content: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .meta({ description: 'The content of the message.' }),
        Type: z
          .enum(['STANDARD', 'CONTROL'])
          .meta({
            description: 'The type of message, <code>STANDARD</code> or <code>CONTROL</code>.',
          }),
        Persistence: z
          .enum(['PERSISTENT', 'NON_PERSISTENT'])
          .meta({
            description:
              'Boolean that controls whether the message is persisted on the back end. Required.',
          }),
        Metadata: z
          .string()
          .regex(/.*/)
          .min(0)
          .max(1024)
          .meta({ description: 'The optional metadata for each message.' })
          .exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/[-_a-zA-Z0-9]*/)
          .min(2)
          .max(64)
          .meta({ description: 'The <code>Idempotency</code> token for each client request.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:channelArn/messages/:messageId#operation=redact',
    describeRoute({
      operationId: 'RedactChannelMessage',
      description:
        '<p>Redacts message content, but not metadata. The message exists in the back end, but the action returns null content, and the state shows as redacted.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(RedactChannelMessageResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '483': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
        messageId: z
          .string()
          .regex(/[-_a-zA-Z0-9]*/)
          .min(1)
          .max(128),
      }),
    ),
    validator('query', z.object({ operation: z.literal('redact') })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:channelArn/readMarker',
    describeRoute({
      operationId: 'UpdateChannelReadMarker',
      description:
        '<p>The details of the time when a user last read messages in a channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateChannelReadMarkerResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channelArn: z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-chime-bearer': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
