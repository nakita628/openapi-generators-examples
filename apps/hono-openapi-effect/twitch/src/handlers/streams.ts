import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  GetStreamKeyResponseSchema,
  GetStreamsResponseSchema,
  GetFollowedStreamsResponseSchema,
  CreateStreamMarkerBodySchema,
  CreateStreamMarkerResponseSchema,
  GetStreamMarkersResponseSchema,
  GetStreamTagsResponseSchema,
} from '../components'

export const streamsHandler = new Hono()
  .get(
    '/streams/key',
    describeRoute({
      summary: 'Gets the channel’s stream key.',
      description:
        'Gets the channel’s stream key.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:stream\\_key** scope.',
      tags: ['Streams'],
      externalDocs: {
        description: 'Get Stream Key',
        url: 'https://dev.twitch.tv/docs/api/reference#get-stream-key',
      },
      operationId: 'get-stream-key',
      responses: {
        '200': {
          description: 'Successfully retrieved the stream’s key.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetStreamKeyResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/streams/key?broadcaster_id=141981764' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: { data: [{ stream_key: 'live_44322889_a34ub37c8ajv98a0' }] },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _broadcaster\\_id_ field is required.\n* The ID in the _broadcaster\\_id_ field is not valid.',
        },
        '401': {
          description:
            '* The ID in _broadcaster\\_id_ must match the user ID in the access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:read:stream\\_key** scope.\n* The access token is not valid.\n* The client ID specified in the Client-Id header must match the client ID specified in the access token.',
        },
        '403': {
          description:
            'The user must complete additional steps in order to stream. Present the user with the returned error message.',
        },
      },
      security: [{ twitch_auth: ['channel:read:stream_key'] }],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/streams',
    describeRoute({
      summary: 'Gets a list of all streams.',
      description:
        'Gets a list of all streams. The list is in descending order by the number of viewers watching the stream. Because viewers come and go during a stream, it’s possible to find duplicate or missing streams in the list as you page through the results.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      tags: ['Streams'],
      externalDocs: {
        description: 'Get Streams',
        url: 'https://dev.twitch.tv/docs/api/reference#get-streams',
      },
      operationId: 'get-streams',
      responses: {
        '200': {
          description: 'Successfully retrieved the list of streams.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetStreamsResponseSchema)),
              examples: {
                'Example 1': {
                  description:
                    "_Request:_\n\nGets information about the 20 most active streams.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/streams' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz'\n```",
                  value: {
                    data: [
                      {
                        id: '123456789',
                        user_id: '98765',
                        user_login: 'sandysanderman',
                        user_name: 'SandySanderman',
                        game_id: '494131',
                        game_name: 'Little Nightmares',
                        type: 'live',
                        title: 'hablamos y le damos a Little Nightmares 1',
                        tags: ['Español'],
                        viewer_count: 78365,
                        started_at: '2021-03-10T15:04:21Z',
                        language: 'es',
                        thumbnail_url:
                          'https://static-cdn.jtvnw.net/previews-ttv/live_user_auronplay-{width}x{height}.jpg',
                        tag_ids: [],
                        is_mature: false,
                      },
                    ],
                    pagination: {
                      cursor:
                        'eyJiIjp7IkN1cnNvciI6ImV5SnpJam8zT0RNMk5TNDBORFF4TlRjMU1UY3hOU3dpWkNJNlptRnNjMlVzSW5RaU9uUnlkV1Y5In0sImEiOnsiQ3Vyc29yIjoiZXlKeklqb3hOVGs0TkM0MU56RXhNekExTVRZNU1ESXNJbVFpT21aaGJITmxMQ0owSWpwMGNuVmxmUT09In19',
                    },
                  },
                },
                'Example 2': {
                  description:
                    "_Request:_\n\nGets streams for the specified logins. If the user is not live, the response doesn’t include them.\n\n```bash\ncurl -X GET\n'https://api.twitch.tv/helix/streams?user_login=afro&user_login=cohhcarnage&user_login=lana_lux' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        id: '40952121085',
                        user_id: '101051819',
                        user_login: 'afro',
                        user_name: 'Afro',
                        game_id: '32982',
                        game_name: 'Grand Theft Auto V',
                        type: 'live',
                        title: 'Jacob: Digital Den Laptops & Routers | NoPixel | !MAINGEAR !FCF',
                        tags: ['English'],
                        viewer_count: 1490,
                        started_at: '2021-03-10T03:18:11Z',
                        language: 'en',
                        thumbnail_url:
                          'https://static-cdn.jtvnw.net/previews-ttv/live_user_afro-{width}x{height}.jpg',
                        tag_ids: [],
                        is_mature: false,
                      },
                    ],
                    pagination: {},
                  },
                },
              },
            },
          },
        },
        '400': { description: '* The value in the _type_ query parameter is not valid.' },
        '401': {
          description:
            '* The Authorization header is required and must specify an app access token or user access token.\n* The access token is not valid.\n* The ID in the Client-Id header must match the Client ID in the access token.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.optionalKey(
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
          user_login: Schema.optionalKey(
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
          game_id: Schema.optionalKey(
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
          type: Schema.optionalKey(Schema.Literals(['all', 'live'])),
          language: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/streams/followed',
    describeRoute({
      summary: 'Gets the list of broadcasters that the user follows and that are streaming live.',
      description:
        'Gets the list of broadcasters that the user follows and that are streaming live.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:follows** scope.',
      tags: ['Streams'],
      externalDocs: {
        description: 'Get Followed Streams',
        url: 'https://dev.twitch.tv/docs/api/reference#get-followed-streams',
      },
      operationId: 'get-followed-streams',
      responses: {
        '200': {
          description:
            'Successfully retrieved the list of broadcasters that the user follows and that are streaming live.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetFollowedStreamsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets the streams that the broadcaster follows.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/streams/followed?user_id=141981764' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz'\n```",
                  value: {
                    data: [
                      {
                        id: '42170724654',
                        user_id: '132954738',
                        user_login: 'aws',
                        user_name: 'AWS',
                        game_id: '417752',
                        game_name: 'Talk Shows & Podcasts',
                        type: 'live',
                        title: "AWS Howdy Partner! Y'all welcome ExtraHop to the show!",
                        viewer_count: 20,
                        started_at: '2021-03-31T20:57:26Z',
                        language: 'en',
                        thumbnail_url:
                          'https://static-cdn.jtvnw.net/previews-ttv/live_user_aws-{width}x{height}.jpg',
                        tag_ids: [],
                        tags: ['English'],
                      },
                    ],
                    pagination: {
                      cursor:
                        'eyJiIjp7IkN1cnNvciI6ImV5SnpJam8zT0RNMk5TNDBORFF4TlRjMU1UY3hOU3dpWkNJNlptRnNjMlVzSW5RaU9uUnlkV1Y5In0sImEiOnsiQ3Vyc29yIjoiZXlKeklqb3hOVGs0TkM0MU56RXhNekExTVRZNU1ESXNJbVFpT21aaGJITmxMQ0owSWpwMGNuVmxmUT09In19',
                    },
                  },
                },
              },
            },
          },
        },
        '400': { description: '* The _user\\_id_ query parameter is required.' },
        '401': {
          description:
            '* The ID in _user\\_id_ must match the user ID found in the access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **user:read:follows** scope.\n* The OAuth token is not valid.\n* The client ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
      },
      security: [{ twitch_auth: ['user:read:follows'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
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
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/streams/markers',
    describeRoute({
      summary:
        'Gets a list of markers from the user’s most recent stream or from the specified VOD/video.',
      description:
        'Gets a list of markers from the user’s most recent stream or from the specified VOD/video. A marker is an arbitrary point in a live stream that the broadcaster or editor marked, so they can return to that spot later to create video highlights. For more information on these features, see [Creating Highlights and Stream Markers](https://help.twitch.tv/s/article/creating-highlights-and-stream-markers).\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:broadcast** or **channel:manage:broadcast** scope.',
      tags: ['Streams'],
      externalDocs: {
        description: 'Get Stream Markers',
        url: 'https://dev.twitch.tv/docs/api/reference#get-stream-markers',
      },
      operationId: 'get-stream-markers',
      responses: {
        '200': {
          description: 'Successfully retrieved the list of markers.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetStreamMarkersResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets the first 5 markers in the most recent stream of user 123.\n\n```bash\ncurl -X GET\n'https://api.twitch.tv/helix/streams/markers?user_id=123&first=5' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        user_id: '123',
                        user_name: 'TwitchName',
                        user_login: 'twitchname',
                        videos: [
                          {
                            video_id: '456',
                            markers: [
                              {
                                id: '106b8d6243a4f883d25ad75e6cdffdc4',
                                created_at: '2018-08-20T20:10:03Z',
                                description: 'hello, this is a marker!',
                                position_seconds: 244,
                                URL: 'https://twitch.tv/twitchname/manager/highlighter/456?t=0h4m06s',
                              },
                            ],
                          },
                        ],
                      },
                    ],
                    pagination: {
                      cursor: 'eyJiIjpudWxsLCJhIjoiMjk1MjA0Mzk3OjI1Mzpib29rbWFyazoxMDZiOGQ1Y',
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The request must specify either the _user\\_id_ or _video\\_id_ query parameter, but not both.',
        },
        '401': {
          description:
            '* The Authorization header is required and must contain a user access token.\n* The user access token must include the **user:read:broadcast** or **channel:manage:broadcast** scope.\n* The access token is not valid.\n* The Client ID specified in the Client-Id header does not match the Client ID specified in the access token.',
        },
        '403': {
          description:
            "* The user in the access token is not authorized to get the video's markers. The user in the access token must own the video or be one of the broadcaster's editors.",
        },
        '404': {
          description:
            "* The user specified in the _user\\_id_ query parameter doesn't have videos.",
        },
      },
      security: [{ twitch_auth: ['user:read:broadcast', 'channel:manage:broadcast'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.optionalKey(Schema.String),
          video_id: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/streams/markers',
    describeRoute({
      summary: 'Adds a marker to a live stream.',
      description:
        'Adds a marker to a live stream. A marker is an arbitrary point in a live stream that the broadcaster or editor wants to mark, so they can return to that spot later to create video highlights. For more information on these features, see [Creating Highlights and Stream Markers](https://help.twitch.tv/s/article/creating-highlights-and-stream-markers).\n\nYou may not add markers:\n\n* If the stream is not live.\n* If the stream has not enabled video on demand (VOD).\n* If the stream is a rerun of a past broadcast.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:broadcast** scope.',
      tags: ['Streams'],
      externalDocs: {
        description: 'Create Stream Marker',
        url: 'https://dev.twitch.tv/docs/api/reference#create-stream-marker',
      },
      operationId: 'create-stream-marker',
      responses: {
        '200': {
          description: 'Successfully created the marker.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateStreamMarkerResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nCreates a marker at the current location in user 123’s stream.\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/streams/markers' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2' \\\n-H 'Content-Type: application/json' \\\n-d '{\"user_id\":\"123\", \"description\":\"hello, this is a marker!\"}'\n```",
                  value: {
                    data: [
                      {
                        id: 123,
                        created_at: '2018-08-20T20:10:03Z',
                        description: 'hello, this is a marker!',
                        position_seconds: 244,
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
            '* The `user_id` field is required.\n* The length of the string in the `description` field is too long.',
        },
        '401': {
          description:
            '* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:manage:broadcast** scope.\n* The access token is not valid.\n* The Client ID specified in the Client-Id header does not match the Client ID specified in the access token.',
        },
        '403': {
          description:
            "* The user in the access token is not authorized to create video markers for the user in the `user_id` field. The user in the access token must own the video or they must be one of the broadcaster's editors.",
        },
        '404': {
          description:
            "* The user in the `user_id` field is not streaming live.\n* The ID in the user\\_id field is not valid.\n* The user hasn't enabled video on demand (VOD).",
        },
      },
      security: [{ twitch_auth: ['channel:manage:broadcast'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateStreamMarkerBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/streams/tags',
    describeRoute({
      summary:
        'Gets the list of stream tags that the broadcaster or Twitch added to their channel.',
      description:
        '**IMPORTANT** Twitch is moving from Twitch-defined tags to channel-defined tags. **IMPORTANT** As of February 28, 2023, this endpoint returns an empty array. On July 13, 2023, it will return a 410 response. If you use this endpoint, please update your code to use [Get Channel Information](https://dev.twitch.tv/docs/api/reference#get-channel-information).\n\nGets the list of stream tags that the broadcaster or Twitch added to their channel.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      tags: ['Tags'],
      externalDocs: {
        description: 'Get Stream Tags',
        url: 'https://dev.twitch.tv/docs/api/reference#get-stream-tags',
      },
      operationId: 'get-stream-tags',
      responses: {
        '200': {
          description: 'Successfully retrieved the list of tags.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetStreamTagsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets the TwitchGaming channel’s tags.\n\n```bash\ncurl -X GET\n'https://api.twitch.tv/helix/streams/tags?broadcaster_id=527115020' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```\n\n```bash\n# Twitch CLI example that gets the TwitchGaming channel's tags.\ntwitch api get /streams/tags -q broadcaster_id=527115020\n```",
                  value: {
                    data: [
                      {
                        tag_id: '6ea6bca4-4712-4ab9-a906-e3336a9d8039',
                        is_auto: true,
                        localization_names: {
                          'bg-bg': 'английски',
                          'cs-cz': 'Angličtina',
                          'da-dk': 'Engelsk',
                          'de-de': 'Englisch',
                          'el-gr': 'Αγγλικά',
                          'en-us': 'English',
                        },
                        localization_descriptions: {
                          'bg-bg': 'За потоци с използване на английски',
                          'cs-cz': 'Pro vysílání obsahující angličtinu.',
                          'da-dk': 'Til streams, hvori der indgår engelsk',
                          'de-de': 'Für Streams auf Englisch.',
                          'el-gr': 'Για μεταδόσεις που περιλαμβάνουν τη χρήση Αγγλικών',
                          'en-us': 'For streams featuring the use of English',
                        },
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
            '* The _broadcaster\\_id_ field is required.\n* The ID in the _broadcaster\\_id_ field is not valid.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify an app access token or user access token.\n* The access token is not valid.\n* The ID in the Client-Id header must match the Client ID in the access token.',
        },
      },
      security: [{ twitch_auth: [] }],
      deprecated: true,
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
