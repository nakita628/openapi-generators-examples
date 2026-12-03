import { Elysia, t } from 'elysia'
import {
  BadRequestExceptionSchema,
  BatchChannelMembershipsSchema,
  BatchCreateChannelMembershipErrorSchema,
  BatchCreateChannelMembershipErrorsSchema,
  BatchCreateChannelMembershipResponseSchema,
  ChannelSchema,
  ChannelBanSchema,
  ChannelBanSummarySchema,
  ChannelBanSummaryListSchema,
  ChannelMembershipSchema,
  ChannelMembershipSummarySchema,
  ChannelMembershipSummaryListSchema,
  ChannelMembershipTypeSchema,
  ChannelMessageSchema,
  ChannelMessagePersistenceTypeSchema,
  ChannelMessageSummarySchema,
  ChannelMessageSummaryListSchema,
  ChannelMessageTypeSchema,
  ChannelModeSchema,
  ChannelModeratorSchema,
  ChannelModeratorSummarySchema,
  ChannelModeratorSummaryListSchema,
  ChannelPrivacySchema,
  ChimeArnSchema,
  ConflictExceptionSchema,
  ContentSchema,
  CreateChannelBanResponseSchema,
  CreateChannelMembershipResponseSchema,
  CreateChannelModeratorResponseSchema,
  CreateChannelResponseSchema,
  DescribeChannelBanResponseSchema,
  DescribeChannelMembershipResponseSchema,
  DescribeChannelModeratorResponseSchema,
  DescribeChannelResponseSchema,
  ErrorCodeSchema,
  ForbiddenExceptionSchema,
  GetChannelMessageResponseSchema,
  IdentitySchema,
  ListChannelBansResponseSchema,
  ListChannelMembershipsResponseSchema,
  ListChannelMessagesResponseSchema,
  ListChannelModeratorsResponseSchema,
  MembersSchema,
  MessageIdSchema,
  MetadataSchema,
  NextTokenSchema,
  NonEmptyResourceNameSchema,
  NonNullableBooleanSchema,
  NotFoundExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  ResourceNameSchema,
  SendChannelMessageResponseSchema,
  ServiceFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  ThrottledClientExceptionSchema,
  TimestampSchema,
  UnauthorizedClientExceptionSchema,
  UpdateChannelMessageResponseSchema,
  UpdateChannelReadMarkerResponseSchema,
  UpdateChannelResponseSchema,
} from '../../components/schemas'
import { ChannelsModel } from './model'

