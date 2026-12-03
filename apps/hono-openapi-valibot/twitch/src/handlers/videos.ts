import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateClipFromVODResponseSchema,
  GetVideosResponseSchema,
  DeleteVideosResponseSchema,
} from '../components'

export const videosHandler = new Hono()
  .post(
    '/videos/clips',
    describeRoute({
      summary: 'NEW Creates a clip from the broadcaster’s VOD.',
      description:
        'NEW Creates a clip from a broadcaster’s VOD on behalf of the broadcaster or an editor of the channel. Since a live stream is actively creating a VOD, this endpoint can also be used to create a clip from earlier in the current stream.\n\nThe duration of a clip can be from 5 seconds to 60 seconds in length, with a default of 30 seconds if not specified.\n\n`vod_offset` indicates where the clip will end. In other words, the clip will start at (`vod_offset` \\- `duration`) and end at `vod_offset`. This means that the value of `vod_offset` must greater than or equal to the value of `duration`.\n\nThe URL in the response’s `edit_url` field allows you to edit the clip’s title, feature the clip, create a portrait version of the clip, download the clip media, and share the clip directly to social platforms.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **editor:manage:clips** or **channel:manage:clips** scope.',
      tags: ['Clips'],
      externalDocs: {
        description: 'Create Clip From VOD',
        url: 'https://dev.twitch.tv/docs/api/reference#create-clip-from-vod',
      },
      operationId: 'create-clip-from-vod',
      responses: {
        '202': {
          description: 'Successfully started the clip process.',
          content: {
            'application/json': {
              schema: resolver(CreateClipFromVODResponseSchema),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/videos/clips?broadcaster_id=141981764&editor_id=12826&vod_id=2277656159&vod_offset=434&title=Standard%20Output' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        id: 'FiveWordsForClipSlug',
                        edit_url: 'https://www.twitch.tv/twitchdev/clip/FiveWordsForClipSlug',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* Validation errors: Invalid source type, missing required fields.\n* The broadcaster\\_id query parameter is required.\n* The ID in the broadcaster\\_id query parameter was not found.\n* The category is not clippable.\n* The title did not pass AutoMod checks.\n* Broadcaster is banned.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify user access token.\n* The user access token must include the **editor:manage:clips** or **channel:manage:clips** scope.\n* The OAuth token is not valid.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
        '403': {
          description:
            "* The broadcaster has restricted the ability to capture clips to followers and/or subscribers only.\n* The specified broadcaster has not enabled clips on their channel.\n* The user defined by the _editor\\_id_ is not authorized to create Clips.\n* The user is banned or timed out from the broadcaster's channel.",
        },
        '404': {
          description:
            '* The broadcaster in the _broadcaster\\_id_ query parameter must be broadcasting live.\n* The VOD is not found..\n* The _broadcaster\\_id_ or the _editor\\_id_ does not exist.',
        },
      },
      security: [{ twitch_auth: ['editor:manage:clips', 'channel:manage:clips'] }],
    }),
    validator(
      'query',
      v.object({
        editor_id: v.string(),
        broadcaster_id: v.string(),
        vod_id: v.string(),
        vod_offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        duration: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        title: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos',
    describeRoute({
      summary: 'Gets information about one or more published videos.',
      description:
        'Gets information about one or more published videos. You may get videos by ID, by user, or by game/category.\n\nYou may apply several filters to get a subset of the videos. The filters are applied as an AND operation to each video. For example, if _language_ is set to ‘de’ and _game\\_id_ is set to 21779, the response includes only videos that show playing League of Legends by users that stream in German. The filters apply only if you get videos by user ID or game ID.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      tags: ['Videos'],
      externalDocs: {
        description: 'Get Videos',
        url: 'https://dev.twitch.tv/docs/api/reference#get-videos',
      },
      operationId: 'get-videos',
      responses: {
        '200': {
          description: 'Successfully retrieved the list of videos.',
          content: {
            'application/json': {
              schema: resolver(GetVideosResponseSchema),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets information about the specified video.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/videos?id=335921245' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        id: '335921245',
                        stream_id: null,
                        user_id: '141981764',
                        user_login: 'twitchdev',
                        user_name: 'TwitchDev',
                        title: 'Twitch Developers 101',
                        description:
                          'Welcome to Twitch development! Here is a quick overview of our products and information to help you get started.',
                        created_at: '2018-11-14T21:30:18Z',
                        published_at: '2018-11-14T22:04:30Z',
                        url: 'https://www.twitch.tv/videos/335921245',
                        thumbnail_url:
                          'https://static-cdn.jtvnw.net/cf_vods/d2nvs31859zcd8/twitchdev/335921245/ce0f3a7f-57a3-4152-bc06-0c6610189fb3/thumb/index-0000000000-%{width}x%{height}.jpg',
                        viewable: 'public',
                        view_count: 1863062,
                        language: 'en',
                        type: 'upload',
                        duration: '3m21s',
                        muted_segments: [{ duration: 30, offset: 120 }],
                      },
                    ],
                    pagination: {},
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The request must specify either the _id_ or _user\\_id_ or _game\\_id_ query parameter.\n* The _id_, _user\\_id_, and _game\\_id_ query parameters are mutually exclusive; you must specify only one of them.\n* The value in the _id_ query parameter is not valid.\n* The ID in the _game\\_id_ query parameter is not valid.\n* The value in the _type_ query parameter is not valid.\n* The value in the _period_ query parameter is not valid.\n* The value in the _sort_ query parameter is not valid.',
        },
        '401': {
          description:
            '* The Authorization header is required and must contain an app access token or user access token.\n* The access token is not valid.\n* The ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '404': {
          description:
            '* The ID in the _game\\_id_ query parameter was not found.\n* The ID in the _id_ query parameter was not found. Returned only if all the IDs were not found; otherwise, the ID is ignored.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          user_id: v.string(),
          game_id: v.string(),
          language: v.string(),
          period: v.picklist(['all', 'day', 'month', 'week']),
          sort: v.picklist(['time', 'trending', 'views']),
          type: v.picklist(['all', 'archive', 'highlight', 'upload']),
          first: v.string(),
          after: v.string(),
          before: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos',
    describeRoute({
      summary: 'Deletes one or more videos.',
      description:
        'Deletes one or more videos. You may delete past broadcasts, highlights, or uploads.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:videos** scope.',
      tags: ['Videos'],
      externalDocs: {
        description: 'Delete Videos',
        url: 'https://dev.twitch.tv/docs/api/reference#delete-videos',
      },
      operationId: 'delete-videos',
      responses: {
        '200': {
          description: 'Successfully deleted the list of videos.',
          content: {
            'application/json': {
              schema: resolver(DeleteVideosResponseSchema),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nDeletes the two specified videos.\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/videos?id=1234&id=9876' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: { data: ['1234', '9876'] },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _id_ query parameter is required.\n* The request exceeded the number of allowed _id_ query parameters.',
        },
        '401': {
          description:
            '* The caller is not authorized to delete the specified video.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:manage:videos** scope.\n* The access token is not valid.\n* The ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
      },
      security: [{ twitch_auth: ['channel:manage:videos'] }],
    }),
    validator(
      'query',
      v.object({
        id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
