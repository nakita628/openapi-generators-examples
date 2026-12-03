import { Elysia } from 'elysia'
import {
  BasicChannelSchema,
  BasicChannelBaseSchema,
  CanAdministerChannelGroupSchema,
  CanCreateTopicGroupSchema,
  CanDeleteAnyMessageGroupSchema,
  CanDeleteOwnMessageGroupSchema,
  CanMoveMessagesOutOfChannelGroupSchema,
  CanMoveMessagesWithinChannelGroupSchema,
  CanRemoveSubscribersGroupSchema,
  CanResolveTopicsGroupSchema,
  CanSendMessageGroupSchema,
  CanSubscribeGroupSchema,
  ChannelCanAddSubscribersGroupSchema,
  CodedErrorSchema,
  CodedErrorBaseSchema,
  DefaultPushNotificationsSchema,
  FolderIdSchema,
  GroupSettingValueSchema,
  GroupSettingValueUpdateSchema,
  IgnoredParametersUnsupportedSchema,
  InvalidChannelErrorSchema,
  JsonResponseBaseSchema,
  JsonSuccessSchema,
  JsonSuccessBaseSchema,
  TopicsPolicySchema,
} from '../../components/schemas'
import { StreamsModel } from './model'

export const streams = new Elysia()
  .model({
    BasicChannel: BasicChannelSchema,
    BasicChannelBase: BasicChannelBaseSchema,
    CanAdministerChannelGroup: CanAdministerChannelGroupSchema,
    CanCreateTopicGroup: CanCreateTopicGroupSchema,
    CanDeleteAnyMessageGroup: CanDeleteAnyMessageGroupSchema,
    CanDeleteOwnMessageGroup: CanDeleteOwnMessageGroupSchema,
    CanMoveMessagesOutOfChannelGroup: CanMoveMessagesOutOfChannelGroupSchema,
    CanMoveMessagesWithinChannelGroup: CanMoveMessagesWithinChannelGroupSchema,
    CanRemoveSubscribersGroup: CanRemoveSubscribersGroupSchema,
    CanResolveTopicsGroup: CanResolveTopicsGroupSchema,
    CanSendMessageGroup: CanSendMessageGroupSchema,
    CanSubscribeGroup: CanSubscribeGroupSchema,
    ChannelCanAddSubscribersGroup: ChannelCanAddSubscribersGroupSchema,
    CodedError: CodedErrorSchema,
    CodedErrorBase: CodedErrorBaseSchema,
    DefaultPushNotifications: DefaultPushNotificationsSchema,
    FolderId: FolderIdSchema,
    GroupSettingValue: GroupSettingValueSchema,
    GroupSettingValueUpdate: GroupSettingValueUpdateSchema,
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    InvalidChannelError: InvalidChannelErrorSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccess: JsonSuccessSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
    TopicsPolicy: TopicsPolicySchema,
  })
  .get('/streams/:stream_id/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: StreamsModel.getSubscribersParams,
    response: {
      200: StreamsModel.getSubscribersResponse200,
      400: StreamsModel.getSubscribersResponse400,
    },
    detail: {
      tags: ['channels'],
      summary: 'Get channel subscribers',
      description:
        'Get all users subscribed to a channel.\n\n**Changes**: Before Zulip 12.0 (feature level 480), this\nendpoint was not supported for archived channels.\n',
      operationId: 'get-subscribers',
    },
  })
  .get('/streams', ({ query }) => { throw new Error('Not implemented') }, {
    query: StreamsModel.getStreamsQuery,
    response: { 200: StreamsModel.getStreamsResponse200 },
    detail: {
      tags: ['channels'],
      summary: 'Get all channels',
      description: 'Get all channels that the user [has access to](/help/channel-permissions).\n',
      operationId: 'get-streams',
    },
  })
  .get('/streams/:stream_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: StreamsModel.getStreamByIdParams,
    response: {
      200: StreamsModel.getStreamByIdResponse200,
      400: StreamsModel.getStreamByIdResponse400,
    },
    detail: {
      tags: ['channels'],
      summary: 'Get a channel by ID',
      description:
        'Fetch details for the channel with the ID `stream_id`.\n\n**Changes**: Before Zulip 12.0 (feature level 480), this\nendpoint was not supported for archived channels.\n\nNew in Zulip 6.0 (feature level 132).\n',
      operationId: 'get-stream-by-id',
    },
  })
  .delete('/streams/:stream_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: StreamsModel.archiveStreamParams,
    response: { 200: 'JsonSuccess', 400: StreamsModel.archiveStreamResponse400 },
    detail: {
      tags: ['channels'],
      summary: 'Archive a channel',
      description: '[Archive the channel](/help/archive-a-channel) with the ID `stream_id`.\n',
      operationId: 'archive-stream',
    },
  })
  .patch('/streams/:stream_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StreamsModel.updateStreamParams,
    body: StreamsModel.updateStreamBody,
    response: { 200: 'JsonSuccess', 400: StreamsModel.updateStreamResponse400 },
    detail: {
      tags: ['channels'],
      summary: 'Update a channel',
      description:
        "Configure the channel with the ID `stream_id`. This endpoint supports\nan organization administrator editing any property of a channel,\nincluding:\n\n- Channel [name](/help/rename-a-channel) and [description](/help/change-the-channel-description)\n- Channel [permissions](/help/channel-permissions), including\n  [privacy](/help/change-the-privacy-of-a-channel) and [who can\n  send](/help/channel-posting-policy).\n\nNote that an organization administrator's ability to change a\n[private channel's permissions](/help/channel-permissions#private-channels)\ndepends on them being subscribed to the channel.\n\n**Changes**: Before Zulip 10.0 (feature level 362), channel privacy could not be\nedited for archived channels.\n\nRemoved `stream_post_policy` and `is_announcement_only`\nparameters in Zulip 10.0 (feature level 333), as permission to post\nin the channel is now controlled by `can_send_message_group`.\n",
      operationId: 'update-stream',
    },
  })
  .get('/streams/:stream_id/email_address', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StreamsModel.getStreamEmailAddressParams,
    query: StreamsModel.getStreamEmailAddressQuery,
    response: {
      200: StreamsModel.getStreamEmailAddressResponse200,
      400: StreamsModel.getStreamEmailAddressResponse400,
    },
    detail: {
      tags: ['channels'],
      summary: "Get channel's email address",
      description:
        "Get email address of a channel.\n\nNote that only users with permission to post messages in the channel\ncan access the channel's email address.\n\n**Changes**: Prior to Zulip 12.0 (feature level 448), users without\npermission to post messages in the channel could access the channel's email\nif they had metadata access.\n\nNew in Zulip 8.0 (feature level 226).\n",
      operationId: 'get-stream-email-address',
    },
  })
  .post('/streams/:stream_id/delete_topic', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StreamsModel.deleteTopicParams,
    body: StreamsModel.deleteTopicBody,
    response: {
      200: StreamsModel.deleteTopicResponse200,
      400: StreamsModel.deleteTopicResponse400,
    },
    detail: {
      tags: ['channels'],
      summary: 'Delete a topic',
      description:
        'Delete all messages in a topic.\n\nTopics are a field on messages (not an independent data structure), so\ndeleting all the messages in the topic deletes the topic from Zulip.\n\nBecause this endpoint deletes messages in batches, it is possible for\nthe request to time out after only deleting some messages in the topic.\nWhen this happens, the `complete` boolean field in the success response\nwill be `false`. Clients should repeat the request when handling such a\nresponse. If all messages in the topic were deleted, then the success\nresponse will return `"complete": true`.\n\n**Changes**: Before Zulip 9.0 (feature level 256), the server never sent\n[`stream` op: `update`](/api/get-events#stream-update) events with an\nupdated `first_message_id` for a channel when the oldest message that\nhad been sent to it changed.\n\nBefore Zulip 8.0 (feature level 211), if the server\'s\nprocessing was interrupted by a timeout, but some messages in the topic\nwere deleted, then it would return `"result": "partially_completed"`,\nalong with a `code` field for an error string, in the success response\nto indicate that there was a timeout and that the client should repeat\nthe request.\n\nAs of Zulip 6.0 (feature level 154), instead of returning an error\nresponse when a request times out after successfully deleting some of\nthe messages in the topic, a success response is returned with\n`"result": "partially_completed"` to indicate that some messages were\ndeleted.\n\nBefore Zulip 6.0 (feature level 147), this request did a single atomic\noperation, which could time out for very large topics. As of this\nfeature level, messages are deleted in batches, starting with the newest\nmessages, so that progress is made even if the request times out and\nreturns an error.\n',
      operationId: 'delete-topic',
    },
  })
