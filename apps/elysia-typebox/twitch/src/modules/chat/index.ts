import { Elysia, t } from 'elysia'
import {
  ChannelEmoteSchema,
  ChatBadgeSchema,
  ChatSettingsSchema,
  ChatSettingsUpdatedSchema,
  ChatterSchema,
  EmoteSchema,
  GetChannelChatBadgesResponseSchema,
  GetChannelEmotesResponseSchema,
  GetChatSettingsResponseSchema,
  GetChattersResponseSchema,
  GetEmoteSetsResponseSchema,
  GetGlobalChatBadgesResponseSchema,
  GetGlobalEmotesResponseSchema,
  GetPinnedChatMessageResponseSchema,
  GetUserChatColorResponseSchema,
  GetUserEmotesResponseSchema,
  GlobalEmoteSchema,
  SendChatAnnouncementBodySchema,
  SendChatMessageBodySchema,
  SendChatMessageResponseSchema,
  UpdateChatSettingsBodySchema,
  UpdateChatSettingsResponseSchema,
  UserChatColorSchema,
} from '../../components/schemas'
import { ChatModel } from './model'

export const chat = new Elysia()
  .model({
    ChannelEmote: ChannelEmoteSchema,
    ChatBadge: ChatBadgeSchema,
    ChatSettings: ChatSettingsSchema,
    ChatSettingsUpdated: ChatSettingsUpdatedSchema,
    Chatter: ChatterSchema,
    Emote: EmoteSchema,
    GetChannelChatBadgesResponse: GetChannelChatBadgesResponseSchema,
    GetChannelEmotesResponse: GetChannelEmotesResponseSchema,
    GetChatSettingsResponse: GetChatSettingsResponseSchema,
    GetChattersResponse: GetChattersResponseSchema,
    GetEmoteSetsResponse: GetEmoteSetsResponseSchema,
    GetGlobalChatBadgesResponse: GetGlobalChatBadgesResponseSchema,
    GetGlobalEmotesResponse: GetGlobalEmotesResponseSchema,
    GetPinnedChatMessageResponse: GetPinnedChatMessageResponseSchema,
    GetUserChatColorResponse: GetUserChatColorResponseSchema,
    GetUserEmotesResponse: GetUserEmotesResponseSchema,
    GlobalEmote: GlobalEmoteSchema,
    SendChatAnnouncementBody: SendChatAnnouncementBodySchema,
    SendChatMessageBody: SendChatMessageBodySchema,
    SendChatMessageResponse: SendChatMessageResponseSchema,
    UpdateChatSettingsBody: UpdateChatSettingsBodySchema,
    UpdateChatSettingsResponse: UpdateChatSettingsResponseSchema,
    UserChatColor: UserChatColorSchema,
  })
  .get('/chat/chatters', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChatModel.getChattersQuery,
    response: { 200: 'GetChattersResponse', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Chat'],
      summary: 'Gets the list of users that are connected to the broadcaster’s chat session.',
      description:
        'Gets the list of users that are connected to the broadcaster’s chat session.\n\n**NOTE**: There is a delay between when users join and leave a chat and when the list is updated accordingly.\n\nTo determine whether a user is a moderator or VIP, use the [Get Moderators](https://dev.twitch.tv/docs/api/reference#get-moderators) and [Get VIPs](https://dev.twitch.tv/docs/api/reference#get-vips) endpoints. You can check the roles of up to 100 users.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:read:chatters** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:read:chatters** scope for the user represented by the `moderator_id` query parameter.',
      operationId: 'get-chatters',
      security: [{ twitch_auth: ['moderator:read:chatters'] }],
    },
  })
  .get('/chat/emotes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChatModel.getChannelEmotesQuery,
    response: { 200: 'GetChannelEmotesResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Chat'],
      summary: 'Gets the broadcaster’s list of custom emotes.',
      description:
        'Gets the broadcaster’s list of custom emotes. Broadcasters create these custom emotes for users who subscribe to or follow the channel or cheer Bits in the channel’s chat window. [Learn More](https://dev.twitch.tv/docs/irc/emotes)\n\nFor information about the custom emotes, see [subscriber emotes](https://help.twitch.tv/s/article/subscriber-emote-guide), [Bits tier emotes](https://help.twitch.tv/s/article/custom-bit-badges-guide?language=bg#slots), and [follower emotes](https://blog.twitch.tv/en/2021/06/04/kicking-off-10-years-with-our-biggest-emote-update-ever/).\n\n**NOTE:** With the exception of custom follower emotes, users may use custom emotes in any Twitch chat.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'get-channel-emotes',
      security: [{ twitch_auth: [] }],
    },
  })
  .get('/chat/emotes/global', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetGlobalEmotesResponse', 401: t.Void() },
    detail: {
      tags: ['Chat'],
      summary: 'Gets all global emotes.',
      description:
        'Gets the list of [global emotes](https://www.twitch.tv/creatorcamp/en/learn-the-basics/emotes/). Global emotes are Twitch-created emotes that users can use in any Twitch chat.\n\n[Learn More](https://dev.twitch.tv/docs/irc/emotes)\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).\n\n__Request Query Parameters:__\n\nNone',
      operationId: 'get-global-emotes',
      security: [{ twitch_auth: [] }],
    },
  })
  .get('/chat/emotes/set', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChatModel.getEmoteSetsQuery,
    response: { 200: 'GetEmoteSetsResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Chat'],
      summary: 'Gets emotes for one or more specified emote sets.',
      description:
        'Gets emotes for one or more specified emote sets.\n\nAn emote set groups emotes that have a similar context. For example, Twitch places all the subscriber emotes that a broadcaster uploads for their channel in the same emote set.\n\n[Learn More](https://dev.twitch.tv/docs/irc/emotes)\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'get-emote-sets',
      security: [{ twitch_auth: [] }],
    },
  })
  .get('/chat/badges', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChatModel.getChannelChatBadgesQuery,
    response: { 200: 'GetChannelChatBadgesResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Chat'],
      summary: 'Gets the broadcaster’s list of custom chat badges.',
      description:
        'Gets the broadcaster’s list of custom chat badges. The list is empty if the broadcaster hasn’t created custom chat badges. For information about custom badges, see [subscriber badges](https://help.twitch.tv/s/article/subscriber-badge-guide) and [Bits badges](https://help.twitch.tv/s/article/custom-bit-badges-guide).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'get-channel-chat-badges',
      security: [{ twitch_auth: [] }],
    },
  })
  .get('/chat/badges/global', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetGlobalChatBadgesResponse', 401: t.Void() },
    detail: {
      tags: ['Chat'],
      summary: 'Gets Twitch’s list of chat badges.',
      description:
        'Gets Twitch’s list of chat badges, which users may use in any channel’s chat room. For information about chat badges, see [Twitch Chat Badges Guide](https://help.twitch.tv/s/article/twitch-chat-badges-guide).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).\n\n__Request Query Parameters:__\n\nNone',
      operationId: 'get-global-chat-badges',
      security: [{ twitch_auth: [] }],
    },
  })
  .get('/chat/settings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChatModel.getChatSettingsQuery,
    response: { 200: 'GetChatSettingsResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Chat'],
      summary: 'Gets the broadcaster’s chat settings.',
      description:
        'Gets the broadcaster’s chat settings.\n\nFor an overview of chat settings, see [Chat Commands for Broadcasters and Moderators](https://help.twitch.tv/s/article/chat-commands#AllMods) and [Moderator Preferences](https://help.twitch.tv/s/article/setting-up-moderation-for-your-twitch-channel#modpreferences).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'get-chat-settings',
      security: [{ twitch_auth: [] }],
    },
  })
  .patch('/chat/settings', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ChatModel.updateChatSettingsQuery,
    body: 'UpdateChatSettingsBody',
    response: { 200: 'UpdateChatSettingsResponse', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Chat'],
      summary: 'Updates the broadcaster’s chat settings.',
      description:
        'Updates the broadcaster’s chat settings.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:chat\\_settings** scope. The user ID associated with the token must match the `moderator_id` in the query parameter.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:chat\\_settings** scope for the user represented by the `moderator_id` query parameter.\n\n__Request Body:__\n\nAll fields are optional. Specify only those fields that you want to update.\n\nTo set the `slow_mode_wait_time` or `follower_mode_duration` field to its default value, set the corresponding `slow_mode` or `follower_mode` field to **true** (and don’t include the `slow_mode_wait_time` or `follower_mode_duration` field).\n\nTo set the `slow_mode_wait_time`, `follower_mode_duration`, or `non_moderator_chat_delay_duration` field’s value, you must set the corresponding `slow_mode`, `follower_mode`, or `non_moderator_chat_delay` field to **true**.\n\nTo remove the `slow_mode_wait_time`, `follower_mode_duration`, or `non_moderator_chat_delay_duration` field’s value, set the corresponding `slow_mode`, `follower_mode`, or `non_moderator_chat_delay` field to **false** (and don’t include the `slow_mode_wait_time`, `follower_mode_duration`, or `non_moderator_chat_delay_duration` field).',
      operationId: 'update-chat-settings',
      security: [{ twitch_auth: ['moderator:manage:chat_settings'] }],
    },
  })
  .get('/chat/emotes/user', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChatModel.getUserEmotesQuery,
    response: { 200: 'GetUserEmotesResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Chat'],
      summary: 'Retrieves emotes available to the user across all channels.',
      description:
        'Retrieves emotes available to the user across all channels.\n\n__Authorization:__\n\n* Requires a user access token that includes the **user:read:emotes** scope.\n* Query parameter `user_id` must match the `user_id` in the user access token.',
      operationId: 'get-user-emotes',
      security: [{ twitch_auth: ['user:read:emotes'] }],
    },
  })
  .post('/chat/announcements', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ChatModel.sendChatAnnouncementQuery,
    body: 'SendChatAnnouncementBody',
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Chat'],
      summary: 'Sends an announcement to the broadcaster’s chat room.',
      description:
        'Sends an announcement to the broadcaster’s chat room.\n\n**Rate Limits**: One announcement may be sent every 2 seconds.**NOTE:** When sending announcements during a Shared Chat session, behaviors differ depending on your authentication token type:\n\n* When using an _App Access Token_, announcements will only be sent to the source channel (defined by the `broadcaster_id` parameter) by default. Announcements can be sent to all channels by using the `for_source_only` parameter and setting it to `false`.\n* When using a _User Access Token_, announcements will be sent to all channels in the shared chat session, including the source channel. This behavior cannot be changed with this token type.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:announcements** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through prior authorizations, has:  \n    \n* The **moderator:manage:announcements** and **user:bot** scopes for the user represented by the `moderator_id` in the query parameter, and  \n* The **channel:bot** scope for the user represented by the `broadcaster_id` query parameter.',
      operationId: 'send-chat-announcement',
      security: [{ twitch_auth: ['moderator:manage:announcements', 'user:bot', 'channel:bot'] }],
    },
  })
  .post('/chat/shoutouts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChatModel.sendAShoutoutQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Chat'],
      summary: 'Sends a Shoutout to the specified broadcaster.',
      description:
        'Sends a Shoutout to the specified broadcaster. Typically, you send Shoutouts when you or one of your moderators notice another broadcaster in your chat, the other broadcaster is coming up in conversation, or after they raid your broadcast.\n\nTwitch’s Shoutout feature is a great way for you to show support for other broadcasters and help them grow. Viewers who do not follow the other broadcaster will see a pop-up Follow button in your chat that they can click to follow the other broadcaster. [Learn More](https://help.twitch.tv/s/article/shoutouts)\n\n**Rate Limits**: The broadcaster may send a Shoutout once every 2 minutes. They may send the same broadcaster a Shoutout once every 60 minutes.\n\nTo receive notifications when a Shoutout is sent or received, subscribe to the [channel.shoutout.create](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelshoutoutcreate) and [channel.shoutout.receive](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelshoutoutreceive) subscription types. The **channel.shoutout.create** event includes cooldown periods that indicate when the broadcaster may send another Shoutout without exceeding the endpoint’s rate limit.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:shoutouts** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through prior authorizations, has:  \n    \n* The **moderator:manage:shoutouts** and **user:bot** scopes for the user represented by the `moderator_id` in the query parameter, and  \n* The **channel:bot** scope for the user represented by the `broadcaster_id` query parameter.',
      operationId: 'send-a-shoutout',
      security: [{ twitch_auth: ['moderator:manage:shoutouts', 'user:bot', 'channel:bot'] }],
    },
  })
  .post('/chat/messages', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendChatMessageBody',
    response: {
      200: 'SendChatMessageResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Chat'],
      summary: 'Sends a message to the broadcaster’s chat room.',
      description:
        'Sends a message to the broadcaster’s chat room.\n\n**NOTE:** When sending messages to a Shared Chat session, behaviors differ depending on your authentication token type:\n\n* When using an _App Access Token_, messages will only be sent to the source channel (defined by the `broadcaster_id` parameter) by default starting on May 19, 2025\\. Messages can be sent to all channels by using the `for_source_only` parameter and setting it to `false`.\n* When using a _User Access Token_, messages will be sent to all channels in the shared chat session, including the source channel. This behavior cannot be changed with this token type.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:write:chat** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has:  \n    \n* The **user:write:chat** scope and the **user:bot** scope for the user represented by the `sender_id` query parameter, and  \n* The **channel:bot** scope for the user represented by the `broadcaster_id` query parameter, unless the user represented by the `sender_id` already has moderator status.',
      operationId: 'send-chat-message',
      security: [{ twitch_auth: ['user:write:chat', 'user:bot', 'channel:bot'] }],
    },
  })
  .get('/chat/pins', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChatModel.getPinnedChatMessageQuery,
    response: {
      200: 'GetPinnedChatMessageResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Chat'],
      summary: 'NEW Gets the currently pinned message for the broadcaster’s chat room.',
      description:
        'NEW Gets the currently pinned message for the specified broadcaster’s chat room, including message fragments. Only one mod-pinned message can be active per channel at a time.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:chat\\_messages** or **moderator:read:chat\\_messages** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has:  \n    \n* The **moderator:manage:chat\\_messages** or **moderator:read:chat\\_messages** scope, and the **user:bot** scope for the user represented by the `moderator_id` query parameter, and  \n* The **channel:bot** scope for the user represented by the `broadcaster_id` query parameter.',
      operationId: 'get-pinned-chat-message',
      security: [
        {
          twitch_auth: [
            'moderator:manage:chat_messages',
            'moderator:read:chat_messages',
            'user:bot',
            'channel:bot',
          ],
        },
      ],
    },
  })
  .put('/chat/pins', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChatModel.pinChatMessageQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Chat'],
      summary: 'NEW Pins a chat message to the specified broadcaster’s chat room.',
      description:
        'NEW Pins a chat message to the top of the specified broadcaster’s chat room. Only one mod-pinned message can be active per channel at a time. If a mod-pinned message already exists, it is automatically replaced.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:chat\\_messages** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has:  \n    \n* The **moderator:manage:chat\\_messages** and **user:bot** scopes for the user represented by the `moderator_id` query parameter, and  \n* The **channel:bot** scope for the user represented by the `broadcaster_id` query parameter.',
      operationId: 'pin-chat-message',
      security: [{ twitch_auth: ['moderator:manage:chat_messages', 'user:bot', 'channel:bot'] }],
    },
  })
  .delete('/chat/pins', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChatModel.unpinChatMessageQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Chat'],
      summary: 'NEW Unpins a pinned chat message from the broadcaster’s chat room.',
      description:
        'NEW Unpins a pinned chat message from the specified broadcaster’s chat room.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:chat\\_messages** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has:  \n    \n* The **moderator:manage:chat\\_messages** and **user:bot** scopes for the user represented by the `moderator_id` query parameter, and  \n* The **channel:bot** scope for the user represented by the `broadcaster_id` query parameter.',
      operationId: 'unpin-chat-message',
      security: [{ twitch_auth: ['moderator:manage:chat_messages', 'user:bot', 'channel:bot'] }],
    },
  })
  .patch('/chat/pins', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChatModel.updatePinnedChatMessageQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Chat'],
      summary: 'NEW Updates the duration of a pinned chat message.',
      description:
        'NEW Updates the duration of an existing pinned chat message.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:chat\\_messages** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has:  \n    \n* The **moderator:manage:chat\\_messages** and **user:bot** scopes for the user represented by the `moderator_id` query parameter, and  \n* The **channel:bot** scope for the user represented by the `broadcaster_id` query parameter.',
      operationId: 'update-pinned-chat-message',
      security: [{ twitch_auth: ['moderator:manage:chat_messages', 'user:bot', 'channel:bot'] }],
    },
  })
  .get('/chat/color', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChatModel.getUserChatColorQuery,
    response: { 200: 'GetUserChatColorResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Chat'],
      summary: 'Gets the color used for the user’s name in chat.',
      description:
        'Gets the color used for the user’s name in chat.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'get-user-chat-color',
      security: [{ twitch_auth: [] }],
    },
  })
  .put('/chat/color', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChatModel.updateUserChatColorQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Chat'],
      summary: 'Updates the color used for the user’s name in chat.',
      description:
        'Updates the color used for the user’s name in chat.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:manage:chat\\_color** scope.',
      operationId: 'update-user-chat-color',
      security: [{ twitch_auth: ['user:manage:chat_color'] }],
    },
  })
