import { Elysia, t } from 'elysia'
import {
  AddBlockedTermBodySchema,
  AddBlockedTermResponseSchema,
  AddSuspiciousStatusToChatUserBodySchema,
  AddSuspiciousStatusToChatUserResponseSchema,
  AutoModSettingsSchema,
  AutoModStatusSchema,
  BanUserBodySchema,
  BanUserResponseSchema,
  BannedUserSchema,
  BlockedTermSchema,
  CheckAutoModStatusBodySchema,
  CheckAutoModStatusResponseSchema,
  GetAutoModSettingsResponseSchema,
  GetBannedUsersResponseSchema,
  GetBlockedTermsResponseSchema,
  GetModeratedChannelsResponseSchema,
  GetModeratorsResponseSchema,
  GetShieldModeStatusResponseSchema,
  GetUnbanRequestsResponseSchema,
  ManageHeldAutoModMessagesBodySchema,
  RemoveSuspiciousStatusFromChatUserResponseSchema,
  ResolveUnbanRequestsResponseSchema,
  UpdateAutoModSettingsBodySchema,
  UpdateAutoModSettingsResponseSchema,
  UpdateShieldModeStatusBodySchema,
  UpdateShieldModeStatusResponseSchema,
  UserModeratorSchema,
  WarnChatUserBodySchema,
  WarnChatUserResponseSchema,
} from '../../components/schemas'
import { ModerationModel } from './model'

