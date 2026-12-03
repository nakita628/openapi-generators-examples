import { Elysia } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .post('/api/v1/chat.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChatDeleteHeaders,
    body: ApiModel.postApiV1ChatDeleteBody,
    response: {
      200: ApiModel.postApiV1ChatDeleteResponse200,
      400: ApiModel.postApiV1ChatDeleteResponse400,
      401: ApiModel.postApiV1ChatDeleteResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Delete Chat Message',
      description:
        "Delete a chat message. Users can delete messages only in the following cases:\n  * The **Allow Message Deleting** setting is enabled in the workspace's **Message** settings.\n  * If the **Block Message Deleting After (n) Minutes** message setting has a non-zero value, the `bypass-time-limit-edit-and-delete` permission is required to delete messages after the defined time limit.\n  * In read-only rooms, the `post-readonly` permission is required to delete messages, or the user must be unmuted.\n  * The `delete-own-message` permission is required to delete users' own messages.\n  * The `delete-message` permission is required for users to delete messages from other users.\n\nYou can delete a message by its `roomId` and `msgId`, or delete a message by its `fileId` to remove the message that holds an uploaded file.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n| 8.6.0            | Added `fileId` to delete a message by the file it contains. |\n| 0.48.0           | Added       |\n",
      operationId: 'post-api-v1-chat.delete',
    },
  })
  .post('/api/v1/chat.react', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChatReactHeaders,
    body: ApiModel.postApiV1ChatReactBody,
    response: {
      200: ApiModel.postApiV1ChatReactResponse200,
      400: ApiModel.postApiV1ChatReactResponse400,
      401: ApiModel.postApiV1ChatReactResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'React to Message',
      description:
        'React or unreact to a chat message.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|0.64.0            | Added parameter "shouldReact" to make endpoint work like a setter|\n|0.63.0            | Emoji has to exist                                               |\n|0.62.2            |Added                                                             |',
      operationId: 'post-api-v1-chat.react',
    },
  })
  .post('/api/v1/chat.update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChatUpdateHeaders,
    body: ApiModel.postApiV1ChatUpdateBody,
    response: {
      200: ApiModel.postApiV1ChatUpdateResponse200,
      400: ApiModel.postApiV1ChatUpdateResponse400,
      401: ApiModel.postApiV1ChatUpdateResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Update Message',
      description:
        'Update a specific message.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 6.12.0           | Fixed `customFields` not updating if `text` was unchanged |\n| 6.4.0            | Add previewUrls param       |        \n| 0.49.0           | Added       |',
      operationId: 'post-api-v1-chat.update',
    },
  })
  .post('/api/v1/chat.reportMessage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChatReportMessageHeaders,
    body: ApiModel.postApiV1ChatReportMessageBody,
    response: {
      200: ApiModel.postApiV1ChatReportMessageResponse200,
      400: ApiModel.postApiV1ChatReportMessageResponse400,
      401: ApiModel.postApiV1ChatReportMessageResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Report Message',
      description:
        "<a href='https://docs.rocket.chat/docs/message-actions#report-a-message-or-user' target='_blank'>Report</a> a specific message.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.64.0           | Added       |",
      operationId: 'post-api-v1-chat.reportMessage',
    },
  })
  .post('/api/v1/chat.followMessage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChatFollowMessageHeaders,
    body: ApiModel.postApiV1ChatFollowMessageBody,
    response: {
      200: ApiModel.postApiV1ChatFollowMessageResponse200,
      400: ApiModel.postApiV1ChatFollowMessageResponse400,
      401: ApiModel.postApiV1ChatFollowMessageResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Follow Message',
      description:
        'Follow a message to receive notifications.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 8.9.0            | Changed the rate limit to 5 requests every 5 seconds per client IP address. |\n| 1.0.0            | Added       |',
      operationId: 'post-api-v1-chat.followMessage',
    },
  })
  .post('/api/v1/chat.unfollowMessage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChatUnfollowMessageHeaders,
    body: ApiModel.postApiV1ChatUnfollowMessageBody,
    response: {
      200: ApiModel.postApiV1ChatUnfollowMessageResponse200,
      400: ApiModel.postApiV1ChatUnfollowMessageResponse400,
      401: ApiModel.postApiV1ChatUnfollowMessageResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Unfollow Message',
      description:
        'Unfollow a message.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 8.9.0            | Changed the rate limit to 5 requests every 5 seconds per client IP address. |\n| 1.0.0            | Added       |',
      operationId: 'post-api-v1-chat.unfollowMessage',
    },
  })
  .get('/api/v1/chat.getMessage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChatGetMessageQuery,
    headers: ApiModel.getApiV1ChatGetMessageHeaders,
    response: {
      200: ApiModel.getApiV1ChatGetMessageResponse200,
      400: ApiModel.getApiV1ChatGetMessageResponse400,
      401: ApiModel.getApiV1ChatGetMessageResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Get Message',
      description:
        'Get a single chat message. You must have permission to access the room where the message resides.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.47.0       | Added       |',
      operationId: 'get-api-v1-chat.getMessage',
    },
  })
  .get('/api/v1/chat.getThreadsList', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getChatGetThreadsListQuery,
    headers: ApiModel.getChatGetThreadsListHeaders,
    response: {
      200: ApiModel.getChatGetThreadsListResponse200,
      401: ApiModel.getChatGetThreadsListResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'List Threads',
      description:
        "Get a list of the <a href='https://docs.rocket.chat/docs/threads' target='_blank'>thread</a> conversations in a room.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|1.0.0             | Added       |",
      operationId: 'get-chat.getThreadsList',
    },
  })
  .get('/api/v1/chat.getDeletedMessages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChatGetDeletedMessagesQuery,
    headers: ApiModel.getApiV1ChatGetDeletedMessagesHeaders,
    response: {
      200: ApiModel.getApiV1ChatGetDeletedMessagesResponse200,
      400: ApiModel.getApiV1ChatGetDeletedMessagesResponse400,
      401: ApiModel.getApiV1ChatGetDeletedMessagesResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Get Deleted Messages',
      description:
        'Get deleted messages from a specific date.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.73.0           | Added       |',
      operationId: 'get-api-v1-chat.getDeletedMessages',
    },
  })
  .get('/api/v1/chat.getDiscussions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChatGetDiscussionsQuery,
    headers: ApiModel.getApiV1ChatGetDiscussionsHeaders,
    response: {
      200: ApiModel.getApiV1ChatGetDiscussionsResponse200,
      400: ApiModel.getApiV1ChatGetDiscussionsResponse400,
      401: ApiModel.getApiV1ChatGetDiscussionsResponse401,
      403: ApiModel.getApiV1ChatGetDiscussionsResponse403,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Get Discussions of A Room',
      description:
        "Gets the <a href='https://docs.rocket.chat/docs/discussions' target='_blank'>discussions</a> in a room. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 2.4.0            | Added       |",
      operationId: 'get-api-v1-chat.getDiscussions',
    },
  })
  .get('/api/v1/chat.getMentionedMessages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChatGetMentionedMessagesQuery,
    headers: ApiModel.getApiV1ChatGetMentionedMessagesHeaders,
    response: {
      200: ApiModel.getApiV1ChatGetMentionedMessagesResponse200,
      400: ApiModel.getApiV1ChatGetMentionedMessagesResponse400,
      401: ApiModel.getApiV1ChatGetMentionedMessagesResponse401,
      403: ApiModel.getApiV1ChatGetMentionedMessagesResponse403,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Get Mentioned Messages',
      description:
        'Get the messages in which you are mentioned (users are mentioned with the `@` symbol). Visit the [Messages](https://docs.rocket.chat/docs/messages#mention-users) user guide to learn more.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 2.2.0        | Added       |',
      operationId: 'get-api-v1-chat.getMentionedMessages',
    },
  })
  .get('/api/v1/chat.getMessageReadReceipts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChatGetMessageReadReceiptsQuery,
    headers: ApiModel.getApiV1ChatGetMessageReadReceiptsHeaders,
    response: {
      200: ApiModel.getApiV1ChatGetMessageReadReceiptsResponse200,
      400: ApiModel.getApiV1ChatGetMessageReadReceiptsResponse400,
      401: ApiModel.getApiV1ChatGetMessageReadReceiptsResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Get Message Read Receipts',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nGet the <a href=\'https://docs.rocket.chat/docs/message-actions#read-receipts\' target=\'_blank\'>read receipts</a> of messages.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n| 0.63.0          | Added       |',
      operationId: 'get-api-v1-chat.getMessageReadReceipts',
    },
  })
  .get('/api/v1/chat.getPinnedMessages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChatGetPinnedMessagesQuery,
    headers: ApiModel.getApiV1ChatGetPinnedMessagesHeaders,
    response: {
      200: ApiModel.getApiV1ChatGetPinnedMessagesResponse200,
      400: ApiModel.getApiV1ChatGetPinnedMessagesResponse400,
      401: ApiModel.getApiV1ChatGetPinnedMessagesResponse401,
      403: ApiModel.getApiV1ChatGetPinnedMessagesResponse403,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Get Pinned Messages',
      description:
        "Get the <a href='https://docs.rocket.chat/docs/message-actions#pin-messages' target='_blank'>pinned messages</a> of a room. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 2.0.0           | Added       |",
      operationId: 'get-api-v1-chat.getPinnedMessages',
    },
  })
  .post('/api/v1/chat.getMessages', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChatGetMessagesHeaders,
    body: ApiModel.postApiV1ChatGetMessagesBody,
    response: {
      200: ApiModel.postApiV1ChatGetMessagesResponse200,
      400: ApiModel.postApiV1ChatGetMessagesResponse400,
      401: ApiModel.postApiV1ChatGetMessagesResponse401,
      403: ApiModel.postApiV1ChatGetMessagesResponse403,
      404: ApiModel.postApiV1ChatGetMessagesResponse404,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Get Multiple Messages From Different Rooms',
      description:
        'Fetches up to 100 messages by ID in a single request. The messages can belong to different rooms. IDs that do not match a visible message are skipped. You must have access to every room containing the requested messages.\n\nThis endpoint replaces the `getMessages` Realtime API method, which was removed in 9.0.0.\n\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
      operationId: 'post-api-v1-chat.getMessages',
    },
  })
  .get('/api/v1/chat.getStarredMessages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChatGetStarredMessagesQuery,
    headers: ApiModel.getApiV1ChatGetStarredMessagesHeaders,
    response: {
      200: ApiModel.getApiV1ChatGetStarredMessagesResponse200,
      400: ApiModel.getApiV1ChatGetStarredMessagesResponse400,
      401: ApiModel.getApiV1ChatGetStarredMessagesResponse401,
      403: ApiModel.getApiV1ChatGetStarredMessagesResponse403,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Get Starred Messages',
      description:
        "Get the <a href='https://docs.rocket.chat/docs/message-actions#star-messages' target='_blank'>starred messages</a> of the authenticated user in a room. \n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 2.2.0        | Added       |",
      operationId: 'get-api-v1-chat.getStarredMessages',
    },
  })
  .get('/api/v1/chat.getThreadMessages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChatGetThreadMessagesQuery,
    headers: ApiModel.getApiV1ChatGetThreadMessagesHeaders,
    response: {
      200: ApiModel.getApiV1ChatGetThreadMessagesResponse200,
      400: ApiModel.getApiV1ChatGetThreadMessagesResponse400,
      401: ApiModel.getApiV1ChatGetThreadMessagesResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Get Thread Messages',
      description:
        "Get <a href='https://docs.rocket.chat/docs/threads' target='_blank'>thread</a> messages.\n\nUse `aroundId` to load the replies surrounding a specific message. When you provide `aroundId`, the server calculates the page offset around that message instead of using the requested `offset`, and returns the calculated value in the response. Hidden message-history records are excluded from the returned messages and pagination totals.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 8.8.0        | Added the `aroundId` parameter and excluded hidden message-history records from results and pagination totals |\n| 1.2.0        | Remove `tlm` field which is not supported |\n| 1.1.0        | Update example results - original message in thread is not returned |\n| 1.0.0        | Added       |",
      operationId: 'get-api-v1-chat.getThreadMessages',
    },
  })
  .post('/api/v1/chat.readThread', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChatReadThreadHeaders,
    body: ApiModel.postApiV1ChatReadThreadBody,
    response: {
      200: ApiModel.postApiV1ChatReadThreadResponse200,
      400: ApiModel.postApiV1ChatReadThreadResponse400,
      401: ApiModel.postApiV1ChatReadThreadResponse401,
      403: ApiModel.postApiV1ChatReadThreadResponse403,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Mark Thread as Read',
      description:
        "Marks a single thread as read for the authenticated user and removes it from the unread thread list in the user's subscription.\n\nUse this endpoint when you need to mark one thread as read. The `subscriptions.read` endpoint operates on an entire room and cannot identify a single thread.\n\nThis endpoint replaces the `readThreads` realtime method, which was removed in 9.0.0.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|8.8.0            | Added       |",
      operationId: 'post-api-v1-chat.readThread',
    },
  })
  .get('/api/v1/chat.ignoreUser', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChatIgnoreUserQuery,
    headers: ApiModel.getApiV1ChatIgnoreUserHeaders,
    response: {
      200: ApiModel.getApiV1ChatIgnoreUserResponse200,
      400: ApiModel.getApiV1ChatIgnoreUserResponse400,
      401: ApiModel.getApiV1ChatIgnoreUserResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Ignore User',
      description:
        'Ignore or unignore a user in chat.\n\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.64.0       | Added       |',
      operationId: 'get-api-v1-chat.ignoreUser',
    },
  })
  .post('/api/v1/chat.pinMessage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChatPinMessageHeaders,
    body: ApiModel.postApiV1ChatPinMessageBody,
    response: {
      200: ApiModel.postApiV1ChatPinMessageResponse200,
      400: ApiModel.postApiV1ChatPinMessageResponse400,
      401: ApiModel.postApiV1ChatPinMessageResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Pin Message',
      description:
        "<a href='https://docs.rocket.chat/docs/message-actions#pin-messages' target='_blank'>Pin</a> a chat message to the channel.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.59.0       | Added       |",
      operationId: 'post-api-v1-chat.pinMessage',
    },
  })
  .post('/api/v1/chat.unPinMessage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChatUnPinMessageHeaders,
    body: ApiModel.postApiV1ChatUnPinMessageBody,
    response: {
      200: ApiModel.postApiV1ChatUnPinMessageResponse200,
      400: ApiModel.postApiV1ChatUnPinMessageResponse400,
      401: ApiModel.postApiV1ChatUnPinMessageResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Unpin a message',
      description:
        'Remove a pinned message from the channel.\n\n### Changelog\n| Version      | Description | \n| -------------| ------------|\n| 0.59.0       | Added       |',
      operationId: 'post-api-v1-chat.unPinMessage',
    },
  })
  .post('/api/v1/chat.postMessage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChatPostMessageHeaders,
    body: ApiModel.postApiV1ChatPostMessageBody,
    response: {
      200: ApiModel.postApiV1ChatPostMessageResponse200,
      400: ApiModel.postApiV1ChatPostMessageResponse400,
      401: ApiModel.postApiV1ChatPostMessageResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Post Message',
      description:
        "Send messages to channels or users on your workspace.\n\n**Note**: You can only send the `alias` and `avatar` properties if your user has the `message-impersonate` (**Impersonate other users**) permission. By default, only the `bot` and `app` roles have this permission.\n\nThe server removes markdown trees (`md` and `descriptionMd`) from `attachments` before it saves the message. It does not generate a new `md` for the attachment.\n\nThe request body accepts only the top-level properties listed here. Any other property, such as `blocks` or a message field that only the server sets (for example `pinned`, `u`, or `ts`), fails. To send blocks, use `chat.sendMessage`.\n\n### Change Log\n| Version | Description |\n| ------- |---------------------------------------------------------------------------- |\n| 9.0.0   | Stripped `md` and `descriptionMd` from `attachments` before saving the message. |\n| 6.8.0   | Added custom fields to messages.                                             |\n| 6.2.0   | Rejected request body properties that are not listed.                        |\n| 2.4.0   | Added validation on user's identity                                          |\n| 0.49.0  | The `channel` can now be a room's id.                                        |\n| 0.48.0  | Information about the sent message is now returned.                          |\n| 0.17.0  | Messages aren't always processed as from BOT and urls are parsed by default. |\n| 0.14.0  | Internally using `processWebhookMessage` which enabled more features.        |\n| 0.13.0  | Added                                                                        |",
      operationId: 'post-api-v1-chat.postMessage',
    },
  })
  .get('/api/v1/chat.search', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChatSearchQuery,
    headers: ApiModel.getApiV1ChatSearchHeaders,
    response: {
      200: ApiModel.getApiV1ChatSearchResponse200,
      400: ApiModel.getApiV1ChatSearchResponse400,
      401: ApiModel.getApiV1ChatSearchResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Search Message',
      description:
        'Search for messages by room ID and text message. \n\n### Changelog\n| Version      | Description | \n| -------------| ------------|\n| 0.67.0       | Changed limit query parameter to count|\n| 0.60.0       | Added       |\n',
      operationId: 'get-api-v1-chat.search',
    },
  })
  .post('/api/v1/chat.sendMessage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChatSendMessageHeaders,
    body: ApiModel.postApiV1ChatSendMessageBody,
    response: {
      200: ApiModel.postApiV1ChatSendMessageResponse200,
      400: ApiModel.postApiV1ChatSendMessageResponse400,
      401: ApiModel.postApiV1ChatSendMessageResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Send Message',
      description:
        "Send a message to one room. Unlike `chat.postMessage`, this endpoint accepts `_id`, `blocks`, and `tshow`, but it can't send to more than one room.\n\n**Note**: You can only send the `alias` and `avatar` properties if your user has the `message-impersonate` (**Impersonate other users**) permission. By default, only the `bot` and `app` roles have this permission.\n\nThe server removes markdown trees (`md` and `descriptionMd`) from `attachments` before it saves the message. It does not generate a new `md` for the attachment.\n\n### Change Log\n| Version | Description                         |\n| ------- | ----------------------------------- |\n| 9.0.0   | Rejected `message` fields that are not part of the request body, such as fields that only the server sets, and `blocks` with an invalid structure. Stripped `md` and `descriptionMd` from `attachments` before saving the message. |\n| 6.8.0   | Added custom fields to messages.    |\n| 6.4.0   | Added the `previewUrls` parameter.  |\n| 2.4.0   | Added validation on user's identity |\n| 0.60.0  | Added                               |",
      operationId: 'post-api-v1-chat.sendMessage',
    },
  })
  .post('/api/v1/chat.starMessage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChatStarMessageHeaders,
    body: ApiModel.postApiV1ChatStarMessageBody,
    response: {
      200: ApiModel.postApiV1ChatStarMessageResponse200,
      400: ApiModel.postApiV1ChatStarMessageResponse400,
      401: ApiModel.postApiV1ChatStarMessageResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Star Message',
      description:
        "<a href='https://docs.rocket.chat/docs/message-actions#star-messages' target='_blank'>Star</a> a message.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.59.0       | Added       |",
      operationId: 'post-api-v1-chat.starMessage',
    },
  })
  .post('/api/v1/chat.unStarMessage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChatUnStarMessageHeaders,
    body: ApiModel.postApiV1ChatUnStarMessageBody,
    response: {
      200: ApiModel.postApiV1ChatUnStarMessageResponse200,
      400: ApiModel.postApiV1ChatUnStarMessageResponse400,
      401: ApiModel.postApiV1ChatUnStarMessageResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Unstar Message',
      description:
        'Unstar a message.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.59.0           | Added       |',
      operationId: 'post-api-v1-chat.unStarMessage',
    },
  })
  .get('/api/v1/chat.syncThreadsList', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChatSyncThreadsListQuery,
    headers: ApiModel.getApiV1ChatSyncThreadsListHeaders,
    response: {
      200: ApiModel.getApiV1ChatSyncThreadsListResponse200,
      400: ApiModel.getApiV1ChatSyncThreadsListResponse400,
      401: ApiModel.getApiV1ChatSyncThreadsListResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Sync Thread List',
      description:
        'List the threads of a room along with any data updates from a specified date.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 1.0.0        | Added       |',
      operationId: 'get-api-v1-chat.syncThreadsList',
    },
  })
  .get('/api/v1/chat.syncThreadMessages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChatSyncThreadMessagesQuery,
    headers: ApiModel.getApiV1ChatSyncThreadMessagesHeaders,
    response: {
      200: ApiModel.getApiV1ChatSyncThreadMessagesResponse200,
      400: ApiModel.getApiV1ChatSyncThreadMessagesResponse400,
      401: ApiModel.getApiV1ChatSyncThreadMessagesResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Sync Thread Messages',
      description:
        'List the messages in a thread along with any data updates from a specified date.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 1.0.0        | Added       |',
      operationId: 'get-api-v1-chat.syncThreadMessages',
    },
  })
  .get('/api/v1/chat.syncMessages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChatSyncMessagesQuery,
    headers: ApiModel.getApiV1ChatSyncMessagesHeaders,
    response: {
      200: ApiModel.getApiV1ChatSyncMessagesResponse200,
      400: ApiModel.getApiV1ChatSyncMessagesResponse400,
      401: ApiModel.getApiV1ChatSyncMessagesResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Sync Messages',
      description:
        'List updated and deleted messages in a room. Use `lastUpdate` to retrieve changes made after a specific date. To limit the results to messages originally sent at or after a specific date, use `fromTs` together with `lastUpdate`.\n\nYou can also paginate updated or deleted messages with the `next`, `previous`, and `type` parameters. This endpoint replaces the `loadMissedMessages` method, which was removed in 9.0.0.\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 8.8.0        | Added the `fromTs` parameter. |\n| 1.0.0        | Added       |',
      operationId: 'get-api-v1-chat.syncMessages',
    },
  })
  .get('/api/v1/chat.getURLPreview', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChatGetURLPreviewQuery,
    headers: ApiModel.getApiV1ChatGetURLPreviewHeaders,
    response: {
      200: ApiModel.getApiV1ChatGetURLPreviewResponse200,
      400: ApiModel.getApiV1ChatGetURLPreviewResponse400,
      401: ApiModel.getApiV1ChatGetURLPreviewResponse401,
    },
    detail: {
      tags: ['Chat'],
      summary: 'Get URL Preview',
      description:
        'Use this endpoint to get a URL preview that can be used in the send and update message endpoints.',
      operationId: 'get-api-v1-chat.getURLPreview',
    },
  })
  .post('/api/v1/im.blockUser', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ImBlockUserHeaders,
    body: ApiModel.postApiV1ImBlockUserBody,
    response: {
      200: ApiModel.postApiV1ImBlockUserResponse200,
      400: ApiModel.postApiV1ImBlockUserResponse400,
      401: ApiModel.postApiV1ImBlockUserResponse401,
    },
    detail: {
      tags: ['Direct Messages'],
      summary: 'Block User in DM',
      description:
        'Blocks or unblocks the other user in a direct message room. This endpoint replaces the `blockUser` and `unblockUser` DDP methods, which were removed in 9.0.0.\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n| 8.6.0        | Added       |',
      operationId: 'post-api-v1-im.blockUser',
    },
  })
  .post('/api/v1/dm.close', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ImCloseHeaders,
    body: ApiModel.postApiV1ImCloseBody,
    response: {
      200: ApiModel.postApiV1ImCloseResponse200,
      400: ApiModel.postApiV1ImCloseResponse400,
      401: ApiModel.postApiV1ImCloseResponse401,
    },
    detail: {
      tags: ['Direct Messages'],
      summary: 'Close DM',
      description:
        "Removes the direct message from the user's list of direct messages.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.48.0       | Added       |",
      operationId: 'post-api-v1-im.close',
    },
  })
  .get('/api/v1/dm.counters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ImCountersQuery,
    headers: ApiModel.getApiV1ImCountersHeaders,
    response: {
      200: ApiModel.getApiV1ImCountersResponse200,
      400: ApiModel.getApiV1ImCountersResponse400,
      401: ApiModel.getApiV1ImCountersResponse401,
    },
    detail: {
      tags: ['Direct Messages'],
      summary: 'Get DM Counters',
      description:
        'Gets counters and information of direct messages. Permission required: `view-room-administration`.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.65.0           | Added       |',
      operationId: 'get-api-v1-im.counters',
    },
  })
  .post('/api/v1/dm.create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1DmCreateHeaders,
    body: ApiModel.postApiV1DmCreateBody,
    response: {
      200: ApiModel.postApiV1DmCreateResponse200,
      400: ApiModel.postApiV1DmCreateResponse400,
      401: ApiModel.postApiV1DmCreateResponse401,
    },
    detail: {
      tags: ['Direct Messages'],
      summary: 'Create DM',
      description:
        'Create a direct message session with another user or more than one user.\n\nThe username must belong to a user in the workspace, unless it is a federated username and federation is enabled. \n\n### Changelog\n| Version | Description              |\n| ------- | ------------------------ |\n| 9.0.0   | Required the `create-d-other-users` permission instead of `view-room-administration` to use `excludeSelf`. Limited the response `room` object to `_id`, `rid`, `t`, and `usernames`. Rejected usernames that do not exist instead of creating the room without them. |\n| 3.18.0  | Added excludeSelf option |\n| 3.1.0   | Added usernames fields   |\n| 0.59.0  | Added                    |',
      operationId: 'post-api-v1-dm.create',
    },
  })
  .post('/api/v1/dm.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ImDeleteHeaders,
    body: ApiModel.postApiV1ImDeleteBody,
    response: {
      200: ApiModel.postApiV1ImDeleteResponse200,
      400: ApiModel.postApiV1ImDeleteResponse400,
      401: ApiModel.postApiV1ImDeleteResponse401,
    },
    detail: {
      tags: ['Direct Messages'],
      summary: 'Delete DM',
      description:
        'Delete a DM. Permission required: `view-room-administration`.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|3.18.0        | Added       |',
      operationId: 'post-api-v1-im.delete',
    },
  })
  .get('/api/v1/dm.files', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ImFilesQuery,
    headers: ApiModel.getApiV1ImFilesHeaders,
    response: {
      200: ApiModel.getApiV1ImFilesResponse200,
      401: ApiModel.getApiV1ImFilesResponse401,
    },
    detail: {
      tags: ['Direct Messages'],
      summary: 'Get DM Files',
      description:
        'Get all files in a DM. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|0.64.0            | Change `userId` to `user` object in response|\n|0.59.0            | Added       |',
      operationId: 'get-api-v1-im.files',
    },
  })
  .get('/api/v1/dm.history', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ImHistoryQuery,
    headers: ApiModel.getApiV1ImHistoryHeaders,
    response: {
      200: ApiModel.getApiV1ImHistoryResponse200,
      400: ApiModel.getApiV1ImHistoryResponse400,
      401: ApiModel.getApiV1ImHistoryResponse401,
    },
    detail: {
      tags: ['Direct Messages'],
      summary: 'DM History',
      description:
        'Retrieves the message history from a direct message.\n### Change Log\n| Version | Description             |\n| ------- | ----------------------- |\n| 0.75.0  | Added `offset` property |\n| 0.48.0  | Added                   |',
      operationId: 'get-api-v1-im.history',
    },
  })
  .get('/api/v1/dm.list.everyone', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ImListEveryoneQuery,
    headers: ApiModel.getApiV1ImListEveryoneHeaders,
    response: {
      200: ApiModel.getApiV1ImListEveryoneResponse200,
      401: ApiModel.getApiV1ImListEveryoneResponse401,
    },
    detail: {
      tags: ['Direct Messages'],
      summary: 'List All DMs',
      description:
        'List all DMs in the workspace.  \n\nPermission required:`view-room-administration`.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|0.49.0        | Added       |',
      operationId: 'get-api-v1-im.list.everyone',
    },
  })
  .get('/api/v1/dm.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ImListQuery,
    headers: ApiModel.getApiV1ImListHeaders,
    response: { 200: ApiModel.getApiV1ImListResponse200, 401: ApiModel.getApiV1ImListResponse401 },
    detail: {
      tags: ['Direct Messages'],
      summary: 'List DMs',
      description:
        'List all the DMs of the authenticated user. \n\n### Change Log\n\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n|9.0.0   | Removed the `fields` parameter.       |\n| 0.67.0  | Remove `query` parameter support.            |\n| 0.62.0  | Add `query` parameter support.               |\n| 0.49.0  | Count and offset query parameters supported. |\n| 0.48.0  | Added                                        |',
      operationId: 'get-api-v1-im.list',
    },
  })
  .get('/api/v1/dm.members', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ImMembersQuery,
    headers: ApiModel.getApiV1ImMembersHeaders,
    response: {
      200: ApiModel.getApiV1ImMembersResponse200,
      400: ApiModel.getApiV1ImMembersResponse400,
      401: ApiModel.getApiV1ImMembersResponse401,
    },
    detail: {
      tags: ['Direct Messages'],
      summary: 'List DM Members',
      description:
        'List all the members of a DM. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `query` parameter.       |\n|0.59.0             | Added       |',
      operationId: 'get-api-v1-im.members',
    },
  })
  .get('/api/v1/dm.messages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ImMessagesQuery,
    headers: ApiModel.getApiV1ImMessagesHeaders,
    response: {
      200: ApiModel.getApiV1ImMessagesResponse200,
      400: ApiModel.getApiV1ImMessagesResponse400,
      401: ApiModel.getApiV1ImMessagesResponse401,
    },
    detail: {
      tags: ['Direct Messages'],
      summary: 'List DM Messages',
      description:
        'List all the messages in a DM. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 7.0.0  | Added `mentionIds`, `starredIds`, `pinned` query parameters.|         \n|0.59.0            | Added       |',
      operationId: 'get-api-v1-im.messages',
    },
  })
  .get('/api/v1/dm.messages.others', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ImMessagesOthersQuery,
    headers: ApiModel.getApiV1ImMessagesOthersHeaders,
    response: {
      200: ApiModel.getApiV1ImMessagesOthersResponse200,
      400: ApiModel.getApiV1ImMessagesOthersResponse400,
      401: ApiModel.getApiV1ImMessagesOthersResponse401,
    },
    detail: {
      tags: ['Direct Messages'],
      summary: 'Message Others',
      description:
        'Retrieves the messages from any direct message in the server.  For this method to work, navigate to  **Manage > Workspace > Settings > General > REST API > Enable Direct Message History Endpoint** and enable it. \n\nPermission required: `view-room-administration`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|0.50.0  | Added                   |',
      operationId: 'get-api-v1-im.messages.others',
    },
  })
  .post('/api/v1/dm.open', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ImOpenHeaders,
    body: ApiModel.postApiV1ImOpenBody,
    response: {
      200: ApiModel.postApiV1ImOpenResponse200,
      400: ApiModel.postApiV1ImOpenResponse400,
      401: ApiModel.postApiV1ImOpenResponse401,
    },
    detail: {
      tags: ['Direct Messages'],
      summary: 'Open DM',
      description:
        "Adds a DM back to the user's list of direct messages.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.48.0           | Added       |",
      operationId: 'post-api-v1-im.open',
    },
  })
  .post('/api/v1/dm.setTopic', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ImSetTopicHeaders,
    body: ApiModel.postApiV1ImSetTopicBody,
    response: {
      200: ApiModel.postApiV1ImSetTopicResponse200,
      400: ApiModel.postApiV1ImSetTopicResponse400,
      401: ApiModel.postApiV1ImSetTopicResponse401,
    },
    detail: {
      tags: ['Direct Messages'],
      summary: 'Set DM Topic',
      description:
        'Set the topic of a DM.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.48.0           | Added       |',
      operationId: 'post-api-v1-im.setTopic',
    },
  })
  .get('/api/v1/autotranslate.getProviderUiMetadata', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1AutotranslateGetProviderUiMetadataHeaders,
    response: {
      200: ApiModel.getApiV1AutotranslateGetProviderUiMetadataResponse200,
      401: ApiModel.getApiV1AutotranslateGetProviderUiMetadataResponse401,
    },
    detail: {
      tags: ['Auto-Translate'],
      summary: 'Get Translation Providers',
      description:
        'Lists the auto-translate providers registered in the workspace.\n\nThis endpoint replaces the `autoTranslate.getProviderUiMetadata` Realtime API method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
      operationId: 'get-api-v1-autotranslate.getProviderUiMetadata',
    },
  })
  .get('/api/v1/autotranslate.getSupportedLanguages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1AutotranslateGetSupportedLanguagesQuery,
    headers: ApiModel.getApiV1AutotranslateGetSupportedLanguagesHeaders,
    response: {
      200: ApiModel.getApiV1AutotranslateGetSupportedLanguagesResponse200,
      400: ApiModel.getApiV1AutotranslateGetSupportedLanguagesResponse400,
      401: ApiModel.getApiV1AutotranslateGetSupportedLanguagesResponse401,
    },
    detail: {
      tags: ['Auto-Translate'],
      summary: 'Get Supported Languages',
      description:
        'Get the list of languages supported by the translation service provider.\nMake sure that the auto-translate feature is configured in your workspace. For details, see the <a href="https://docs.rocket.chat/v1/docs/auto-translate-messages" target="_blank">Auto-Translate</a> user guide.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.3.0          | Added       |',
      operationId: 'get-api-v1-autotranslate.getSupportedLanguages',
    },
  })
  .post('/api/v1/autotranslate.saveSettings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1AutotranslateSaveSettingsHeaders,
    body: ApiModel.postApiV1AutotranslateSaveSettingsBody,
    response: {
      200: ApiModel.postApiV1AutotranslateSaveSettingsResponse200,
      401: ApiModel.postApiV1AutotranslateSaveSettingsResponse401,
    },
    detail: {
      tags: ['Auto-Translate'],
      summary: 'Save Auto-Translate  Settings',
      description:
        'Saves autotranslate settings for a room.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.3.0          | Added       |',
      operationId: 'post-api-v1-autotranslate.saveSettings',
    },
  })
  .post('/api/v1/autotranslate.translateMessage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1AutotranslateTranslateMessageHeaders,
    body: ApiModel.postApiV1AutotranslateTranslateMessageBody,
    response: {
      200: ApiModel.postApiV1AutotranslateTranslateMessageResponse200,
      400: ApiModel.postApiV1AutotranslateTranslateMessageResponse400,
      401: ApiModel.postApiV1AutotranslateTranslateMessageResponse401,
      403: ApiModel.postApiV1AutotranslateTranslateMessageResponse403,
    },
    detail: {
      tags: ['Auto-Translate'],
      summary: 'Translate Message',
      description:
        'Auto-translates the provided message.\n\nThe caller must have access to the room that contains the message.\nIf the caller is not a room member (or otherwise cannot access it), the endpoint returns `403 Forbidden` and no translation is performed.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.3.0          | Added       |\n|8.5.0          | Added room-access check. |',
      operationId: 'post-api-v1-autotranslate.translateMessage',
    },
  })