export const channels = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    BatchChannelMemberships: BatchChannelMembershipsSchema,
    BatchCreateChannelMembershipError: BatchCreateChannelMembershipErrorSchema,
    BatchCreateChannelMembershipErrors: BatchCreateChannelMembershipErrorsSchema,
    BatchCreateChannelMembershipResponse: BatchCreateChannelMembershipResponseSchema,
    Channel: ChannelSchema,
    ChannelBan: ChannelBanSchema,
    ChannelBanSummary: ChannelBanSummarySchema,
    ChannelBanSummaryList: ChannelBanSummaryListSchema,
    ChannelMembership: ChannelMembershipSchema,
    ChannelMembershipSummary: ChannelMembershipSummarySchema,
    ChannelMembershipSummaryList: ChannelMembershipSummaryListSchema,
    ChannelMembershipType: ChannelMembershipTypeSchema,
    ChannelMessage: ChannelMessageSchema,
    ChannelMessagePersistenceType: ChannelMessagePersistenceTypeSchema,
    ChannelMessageSummary: ChannelMessageSummarySchema,
    ChannelMessageSummaryList: ChannelMessageSummaryListSchema,
    ChannelMessageType: ChannelMessageTypeSchema,
    ChannelMode: ChannelModeSchema,
    ChannelModerator: ChannelModeratorSchema,
    ChannelModeratorSummary: ChannelModeratorSummarySchema,
    ChannelModeratorSummaryList: ChannelModeratorSummaryListSchema,
    ChannelPrivacy: ChannelPrivacySchema,
    ChimeArn: ChimeArnSchema,
    ConflictException: ConflictExceptionSchema,
    Content: ContentSchema,
    CreateChannelBanResponse: CreateChannelBanResponseSchema,
    CreateChannelMembershipResponse: CreateChannelMembershipResponseSchema,
    CreateChannelModeratorResponse: CreateChannelModeratorResponseSchema,
    CreateChannelResponse: CreateChannelResponseSchema,
    DescribeChannelBanResponse: DescribeChannelBanResponseSchema,
    DescribeChannelMembershipResponse: DescribeChannelMembershipResponseSchema,
    DescribeChannelModeratorResponse: DescribeChannelModeratorResponseSchema,
    DescribeChannelResponse: DescribeChannelResponseSchema,
    ErrorCode: ErrorCodeSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    GetChannelMessageResponse: GetChannelMessageResponseSchema,
    Identity: IdentitySchema,
    ListChannelBansResponse: ListChannelBansResponseSchema,
    ListChannelMembershipsResponse: ListChannelMembershipsResponseSchema,
    ListChannelMessagesResponse: ListChannelMessagesResponseSchema,
    ListChannelModeratorsResponse: ListChannelModeratorsResponseSchema,
    Members: MembersSchema,
    MessageId: MessageIdSchema,
    Metadata: MetadataSchema,
    NextToken: NextTokenSchema,
    NonEmptyResourceName: NonEmptyResourceNameSchema,
    NonNullableBoolean: NonNullableBooleanSchema,
    NotFoundException: NotFoundExceptionSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ResourceName: ResourceNameSchema,
    SendChannelMessageResponse: SendChannelMessageResponseSchema,
    ServiceFailureException: ServiceFailureExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    ThrottledClientException: ThrottledClientExceptionSchema,
    Timestamp: TimestampSchema,
    UnauthorizedClientException: UnauthorizedClientExceptionSchema,
    UpdateChannelMessageResponse: UpdateChannelMessageResponseSchema,
    UpdateChannelReadMarkerResponse: UpdateChannelReadMarkerResponseSchema,
    UpdateChannelResponse: UpdateChannelResponseSchema,
  })
  .post(
    '/channels/:channelArn/memberships#operation=batch-create',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ChannelsModel.BatchCreateChannelMembershipParams,
      query: ChannelsModel.BatchCreateChannelMembershipQuery,
      headers: ChannelsModel.BatchCreateChannelMembershipHeaders,
      body: ChannelsModel.BatchCreateChannelMembershipBody,
      response: {
        200: 'BatchCreateChannelMembershipResponse',
        480: 'ServiceFailureException',
        481: 'ServiceUnavailableException',
        482: 'UnauthorizedClientException',
        483: 'BadRequestException',
        484: 'ForbiddenException',
        485: 'ThrottledClientException',
      },
      detail: {
        tags: [],
        description: 'Adds a specified number of users to a channel.',
        operationId: 'BatchCreateChannelMembership',
      },
    },
  )
  .post('/channels', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ChannelsModel.CreateChannelHeaders,
    body: ChannelsModel.CreateChannelBody,
    response: {
      201: 'CreateChannelResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'UnauthorizedClientException',
      483: 'ConflictException',
      484: 'ResourceLimitExceededException',
      485: 'ThrottledClientException',
      486: 'ServiceUnavailableException',
      487: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        "<p>Creates a channel to which you can add users and send messages.</p> <p> <b>Restriction</b>: You can't change a channel's privacy.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>",
      operationId: 'CreateChannel',
    },
  })
  .get('/channels/:channelArn/bans', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.ListChannelBansParams,
    query: ChannelsModel.ListChannelBansQuery,
    headers: ChannelsModel.ListChannelBansHeaders,
    response: {
      200: 'ListChannelBansResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'UnauthorizedClientException',
      483: 'ThrottledClientException',
      484: 'ServiceUnavailableException',
      485: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists all the users banned from a particular channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      operationId: 'ListChannelBans',
    },
  })
  .post('/channels/:channelArn/bans', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.CreateChannelBanParams,
    headers: ChannelsModel.CreateChannelBanHeaders,
    body: ChannelsModel.CreateChannelBanBody,
    response: {
      201: 'CreateChannelBanResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'UnauthorizedClientException',
      483: 'ConflictException',
      484: 'ResourceLimitExceededException',
      485: 'ThrottledClientException',
      486: 'ServiceUnavailableException',
      487: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        "<p>Permanently bans a member from a channel. Moderators can't add banned members to a channel. To undo a ban, you first have to <code>DeleteChannelBan</code>, and then <code>CreateChannelMembership</code>. Bans are cleaned up when you delete users or channels.</p> <p>If you ban a user who is already part of a channel, that user is automatically kicked from the channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>",
      operationId: 'CreateChannelBan',
    },
  })
  .get('/channels/:channelArn/memberships', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.ListChannelMembershipsParams,
    query: ChannelsModel.ListChannelMembershipsQuery,
    headers: ChannelsModel.ListChannelMembershipsHeaders,
    response: {
      200: 'ListChannelMembershipsResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'UnauthorizedClientException',
      483: 'ThrottledClientException',
      484: 'ServiceUnavailableException',
      485: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists all channel memberships in a channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      operationId: 'ListChannelMemberships',
    },
  })
  .post('/channels/:channelArn/memberships', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.CreateChannelMembershipParams,
    headers: ChannelsModel.CreateChannelMembershipHeaders,
    body: ChannelsModel.CreateChannelMembershipBody,
    response: {
      201: 'CreateChannelMembershipResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'UnauthorizedClientException',
      483: 'ConflictException',
      484: 'ResourceLimitExceededException',
      485: 'ThrottledClientException',
      486: 'ServiceUnavailableException',
      487: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds a user to a channel. The <code>InvitedBy</code> response field is derived from the request header. A channel member can:</p> <ul> <li> <p>List messages</p> </li> <li> <p>Send messages</p> </li> <li> <p>Receive messages</p> </li> <li> <p>Edit their own messages</p> </li> <li> <p>Leave the channel</p> </li> </ul> <p>Privacy settings impact this action as follows:</p> <ul> <li> <p>Public Channels: You do not need to be a member to list messages, but you must be a member to send messages.</p> </li> <li> <p>Private Channels: You must be a member to list or send messages.</p> </li> </ul> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      operationId: 'CreateChannelMembership',
    },
  })
  .get('/channels/:channelArn/moderators', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.ListChannelModeratorsParams,
    query: ChannelsModel.ListChannelModeratorsQuery,
    headers: ChannelsModel.ListChannelModeratorsHeaders,
    response: {
      200: 'ListChannelModeratorsResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'UnauthorizedClientException',
      483: 'ThrottledClientException',
      484: 'ServiceUnavailableException',
      485: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists all the moderators for a channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      operationId: 'ListChannelModerators',
    },
  })
  .post('/channels/:channelArn/moderators', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.CreateChannelModeratorParams,
    headers: ChannelsModel.CreateChannelModeratorHeaders,
    body: ChannelsModel.CreateChannelModeratorBody,
    response: {
      201: 'CreateChannelModeratorResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'UnauthorizedClientException',
      483: 'ConflictException',
      484: 'ResourceLimitExceededException',
      485: 'ThrottledClientException',
      486: 'ServiceUnavailableException',
      487: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new <code>ChannelModerator</code>. A channel moderator can:</p> <ul> <li> <p>Add and remove other members of the channel.</p> </li> <li> <p>Add and remove other moderators of the channel.</p> </li> <li> <p>Add and remove user bans for the channel.</p> </li> <li> <p>Redact messages in the channel.</p> </li> <li> <p>List messages in the channel.</p> </li> </ul> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      operationId: 'CreateChannelModerator',
    },
  })
  .get('/channels/:channelArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.DescribeChannelParams,
    headers: ChannelsModel.DescribeChannelHeaders,
    response: {
      200: 'DescribeChannelResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'UnauthorizedClientException',
      483: 'ThrottledClientException',
      484: 'ServiceUnavailableException',
      485: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the full details of a channel in an Amazon Chime <code>AppInstance</code>.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      operationId: 'DescribeChannel',
    },
  })
  .put('/channels/:channelArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.UpdateChannelParams,
    headers: ChannelsModel.UpdateChannelHeaders,
    body: ChannelsModel.UpdateChannelBody,
    response: {
      200: 'UpdateChannelResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'ConflictException',
      483: 'UnauthorizedClientException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        "<p>Update a channel's attributes.</p> <p> <b>Restriction</b>: You can't change a channel's privacy. </p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>",
      operationId: 'UpdateChannel',
    },
  })
  .delete('/channels/:channelArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.DeleteChannelParams,
    headers: ChannelsModel.DeleteChannelHeaders,
    response: {
      204: t.Void(),
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'UnauthorizedClientException',
      483: 'ThrottledClientException',
      484: 'ServiceUnavailableException',
      485: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Immediately makes a channel and its memberships inaccessible and marks them for deletion. This is an irreversible process.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      operationId: 'DeleteChannel',
    },
  })
  .get('/channels/:channelArn/bans/:memberArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.DescribeChannelBanParams,
    headers: ChannelsModel.DescribeChannelBanHeaders,
    response: {
      200: 'DescribeChannelBanResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'NotFoundException',
      483: 'UnauthorizedClientException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the full details of a channel ban.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      operationId: 'DescribeChannelBan',
    },
  })
  .delete('/channels/:channelArn/bans/:memberArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.DeleteChannelBanParams,
    headers: ChannelsModel.DeleteChannelBanHeaders,
    response: {
      204: t.Void(),
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'UnauthorizedClientException',
      483: 'ThrottledClientException',
      484: 'ServiceUnavailableException',
      485: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        "<p>Removes a user from a channel's ban list.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>",
      operationId: 'DeleteChannelBan',
    },
  })
  .get('/channels/:channelArn/memberships/:memberArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.DescribeChannelMembershipParams,
    headers: ChannelsModel.DescribeChannelMembershipHeaders,
    response: {
      200: 'DescribeChannelMembershipResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'NotFoundException',
      483: 'UnauthorizedClientException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        "<p>Returns the full details of a user's channel membership.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>",
      operationId: 'DescribeChannelMembership',
    },
  })
  .delete('/channels/:channelArn/memberships/:memberArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.DeleteChannelMembershipParams,
    headers: ChannelsModel.DeleteChannelMembershipHeaders,
    response: {
      204: t.Void(),
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'UnauthorizedClientException',
      483: 'ConflictException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Removes a member from a channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      operationId: 'DeleteChannelMembership',
    },
  })
  .get('/channels/:channelArn/messages/:messageId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.GetChannelMessageParams,
    headers: ChannelsModel.GetChannelMessageHeaders,
    response: {
      200: 'GetChannelMessageResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'NotFoundException',
      483: 'UnauthorizedClientException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets the full details of a channel message.</p> <note> <p>The x-amz-chime-bearer request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      operationId: 'GetChannelMessage',
    },
  })
  .put('/channels/:channelArn/messages/:messageId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.UpdateChannelMessageParams,
    headers: ChannelsModel.UpdateChannelMessageHeaders,
    body: ChannelsModel.UpdateChannelMessageBody,
    response: {
      200: 'UpdateChannelMessageResponse',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'ForbiddenException',
      483: 'UnauthorizedClientException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the content of a message.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      operationId: 'UpdateChannelMessage',
    },
  })
  .delete('/channels/:channelArn/messages/:messageId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.DeleteChannelMessageParams,
    headers: ChannelsModel.DeleteChannelMessageHeaders,
    response: {
      204: t.Void(),
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'UnauthorizedClientException',
      483: 'ThrottledClientException',
      484: 'ServiceUnavailableException',
      485: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a channel message. Only admins can perform this action. Deletion makes messages inaccessible immediately. A background process deletes any revisions created by <code>UpdateChannelMessage</code>.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      operationId: 'DeleteChannelMessage',
    },
  })
  .get('/channels/:channelArn/moderators/:channelModeratorArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.DescribeChannelModeratorParams,
    headers: ChannelsModel.DescribeChannelModeratorHeaders,
    response: {
      200: 'DescribeChannelModeratorResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'NotFoundException',
      483: 'UnauthorizedClientException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the full details of a single ChannelModerator.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      operationId: 'DescribeChannelModerator',
    },
  })
  .delete('/channels/:channelArn/moderators/:channelModeratorArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.DeleteChannelModeratorParams,
    headers: ChannelsModel.DeleteChannelModeratorHeaders,
    response: {
      204: t.Void(),
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'UnauthorizedClientException',
      483: 'ThrottledClientException',
      484: 'ServiceUnavailableException',
      485: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a channel moderator.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      operationId: 'DeleteChannelModerator',
    },
  })
  .get('/channels/:channelArn/messages', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.ListChannelMessagesParams,
    query: ChannelsModel.ListChannelMessagesQuery,
    headers: ChannelsModel.ListChannelMessagesHeaders,
    response: {
      200: 'ListChannelMessagesResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'UnauthorizedClientException',
      483: 'ThrottledClientException',
      484: 'ServiceUnavailableException',
      485: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>List all the messages in a channel. Returns a paginated list of <code>ChannelMessages</code>. By default, sorted by creation timestamp in descending order.</p> <note> <p>Redacted messages appear in the results as empty, since they are only redacted, not deleted. Deleted messages do not appear in the results. This action always returns the latest version of an edited message.</p> <p>Also, the x-amz-chime-bearer request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      operationId: 'ListChannelMessages',
    },
  })
  .post('/channels/:channelArn/messages', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.SendChannelMessageParams,
    headers: ChannelsModel.SendChannelMessageHeaders,
    body: ChannelsModel.SendChannelMessageBody,
    response: {
      201: 'SendChannelMessageResponse',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'ForbiddenException',
      483: 'UnauthorizedClientException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Sends a message to a particular channel that the member is a part of.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> <p>Also, <code>STANDARD</code> messages can contain 4KB of data and the 1KB of metadata. <code>CONTROL</code> messages can contain 30 bytes of data and no metadata.</p> </note>',
      operationId: 'SendChannelMessage',
    },
  })
  .put('/channels/:channelArn/readMarker', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.UpdateChannelReadMarkerParams,
    headers: ChannelsModel.UpdateChannelReadMarkerHeaders,
    response: {
      200: 'UpdateChannelReadMarkerResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'ConflictException',
      483: 'UnauthorizedClientException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>The details of the time when a user last read messages in a channel.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
      operationId: 'UpdateChannelReadMarker',
    },
  })
