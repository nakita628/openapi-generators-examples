import { Elysia, t } from 'elysia'
import {
  ChannelEditorSchema,
  ChannelInformationSchema,
  GetAdScheduleResponseSchema,
  GetChannelEditorsResponseSchema,
  GetChannelFollowersResponseSchema,
  GetChannelInformationResponseSchema,
  GetFollowedChannelsResponseSchema,
  GetVIPsResponseSchema,
  ModifyChannelInformationBodySchema,
  SnoozeNextAdResponseSchema,
  StartCommercialBodySchema,
  StartCommercialResponseSchema,
  UserVipSchema,
} from '../../components/schemas'
import { ChannelsModel } from './model'

export const channels = new Elysia()
  .model({
    ChannelEditor: ChannelEditorSchema,
    ChannelInformation: ChannelInformationSchema,
    GetAdScheduleResponse: GetAdScheduleResponseSchema,
    GetChannelEditorsResponse: GetChannelEditorsResponseSchema,
    GetChannelFollowersResponse: GetChannelFollowersResponseSchema,
    GetChannelInformationResponse: GetChannelInformationResponseSchema,
    GetFollowedChannelsResponse: GetFollowedChannelsResponseSchema,
    GetVIPsResponse: GetVIPsResponseSchema,
    ModifyChannelInformationBody: ModifyChannelInformationBodySchema,
    SnoozeNextAdResponse: SnoozeNextAdResponseSchema,
    StartCommercialBody: StartCommercialBodySchema,
    StartCommercialResponse: StartCommercialResponseSchema,
    UserVip: UserVipSchema,
  })
  .post('/channels/commercial', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StartCommercialBody',
    response: {
      200: 'StartCommercialResponse',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Ads'],
      summary: 'Starts a commercial on the specified channel.',
      description:
        'Starts a commercial on the specified channel.\n\n**NOTE**: Only partners and affiliates may run commercials and they must be streaming live at the time.\n\n**NOTE**: Only the broadcaster may start a commercial; the broadcaster’s editors and moderators may not start commercials on behalf of the broadcaster.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:edit:commercial** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **channel:edit:commercial** scope for the user represented by the `broadcaster_id` query parameter.',
      operationId: 'start-commercial',
      security: [{ twitch_auth: ['channel:edit:commercial'] }],
    },
  })
  .get('/channels/ads', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChannelsModel.getAdScheduleQuery,
    response: { 200: 'GetAdScheduleResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Ads'],
      summary: 'Returns ad schedule related information.',
      description:
        'This endpoint returns ad schedule related information, including snooze, when the last ad was run, when the next ad is scheduled, and if the channel is currently in pre-roll free time. Note that a new ad cannot be run until 8 minutes after running a previous ad.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:ads** scope. The user ID associated with the token must match the `broadcaster_id` in the query parameter.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **channel:read:ads** scope for the user represented by the `broadcaster_id` query parameter.',
      operationId: 'get-ad-schedule',
      security: [{ twitch_auth: ['channel:read:ads'] }],
    },
  })
  .post('/channels/ads/schedule/snooze', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChannelsModel.snoozeNextAdQuery,
    response: { 200: 'SnoozeNextAdResponse', 400: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Ads'],
      summary: 'Pushes back the timestamp of the upcoming automatic mid-roll ad by 5 minutes.',
      description:
        'If available, pushes back the timestamp of the upcoming automatic mid-roll ad by 5 minutes. This endpoint duplicates the snooze functionality in the creator dashboard’s Ads Manager.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:ads** scope. The user ID associated with the token must match the `broadcaster_id` in the query parameter.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **channel:manage:ads** scope for the user represented by the `broadcaster_id` query parameter.',
      operationId: 'snooze-next-ad',
      security: [{ twitch_auth: ['channel:manage:ads'] }],
    },
  })
  .get('/channels', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChannelsModel.getChannelInformationQuery,
    response: {
      200: 'GetChannelInformationResponse',
      400: t.Void(),
      401: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Channels'],
      summary: 'Gets information about one or more channels.',
      description:
        'Gets information about one or more channels.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'get-channel-information',
      security: [{ twitch_auth: [] }],
    },
  })
  .patch('/channels', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ChannelsModel.modifyChannelInformationQuery,
    body: 'ModifyChannelInformationBody',
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Channels'],
      summary: 'Updates a channel’s properties.',
      description:
        'Updates a channel’s properties.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:broadcast** scope.\n\n__Request Body:__\n\nAll fields are optional, but you must specify at least one field.',
      operationId: 'modify-channel-information',
      security: [{ twitch_auth: ['channel:manage:broadcast'] }],
    },
  })
  .get('/channels/editors', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChannelsModel.getChannelEditorsQuery,
    response: { 200: 'GetChannelEditorsResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Channels'],
      summary: 'Gets the broadcaster’s list editors.',
      description:
        'Gets the broadcaster’s list editors.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:editors** scope.',
      operationId: 'get-channel-editors',
      security: [{ twitch_auth: ['channel:read:editors'] }],
    },
  })
  .get('/channels/followed', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChannelsModel.getFollowedChannelsQuery,
    response: { 200: 'GetFollowedChannelsResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Channels'],
      summary:
        'Gets a list of broadcasters that the specified user follows. You can also use this endpoint to see whether a user follows a specific broadcaster.',
      description:
        'Gets a list of broadcasters that the specified user follows. You can also use this endpoint to see whether a user follows a specific broadcaster.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:follows** scope.',
      operationId: 'get-followed-channels',
      security: [{ twitch_auth: ['user:read:follows'] }],
    },
  })
  .get('/channels/followers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChannelsModel.getChannelFollowersQuery,
    response: { 200: 'GetChannelFollowersResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Channels'],
      summary:
        'Gets a list of users that follow the specified broadcaster. You can also use this endpoint to see whether a specific user follows the broadcaster.',
      description:
        'Gets a list of users that follow the specified broadcaster. You can also use this endpoint to see whether a specific user follows the broadcaster.\n\n__Authorization:__\n\n* Requires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:read:followers** scope.\n* The ID in the broadcaster\\_id query parameter must match the user ID in the access token or the user ID in the access token must be a moderator for the specified broadcaster.\n\nThis endpoint will return specific follower information only if both of the above are true. If a scope is not provided or the user isn’t the broadcaster or a moderator for the specified channel, only the total follower count will be included in the response.',
      operationId: 'get-channel-followers',
      security: [{ twitch_auth: ['moderator:read:followers'] }],
    },
  })
  .get('/channels/vips', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChannelsModel.getVipsQuery,
    response: { 200: 'GetVIPsResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Moderation'],
      summary: 'Gets a list of the broadcaster’s VIPs.',
      description:
        'Gets a list of the broadcaster’s VIPs.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:vips** scope. If your app also adds and removes VIP status, you can use the **channel:manage:vips** scope instead.',
      operationId: 'get-vips',
      security: [{ twitch_auth: ['channel:read:vips', 'channel:manage:vips'] }],
    },
  })
  .post('/channels/vips', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChannelsModel.addChannelVipQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      409: t.Void(),
      422: t.Void(),
      425: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Moderation'],
      summary: 'Adds the specified user as a VIP in the broadcaster’s channel.',
      description:
        'Adds the specified user as a VIP in the broadcaster’s channel.\n\n**Rate Limits**: The broadcaster may add a maximum of 10 VIPs within a 10-second window.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:vips** scope.',
      operationId: 'add-channel-vip',
      security: [{ twitch_auth: ['channel:manage:vips'] }],
    },
  })
  .delete('/channels/vips', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChannelsModel.removeChannelVipQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Moderation'],
      summary: 'Removes the specified user as a VIP in the broadcaster’s channel.',
      description:
        'Removes the specified user as a VIP in the broadcaster’s channel.\n\nIf the broadcaster is removing the user’s VIP status, the ID in the _broadcaster\\_id_ query parameter must match the user ID in the access token; otherwise, if the user is removing their VIP status themselves, the ID in the _user\\_id_ query parameter must match the user ID in the access token.\n\n**Rate Limits**: The broadcaster may remove a maximum of 10 VIPs within a 10-second window.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:vips** scope.',
      operationId: 'remove-channel-vip',
      security: [{ twitch_auth: ['channel:manage:vips'] }],
    },
  })
