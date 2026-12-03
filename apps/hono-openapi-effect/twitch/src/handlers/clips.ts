import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateClipResponseSchema,
  GetClipsResponseSchema,
  GetClipsDownloadResponseSchema,
} from '../components'

export const clipsHandler = new Hono()
  .get(
    '/clips',
    describeRoute({
      summary: 'Gets one or more video clips.',
      description:
        'Gets one or more video clips that were captured from streams. For information about clips, see [How to use clips](https://help.twitch.tv/s/article/how-to-use-clips).\n\nWhen using pagination for clips, note that the maximum number of results returned over multiple requests will be approximately 1,000\\. If additional results are necessary, paginate over different query parameters such as multiple `started_at` and `ended_at` timeframes to refine the search.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).\n\n__Request Query Parameters:__\n\nThe _id_, _game\\_id_, and _broadcaster\\_id_ query parameters are mutually exclusive.',
      tags: ['Clips'],
      externalDocs: {
        description: 'Get Clips',
        url: 'https://dev.twitch.tv/docs/api/reference#get-clips',
      },
      operationId: 'get-clips',
      responses: {
        '200': {
          description: 'Successfully retrieved the list of video clips.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetClipsResponseSchema)),
              examples: {
                'Example 1': {
                  description:
                    "_Request:_\n\nGets a clip by ID.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/clips?id=AwkwardHelplessSalamanderSwiftRage' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        id: 'AwkwardHelplessSalamanderSwiftRage',
                        url: 'https://clips.twitch.tv/AwkwardHelplessSalamanderSwiftRage',
                        embed_url:
                          'https://clips.twitch.tv/embed?clip=AwkwardHelplessSalamanderSwiftRage',
                        broadcaster_id: '67955580',
                        broadcaster_name: 'ChewieMelodies',
                        creator_id: '53834192',
                        creator_name: 'BlackNova03',
                        video_id: '205586603',
                        game_id: '488191',
                        language: 'en',
                        title: 'babymetal',
                        view_count: 10,
                        created_at: '2017-11-30T22:34:18Z',
                        thumbnail_url:
                          'https://clips-media-assets.twitch.tv/157589949-preview-480x272.jpg',
                        duration: 60,
                        vod_offset: 480,
                        is_featured: false,
                      },
                    ],
                  },
                },
                'Example 2': {
                  description:
                    "_Request:_\n\nGets the broadcaster’s top 5 clips based on views.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/clips?broadcaster_id=1234&first=5' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        id: 'RandomClip1',
                        url: 'https://clips.twitch.tv/AwkwardHelplessSalamanderSwiftRage',
                        embed_url: 'https://clips.twitch.tv/embed?clip=RandomClip1',
                        broadcaster_id: '1234',
                        broadcaster_name: 'JJ',
                        creator_id: '123456',
                        creator_name: 'MrMarshall',
                        video_id: '',
                        game_id: '33103',
                        language: 'en',
                        title: 'random1',
                        view_count: 10,
                        created_at: '2017-11-30T22:34:18Z',
                        thumbnail_url:
                          'https://clips-media-assets.twitch.tv/157589949-preview-480x272.jpg',
                        duration: 12.9,
                        vod_offset: 1957,
                        is_featured: true,
                      },
                    ],
                    pagination: { cursor: 'eyJiIjpudWxsLCJhIjoiIn0' },
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _id_ or _game\\_id_ or _broadcaster\\_id_ query parameter is required.\n* The _id_, _game\\_id_, and _broadcaster\\_id_ query parameters are mutually exclusive; you may specify only one of them.',
        },
        '401': {
          description:
            '* The Authorization header is required and must contain an app access token or user access token.\n* The OAuth token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the OAuth token.',
        },
        '404': { description: '* The ID in _game\\_id_ was not found.' },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.optionalKey(Schema.String),
          game_id: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          started_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          ended_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          first: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          before: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          is_featured: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clips',
    describeRoute({
      summary: 'Creates a clip from the broadcaster’s stream.',
      description:
        'Creates a clip from the broadcaster’s stream.\n\nThis API captures up to 90 seconds of the broadcaster’s stream. The 90 seconds spans the point in the stream from when you called the API. For example, if you call the API at the 4:00 minute mark, the API captures from approximately the 2:35 mark to approximately the 4:05 minute mark. Twitch tries its best to capture 90 seconds of the stream, but the actual length may be less. This may occur if you begin capturing the clip near the beginning or end of the stream.\n\nBy default, Twitch publishes up to the last 30 seconds of the 90 seconds window and provides a default title for the clip. To specify the title and the portion of the 90 seconds window that’s used for the clip, use the URL in the response’s `edit_url` field. You can specify a clip that’s from 5 seconds to 60 seconds in length. The URL is valid for up to 24 hours or until the clip is published, whichever comes first.\n\nCreating a clip is an asynchronous process that can take a short amount of time to complete. To determine whether the clip was successfully created, call [Get Clips](https://dev.twitch.tv/docs/api/reference#get-clips) using the clip ID that this request returned. If Get Clips returns the clip, the clip was successfully created. If after 60 seconds Get Clips hasn’t returned the clip, assume it failed.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **clips:edit** scope.',
      tags: ['Clips'],
      externalDocs: {
        description: 'Create Clip',
        url: 'https://dev.twitch.tv/docs/api/reference#create-clip',
      },
      operationId: 'create-clip',
      responses: {
        '202': {
          description: 'Successfully started the clip process.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateClipResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/clips?broadcaster_id=141981764' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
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
            '* The _broadcaster\\_id_ query parameter is required.\n* The ID in the _broadcaster\\_id_ query parameter was not found.\n* The category is not clippable.\n* The title did not pass AutoMod checks.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify user access token.\n* The user access token must include the **clips:edit** scope.\n* The OAuth token is not valid.\n* The ID in the Client-Id header must match the Client ID in the OAuth token.',
        },
        '403': {
          description:
            '* The broadcaster has restricted the ability to capture clips to followers and/or subscribers only.\n* The specified broadcaster has not enabled clips on their channel.\n* The user is banned or timed out from the broadcaster’s channel.',
        },
        '404': {
          description:
            '* The broadcaster in the _broadcaster\\_id_ query parameter must be broadcasting live.',
        },
      },
      security: [{ twitch_auth: ['clips:edit'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          title: Schema.optionalKey(Schema.String),
          duration: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clips/downloads',
    describeRoute({
      summary: 'NEW Provides URLs to download the video file(s) for the specified clips.',
      description:
        'NEW Provides URLs to download the video file(s) for the specified clips. For information about clips, see [How to use clips](https://help.twitch.tv/s/article/how-to-use-clips). These links are temporary and should have a long-term expectation to expire.\n\n**Rate Limits**: Limited to 100 requests per minute.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `editor:manage:clips` or `channel:manage:clips` scope.',
      tags: ['Clips'],
      externalDocs: {
        description: 'Get Clips Download',
        url: 'https://dev.twitch.tv/docs/api/reference#get-clips-download',
      },
      operationId: 'get-clips-download',
      responses: {
        '200': {
          description: 'Successfully retrieved the clip download URL(s).',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetClipsDownloadResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets clip download URLs for two clips from the TwitchDev channel.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/clips/downloads?broadcaster_id=141981764&editor_id=141981764&clip_id=InexpensiveDistinctFoxChefFrank&clip_id=SpinelessCloudyLeopardMcaT' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        clip_id: 'InexpensiveDistinctFoxChefFrank',
                        landscape_download_url:
                          'https://production.assets.clips.twitchcdn.net/yFZG...',
                        portrait_download_url: null,
                      },
                      {
                        clip_id: 'SpinelessCloudyLeopardMcaT',
                        landscape_download_url:
                          'https://production.assets.clips.twitchcdn.net/542j...',
                        portrait_download_url: null,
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
            'The ID in the broadcaster\\_id, editor\\_id, or clip\\_id query parameter is not valid.',
        },
        '401': {
          description:
            '* The OAuth token is not valid.\n* The Authorization header is required and must contain a user access token or app access token.\n* The access token must include the editor:manage:clips or channel:manage:clips scope\n* The access token is not valid\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '403': { description: 'The user is not an editor for the specified broadcaster.' },
        '500': { description: 'Internal Server Error.' },
      },
      security: [{ twitch_auth: ['editor:manage:clips', 'channel:manage:clips'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          editor_id: Schema.String,
          broadcaster_id: Schema.String,
          clip_id: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
