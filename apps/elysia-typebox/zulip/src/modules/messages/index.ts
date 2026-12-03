import { Elysia } from 'elysia'
import {
  AttachmentSchema,
  CodedErrorSchema,
  CodedErrorBaseSchema,
  EmojiBaseSchema,
  EmojiReactionSchema,
  IgnoredParametersUnsupportedSchema,
  InvalidMessageErrorSchema,
  JsonResponseBaseSchema,
  JsonSuccessSchema,
  JsonSuccessBaseSchema,
  MessagesBaseSchema,
  NonExistingChannelNameErrorSchema,
} from '../../components/schemas'
import { MessagesModel } from './model'

export const messages = new Elysia()
  .model({
    Attachment: AttachmentSchema,
    CodedError: CodedErrorSchema,
    CodedErrorBase: CodedErrorBaseSchema,
    EmojiBase: EmojiBaseSchema,
    EmojiReaction: EmojiReactionSchema,
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    InvalidMessageError: InvalidMessageErrorSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccess: JsonSuccessSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
    MessagesBase: MessagesBaseSchema,
    NonExistingChannelNameError: NonExistingChannelNameErrorSchema,
  })
  .get('/messages', ({ query }) => { throw new Error('Not implemented') }, {
    query: MessagesModel.getMessagesQuery,
    response: { 200: MessagesModel.getMessagesResponse200 },
    detail: {
      tags: ['messages'],
      summary: 'Get messages',
      description:
        "This endpoint is the primary way to fetch messages. It is used by all official\nZulip clients (e.g. the web, desktop, mobile, and terminal clients) as well as\nmany bots, API clients, backup scripts, etc.\n\nMost queries will specify a [narrow filter](/api/get-messages#parameter-narrow),\nto fetch the messages matching any supported [search\nquery](/help/search-for-messages). If not specified, it will return messages\ncorresponding to the user's [combined feed](/help/combined-feed). There are two\nways to specify which messages matching the narrow filter to fetch:\n\n- A range of messages, described by an `anchor` message ID (or a string-format\n  specification of how the server should computer an anchor to use) and a maximum\n  number of messages in each direction from that anchor.\n\n- A rarely used variant (`message_ids`) where the client specifies the message IDs\n  to fetch.\n\nThe server returns the matching messages, sorted by message ID, as well as some\nmetadata that makes it easy for a client to determine whether there are more\nmessages matching the query that were not returned due to the `num_before` and\n`num_after` limits.\n\nNote that a user's message history does not contain messages sent to\nchannels before they [subscribe](/api/subscribe), and newly created\nbot users are not usually subscribed to any channels.\n\nWe recommend requesting at most 1000 messages in a batch, to avoid generating very\nlarge HTTP responses. A maximum of 5000 messages can be obtained per request;\nattempting to exceed this will result in an error.\n\n**Changes**: The `message_ids` option is new in Zulip 10.0 (feature level 300).\n",
      operationId: 'get-messages',
    },
  })
  .post('/messages', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessagesModel.sendMessageBody,
    response: {
      200: MessagesModel.sendMessageResponse200,
      400: MessagesModel.sendMessageResponse400,
    },
    detail: {
      tags: ['messages'],
      summary: 'Send a message',
      description:
        'Send a [channel message](/help/introduction-to-topics) or a\n[direct message](/help/direct-messages).\n',
      operationId: 'send-message',
    },
  })
  .get('/messages/:message_id/history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.getMessageHistoryParams,
    query: MessagesModel.getMessageHistoryQuery,
    response: {
      200: MessagesModel.getMessageHistoryResponse200,
      400: MessagesModel.getMessageHistoryResponse400,
    },
    detail: {
      tags: ['messages'],
      summary: "Get a message's edit history",
      description:
        'Fetch the message edit history of a previously edited message.\n\nNote that edit history may be disabled in some organizations; see the\n[Zulip help center documentation on editing messages][edit-settings].\n\n[edit-settings]: /help/view-a-messages-edit-history\n',
      operationId: 'get-message-history',
    },
  })
  .post('/messages/flags', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessagesModel.updateMessageFlagsBody,
    response: { 200: MessagesModel.updateMessageFlagsResponse200 },
    detail: {
      tags: ['messages'],
      summary: 'Update personal message flags',
      description:
        'Add or remove personal message flags like `read` and `starred`\non a collection of message IDs.\n\nSee also the endpoint for [updating flags on a range of\nmessages within a narrow](/api/update-message-flags-for-narrow).\n',
      operationId: 'update-message-flags',
    },
  })
  .post('/messages/flags/narrow', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessagesModel.updateMessageFlagsForNarrowBody,
    response: { 200: MessagesModel.updateMessageFlagsForNarrowResponse200 },
    detail: {
      tags: ['messages'],
      summary: 'Update personal message flags for narrow',
      description:
        'Add or remove personal message flags like `read` and `starred`\non a range of messages within a narrow.\n\nSee also [the endpoint for updating flags on specific message\nIDs](/api/update-message-flags).\n\n**Changes**: New in Zulip 6.0 (feature level 155).\n',
      operationId: 'update-message-flags-for-narrow',
    },
  })
  .post('/messages/render', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessagesModel.renderMessageBody,
    response: { 200: MessagesModel.renderMessageResponse200 },
    detail: {
      tags: ['messages'],
      summary: 'Render a message',
      description: 'Render a message to HTML.\n',
      operationId: 'render-message',
    },
  })
  .post('/messages/:message_id/reactions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.addReactionParams,
    body: MessagesModel.addReactionBody,
    response: { 200: 'JsonSuccess', 400: MessagesModel.addReactionResponse400 },
    detail: {
      tags: ['messages'],
      summary: 'Add an emoji reaction',
      description: 'Add an [emoji reaction](/help/emoji-reactions) to a message.\n',
      operationId: 'add-reaction',
    },
  })
  .delete('/messages/:message_id/reactions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.removeReactionParams,
    body: MessagesModel.removeReactionBody,
    response: { 200: 'JsonSuccess', 400: MessagesModel.removeReactionResponse400 },
    detail: {
      tags: ['messages'],
      summary: 'Remove an emoji reaction',
      description: 'Remove an [emoji reaction](/help/emoji-reactions) from a message.\n',
      operationId: 'remove-reaction',
    },
  })
  .get('/messages/:message_id/read_receipts', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.getReadReceiptsParams,
    response: {
      200: MessagesModel.getReadReceiptsResponse200,
      400: MessagesModel.getReadReceiptsResponse400,
    },
    detail: {
      tags: ['messages'],
      summary: "Get a message's read receipts",
      description:
        "Returns a list containing the IDs for all users who have\nmarked the message as read (and whose privacy settings allow\nsharing that information).\n\nThe list of users IDs will include any bots who have marked\nthe message as read via the API (providing a way for bots to\nindicate whether they have processed a message successfully in\na way that can be easily inspected in a Zulip client). Bots\nfor which this behavior is not desired may disable the\n`send_read_receipts` setting via the API.\n\nIt will never contain the message's sender.\n\n**Changes**: New in Zulip 6.0 (feature level 137).\n",
      operationId: 'get-read-receipts',
    },
  })
  .get('/messages/matches_narrow', ({ query }) => { throw new Error('Not implemented') }, {
    query: MessagesModel.checkMessagesMatchNarrowQuery,
    response: { 200: MessagesModel.checkMessagesMatchNarrowResponse200 },
    detail: {
      tags: ['messages'],
      summary: 'Check if messages match a narrow',
      description:
        'Check whether a set of messages match a [narrow](/api/construct-narrow).\n\nFor many common narrows (e.g. a topic), clients can write an efficient\nclient-side check to determine whether a newly arrived message belongs\nin the view.\n\nThis endpoint is designed to allow clients to handle more complex narrows\nfor which the client does not (or in the case of full-text search, cannot)\nimplement this check.\n\nThe format of the `match_subject` and `match_content` objects is designed\nto match those returned by the [`GET /messages`](/api/get-messages#response)\nendpoint, so that a client can splice these fields into a `message` object\nreceived from [`GET /events`](/api/get-events#message) and end up with an\nextended message object identical to how a [`GET /messages`](/api/get-messages)\nrequest for the current narrow would have returned the message.\n',
      operationId: 'check-messages-match-narrow',
    },
  })
  .get('/messages/:message_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.getMessageParams,
    query: MessagesModel.getMessageQuery,
    response: {
      200: MessagesModel.getMessageResponse200,
      400: MessagesModel.getMessageResponse400,
    },
    detail: {
      tags: ['messages'],
      summary: 'Fetch a single message',
      description:
        "Given a message ID, return the message object.\n\nAdditionally, a `raw_content` field is included. This field is\nuseful for clients that primarily work with HTML-rendered\nmessages but might need to occasionally fetch the message's\nraw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) (e.g. for [view\nsource](/help/view-the-markdown-source-of-a-message) or\nprefilling a message edit textarea).\n\n**Changes**: Before Zulip 5.0 (feature level 120), this\nendpoint only returned the `raw_content` field.\n",
      operationId: 'get-message',
    },
  })
  .delete('/messages/:message_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.deleteMessageParams,
    response: { 200: 'JsonSuccess', 400: MessagesModel.deleteMessageResponse400 },
    detail: {
      tags: ['messages'],
      summary: 'Delete a message',
      description:
        'Permanently delete a message.\n\nThis API corresponds to the [delete a message completely][delete-completely]\nfeature documented in the Zulip help center.\n\nA user must be able to access the content of a message in order to delete it.\nSee [channel permissions](/help/channel-permissions) for more information\nabout content access for channel messages. For direct messages, the user\nmust have received or sent the direct message to have content access.\n\nSee [restricting message deletion](/help/restrict-message-editing-and-deletion)\nfor documentation on when users are allowed to delete messages.\n\nThe relevant realm settings in the API that are related to the above linked\ndocumentation on when users are allowed to delete messages are:\n\n- `realm_can_delete_any_message_group`\n- `realm_can_delete_own_message_group`\n- `realm_can_set_delete_message_policy_group`\n- `realm_message_content_delete_limit_seconds`\n\nThe relevant per-channel permission settings in the API that are related to the\nabove linked documentation on when users are allowed to delete messages in a\nspecific channel are:\n\n- `can_delete_any_message_group`\n- `can_delete_own_message_group`\n\nMore details about these realm and channel settings can be found in the\n[`POST /register`](/api/register-queue) response.\n\n**Changes**: Prior to Zulip 10.0 (feature level 281), only organization\nadministrators had permission to permanently delete a message.\n\n[delete-completely]: /help/delete-a-message#delete-a-message-completely\n',
      operationId: 'delete-message',
    },
  })
  .patch('/messages/:message_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.updateMessageParams,
    body: MessagesModel.updateMessageBody,
    response: {
      200: MessagesModel.updateMessageResponse200,
      400: MessagesModel.updateMessageResponse400,
    },
    detail: {
      tags: ['messages'],
      summary: 'Edit a message',
      description:
        'Update the content, topic, or channel of the message with the specified\nID.\n\nYou can [resolve topics](/help/resolve-a-topic) by editing the topic to\n`✔ {original_topic}` with the `propagate_mode` parameter set to\n`"change_all"`.\n\nSee [configuring message editing][config-message-editing] for detailed\ndocumentation on when users are allowed to edit message content, and\n[restricting moving messages][restrict-move-messages] for detailed\ndocumentation on when users are allowed to change a message\'s topic\nand/or channel.\n\nThe relevant realm settings in the API that are related to the above\nlinked documentation on when users are allowed to update messages are:\n\n- `allow_message_editing`\n- `can_resolve_topics_group`\n- `can_move_messages_between_channels_group`\n- `can_move_messages_between_topics_group`\n- `message_content_edit_limit_seconds`\n- `move_messages_within_stream_limit_seconds`\n- `move_messages_between_streams_limit_seconds`\n\nMore details about these realm settings can be found in the\n[`POST /register`](/api/register-queue) response or in the documentation\nof the [`realm op: update_dict`](/api/get-events#realm-update_dict)\nevent in [`GET /events`](/api/get-events).\n\n**Changes**: Prior to Zulip 10.0 (feature level 367), the permission for\nresolving a topic was managed by `can_move_messages_between_topics_group`.\nAs of this feature level, users belonging to the `can_resolve_topics_group`\nwill have the permission to [resolve topics](/help/resolve-a-topic) in the organization.\n\nIn Zulip 10.0 (feature level 316), `edit_topic_policy`\nwas removed and replaced by `can_move_messages_between_topics_group`\nrealm setting.\n\n**Changes**: In Zulip 10.0 (feature level 310), `move_messages_between_streams_policy`\nwas removed and replaced by `can_move_messages_between_channels_group`\nrealm setting.\n\nPrior to Zulip 7.0 (feature level 172), anyone could add a\ntopic to channel messages without a topic, regardless of the organization\'s\n[topic editing permissions](/help/restrict-moving-messages). As of this\nfeature level, messages without topics have the same restrictions for\ntopic edits as messages with topics.\n\nBefore Zulip 7.0 (feature level 172), by using the `change_all` value for\nthe `propagate_mode` parameter, users could move messages after the\norganization\'s configured time limits for changing a message\'s topic or\nchannel had passed. As of this feature level, the server will [return an\nerror](/api/update-message#response) with `"code":\n"MOVE_MESSAGES_TIME_LIMIT_EXCEEDED"` if users, other than organization\nadministrators or moderators, try to move messages after these time\nlimits have passed.\n\nBefore Zulip 7.0 (feature level 162), users who were not administrators or\nmoderators could only edit topics if the target message was sent within the\nlast 3 days. As of this feature level, that time limit is now controlled by\nthe realm setting `move_messages_within_stream_limit_seconds`. Also at this\nfeature level, a similar time limit for moving messages between channels was\nadded, controlled by the realm setting\n`move_messages_between_streams_limit_seconds`. Previously, all users who\nhad permission to move messages between channels did not have any time limit\nrestrictions when doing so.\n\nBefore Zulip 7.0 (feature level 159), editing channels and topics of messages\nwas forbidden if the realm setting for `allow_message_editing` was `false`,\nregardless of an organization\'s configuration for the realm settings\n`edit_topic_policy` or `move_messages_between_streams_policy`.\n\nBefore Zulip 7.0 (feature level 159), message senders were allowed to edit\nthe topic of their messages indefinitely.\n\nIn Zulip 5.0 (feature level 75), the `edit_topic_policy` realm setting\nwas added, replacing the `allow_community_topic_editing` boolean.\n\nIn Zulip 4.0 (feature level 56), the `move_messages_between_streams_policy`\nrealm setting was added.\n\n[config-message-editing]: /help/restrict-message-editing-and-deletion\n[restrict-move-messages]: /help/restrict-moving-messages\n',
      operationId: 'update-message',
    },
  })
  .post('/messages/:message_id/report', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.reportMessageParams,
    body: MessagesModel.reportMessageBody,
    response: { 200: 'JsonSuccess', 400: MessagesModel.reportMessageResponse400 },
    detail: {
      tags: ['messages'],
      summary: 'Report a message',
      description:
        'Sends a notification to the organization\'s [moderation request\nchannel](/help/enable-moderation-requests), if it is configured, that\nreports the targeted message for [review and moderation](/help/report-a-message).\n\nClients should check the `moderation_request_channel` realm setting to\ndecide whether to show the option to report messages in the UI.\n\nIf the `report_type` parameter value is `"other"`, the `description`\nparameter is required. Clients should also enforce and communicate this\nbehavior in the UI.\n\n**Changes**: Before Zulip 13.0 (feature level 511), this endpoint\ndid not return an error if the message report failed to be sent to the\nmoderation request channel.\n\nNew in Zulip 11.0 (feature level 382). This API builds on the\n`moderation_request_channel` realm setting, which was added in\nfeature level 331.\n',
      operationId: 'report-message',
    },
  })
  .post('/messages/:message_id/typing', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.setTypingStatusForMessageEditParams,
    body: MessagesModel.setTypingStatusForMessageEditBody,
    response: { 200: 'JsonSuccess' },
    detail: {
      tags: ['users'],
      summary: 'Set "typing" status for message editing',
      description:
        'Notify other users whether the current user is editing a message.\n\nTyping notifications for editing messages follow the same protocol as\n[set-typing-status](/api/set-typing-status), see that endpoint for\ndetails.\n\n**Changes**: Before Zulip 10.0 (feature level 361), the endpoint was\nnamed `/message_edit_typing` with `message_id` a required parameter in\nthe request body. Clients are recommended to start using sending these\ntyping notifications starting from this feature level.\n\nNew in Zulip 10.0 (feature level 351). Previously, typing notifications were\nnot available when editing messages.\n',
      operationId: 'set-typing-status-for-message-edit',
    },
  })