export const moderation = new Elysia()
  .model({
    AddBlockedTermBody: AddBlockedTermBodySchema,
    AddBlockedTermResponse: AddBlockedTermResponseSchema,
    AddSuspiciousStatusToChatUserBody: AddSuspiciousStatusToChatUserBodySchema,
    AddSuspiciousStatusToChatUserResponse: AddSuspiciousStatusToChatUserResponseSchema,
    AutoModSettings: AutoModSettingsSchema,
    AutoModStatus: AutoModStatusSchema,
    BanUserBody: BanUserBodySchema,
    BanUserResponse: BanUserResponseSchema,
    BannedUser: BannedUserSchema,
    BlockedTerm: BlockedTermSchema,
    CheckAutoModStatusBody: CheckAutoModStatusBodySchema,
    CheckAutoModStatusResponse: CheckAutoModStatusResponseSchema,
    GetAutoModSettingsResponse: GetAutoModSettingsResponseSchema,
    GetBannedUsersResponse: GetBannedUsersResponseSchema,
    GetBlockedTermsResponse: GetBlockedTermsResponseSchema,
    GetModeratedChannelsResponse: GetModeratedChannelsResponseSchema,
    GetModeratorsResponse: GetModeratorsResponseSchema,
    GetShieldModeStatusResponse: GetShieldModeStatusResponseSchema,
    GetUnbanRequestsResponse: GetUnbanRequestsResponseSchema,
    ManageHeldAutoModMessagesBody: ManageHeldAutoModMessagesBodySchema,
    RemoveSuspiciousStatusFromChatUserResponse: RemoveSuspiciousStatusFromChatUserResponseSchema,
    ResolveUnbanRequestsResponse: ResolveUnbanRequestsResponseSchema,
    UpdateAutoModSettingsBody: UpdateAutoModSettingsBodySchema,
    UpdateAutoModSettingsResponse: UpdateAutoModSettingsResponseSchema,
    UpdateShieldModeStatusBody: UpdateShieldModeStatusBodySchema,
    UpdateShieldModeStatusResponse: UpdateShieldModeStatusResponseSchema,
    UserModerator: UserModeratorSchema,
    WarnChatUserBody: WarnChatUserBodySchema,
    WarnChatUserResponse: WarnChatUserResponseSchema,
  })
  .post('/moderation/enforcements/status', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ModerationModel.checkAutomodStatusQuery,
    body: 'CheckAutoModStatusBody',
    response: {
      200: 'CheckAutoModStatusResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Moderation'],
      summary: 'Checks whether AutoMod would flag the specified message for review.',
      description:
        'Checks whether AutoMod would flag the specified message for review.\n\nAutoMod is a moderation tool that holds inappropriate or harassing chat messages for moderators to review. Moderators approve or deny the messages that AutoMod flags; only approved messages are released to chat. AutoMod detects misspellings and evasive language automatically. For information about AutoMod, see [How to Use AutoMod](https://help.twitch.tv/s/article/how-to-use-automod).\n\n**Rate Limits**: Rates are limited per channel based on the account type rather than per access token.\n\n| Account type | Limit per minute | Limit per hour |\n| - | - | - |\n| Normal | 5 | 50 |\n| Affiliate | 10 | 100 |\n| Partner | 30 | 300 |\n\n\nThe above limits are in addition to the standard [Twitch API rate limits](https://dev.twitch.tv/docs/api/guide#twitch-rate-limits). The rate limit headers in the response represent the Twitch rate limits and not the above limits.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderation:read** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderation:read** scope for the user represented by the `broadcaster_id` query parameter.',
      operationId: 'check-automod-status',
      security: [{ twitch_auth: ['moderation:read'] }],
    },
  })
  .post('/moderation/automod/message', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ManageHeldAutoModMessagesBody',
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Moderation'],
      summary: 'Allow or deny the message that AutoMod flagged for review.',
      description:
        'Allow or deny the message that AutoMod flagged for review. For information about AutoMod, see [How to Use AutoMod](https://help.twitch.tv/s/article/how-to-use-automod).\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:automod** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:automod** scope for the user represented by the `user_id` query parameter.',
      operationId: 'manage-held-automod-messages',
      security: [{ twitch_auth: ['moderator:manage:automod'] }],
    },
  })
  .get('/moderation/automod/settings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ModerationModel.getAutomodSettingsQuery,
    response: { 200: 'GetAutoModSettingsResponse', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Moderation'],
      summary: 'Gets the broadcaster’s AutoMod settings.',
      description:
        'Gets the broadcaster’s AutoMod settings. The settings are used to automatically block inappropriate or harassing messages from appearing in the broadcaster’s chat room.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:read:automod\\_settings** or **moderator:manage:automod\\_settings** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:read:automod\\_settings** or **moderator:manage:automod\\_settings** scope for the user represented by the `moderator_id` query parameter.',
      operationId: 'get-automod-settings',
      security: [
        { twitch_auth: ['moderator:read:automod_settings', 'moderator:manage:automod_settings'] },
      ],
    },
  })
  .put('/moderation/automod/settings', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ModerationModel.updateAutomodSettingsQuery,
    body: 'UpdateAutoModSettingsBody',
    response: { 200: 'UpdateAutoModSettingsResponse', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Moderation'],
      summary: 'Updates the broadcaster’s AutoMod settings.',
      description:
        'Updates the broadcaster’s AutoMod settings. The settings are used to automatically block inappropriate or harassing messages from appearing in the broadcaster’s chat room.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:automod\\_settings** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:automod\\_settings** scope for the user represented by the `moderator_id` query parameter.\n\n__Request Body:__\n\nBecause PUT is an overwrite operation, you must include all the fields that you want set after the operation completes. Typically, you’ll send a GET request, update the fields you want to change, and pass that object in the PUT request.\n\nYou may set either `overall_level` or the individual settings like `aggression`, but not both.\n\nSetting `overall_level` applies default values to the individual settings. However, setting `overall_level` to 4 does not necessarily mean that it applies 4 to all the individual settings. Instead, it applies a set of recommended defaults to the rest of the settings. For example, if you set `overall_level` to 2, Twitch provides some filtering on discrimination and sexual content, but more filtering on hostility (see the first example response).\n\nIf `overall_level` is currently set and you update `swearing` to 3, `overall_level` will be set to **null** and all settings other than `swearing` will be set to 0\\. The same is true if individual settings are set and you update `overall_level` to 3 — all the individual settings are updated to reflect the default level.\n\nNote that if you set all the individual settings to values that match what `overall_level` would have set them to, Twitch changes AutoMod to use the default AutoMod level instead of using the individual settings.\n\nValid values for all levels are from 0 (no filtering) through 4 (most aggressive filtering). These levels affect how aggressively AutoMod holds back messages for moderators to review before they appear in chat or are denied (not shown).',
      operationId: 'update-automod-settings',
      security: [{ twitch_auth: ['moderator:manage:automod_settings'] }],
    },
  })
  .get('/moderation/banned', ({ query }) => { throw new Error('Not implemented') }, {
    query: ModerationModel.getBannedUsersQuery,
    response: { 200: 'GetBannedUsersResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Moderation'],
      summary: 'Gets all users that the broadcaster banned or put in a timeout.',
      description:
        'Gets all users that the broadcaster banned or put in a timeout.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderation:read** or **moderator:manage:banned\\_users** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderation:read** or **moderator:manage:banned\\_users** scope for the user represented by the `broadcaster_id` query parameter.',
      operationId: 'get-banned-users',
      security: [{ twitch_auth: ['moderation:read', 'moderator:manage:banned_users'] }],
    },
  })
  .post('/moderation/bans', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ModerationModel.banUserQuery,
    body: 'BanUserBody',
    response: {
      200: 'BanUserResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Moderation'],
      summary:
        'Bans a user from participating in a broadcaster’s chat room or puts them in a timeout.',
      description:
        'Bans a user from participating in the specified broadcaster’s chat room or puts them in a timeout.\n\nFor information about banning or putting users in a timeout, see [Ban a User](https://help.twitch.tv/s/article/how-to-manage-harassment-in-chat#TheBanFeature) and [Timeout a User](https://help.twitch.tv/s/article/how-to-manage-harassment-in-chat#TheTimeoutFeature).\n\nIf the user is currently in a timeout, you can call this endpoint to change the duration of the timeout or ban them altogether. If the user is currently banned, you cannot call this method to put them in a timeout instead.\n\nTo remove a ban or end a timeout, see [Unban user](https://dev.twitch.tv/docs/api/reference#unban-user).\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:banned\\_users** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:banned\\_users** and **user:bot** scopes for the user represented by the `moderator_id` query parameter.',
      operationId: 'ban-user',
      security: [{ twitch_auth: ['moderator:manage:banned_users', 'user:bot'] }],
    },
  })
  .delete('/moderation/bans', ({ query }) => { throw new Error('Not implemented') }, {
    query: ModerationModel.unbanUserQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Moderation'],
      summary: 'Removes the ban or timeout that was placed on the specified user.',
      description:
        'Removes the ban or timeout that was placed on the specified user.\n\nTo ban a user, see [Ban user](https://dev.twitch.tv/docs/api/reference#ban-user).\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:banned\\_users** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:banned\\_users** and **user:bot** scopes for the user represented by the `moderator_id` query parameter.',
      operationId: 'unban-user',
      security: [{ twitch_auth: ['moderator:manage:banned_users', 'user:bot'] }],
    },
  })
  .get('/moderation/unban_requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: ModerationModel.getUnbanRequestsQuery,
    response: { 200: 'GetUnbanRequestsResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Moderation'],
      summary: 'Gets a list of unban requests for a broadcaster’s channel.',
      description:
        'Gets a list of unban requests for a broadcaster’s channel.\n\n__Authorization:__\n\n* Requires a user access token that includes the **moderator:read:unban\\_requests** or **moderator:manage:unban\\_requests** scope.\n* Query parameter `moderator_id` must match the `user_id` in the [user access token](https://dev.twitch.tv/docs/authentication/#user-access-tokens).',
      operationId: 'get-unban-requests',
      security: [
        { twitch_auth: ['moderator:read:unban_requests', 'moderator:manage:unban_requests'] },
      ],
    },
  })
  .patch('/moderation/unban_requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: ModerationModel.resolveUnbanRequestsQuery,
    response: { 200: 'ResolveUnbanRequestsResponse', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Moderation'],
      summary: 'Resolves an unban request by approving or denying it.',
      description:
        'Resolves an unban request by approving or denying it.\n\n__Authorization:__\n\n* Requires a user access token that includes the **moderator:manage:unban\\_requests** scope.\n* Query parameter `moderator_id` must match the `user_id` in the[user access token](https://dev.twitch.tv/docs/authentication/#user-access-tokens).',
      operationId: 'resolve-unban-requests',
      security: [{ twitch_auth: ['moderator:manage:unban_requests'] }],
    },
  })
  .get('/moderation/blocked_terms', ({ query }) => { throw new Error('Not implemented') }, {
    query: ModerationModel.getBlockedTermsQuery,
    response: { 200: 'GetBlockedTermsResponse', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Moderation'],
      summary: 'Gets the broadcaster’s list of non-private, blocked words or phrases.',
      description:
        'Gets the broadcaster’s list of non-private, blocked words or phrases. These are the terms that the broadcaster or moderator added manually or that were denied by AutoMod.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:read:blocked\\_terms** or **moderator:manage:blocked\\_terms** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:read:blocked\\_terms** or **moderator:manage:blocked\\_terms** scope for the user represented by the `moderator_id` query parameter.',
      operationId: 'get-blocked-terms',
      security: [
        { twitch_auth: ['moderator:read:blocked_terms', 'moderator:manage:blocked_terms'] },
      ],
    },
  })
  .post('/moderation/blocked_terms', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ModerationModel.addBlockedTermQuery,
    body: 'AddBlockedTermBody',
    response: { 200: 'AddBlockedTermResponse', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Moderation'],
      summary: 'Adds a word or phrase to the broadcaster’s list of blocked terms.',
      description:
        'Adds a word or phrase to the broadcaster’s list of blocked terms. These are the terms that the broadcaster doesn’t want used in their chat room.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:blocked\\_terms** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:blocked\\_terms** scope for the user represented by the `moderator_id` query parameter.',
      operationId: 'add-blocked-term',
      security: [{ twitch_auth: ['moderator:manage:blocked_terms'] }],
    },
  })
  .delete('/moderation/blocked_terms', ({ query }) => { throw new Error('Not implemented') }, {
    query: ModerationModel.removeBlockedTermQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Moderation'],
      summary: 'Removes the word or phrase from the broadcaster’s list of blocked terms.',
      description:
        'Removes the word or phrase from the broadcaster’s list of blocked terms.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:blocked\\_terms** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:blocked\\_terms** scope for the user represented by the `moderator_id` query parameter.',
      operationId: 'remove-blocked-term',
      security: [{ twitch_auth: ['moderator:manage:blocked_terms'] }],
    },
  })
  .delete('/moderation/chat', ({ query }) => { throw new Error('Not implemented') }, {
    query: ModerationModel.deleteChatMessagesQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Moderation'],
      summary:
        'Removes a single chat message or all chat messages from the broadcaster’s chat room.',
      description:
        'Removes a single chat message or all chat messages from the broadcaster’s chat room.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:chat\\_messages** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:chat\\_messages** scope for the user represented by the `moderator_id` query parameter.',
      operationId: 'delete-chat-messages',
      security: [{ twitch_auth: ['moderator:manage:chat_messages'] }],
    },
  })
  .get('/moderation/channels', ({ query }) => { throw new Error('Not implemented') }, {
    query: ModerationModel.getModeratedChannelsQuery,
    response: { 200: 'GetModeratedChannelsResponse', 400: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Moderation'],
      summary: 'Gets a list of channels that the specified user has moderator privileges in.',
      description:
        'Gets a list of channels that the specified user has moderator privileges in.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:moderated\\_channels**. The user ID associated with the token must match the `user_id` in the query parameter.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **user:read:moderated\\_channels** scope for the user represented by the `user_id` query parameter.',
      operationId: 'get-moderated-channels',
      security: [{ twitch_auth: ['user:read:moderated_channels'] }],
    },
  })
  .get('/moderation/moderators', ({ query }) => { throw new Error('Not implemented') }, {
    query: ModerationModel.getModeratorsQuery,
    response: { 200: 'GetModeratorsResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Moderation'],
      summary: 'Gets all users allowed to moderate the broadcaster’s chat room.',
      description:
        'Gets all users allowed to moderate the broadcaster’s chat room.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderation:read** scope. If your app also adds and removes moderators, you can use the **channel:manage:moderators** scope instead.',
      operationId: 'get-moderators',
      security: [{ twitch_auth: ['moderation:read', 'channel:manage:moderators'] }],
    },
  })
  .post('/moderation/moderators', ({ query }) => { throw new Error('Not implemented') }, {
    query: ModerationModel.addChannelModeratorQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Moderation'],
      summary: 'Adds a moderator to the broadcaster’s chat room.',
      description:
        'Adds a moderator to the broadcaster’s chat room.\n\n**Rate Limits**: The broadcaster may add a maximum of 10 moderators within a 10-second window.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:moderators** scope.',
      operationId: 'add-channel-moderator',
      security: [{ twitch_auth: ['channel:manage:moderators'] }],
    },
  })
  .delete('/moderation/moderators', ({ query }) => { throw new Error('Not implemented') }, {
    query: ModerationModel.removeChannelModeratorQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Moderation'],
      summary: 'Removes a moderator from the broadcaster’s chat room.',
      description:
        'Removes a moderator from the broadcaster’s chat room.\n\n**Rate Limits**: The broadcaster may remove a maximum of 10 moderators within a 10-second window.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:moderators** scope.',
      operationId: 'remove-channel-moderator',
      security: [{ twitch_auth: ['channel:manage:moderators'] }],
    },
  })
  .get('/moderation/shield_mode', ({ query }) => { throw new Error('Not implemented') }, {
    query: ModerationModel.getShieldModeStatusQuery,
    response: { 200: 'GetShieldModeStatusResponse', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Moderation'],
      summary: 'Gets the broadcaster’s Shield Mode activation status.',
      description:
        'Gets the broadcaster’s Shield Mode activation status.\n\nTo receive notification when the broadcaster activates and deactivates Shield Mode, subscribe to the [channel.shield\\_mode.begin](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelshield%5Fmodebegin) and [channel.shield\\_mode.end](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelshield%5Fmodeend) subscription types.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:read:shield\\_mode** or **moderator:manage:shield\\_mode** scope. The user ID associated with the token must match the `moderator_id` in the query parameter.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:read:shield\\_mode** or **moderator:manage:shield\\_mode** scope for the user represented by the `moderator_id` query parameter.',
      operationId: 'get-shield-mode-status',
      security: [{ twitch_auth: ['moderator:read:shield_mode', 'moderator:manage:shield_mode'] }],
    },
  })
  .put('/moderation/shield_mode', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ModerationModel.updateShieldModeStatusQuery,
    body: 'UpdateShieldModeStatusBody',
    response: {
      200: 'UpdateShieldModeStatusResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Moderation'],
      summary: 'Activates or deactivates the broadcaster’s Shield Mode.',
      description:
        'Activates or deactivates the broadcaster’s Shield Mode.\n\nTwitch’s Shield Mode feature is like a panic button that broadcasters can push to protect themselves from chat abuse coming from one or more accounts. When activated, Shield Mode applies the overrides that the broadcaster configured in the Twitch UX. If the broadcaster hasn’t configured Shield Mode, it applies default overrides.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:shield\\_mode** scope. The user ID associated with the token must match the `moderator_id` in the query parameter.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:shield\\_mode** scope for the user represented by the `moderator_id` query parameter.',
      operationId: 'update-shield-mode-status',
      security: [{ twitch_auth: ['moderator:manage:shield_mode'] }],
    },
  })
  .post('/moderation/warnings', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ModerationModel.warnChatUserQuery,
    body: 'WarnChatUserBody',
    response: {
      200: 'WarnChatUserResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Moderation'],
      summary:
        'Warns a user in the specified broadcaster’s chat room, preventing them from chat interaction until the warning is acknowledged.',
      description:
        'Warns a user in the specified broadcaster’s chat room, preventing them from chat interaction until the warning is acknowledged. New warnings can be issued to a user when they already have a warning in the channel (new warning will replace old warning).\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:warnings** scope. The user ID associated with the token must match the `moderator_id` in the query parameter.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:warnings** scope for the user represented by the `moderator_id` query parameter.',
      operationId: 'warn-chat-user',
      security: [{ twitch_auth: ['moderator:manage:warnings'] }],
    },
  })
  .post('/moderation/suspicious_users', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ModerationModel.addSuspiciousStatusToChatUserQuery,
    body: 'AddSuspiciousStatusToChatUserBody',
    response: {
      200: 'AddSuspiciousStatusToChatUserResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Moderation'],
      summary: 'NEW Adds a suspicious user status to a chatter on the broadcaster’s channel.',
      description:
        'NEW Adds a suspicious user status to a chatter on the broadcaster’s channel.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:suspicious\\_users** scope.',
      operationId: 'add-suspicious-status-to-chat-user',
      security: [{ twitch_auth: ['moderator:manage:suspicious_users'] }],
    },
  })
  .delete('/moderation/suspicious_users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ModerationModel.removeSuspiciousStatusFromChatUserQuery,
    response: {
      200: 'RemoveSuspiciousStatusFromChatUserResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Moderation'],
      summary: 'NEW Remove a suspicious user status from a chatter on broadcaster’s channel.',
      description:
        'NEW Remove a suspicious user status from a chatter on broadcaster’s channel.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:suspicious\\_users** scope.',
      operationId: 'remove-suspicious-status-from-chat-user',
      security: [{ twitch_auth: ['moderator:manage:suspicious_users'] }],
    },
  })
