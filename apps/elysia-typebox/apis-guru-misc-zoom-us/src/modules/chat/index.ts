import { Elysia, t } from 'elysia'
import { ChatModel } from './model'

export const chat = new Elysia()
  .get('/chat/channels/:channelId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChatModel.getUserLevelChannelParams,
    response: { 200: ChatModel.getUserLevelChannelResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Chat Channels'],
      summary: 'Get a channel',
      description:
        'Zoom chat [channels](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) allow users to communicate via chat in private or public groups. Use this API to get information about a specific channel. \n\n**Scope:** `chat_channel:read`\t<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n\n ',
      operationId: 'getUserLevelChannel',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/chat/channels/:channelId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChatModel.deleteUserLevelChannelParams,
    response: { 204: ChatModel.deleteUserLevelChannelResponse204, 400: t.Void() },
    detail: {
      tags: ['Chat Channels'],
      summary: 'Delete a channel',
      description:
        'Zoom chat [channels](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) allow users to communicate via chat in private or public groups. Use this API to delete a specific channel. \n\n**Scope:** `chat_channel:write`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n\n ',
      operationId: 'deleteUserLevelChannel',
    },
  })
  .patch('/chat/channels/:channelId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChatModel.updateUserLevelChannelParams,
    body: ChatModel.updateUserLevelChannelBody,
    response: { 204: ChatModel.updateUserLevelChannelResponse204, 400: t.Void() },
    detail: {
      tags: ['Chat Channels'],
      summary: 'Update a channel',
      description:
        'Zoom chat channels allow users to communicate via chat in private or public channels. Use this API to update the name of a specific channel that you created. \n\n**Scope:** `chat_channel:write`\t<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n',
      operationId: 'updateUserLevelChannel',
      security: [{ OAuth: [] }],
    },
  })
  .post('/chat/channels/:channelId/members/me', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChatModel.joinChannelParams,
    response: { 201: ChatModel.joinChannelResponse201, 400: t.Void() },
    detail: {
      tags: ['Chat Channels'],
      summary: 'Join a channel',
      description:
        'A [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) can have one or multiple members. Use this API to join a channel that is open for anyone in the same organization to join. You cannot use this API to join private channels that only allows invited members to be a part of it.\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b>This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n**Scope:** `chat_channel:write`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'joinChannel',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/chat/channels/:channelId/members/me', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChatModel.leaveChannelParams,
    response: { 204: ChatModel.leaveChannelResponse204, 400: t.Void() },
    detail: {
      tags: ['Chat Channels'],
      summary: 'Leave a channel',
      description:
        'If you\'re no longer interested in being a member of an existing channel, you can leave the channel at any time. Use this API to leave a specific channel. After leaving the channel, you can no longer access information from that channel.\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b>This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n**Scope:** `chat_channel:write`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'leaveChannel',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/chat/channels/:channelId/members/:memberId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChatModel.removeAUserLevelChannelMemberParams,
    response: { 204: ChatModel.removeAUserLevelChannelMemberResponse204, 400: t.Void() },
    detail: {
      tags: ['Chat Channels'],
      summary: 'Remove a member',
      description:
        ' A [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) can have one or multiple members. Use this API to remove a member from a chat channel.<br><br>\n **Scopes:** `chat_channel:write`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n \n <p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n\n',
      operationId: 'removeAUserLevelChannelMember',
      security: [{ OAuth: [] }],
    },
  })
  .get('/chat/users/me/contacts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChatModel.getUserContactsQuery,
    response: { 200: ChatModel.getUserContactsResponse200, 300: t.Void() },
    detail: {
      tags: ['Contacts'],
      summary: "List user's contacts",
      description:
        'A user under an organization’s Zoom account has internal users listed under Company Contacts in the Zoom Client. A Zoom user can also add another Zoom user as a [contact](https://support.zoom.us/hc/en-us/articles/115004055706-Managing-Contacts). Call this API to list all the contacts of a Zoom user. Zoom contacts are categorized into "company contacts" and "external contacts". You must specify the contact type in the `type` query parameter. If you do not specify, by default, the type will be set as company contact.\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n**Scope**: `chat_contact:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'getUserContacts',
      security: [{ OAuth: [] }],
    },
  })
  .get('/chat/users/me/contacts/:contactId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChatModel.getUserContactParams,
    query: ChatModel.getUserContactQuery,
    response: { 200: ChatModel.getUserContactResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Contacts'],
      summary: "Get user's contact details",
      description:
        'A user under an organization’s Zoom account has internal users listed under Company Contacts in the Zoom Client. A Zoom user can also add another Zoom user as a [contact](https://support.zoom.us/hc/en-us/articles/115004055706-Managing-Contacts). Call this API to get information on a specific contact of the Zoom user.\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b>This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n**Scope**: `chat_contact:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'getUserContact',
      security: [{ OAuth: [] }],
    },
  })
  .get('/chat/users/:userId/channels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChatModel.getChannelsParams,
    query: ChatModel.getChannelsQuery,
    response: { 200: ChatModel.getChannelsResponse200, 400: t.Void() },
    detail: {
      tags: ['Chat Channels'],
      summary: "List user's channels",
      description:
        'Zoom chat [channels](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) allow users to communicate via chat in private or public groups. Use this API to list a user\'s chat channels. \n\n**Scope**: `chat_channel:read` or `chat_channel:read:admin`<br>\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API supports both user-managed apps and account-level apps. However, in an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, to list channels of another user in the same Zoom account, the user calling this API must have a <a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit.">role</a> that has <b>View or Edit</b> permission for the Chat channels feature.</p><br>\n\n\n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n ',
      operationId: 'getChannels',
      security: [{ OAuth: [] }],
    },
  })
  .post('/chat/users/:userId/channels', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChatModel.createChannelParams,
    body: ChatModel.createChannelBody,
    response: { 201: ChatModel.createChannelResponse201, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Chat Channels'],
      summary: 'Create a channel',
      description:
        'Zoom chat channels allow users to communicate via chat in private or public groups. Use this API to create a channel for a user.<br>\n**Scopes**:`chat_channel:write` or `chat_channel:write:admin`<br>\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API supports both user-managed apps and account-level apps. However, in an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, to create a channel on behalf of another user in the same Zoom account, the user calling this API must have a <a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit.">role</a> that has <b>Edit</b> permission for the Chat channels feature.</p><br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n \n',
      operationId: 'createChannel',
      security: [{ OAuth: [] }],
    },
  })
  .get('/chat/users/:userId/channels/:channelId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChatModel.getChannelParams,
    response: { 200: ChatModel.getChannelResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Chat Channels (Account-level)'],
      summary: 'Get a channel',
      description:
        'Zoom chat [channels](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) allow users to communicate via chat in private or public groups. Use this API to get information about a specific channel. \n\n**Scope:** `chat_channel:read:admin` <br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` <br>\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b> <a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a>  that has View or Edit permission for Chat Channels</b>.</p>\n\n\n ',
      operationId: 'getChannel',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/chat/users/:userId/channels/:channelId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChatModel.deleteChannelParams,
    response: { 204: ChatModel.deleteChannelResponse204, 400: t.Void() },
    detail: {
      tags: ['Chat Channels (Account-level)'],
      summary: 'Delete a channel',
      description:
        'Zoom chat [channels](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) allow users to communicate via chat in private or public groups. Use this API to delete a specific channel. \n\n**Scope:** `chat_channel:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n\n ',
      operationId: 'deleteChannel',
    },
  })
  .patch('/chat/users/:userId/channels/:channelId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChatModel.updateChannelParams,
    body: ChatModel.updateChannelBody,
    response: { 204: ChatModel.updateChannelResponse204, 400: t.Void() },
    detail: {
      tags: ['Chat Channels (Account-level)'],
      summary: 'Update a channel',
      description:
        'Zoom chat channels allow users to communicate via chat in private or public channels. Use this API to update the name of a specific channel created by a user. <br><br>\n**Scope:** `chat_channel:write:admin`\t<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b> <a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a>  that has Edit permission for Chat Channel</b>.</p>\n',
      operationId: 'updateChannel',
      security: [{ OAuth: [] }],
    },
  })
  .get('/chat/users/:userId/channels/:channelId/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChatModel.listChannelMembersParams,
    query: ChatModel.listChannelMembersQuery,
    response: { 200: ChatModel.listChannelMembersResponse200, 400: t.Void() },
    detail: {
      tags: ['Chat Channels (Account-level)'],
      summary: 'List channel members',
      description:
        'A [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) can have one or multiple members. List all the members of a channel using this API.\n\n </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b><a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a> that has View or Edit permission for Chat Channels</b>.</p>\n\n**Scopes:** `chat_channel:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'listChannelMembers',
      security: [{ OAuth: [] }],
    },
  })
  .post('/chat/users/:userId/channels/:channelId/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChatModel.inviteChannelMembersParams,
    body: ChatModel.inviteChannelMembersBody,
    response: { 201: ChatModel.inviteChannelMembersResponse201, 400: t.Void() },
    detail: {
      tags: ['Chat Channels (Account-level)'],
      summary: 'Invite channel members',
      description:
        'A [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) can have one or multiple members. Use this API to invite members that are in a user\'s contact list to a channel. The maximum number of members that can be added at once with this API is 5. \n\n**Scope:** `chat_channel:write:admin` <br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b><a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a> that has Edit permission for Chat Channels</b>.</p>',
      operationId: 'inviteChannelMembers',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/chat/users/:userId/channels/:channelId/members/:memberId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChatModel.removeAChannelMemberParams,
    response: { 204: ChatModel.removeAChannelMemberResponse204, 400: t.Void() },
    detail: {
      tags: ['Chat Channels (Account-level)'],
      summary: 'Remove a member',
      description:
        ' A [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) can have one or multiple members. Use this API to remove a member from a chat channel.<br><br>\n \n**Scopes:** `chat_channel:write:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` <br>\n \n \n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b><a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a> that has Edit permission for Chat Channels</b>.</p>',
      operationId: 'removeAChannelMember',
      security: [{ OAuth: [] }],
    },
  })
  .get('/chat/users/:userId/messages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChatModel.getChatMessagesParams,
    query: ChatModel.getChatMessagesQuery,
    response: { 200: ChatModel.getChatMessagesResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Chat Messages'],
      summary: "List user's chat messages",
      description:
        'A Zoom user can have conversations with other Zoom users via chat. Use this API to list the current user\'s chat messages between the user and an individual contact or a chat channel.<br> In the query parameter, you must provide either of the following:<br>\n* `to_contact`: The email address of the contact with whom the user conversed by sending/receiving messages.\n* `to_channel`: The channel ID of the channel to/from which the user has sent and/or received messages.\n\n<br> **Specify a date** in the `date` query parameter to view messages from that date. If a date is not provided, the default value for the query will be the **current date**.<br>\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit.">role</a> that has <b>View or Edit</b> permission for Chat Messages.</p><br>\n\n<br>**Scopes:** `chat_message:read`, `chat_message:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n',
      operationId: 'getChatMessages',
      security: [{ OAuth: [] }],
    },
  })
  .post('/chat/users/:userId/messages', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChatModel.sendaChatMessageParams,
    body: ChatModel.sendaChatMessageBody,
    response: { 201: ChatModel.sendaChatMessageResponse201, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Chat Messages'],
      summary: 'Send a chat message',
      description:
        'Send chat messages on Zoom to either an individual user who is in your contact list or to a [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) of which you are a member. To send a message to a contact, provide the contact\'s email address in the `to_contact` field. Similary, to send a message to a channel, provide the Channel Id of the Channel in `to_channel` field.<br>\n<br>**Scopes:** `chat_message:write`, `chat_message:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br> <p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b><a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a> that has Edit permission for Chat Messages</b>.</p>\n\n',
      operationId: 'sendaChatMessage',
      security: [{ OAuth: [] }],
    },
  })
  .put('/chat/users/:userId/messages/:messageId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChatModel.editMessageParams,
    body: ChatModel.editMessageBody,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Chat Messages'],
      summary: 'Update a message',
      description:
        'Each chat message has a unique identifier. Use this API to edit a chat message that you previously sent to either a contact or a channel in Zoom by providing the ID of the message as the value of the `messageId` parameter. The ID can be retrieved from List User\'s Chat Messages API. Additionally, as a query parameter, you must provide either the **email address** of the contact or the **Channel ID** of the channel where the message was sent. \n\n**Scope:** `chat_message:write`,`chat_message:write:admin`\t<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` \n\n</b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b><a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a> that has Edit permission for Chat Messages</b>.</p>\n**Scope:** `chat_message:write`, `chat_message:write:admin`<br>\n\n\n\n\n\n\n',
      operationId: 'editMessage',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/chat/users/:userId/messages/:messageId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChatModel.deleteChatMessageParams,
    query: ChatModel.deleteChatMessageQuery,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Chat Messages'],
      summary: 'Delete a message',
      description:
        'Delete a chat message that you previously sent to a contact or a channel. In the query parameter, you must provide either of the following:<br>\n* `to_contact`: The email address of the contact to whom you sent the message. Use this parameter to delete a message sent to an individual contact in Zoom.\n* `to_channel`: The channel ID of the channel where you sent the message. Use this parameter to delete a message sent to a channel in Zoom.\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b><a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a> that has Edit permission for Chat Messages</b>.</p>\n\n**Scope:** `chat_message:write`, `chat_message:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'deleteChatMessage',
      security: [{ OAuth: [] }],
    },
  })
