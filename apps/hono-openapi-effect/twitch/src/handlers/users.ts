import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  GetUsersResponseSchema,
  UpdateUserResponseSchema,
  GetUserBlockListResponseSchema,
  GetUserExtensionsResponseSchema,
  GetUserActiveExtensionsResponseSchema,
  UpdateUserExtensionsBodySchema,
  UpdateUserExtensionsResponseSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      summary: 'Gets information about one or more users.',
      description:
        'Gets information about one or more users.  \n  \nYou may look up users using their user ID, login name, or both but the sum total of the number of users you may look up is 100\\. For example, you may specify 50 IDs and 50 names or 100 IDs or names, but you cannot specify 100 IDs and 100 names.  \n  \nIf you don’t specify IDs or login names, the request returns information about the user in the access token if you specify a user access token.  \n  \nTo include the user’s verified email address in the response, you must use a user access token that includes the **user:read:email** scope.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      tags: ['Users'],
      externalDocs: {
        description: 'Get Users',
        url: 'https://dev.twitch.tv/docs/api/reference#get-users',
      },
      operationId: 'get-users',
      responses: {
        '200': {
          description: 'Successfully retrieved the specified users’ information.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUsersResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets information about the specified user.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/users?id=141981764' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        id: '141981764',
                        login: 'twitchdev',
                        display_name: 'TwitchDev',
                        type: '',
                        broadcaster_type: 'partner',
                        description:
                          'Supporting third-party developers building Twitch integrations from chatbots to game integrations.',
                        profile_image_url:
                          'https://static-cdn.jtvnw.net/jtv_user_pictures/8a6381c7-d0c0-4576-b179-38bd5ce1d6af-profile_image-300x300.png',
                        offline_image_url:
                          'https://static-cdn.jtvnw.net/jtv_user_pictures/3f13ab61-ec78-4fe6-8481-8682cb3b0ac2-channel_offline_image-1920x1080.png',
                        view_count: 0,
                        email: 'not-real@email.com',
                        created_at: '2016-12-14T20:32:28Z',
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
            '* The \\*id\\* or \\*login\\* query parameter is required unless the request uses a user access token.\n* The request exceeded the maximum allowed number of \\*id\\* and/or \\*login\\* query parameters.',
        },
        '401': {
          description:
            '* The Authorization header is required and must contain an app access token or user access token.\n* The access token is not valid.\n* The ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          login: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users',
    describeRoute({
      summary: 'Updates the user’s information.',
      description:
        'Updates the specified user’s information. The user ID in the OAuth token identifies the user whose information you want to update.\n\nTo include the user’s verified email address in the response, the user access token must also include the **user:read:email** scope.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:edit** scope.',
      tags: ['Users'],
      externalDocs: {
        description: 'Update User',
        url: 'https://dev.twitch.tv/docs/api/reference#update-user',
      },
      operationId: 'update-user',
      responses: {
        '200': {
          description: "Successfully updated the specified user's information.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateUserResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nUpdates the description of the specified user.\n\n```bash\ncurl  -X PUT 'https://api.twitch.tv/helix/users?description=BaldAngel' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        id: '44322889',
                        login: 'dallas',
                        display_name: 'dallas',
                        type: 'staff',
                        broadcaster_type: 'affiliate',
                        description: 'BaldAngel',
                        profile_image_url:
                          'https://static-cdn.jtvnw.net/jtv_user_pictures/4d1f36cbf1f0072d-profile_image-300x300.png',
                        offline_image_url:
                          'https://static-cdn.jtvnw.net/jtv_user_pictures/dallas-channel_offline_image-2e82c1df2a464df7-1920x1080.jpeg',
                        view_count: 6995,
                        email: 'not-real@email.com',
                        created_at: '2013-06-03T19:12:02.580593Z',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': { description: '* The string in the _description_ query parameter is too long.' },
        '401': {
          description:
            '* The Authorization header is required and must contain a user access token.\n* The user access token must include the **user:edit** scope.\n* The access token is not valid.\n* The ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '429': { description: 'The app exceeded the number of requests that it may make.' },
      },
      security: [{ twitch_auth: ['user:edit'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ description: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/blocks',
    describeRoute({
      summary: 'Gets the list of users that the broadcaster has blocked.',
      description:
        'Gets the list of users that the broadcaster has blocked. [Read More](https://help.twitch.tv/s/article/how-to-manage-harassment-in-chat?language=en%5FUS#BlockWhispersandMessagesfromStrangers)\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:blocked\\_users** scope.',
      tags: ['Users'],
      externalDocs: {
        description: 'Get User Block List',
        url: 'https://dev.twitch.tv/docs/api/reference#get-user-block-list',
      },
      operationId: 'get-user-block-list',
      responses: {
        '200': {
          description: "Successfully retrieved the broadcaster's list of blocked users.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUserBlockListResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets the specified broadcaster’s list of blocked users.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/users/blocks?broadcaster_id=141981764' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz' \\\n```",
                  value: {
                    data: [
                      { user_id: '135093069', user_login: 'bluelava', display_name: 'BlueLava' },
                      { user_id: '27419011', user_login: 'travistyoj', display_name: 'TravistyOJ' },
                    ],
                    pagination: { cursor: 'eyJiIjpudWxsLCJhIjp7Ik9mZnNldCI6NX19' },
                  },
                },
              },
            },
          },
        },
        '400': { description: '* The _broadcaster\\_id_ query parameter is required.' },
        '401': {
          description:
            '* The ID in _broadcaster\\_id_ must match the user ID found in the request’s access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **user:read:blocked\\_users** scope.\n* The access token is not valid.\n* The ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
      },
      security: [{ twitch_auth: ['user:read:blocked_users'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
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
  .put(
    '/users/blocks',
    describeRoute({
      summary:
        'Blocks the specified user from interacting with or having contact with the broadcaster.',
      description:
        'Blocks the specified user from interacting with or having contact with the broadcaster. The user ID in the OAuth token identifies the broadcaster who is blocking the user.\n\nTo learn more about blocking users, see [Block Other Users on Twitch](https://help.twitch.tv/s/article/how-to-manage-harassment-in-chat?language=en%5FUS#BlockWhispersandMessagesfromStrangers).\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:manage:blocked\\_users** scope.',
      tags: ['Users'],
      externalDocs: {
        description: 'Block User',
        url: 'https://dev.twitch.tv/docs/api/reference#block-user',
      },
      operationId: 'block-user',
      responses: {
        '204': {
          description:
            "Successfully blocked the user.\n\n__Examples__\n\n_Request:_\n\nBlocks the specified user.\n\n```bash\ncurl -X PUT 'https://api.twitch.tv/helix/users/blocks?target_user_id=198704263' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz' \\\n```",
        },
        '400': {
          description:
            '* The _target\\_user\\_id_ query parameter is required.\n* The ID in _target\\_user\\_id_ cannot be the same as the user ID in the access token.\n* The value in _source\\_context_ is not valid.\n* The value in _reason_ is not valid.',
        },
        '401': {
          description:
            '* The Authorization header is required and must contain a user access token.\n* The user access token must include the **user:manage:blocked\\_users** scope.\n* The access token is not valid.\n* The ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
      },
      security: [{ twitch_auth: ['user:manage:blocked_users'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_user_id: Schema.String,
          source_context: Schema.optionalKey(Schema.Literals(['chat', 'whisper'])),
          reason: Schema.optionalKey(Schema.Literals(['harassment', 'spam', 'other'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/blocks',
    describeRoute({
      summary: 'Removes the user from the broadcaster’s list of blocked users.',
      description:
        'Removes the user from the broadcaster’s list of blocked users. The user ID in the OAuth token identifies the broadcaster who’s removing the block.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:manage:blocked\\_users** scope.',
      tags: ['Users'],
      externalDocs: {
        description: 'Unblock User',
        url: 'https://dev.twitch.tv/docs/api/reference#unblock-user',
      },
      operationId: 'unblock-user',
      responses: {
        '204': {
          description:
            "Successfully removed the block.\n\n__Examples__\n\n_Request:_\n\nUnblocks the specified user.\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/users/blocks?target_user_id=198704263' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz' \\\n```",
        },
        '400': { description: '* The _target\\_user\\_id_ query parameter is required.' },
        '401': {
          description:
            '* The Authorization header is required and must contain a user access token.\n* The user access token must include the **user:read:blocked\\_users** scope.\n* The access token is not valid.\n* The ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
      },
      security: [{ twitch_auth: ['user:manage:blocked_users'] }],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ target_user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/extensions/list',
    describeRoute({
      summary:
        'Gets a list of all extensions (both active and inactive) that the broadcaster has installed.',
      description:
        'Gets a list of all extensions (both active and inactive) that the broadcaster has installed. The user ID in the access token identifies the broadcaster.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:broadcast** or **user:edit:broadcast** scope. To include inactive extensions, you must include the **user:edit:broadcast** scope.',
      tags: ['Users'],
      externalDocs: {
        description: 'Get User Extensions',
        url: 'https://dev.twitch.tv/docs/api/reference#get-user-extensions',
      },
      operationId: 'get-user-extensions',
      responses: {
        '200': {
          description: "Successfully retrieved the user's installed extensions.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUserExtensionsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets the extensions that the user has installed.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/users/extensions/list' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: [
                      {
                        id: 'wi08ebtatdc7oj83wtl9uxwz807l8b',
                        version: '1.1.8',
                        name: 'Streamlabs Leaderboard',
                        can_activate: true,
                        type: ['panel'],
                      },
                      {
                        id: 'd4uvtfdr04uq6raoenvj7m86gdk16v',
                        version: '2.0.2',
                        name: 'Prime Subscription and Loot Reminder',
                        can_activate: true,
                        type: ['overlay'],
                      },
                      {
                        id: 'rh6jq1q334hqc2rr1qlzqbvwlfl3x0',
                        version: '1.1.0',
                        name: 'TopClip',
                        can_activate: true,
                        type: ['mobile', 'panel'],
                      },
                      {
                        id: 'zfh2irvx2jb4s60f02jq0ajm8vwgka',
                        version: '1.0.19',
                        name: 'Streamlabs',
                        can_activate: true,
                        type: ['mobile', 'overlay'],
                      },
                      {
                        id: 'lqnf3zxk0rv0g7gq92mtmnirjz2cjj',
                        version: '0.0.1',
                        name: 'Dev Experience Test',
                        can_activate: true,
                        type: ['component', 'mobile', 'panel', 'overlay'],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': {
          description:
            '* The Authorization header is required and must contain a user access token.\n* The user access token must include the **user:read:broadcast** scope.\n* The access token is not valid.\n* The ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
      },
      security: [{ twitch_auth: ['user:read:broadcast', 'user:edit:broadcast'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/extensions',
    describeRoute({
      summary:
        'Gets the active extensions that the broadcaster has installed for each configuration.',
      description:
        'Gets the active extensions that the broadcaster has installed for each configuration.\n\nNOTE: To include extensions that you have under development, you must specify a user access token that includes the **user:read:broadcast** or **user:edit:broadcast** scope.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      tags: ['Users'],
      externalDocs: {
        description: 'Get User Active Extensions',
        url: 'https://dev.twitch.tv/docs/api/reference#get-user-active-extensions',
      },
      operationId: 'get-user-active-extensions',
      responses: {
        '200': {
          description: "Successfully retrieved the user's active extensions.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUserActiveExtensionsResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets the user’s active extensions. The API gets the user from the access token.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/users/extensions' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: {
                      panel: {
                        '1': {
                          active: true,
                          id: 'rh6jq1q334hqc2rr1qlzqbvwlfl3x0',
                          version: '1.1.0',
                          name: 'TopClip',
                        },
                        '2': {
                          active: true,
                          id: 'wi08ebtatdc7oj83wtl9uxwz807l8b',
                          version: '1.1.8',
                          name: 'Streamlabs Leaderboard',
                        },
                        '3': {
                          active: true,
                          id: 'naty2zwfp7vecaivuve8ef1hohh6bo',
                          version: '1.0.9',
                          name: 'Streamlabs Stream Schedule & Countdown',
                        },
                      },
                      overlay: {
                        '1': {
                          active: true,
                          id: 'zfh2irvx2jb4s60f02jq0ajm8vwgka',
                          version: '1.0.19',
                          name: 'Streamlabs',
                        },
                      },
                      component: {
                        '1': {
                          active: true,
                          id: 'lqnf3zxk0rv0g7gq92mtmnirjz2cjj',
                          version: '0.0.1',
                          name: 'Dev Experience Test',
                          x: 0,
                          y: 0,
                        },
                        '2': { active: false },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _user\\_id_ query parameter is required if you specify an app access token.',
        },
        '401': {
          description:
            '* The Authorization header is required and must contain an app access token or user access token.\n* The access token is not valid.\n* The ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/extensions',
    describeRoute({
      summary: 'Updates an installed extension’s information.',
      description:
        'Updates an installed extension’s information. You can update the extension’s activation state, ID, and version number. The user ID in the access token identifies the broadcaster whose extensions you’re updating.\n\nNOTE: If you try to activate an extension under multiple extension types, the last write wins (and there is no guarantee of write order).\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:edit:broadcast** scope.',
      tags: ['Users'],
      externalDocs: {
        description: 'Update User Extensions',
        url: 'https://dev.twitch.tv/docs/api/reference#update-user-extensions',
      },
      operationId: 'update-user-extensions',
      responses: {
        '200': {
          description: 'Successfully updated the active extensions.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateUserExtensionsResponseSchema)),
              examples: {
                Example: {
                  description:
                    '_Request:_\n\nUpdates the the user’s installed extensions.\n\n```bash\ncurl -X PUT \'https://api.twitch.tv/helix/users/extensions\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H "Content-Type: application/json" \\\n-d \'{\n  "data": {\n    "panel": {\n      "1": {\n        "active": true,\n        "id": "rh6jq1q334hqc2rr1qlzqbvwlfl3x0",\n        "version": "1.1.0"\n      },\n      "2": {\n        "active": true,\n        "id": "wi08ebtatdc7oj83wtl9uxwz807l8b",\n        "version": "1.1.8"\n      },\n      "3": {\n        "active": true,\n        "id": "naty2zwfp7vecaivuve8ef1hohh6bo",\n        "version": "1.0.9"\n      }\n    },\n    "overlay": {\n      "1": {\n        "active": true,\n        "id": "zfh2irvx2jb4s60f02jq0ajm8vwgka",\n        "version": "1.0.19"\n      }\n    },\n    "component": {\n      "1": {\n        "active": true,\n        "id": "lqnf3zxk0rv0g7gq92mtmnirjz2cjj",\n        "version": "0.0.1",\n        "x": 0,\n        "y": 0\n      },\n      "2": {\n        "active": false\n      }\n    }\n  }\n}\'\n```',
                  value: {
                    data: {
                      panel: {
                        '1': {
                          active: true,
                          id: 'rh6jq1q334hqc2rr1qlzqbvwlfl3x0',
                          version: '1.1.0',
                          name: 'TopClip',
                        },
                        '2': {
                          active: true,
                          id: 'wi08ebtatdc7oj83wtl9uxwz807l8b',
                          version: '1.1.8',
                          name: 'Streamlabs Leaderboard',
                        },
                        '3': {
                          active: true,
                          id: 'naty2zwfp7vecaivuve8ef1hohh6bo',
                          version: '1.0.9',
                          name: 'Streamlabs Stream Schedule & Countdown',
                        },
                      },
                      overlay: {
                        '1': {
                          active: true,
                          id: 'zfh2irvx2jb4s60f02jq0ajm8vwgka',
                          version: '1.0.19',
                          name: 'Streamlabs',
                        },
                      },
                      component: {
                        '1': {
                          active: true,
                          id: 'lqnf3zxk0rv0g7gq92mtmnirjz2cjj',
                          version: '0.0.1',
                          name: 'Dev Experience Test',
                          x: 0,
                          y: 0,
                        },
                        '2': { active: false },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': { description: '* The JSON payload is malformed.' },
        '401': {
          description:
            '* The Authorization header is required and must contain a user access token.\n* The user access token must include the **user:edit:broadcast** scope.\n* The access token is not valid.\n* The ID specified in the Client-Id header does not match the client ID specified in the access token.',
        },
        '404': {
          description: '* An extension with the specified `id` and `version` values was not found.',
        },
      },
      security: [{ twitch_auth: ['user:edit:broadcast'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(UpdateUserExtensionsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
