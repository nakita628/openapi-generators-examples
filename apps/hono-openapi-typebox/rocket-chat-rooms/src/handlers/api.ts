import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AttachmentSchema,
  SubscriptionSchema,
  XmppFederationSchema,
  TrueSuccessResponse,
  AuthorizationErrorResponse,
  ForbiddenErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const apiHandler = new Hono()
  .post(
    '/api/v1/channels.create',
    describeRoute({
      tags: ['Channels'],
      summary: 'Create Channel',
      description:
        'Create a public channel. Optionally, include specified users. The channel creator is included as a member by default. Permission required: `create-c`.\nChannel naming has restraints following the regex filter `[0-9a-zA-Z-_.]+` by default. See <a href="https://docs.rocket.chat/docs/general#utf8" target="_blank">UTF8 Settings</a> to modify regex filter for channel names. Channel names must not allow for any whitespaces.\n\n### Changelog\n\n| Version | Description               |\n| ------- | ------------------------- |\n| 6.4.1   | Added `excludeSelf` param |\n| 0.13.0  | Added                     |',
      operationId: 'post-api-v1-channels.create',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    channel: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        fname: Type.Optional(Type.String()),
                        _updatedAt: Type.Optional(Type.String()),
                        customFields: Type.Optional(Type.Object({})),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        msgs: Type.Optional(Type.Integer()),
                        usersCount: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                            name: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        default: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    channel: {
                      _id: 'ByehQjC44FwMeiLbX',
                      name: 'channelname',
                      t: 'c',
                      usernames: ['example'],
                      msgs: 0,
                      u: { _id: 'aobEdbYhXfu5hkeqG', username: 'example' },
                      ts: '2016-05-30T13:42:25.304Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'The name of the channel.' }),
          members: Type.Optional(
            Type.Array(Type.String(), {
              description: 'An array of the users to be added to the channel when it is created.',
            }),
          ),
          readOnly: Type.Optional(
            Type.Boolean({
              description: 'Set if the channel is read only or not. It is `false` by default.',
            }),
          ),
          excludeSelf: Type.Optional(
            Type.Boolean({
              description:
                'If set to true, the user calling the endpoint is not automatically added as a member of the channel. The default `value` is false.',
            }),
          ),
          customFields: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  "If you have defined custom fields for your workspace, you can provide them in this object parameter. For details, see the <a href='https://docs.rocket.chat/docs/custom-fields' target='_blank'>Custom Fields</a> document.",
              },
            ),
          ),
          extraData: Type.Optional(
            Type.Object(
              {
                broadcast: Type.Optional(
                  Type.Boolean({ description: 'Whether the channel should be a broadcast room.' }),
                ),
                encrypted: Type.Optional(
                  Type.Boolean({ description: 'Whether the channel should be encrypted.' }),
                ),
                teamId: Type.Optional(
                  Type.String({
                    description:
                      'An existing team ID to associate with this channel. Requires the `create-team-channel` permission.',
                  }),
                ),
                topic: Type.Optional(Type.String({ description: 'The topic of the channel.' })),
                federated: Type.Optional(
                  Type.Boolean({
                    description: 'Whether the channel should be federated (Matrix federation).',
                  }),
                ),
              },
              {
                additionalProperties: false,
                description:
                  "Additional channel settings applied at creation.\nFor more information, see <a href='https://docs.rocket.chat/use-rocket.chat/user-guides/rooms/channels#channel-privacy-and-encryption' target='_blank'>Channels</a>.",
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.addAll',
    describeRoute({
      tags: ['Channels'],
      summary: 'Add all Users to a Channel',
      description:
        "Adds all users in the workspace to a public room. Permission required: `add-all-to-room`.\nThe maximum number of users you can add at once depends on your workspace's REST API settings. To access this setting, go to **Manage** > **Workspace** > **Settings** > **General** > **REST API** > **User Limit for Adding All Users to Channel**.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n|0.55.0   | Added `activeUsersOnly` param |\n|0.48.0   | Renamed to `channels.addAll` from `channel.addAll`|",
      operationId: 'post-api-v1-channels.addAll',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    channel: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        fname: Type.Optional(Type.String()),
                        customFields: Type.Optional(Type.Object({})),
                        topic: Type.Optional(Type.String()),
                        broadcast: Type.Optional(Type.Boolean()),
                        encrypted: Type.Optional(Type.Boolean()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        msgs: Type.Optional(Type.Integer()),
                        usersCount: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        default: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                        lastMessage: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            rid: Type.Optional(Type.String()),
                            msg: Type.Optional(Type.String()),
                            ts: Type.Optional(Type.String()),
                            u: Type.Optional(
                              Type.Object({
                                _id: Type.Optional(Type.String()),
                                username: Type.Optional(Type.String()),
                                name: Type.Optional(Type.String()),
                              }),
                            ),
                            _updatedAt: Type.Optional(Type.String()),
                            urls: Type.Optional(Type.Array(Type.Object({}))),
                            mentions: Type.Optional(Type.Array(Type.Object({}))),
                            channels: Type.Optional(Type.Array(Type.Object({}))),
                            md: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  type: Type.Optional(Type.String()),
                                  value: Type.Optional(
                                    Type.Array(
                                      Type.Object({
                                        type: Type.Optional(Type.String()),
                                        value: Type.Optional(Type.String()),
                                      }),
                                    ),
                                  ),
                                }),
                              ),
                            ),
                          }),
                        ),
                        lm: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    channel: {
                      _id: 'ByehQjC44FwMeiLbX',
                      name: 'channelname',
                      t: 'c',
                      usernames: ['example', 'rocket.cat'],
                      msgs: 0,
                      u: { _id: 'aobEdbYhXfu5hkeqG', username: 'example' },
                      ts: '2016-05-30T13:42:25.304Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ description: "The channel's ID." }),
          activeUsersOnly: Type.Optional(
            Type.Boolean({ description: 'Add only active users. It is `false` by default.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.addLeader',
    describeRoute({
      tags: ['Channels'],
      summary: 'Add Channel Leader',
      description:
        "Assign the role of `leader` to a channel member. See <a href='https://docs.rocket.chat/docs/room-roles' target='_blank'>Room Roles</a> for details about the roles.\n\nPermission required: `set-leader`\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.75.0   | Added                    |",
      operationId: 'post-api-v1-channels.addLeader',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'User is a leader': {
                  value: {
                    success: false,
                    error: 'User is already a leader [error-user-already-leader]',
                    errorType: 'error-user-already-leader',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ description: 'The channel ID.' }),
          userId: Type.String({ description: 'The ID of the user to be made leader.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.addModerator',
    describeRoute({
      tags: ['Channels'],
      summary: 'Add Channel Moderator',
      description:
        "Assign the `moderator` role to a channel member. See <a href='https://docs.rocket.chat/docs/room-roles' target='_blank'>Room Roles</a> for details about the roles.\n\nPermission required: `set-moderator`\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.49.4  | Added                     |",
      operationId: 'post-api-v1-channels.addModerator',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'User is already a moderator': {
                  value: {
                    success: false,
                    error: 'User is already a moderator [error-user-already-moderator]',
                    errorType: 'error-user-already-moderator',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ description: 'The channel ID.' }),
          userId: Type.String({
            description: 'The user ID that you want to set as the moderator.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.addOwner',
    describeRoute({
      tags: ['Channels'],
      summary: 'Add Channel Owner',
      description:
        "Assign the `owner` role to a channel member. See <a href='https://docs.rocket.chat/docs/room-roles' target='_blank'>Room Roles</a> for details about the roles.\n\nPermission required:  `set-owner`\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.49.4   | Added                    |",
      operationId: 'post-api-v1-channels.addOwner',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                    details: Type.Optional(Type.Object({ method: Type.Optional(Type.String()) })),
                  }),
                ),
              ),
              examples: {
                'User is alrready an owner': {
                  value: {
                    success: false,
                    error: 'User is already an owner [error-user-already-owner]',
                    errorType: 'error-user-already-owner',
                    details: { method: 'addRoomOwner' },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ description: 'The channel ID.' }),
          userId: Type.String({
            description: 'The user ID that you want to set as the channel owner.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.anonymousread',
    describeRoute({
      tags: ['Channels'],
      summary: 'Read Channel Messages Anonymously',
      description:
        'Fetch the messages in a public channel to an anonymous user. You must enable `Accounts_AllowAnonymousRead` <a href="https://docs.rocket.chat/docs/accounts" target="_blank">setting</a> in the workspace.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 1.2.0   | Added                     |',
      operationId: 'get-api-v1-channels.anonymousread',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    messages: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          t: Type.Optional(Type.String()),
                          msg: Type.Optional(Type.String()),
                          groupable: Type.Optional(Type.Boolean()),
                          blocks: Type.Optional(
                            Type.Array(
                              Type.Object({
                                type: Type.Optional(Type.String()),
                                blockId: Type.Optional(Type.String()),
                                callId: Type.Optional(Type.String()),
                                appId: Type.Optional(Type.String()),
                              }),
                            ),
                          ),
                          ts: Type.Optional(Type.String()),
                          u: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                              name: Type.Optional(Type.String()),
                            }),
                          ),
                          rid: Type.Optional(Type.String()),
                          _updatedAt: Type.Optional(Type.String()),
                          urls: Type.Optional(Type.Array(Type.Object({}))),
                          mentions: Type.Optional(Type.Array(Type.Object({}))),
                          channels: Type.Optional(Type.Array(Type.Object({}))),
                          md: Type.Optional(
                            Type.Array(
                              Type.Object({
                                type: Type.Optional(Type.String()),
                                value: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      type: Type.Optional(Type.String()),
                                      value: Type.Optional(Type.String()),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                          ),
                          attachments: Type.Optional(Type.Array(AttachmentSchema)),
                        }),
                      ),
                    ),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    messages: [
                      {
                        _id: 'xadufzmxzYQp4H9py',
                        alias: 'test',
                        msg: 'Example message',
                        attachments: [],
                        parseUrls: true,
                        bot: { i: 'MnQyfhWt5LqZotyfc' },
                        groupable: false,
                        ts: '2018-10-05T01:10:47.524Z',
                        u: { _id: 'rocket.cat', username: 'rocket.cat', name: 'Rocket.Cat' },
                        rid: 'GENERAL',
                        _updatedAt: '2018-10-05T13:42:51.163Z',
                        reactions: { ':grin:': { usernames: ['marco.zoo'] } },
                        mentions: [],
                        channels: [],
                        starred: { _id: 'KPkEYwKKBKZnEEPpt' },
                      },
                      {
                        _id: 'id-1538701845987',
                        rid: 'GENERAL',
                        msg: 'This message was edited via API',
                        alias: 'Gruggy',
                        emoji: ':smirk:',
                        avatar: 'http://res.guggy.com/logo_128.png',
                        attachments: [
                          {
                            collapsed: false,
                            color: '#ff0000',
                            text: 'Yay for gruggy!',
                            ts: '2016-12-09T16:53:06.761Z',
                            message_link: 'https://google.com',
                            thumb_url: 'http://res.guggy.com/logo_128.png',
                            author_name: 'Bradley Hilton',
                            author_link: 'https://rocket.chat/',
                            author_icon: 'https://avatars.githubusercontent.com/u/850391?v=3',
                            title: 'Attachment Example',
                            title_link: 'https://youtube.com',
                            title_link_download: true,
                            image_url: 'http://res.guggy.com/logo_128.png',
                            audio_url: 'http://www.w3schools.com/tags/horse.mp3',
                            video_url: 'http://www.w3schools.com/tags/movie.mp4',
                            fields: [
                              {
                                short: true,
                                title: 'Test',
                                value: 'Testing out something or other',
                              },
                              {
                                short: true,
                                title: 'Another Test',
                                value:
                                  '<a href="https://google.com" target="_blank">Link</a> something and this and that.',
                              },
                            ],
                          },
                        ],
                        ts: '2018-10-05T01:10:45.994Z',
                        u: {
                          _id: 'rocketchat.internal.admin.test',
                          username: 'rocketchat.internal.admin.test',
                          name: 'RocketChat Internal Admin Test',
                        },
                        _updatedAt: '2018-10-05T01:10:47.064Z',
                        editedBy: {
                          _id: 'rocketchat.internal.admin.test',
                          username: 'rocketchat.internal.admin.test',
                        },
                        editedAt: '2018-10-05T01:10:46.384Z',
                        reactions: {
                          ':smile:': { usernames: ['rocketchat.internal.admin.test'] },
                          ':squid:': { usernames: ['rocketchat.internal.admin.test'] },
                          ':bee:': { usernames: ['rocketchat.internal.admin.test'] },
                          ':ant:': { usernames: ['rocketchat.internal.admin.test'] },
                        },
                        mentions: [],
                        channels: [],
                        urls: [],
                      },
                    ],
                    count: 2,
                    offset: 0,
                    total: 2,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The required "roomId" or "roomName" param provided does not match any channel [error-room-not-found]',
                    errorType: 'error-room-not-found',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(Type.String()),
          roomName: Type.Optional(Type.String()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Any()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.archive',
    describeRoute({
      tags: ['Channels'],
      summary: 'Archive Channel',
      description:
        'Archive a channel. Permission required: `archive-room`\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.48.0  | Added                    |',
      operationId: 'post-api-v1-channels.archive',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Channel is already archived': {
                  value: {
                    success: false,
                    error: 'The channel, add-room-websocket, is archived [error-room-archived]',
                    errorType: 'error-room-archived',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ description: 'The channel ID that you want to archive.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.close',
    describeRoute({
      tags: ['Channels'],
      summary: 'Close Channel',
      description:
        "Remove a channel from the user's list of channels in the workspace sidebar. You can access it again from the **Directory**.\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.48.0  | Added                     |",
      operationId: 'post-api-v1-channels.close',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Channel is already closed': {
                  value: {
                    success: false,
                    error: 'The channel, dlp, is already closed to the sender',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description: 'The channel ID that you want to close from your list.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.counters',
    describeRoute({
      tags: ['Channels'],
      summary: 'Get Channel Counters',
      description:
        'Gets channel counter for the authenticated user.\n\nPermission required: `view-room-administration`\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.65.0  | Added                     |',
      operationId: 'get-api-v1-channels.counters',
      responses: {
        '200': {
          description:
            'OK\n\n**Note** \n- `joined` boolean flag whether the user has joined the room or not.\n- `members` is the count of current room members.\n- `unreads` is the count of unread messages for the specified user (for the calling user or the provided user ID).\n- `unreadsFrom` is the start date-time of unread interval for the specified user.\n- `msgs` is the count of messages in the room.\n- `latest` is the end date-time of unread interval for the specified user (or date-time of last posted message).\n- `userMentions` is the count of user mentions in messages.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    joined: Type.Optional(Type.Boolean()),
                    members: Type.Optional(Type.Integer()),
                    unreads: Type.Optional(Type.Integer()),
                    unreadsFrom: Type.Optional(Type.String()),
                    msgs: Type.Optional(Type.Integer()),
                    latest: Type.Optional(Type.String()),
                    userMentions: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    joined: true,
                    members: 23,
                    unreads: 2,
                    unreadsFrom: '2023-09-12T16:33:11.644Z',
                    msgs: 7345,
                    latest: '2023-09-25T22:50:07.979Z',
                    userMentions: 0,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(Type.String()),
          roomName: Type.Optional(Type.String()),
          userId: Type.Optional(Type.String({ examples: ['RtycPC29hqLJfT9xj'] })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.delete',
    describeRoute({
      tags: ['Channels'],
      summary: 'Delete Channel',
      description:
        'Delete a channel. Any of the permssions are required:\n* `delete-c`: Delete a public channel.\n* `delete-team-channel`: Delete a channel part of a team. You also need the `delete-c` permission.\n\n### Changelog\n\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.71.0  | Removed `channel` property|\n| 0.49.0  | Added                     |',
      operationId: 'post-api-v1-channels.delete',
      responses: { '200': TrueSuccessResponse, '401': AuthorizationErrorResponse },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(
            Type.String({
              description:
                'Enter the room ID. This parameter is required if no `roomName` is provided.',
              examples: ['ByehQjC44FwMeiLbX'],
            }),
          ),
          roomName: Type.Optional(
            Type.String({
              description:
                'Enter the room name. This parameter is required if no `roomId` is provided.',
              examples: ['general'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.files',
    describeRoute({
      tags: ['Channels'],
      summary: 'Get Channel Files',
      description:
        'Retrieves all the media files from a channel.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 0.64.0 | Change userId to user object in response                    |\n| 0.59.0  | Added                  |',
      operationId: 'get-api-v1-channels.files',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    files: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          size: Type.Optional(Type.Integer()),
                          type: Type.Optional(Type.String()),
                          rid: Type.Optional(Type.String()),
                          userId: Type.Optional(Type.String()),
                          store: Type.Optional(Type.String()),
                          _updatedAt: Type.Optional(Type.String()),
                          identify: Type.Optional(
                            Type.Object({
                              format: Type.Optional(Type.String()),
                              size: Type.Optional(
                                Type.Object({
                                  width: Type.Optional(Type.Integer()),
                                  height: Type.Optional(Type.Integer()),
                                }),
                              ),
                            }),
                          ),
                          complete: Type.Optional(Type.Boolean()),
                          etag: Type.Optional(Type.String()),
                          path: Type.Optional(Type.String()),
                          progress: Type.Optional(Type.Integer()),
                          token: Type.Optional(Type.String()),
                          uploadedAt: Type.Optional(Type.String()),
                          uploading: Type.Optional(Type.Boolean()),
                          url: Type.Optional(Type.String()),
                          typeGroup: Type.Optional(Type.String()),
                          user: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                              name: Type.Optional(Type.String()),
                            }),
                          ),
                        }),
                      ),
                    ),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    files: [
                      {
                        _id: '651227bea2f73c7460e18c63',
                        name: 'Screenshot (317).png',
                        size: 288727,
                        type: 'image/png',
                        rid: 'siyr2oWQJBjQjhLwr',
                        userId: 'rbAXPnMktTFbNpwtJ',
                        store: 'GridFS:Uploads',
                        _updatedAt: '2023-09-26T00:37:19.598Z',
                        identify: { format: 'png', size: { width: 1920, height: 1080 } },
                        complete: true,
                        etag: '2Q2D8hSxCdhQLzcpx',
                        path: '/file-upload/651227bea2f73c7460e18c63/Screenshot%20(317).png',
                        progress: 1,
                        token: 'da2aCAf88a',
                        uploadedAt: '2023-09-26T00:37:18.168Z',
                        uploading: false,
                        url: 'http://localhost:3000/file-upload/651227bea2f73c7460e18c63/Screenshot%20(317).png',
                        typeGroup: 'image',
                        user: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie', name: 'test test' },
                      },
                      {
                        _id: '64b589e6aa5ad4273bfc4db6',
                        name: 'eicar.zip',
                        size: 266,
                        type: 'application/x-zip-compressed',
                        rid: 'siyr2oWQJBjQjhLwr',
                        userId: 'rbAXPnMktTFbNpwtJ',
                        store: 'GridFS:Uploads',
                        _updatedAt: '2023-07-17T18:35:18.242Z',
                        complete: true,
                        etag: 'JYaAzzFQSnxYQ7rWW',
                        path: '/file-upload/64b589e6aa5ad4273bfc4db6/eicar.zip',
                        progress: 1,
                        token: '7a1A38Cb5a',
                        uploadedAt: '2023-07-17T18:35:18.216Z',
                        uploading: false,
                        url: 'http://localhost:3000/file-upload/64b589e6aa5ad4273bfc4db6/eicar.zip',
                        typeGroup: 'application',
                        user: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie', name: 'test test' },
                      },
                    ],
                    count: 2,
                    offset: 0,
                    total: 2,
                    success: true,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(Type.String()),
          roomName: Type.Optional(Type.String()),
          sort: Type.Optional(Type.Any()),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          typeGroup: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.history',
    describeRoute({
      tags: ['Channels'],
      summary: 'Get Channel History',
      description:
        'Retrieves the history of a channel. You must be a member of the channel or have the `preview-c-room` permission.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.75.0 | Added offset property      |\n| 0.47.0  | Added                     |',
      operationId: 'get-api-v1-channels.history',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    files: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          size: Type.Optional(Type.Integer()),
                          type: Type.Optional(Type.String()),
                          rid: Type.Optional(Type.String()),
                          userId: Type.Optional(Type.String()),
                          store: Type.Optional(Type.String()),
                          _updatedAt: Type.Optional(Type.String()),
                          identify: Type.Optional(
                            Type.Object({
                              format: Type.Optional(Type.String()),
                              size: Type.Optional(
                                Type.Object({
                                  width: Type.Optional(Type.Integer()),
                                  height: Type.Optional(Type.Integer()),
                                }),
                              ),
                            }),
                          ),
                          complete: Type.Optional(Type.Boolean()),
                          etag: Type.Optional(Type.String()),
                          path: Type.Optional(Type.String()),
                          progress: Type.Optional(Type.Integer()),
                          token: Type.Optional(Type.String()),
                          uploadedAt: Type.Optional(Type.String()),
                          uploading: Type.Optional(Type.Boolean()),
                          url: Type.Optional(Type.String()),
                          typeGroup: Type.Optional(Type.String()),
                          user: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                              name: Type.Optional(Type.String()),
                            }),
                          ),
                        }),
                      ),
                    ),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    messages: [
                      {
                        _id: 'AkzpHAvZpdnuchw2a',
                        rid: 'ByehQjC44FwMeiLbX',
                        msg: 'hi',
                        ts: '2016-12-09T12:50:51.555Z',
                        u: { _id: 'y65tAmHs93aDChMWu', username: 'testing' },
                        _updatedAt: '2016-12-09T12:50:51.562Z',
                      },
                      {
                        _id: 'vkLMxcctR4MuTxreF',
                        t: 'uj',
                        rid: 'ByehQjC44FwMeiLbX',
                        ts: '2016-12-08T15:41:37.730Z',
                        msg: 'testing2',
                        u: { _id: 'bRtgdhzM6PD9F8pSx', username: 'testing2' },
                        groupable: false,
                        _updatedAt: '2016-12-08T16:03:25.235Z',
                      },
                      {
                        _id: 'bfRW658nEyEBg75rc',
                        t: 'uj',
                        rid: 'ByehQjC44FwMeiLbX',
                        ts: '2016-12-07T15:47:49.099Z',
                        msg: 'testing',
                        u: { _id: 'nSYqWzZ4GsKTX4dyK', username: 'testing1' },
                        groupable: false,
                        _updatedAt: '2016-12-07T15:47:49.099Z',
                      },
                      {
                        _id: 'pbuFiGadhRZTKouhB',
                        t: 'uj',
                        rid: 'ByehQjC44FwMeiLbX',
                        ts: '2016-12-06T17:57:38.635Z',
                        msg: 'testing',
                        u: { _id: 'y65tAmHs93aDChMWu', username: 'testing' },
                        groupable: false,
                        _updatedAt: '2016-12-06T17:57:38.635Z',
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(Type.String()),
          roomName: Type.Optional(Type.String()),
          sort: Type.Optional(Type.Any()),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          latest: Type.Optional(Type.String()),
          oldest: Type.Optional(Type.String()),
          inclusive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          showThreadMessages: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          unreads: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.info',
    describeRoute({
      tags: ['Channels'],
      summary: 'Get Channel Information',
      description:
        'Retrieves the information about the channel. This does not include archived channels. You must be a member of the channel.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.48.0  | Added                  |',
      operationId: 'get-api-v1-channels.info',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    channel: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        fname: Type.Optional(Type.String()),
                        customFields: Type.Optional(Type.Object({})),
                        topic: Type.Optional(Type.String()),
                        broadcast: Type.Optional(Type.Boolean()),
                        encrypted: Type.Optional(Type.Boolean()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        msgs: Type.Optional(Type.Integer()),
                        usersCount: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        default: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                        lastMessage: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            rid: Type.Optional(Type.String()),
                            msg: Type.Optional(Type.String()),
                            ts: Type.Optional(Type.String()),
                            u: Type.Optional(
                              Type.Object({
                                _id: Type.Optional(Type.String()),
                                username: Type.Optional(Type.String()),
                                name: Type.Optional(Type.String()),
                              }),
                            ),
                            _updatedAt: Type.Optional(Type.String()),
                            urls: Type.Optional(Type.Array(Type.Object({}))),
                            mentions: Type.Optional(Type.Array(Type.Object({}))),
                            channels: Type.Optional(Type.Array(Type.Object({}))),
                            md: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  type: Type.Optional(Type.String()),
                                  value: Type.Optional(
                                    Type.Array(
                                      Type.Object({
                                        type: Type.Optional(Type.String()),
                                        value: Type.Optional(Type.String()),
                                      }),
                                    ),
                                  ),
                                }),
                              ),
                            ),
                          }),
                        ),
                        lm: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    channel: {
                      _id: 'ByehQjC44FwMeiLbX',
                      name: 'testing',
                      fname: 'testing',
                      t: 'c',
                      msgs: 0,
                      usersCount: 2,
                      u: { _id: 'HKKPmF8rZh45GMHWH', username: 'marcos.defendi' },
                      customFields: {},
                      broadcast: false,
                      encrypted: false,
                      ts: '2020-05-21T13:14:07.070Z',
                      ro: false,
                      default: false,
                      sysMes: true,
                      _updatedAt: '2020-05-21T13:14:07.096Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(Type.String()),
          roomName: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.invite',
    describeRoute({
      tags: ['Channels'],
      summary: 'Add Users to Channel',
      description:
        'Add a user or bulk users to a channel.\n\nFor a user to invite other users, they must match at least one of the following premises:\n- The user is a member of the channel and has the `add-user-to-joined-room` (Add user to any joined channel) permission.\n- The user has the `add-user-to-any-c-room` (Add user to any public channel) permission.\n\nYou can identify the channel by `roomId` or `roomName`, and the users either by ID (`userId`, `userIds`) or by username (`username`, `user`, `usernames`). You cannot mix IDs and usernames in the same request.\n\nUsers that do not exist are skipped and the valid users are invited. If none of the users you provide exist, the request fails with `invalid-user-invite-list`. Users who are already members of the channel are ignored, and the request still succeeds.\n\n### Changelog\n\n| Version | Description               |\n| ------- | ------------------------- |\n| 9.0.0   | Added the `userIds` and `usernames` parameters to invite multiple users in one request. |\n| 0.48.0  | Added                  |',
      operationId: 'post-api-v1-channels.invite',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    channel: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        fname: Type.Optional(Type.String()),
                        customFields: Type.Optional(Type.Object({})),
                        description: Type.Optional(Type.String()),
                        broadcast: Type.Optional(Type.Boolean()),
                        encrypted: Type.Optional(Type.Boolean()),
                        federated: Type.Optional(Type.Boolean()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        msgs: Type.Optional(Type.Integer()),
                        usersCount: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        default: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                        lm: Type.Optional(Type.String()),
                        lastMessage: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            t: Type.Optional(Type.String()),
                            msg: Type.Optional(Type.String()),
                            groupable: Type.Optional(Type.Boolean()),
                            blocks: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  type: Type.Optional(Type.String()),
                                  blockId: Type.Optional(Type.String()),
                                  callId: Type.Optional(Type.String()),
                                  appId: Type.Optional(Type.String()),
                                }),
                              ),
                            ),
                            ts: Type.Optional(Type.String()),
                            u: Type.Optional(
                              Type.Object({
                                _id: Type.Optional(Type.String()),
                                username: Type.Optional(Type.String()),
                                name: Type.Optional(Type.String()),
                              }),
                            ),
                            rid: Type.Optional(Type.String()),
                            _updatedAt: Type.Optional(Type.String()),
                            urls: Type.Optional(Type.Array(Type.Object({}))),
                            mentions: Type.Optional(Type.Array(Type.Object({}))),
                            channels: Type.Optional(Type.Array(Type.Object({}))),
                          }),
                        ),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'Add bulk users': {
                  value: {
                    channel: {
                      _id: 'nSYqWzZ4GsKTX4dyK',
                      fname: 'testing',
                      _updatedAt: '2026-11-02T20:32:22.790Z',
                      name: 'testing',
                      t: 'c',
                      msgs: 2,
                      usersCount: 3,
                      u: { _id: 'uXquEbv7EkGHfBLa3', username: 'admin', name: 'Admin' },
                      ts: '2026-11-02T20:32:22.614Z',
                      ro: false,
                      default: false,
                      sysMes: true,
                    },
                    success: true,
                  },
                },
                'Add a user': {
                  value: {
                    channel: {
                      _id: 'nSYqWzZ4GsKTX4dyK',
                      fname: 'testing',
                      _updatedAt: '2026-11-02T20:32:22.790Z',
                      name: 'testing',
                      t: 'c',
                      msgs: 1,
                      usersCount: 2,
                      u: { _id: 'uXquEbv7EkGHfBLa3', username: 'admin', name: 'Admin' },
                      ts: '2026-11-02T20:32:22.614Z',
                      ro: false,
                      default: false,
                      sysMes: true,
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                    details: Type.Optional(Type.Object({ method: Type.Optional(Type.String()) })),
                  }),
                ),
              ),
              examples: {
                'IDs and Usernames Combined': {
                  value: {
                    success: false,
                    errorType: 'error-invalid-params',
                    error: 'must NOT be valid',
                  },
                },
                'User parameter required': {
                  value: {
                    success: false,
                    error:
                      'Please provide "userId" or "username" or "userIds" or "usernames" as param [error-users-params-not-provided]',
                    errorType: 'error-users-params-not-provided',
                  },
                },
                'Not allowed': {
                  value: {
                    success: false,
                    error: 'Not allowed [error-not-allowed]',
                    errorType: 'error-not-allowed',
                    details: { method: 'addUsersToRoom' },
                  },
                },
                'No users to invite': {
                  value: {
                    success: false,
                    error: 'invalid-user-invite-list',
                    errorType: 'Cannot invite if no users are provided',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(
            Type.String({
              description:
                "The channel's ID. This parameter is required if no `roomName` is provided.",
              examples: ['nSYqWzZ4GsKTX4dyK'],
            }),
          ),
          roomName: Type.Optional(
            Type.String({
              description:
                "The channel's name. This parameter is required if no `roomId` is provided.",
              examples: ['general'],
            }),
          ),
          userId: Type.Optional(
            Type.String({
              description:
                'The ID of the user to invite. Cannot be combined with `username`, `user`, or `usernames`.',
              examples: ['ByehQjC44FwMeiLbX'],
            }),
          ),
          userIds: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of IDs of the users to invite. Cannot be combined with `username`, `user`, or `usernames`.',
              examples: [['ByehQjC44FwMeiLbX', 'Wq3kLm8TzR2vNpX5d']],
            }),
          ),
          username: Type.Optional(
            Type.String({
              description:
                'The username of the user to invite. Cannot be combined with `userId` or `userIds`.',
              examples: ['john.doe'],
            }),
          ),
          user: Type.Optional(
            Type.String({
              description:
                'The username of the user to invite. Alternative to `username`. Cannot be combined with `userId` or `userIds`.',
              examples: ['john.doe'],
            }),
          ),
          usernames: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of usernames of the users to invite. Cannot be combined with `userId` or `userIds`.',
              examples: [['john.doe', 'jane.doe']],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.join',
    describeRoute({
      tags: ['Channels'],
      summary: 'Join a Channel',
      description:
        'Join a public channel.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.49.0  | Added                  |',
      operationId: 'post-api-v1-channels.join',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    channel: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        fname: Type.Optional(Type.String()),
                        customFields: Type.Optional(Type.Object({})),
                        topic: Type.Optional(Type.String()),
                        broadcast: Type.Optional(Type.Boolean()),
                        encrypted: Type.Optional(Type.Boolean()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        msgs: Type.Optional(Type.Integer()),
                        usersCount: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        default: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                        lastMessage: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            rid: Type.Optional(Type.String()),
                            msg: Type.Optional(Type.String()),
                            ts: Type.Optional(Type.String()),
                            u: Type.Optional(
                              Type.Object({
                                _id: Type.Optional(Type.String()),
                                username: Type.Optional(Type.String()),
                                name: Type.Optional(Type.String()),
                              }),
                            ),
                            _updatedAt: Type.Optional(Type.String()),
                            urls: Type.Optional(Type.Array(Type.Object({}))),
                            mentions: Type.Optional(Type.Array(Type.Object({}))),
                            channels: Type.Optional(Type.Array(Type.Object({}))),
                            md: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  type: Type.Optional(Type.String()),
                                  value: Type.Optional(
                                    Type.Array(
                                      Type.Object({
                                        type: Type.Optional(Type.String()),
                                        value: Type.Optional(Type.String()),
                                      }),
                                    ),
                                  ),
                                }),
                              ),
                            ),
                          }),
                        ),
                        lm: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    channel: {
                      _id: 'nxXKHF2o2nzKYtFMM',
                      name: 'test',
                      fname: 'test',
                      t: 'c',
                      msgs: 8,
                      usersCount: 2,
                      u: {
                        _id: 'rocketchat.internal.admin.test',
                        username: 'rocketchat.internal.admin.test',
                      },
                      customFields: {},
                      broadcast: false,
                      encrypted: false,
                      ts: '2019-01-16T12:00:04.783Z',
                      ro: false,
                      sysMes: true,
                      default: false,
                      _updatedAt: '2019-01-16T12:06:30.426Z',
                      joinCodeRequired: true,
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ description: 'The channel ID.' }),
          joinCode: Type.Optional(
            Type.String({
              description:
                "The join code of the room. Channels can be password-protected. In that case, users must enter the password for access. See <a href='https://docs.rocket.chat/docs/channels#channel-information' target='_blank'>Channel information</a> for details.\nThe join code isn't needed if the user has the `join-without-join-code` permission.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.kick',
    describeRoute({
      tags: ['Channels'],
      summary: 'Remove User from Channel',
      description:
        'Remove a user from the channel.\n\nPermissions required:\n* `remove-user`: To remove a user from any room.\n* `kick-user-from-any-c-room`: To remove a user from a public channel. You also need the `remove-user` permission.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.48.0  | Added                     |',
      operationId: 'post-api-v1-channels.kick',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    channel: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        fname: Type.Optional(Type.String()),
                        customFields: Type.Optional(Type.Object({})),
                        topic: Type.Optional(Type.String()),
                        broadcast: Type.Optional(Type.Boolean()),
                        encrypted: Type.Optional(Type.Boolean()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        msgs: Type.Optional(Type.Integer()),
                        usersCount: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        default: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                        lastMessage: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            rid: Type.Optional(Type.String()),
                            msg: Type.Optional(Type.String()),
                            ts: Type.Optional(Type.String()),
                            u: Type.Optional(
                              Type.Object({
                                _id: Type.Optional(Type.String()),
                                username: Type.Optional(Type.String()),
                                name: Type.Optional(Type.String()),
                              }),
                            ),
                            _updatedAt: Type.Optional(Type.String()),
                            urls: Type.Optional(Type.Array(Type.Object({}))),
                            mentions: Type.Optional(Type.Array(Type.Object({}))),
                            channels: Type.Optional(Type.Array(Type.Object({}))),
                            md: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  type: Type.Optional(Type.String()),
                                  value: Type.Optional(
                                    Type.Array(
                                      Type.Object({
                                        type: Type.Optional(Type.String()),
                                        value: Type.Optional(Type.String()),
                                      }),
                                    ),
                                  ),
                                }),
                              ),
                            ),
                          }),
                        ),
                        lm: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    channel: {
                      _id: 'ByehQjC44FwMeiLbX',
                      name: 'invite-me',
                      t: 'c',
                      usernames: ['testing1'],
                      msgs: 0,
                      u: { _id: 'aobEdbYhXfu5hkeqG', username: 'testing1' },
                      ts: '2016-12-09T15:08:58.042Z',
                      ro: false,
                      sysMes: true,
                      _updatedAt: '2016-12-09T15:22:40.656Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ description: "The channel's id" }),
          userId: Type.String({ description: 'The id of the user to be removed.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.leave',
    describeRoute({
      tags: ['Channels'],
      summary: 'Leave  Channel',
      description:
        'Leave a public channel. Permission required: `leave-c`\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.48.0  | Added                  |',
      operationId: 'post-api-v1-channels.leave',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    channel: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        usernames: Type.Optional(Type.Array(Type.String())),
                        msgs: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    channel: {
                      _id: 'ByehQjC44FwMeiLbX',
                      name: 'invite-me',
                      t: 'c',
                      usernames: ['testing2'],
                      msgs: 0,
                      u: { _id: 'aobEdbYhXfu5hkeqG', username: 'testing1' },
                      ts: '2016-12-09T15:08:58.042Z',
                      ro: false,
                      sysMes: true,
                      _updatedAt: '2016-12-09T15:22:40.656Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(
            Type.String({
              description: 'The channel ID that you want to leave.',
              examples: ['ByehQjC44FwMeiLbX'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.list.joined',
    describeRoute({
      tags: ['Channels'],
      summary: 'Get List of Joined Channels',
      description:
        'Lists all the channels the authenticated user has joined. \n### Changelog\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 0.62.0  | Add `query` parameter support.               |\n| 0.49.0  | Count and offset query parameters supported. |\n| 0.48.0  | Added                                        |',
      operationId: 'get-api-v1-channels.list.joined',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    channels: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          fname: Type.Optional(Type.String()),
                          customFields: Type.Optional(Type.Object({})),
                          description: Type.Optional(Type.String()),
                          broadcast: Type.Optional(Type.Boolean()),
                          encrypted: Type.Optional(Type.Boolean()),
                          federated: Type.Optional(Type.Boolean()),
                          name: Type.Optional(Type.String()),
                          t: Type.Optional(Type.String()),
                          msgs: Type.Optional(Type.Integer()),
                          usersCount: Type.Optional(Type.Integer()),
                          u: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                            }),
                          ),
                          ts: Type.Optional(Type.String()),
                          ro: Type.Optional(Type.Boolean()),
                          default: Type.Optional(Type.Boolean()),
                          sysMes: Type.Optional(Type.Boolean()),
                          _updatedAt: Type.Optional(Type.String()),
                          lm: Type.Optional(Type.String()),
                          lastMessage: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              t: Type.Optional(Type.String()),
                              msg: Type.Optional(Type.String()),
                              groupable: Type.Optional(Type.Boolean()),
                              blocks: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    type: Type.Optional(Type.String()),
                                    blockId: Type.Optional(Type.String()),
                                    callId: Type.Optional(Type.String()),
                                    appId: Type.Optional(Type.String()),
                                  }),
                                ),
                              ),
                              ts: Type.Optional(Type.String()),
                              u: Type.Optional(
                                Type.Object({
                                  _id: Type.Optional(Type.String()),
                                  username: Type.Optional(Type.String()),
                                  name: Type.Optional(Type.String()),
                                }),
                              ),
                              rid: Type.Optional(Type.String()),
                              _updatedAt: Type.Optional(Type.String()),
                              urls: Type.Optional(Type.Array(Type.Object({}))),
                              mentions: Type.Optional(Type.Array(Type.Object({}))),
                              channels: Type.Optional(Type.Array(Type.Object({}))),
                              md: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    type: Type.Optional(Type.String()),
                                    value: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          type: Type.Optional(Type.String()),
                                          value: Type.Optional(Type.String()),
                                        }),
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                            }),
                          ),
                          topic: Type.Optional(Type.String()),
                          muted: Type.Optional(Type.Array(Type.Object({}))),
                          unmuted: Type.Optional(Type.Array(Type.String())),
                        }),
                      ),
                    ),
                    offset: Type.Optional(Type.Integer()),
                    count: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    channels: [
                      {
                        _id: 'ByehQjC44FwMeiLbX',
                        name: 'invite-me',
                        t: 'c',
                        usernames: ['testing1'],
                        msgs: 0,
                        u: { _id: 'aobEdbYhXfu5hkeqG', username: 'testing1' },
                        ts: '2016-12-09T15:08:58.042Z',
                        ro: false,
                        sysMes: true,
                        _updatedAt: '2016-12-09T15:22:40.656Z',
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Any()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.list',
    describeRoute({
      tags: ['Channels'],
      summary: 'Get Channel List',
      description:
        'Lists all the channels in the workspace. Any of the following permissions are required:\n* `view-c-room`\n* `view-joined-room`\n\n### Changelog\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 0.49.0  | Count and offset query parameters supported. |\n| 0.48.0  | Added                                        |',
      operationId: 'get-api-v1-channels.list',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    channels: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          fname: Type.Optional(Type.String()),
                          customFields: Type.Optional(Type.Object({})),
                          topic: Type.Optional(Type.String()),
                          broadcast: Type.Optional(Type.Boolean()),
                          encrypted: Type.Optional(Type.Boolean()),
                          name: Type.Optional(Type.String()),
                          t: Type.Optional(Type.String()),
                          msgs: Type.Optional(Type.Integer()),
                          usersCount: Type.Optional(Type.Integer()),
                          u: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                            }),
                          ),
                          ts: Type.Optional(Type.String()),
                          ro: Type.Optional(Type.Boolean()),
                          default: Type.Optional(Type.Boolean()),
                          sysMes: Type.Optional(Type.Boolean()),
                          _updatedAt: Type.Optional(Type.String()),
                          lastMessage: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              rid: Type.Optional(Type.String()),
                              msg: Type.Optional(Type.String()),
                              ts: Type.Optional(Type.String()),
                              u: Type.Optional(
                                Type.Object({
                                  _id: Type.Optional(Type.String()),
                                  username: Type.Optional(Type.String()),
                                  name: Type.Optional(Type.String()),
                                }),
                              ),
                              _updatedAt: Type.Optional(Type.String()),
                              urls: Type.Optional(Type.Array(Type.Object({}))),
                              mentions: Type.Optional(Type.Array(Type.Object({}))),
                              channels: Type.Optional(Type.Array(Type.Object({}))),
                              md: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    type: Type.Optional(Type.String()),
                                    value: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          type: Type.Optional(Type.String()),
                                          value: Type.Optional(Type.String()),
                                        }),
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              groupable: Type.Optional(Type.Boolean()),
                              blocks: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    type: Type.Optional(Type.String()),
                                    text: Type.Optional(
                                      Type.Object({
                                        type: Type.Optional(Type.String()),
                                        text: Type.Optional(Type.String()),
                                      }),
                                    ),
                                    blockId: Type.Optional(Type.String()),
                                    appId: Type.Optional(Type.String()),
                                    elements: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          type: Type.Optional(Type.String()),
                                          text: Type.Optional(Type.String()),
                                          emoji: Type.Optional(Type.Boolean()),
                                        }),
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              editedAt: Type.Optional(Type.String()),
                              editedBy: Type.Optional(
                                Type.Object({
                                  _id: Type.Optional(Type.String()),
                                  username: Type.Optional(Type.String()),
                                }),
                              ),
                            }),
                          ),
                          lm: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          federated: Type.Optional(Type.Boolean()),
                        }),
                      ),
                    ),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    channels: [
                      {
                        _id: 'GENERAL',
                        ts: '2024-02-14T14:34:49.365Z',
                        t: 'c',
                        name: 'general',
                        usernames: [],
                        msgs: 6,
                        usersCount: 6,
                        _updatedAt: '2024-03-26T17:40:18.321Z',
                        u: { _id: 'rocket.cat', username: 'rocket.cat', name: 'Rocket.Cat' },
                        default: true,
                      },
                      {
                        _id: '65fd8a6bf581e473b56471ba',
                        fname: 'test-channel',
                        _updatedAt: '2024-03-22T13:40:59.620Z',
                        customFields: {},
                        topic: '',
                        broadcast: false,
                        encrypted: false,
                        name: 'test-channel',
                        t: 'c',
                        msgs: 0,
                        usersCount: 1,
                        u: { _id: 'GdEsNbLxzoBgG8XoQ', username: 'apiadmin', name: 'apiadmin' },
                        ts: '2024-03-22T13:40:59.577Z',
                        ro: false,
                        default: false,
                        sysMes: true,
                      },
                    ],
                    count: 2,
                    offset: 0,
                    total: 3,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.members',
    describeRoute({
      tags: ['Channels'],
      summary: 'Get Members of a Channel',
      description:
        'Lists all channel users. The list of elements a user can use to sort the list is limited. The current sortable element is: `username`.\n\nIf the channel is a broadcast channel, you need the `view-broadcast-member-list` permission.\n\n### Changelog\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n| 0.59.0  | Added                                        |',
      operationId: 'get-api-v1-channels.members',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    members: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          username: Type.Optional(Type.String()),
                          status: Type.Optional(Type.String()),
                          _updatedAt: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          nickname: Type.Optional(Type.String()),
                          avatarETag: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    members: [
                      {
                        _id: 'rbAXPnMktTFbNpwtJ',
                        username: 'roxie',
                        status: 'offline',
                        _updatedAt: '2023-09-24T22:27:33.610Z',
                        name: 'test test',
                        nickname: 'baby girl',
                      },
                      {
                        _id: '5fRTXMt7DMJbpPJfh',
                        username: 'test.test',
                        status: 'offline',
                        _updatedAt: '2023-09-16T08:33:38.123Z',
                        name: 'Testtest',
                        avatarETag: 'GFoEi6wv3uAxnzDcD',
                        nickname: 'test.test',
                      },
                    ],
                    count: 2,
                    offset: 0,
                    total: 2,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(Type.String()),
          roomName: Type.Optional(Type.String()),
          status: Type.Optional(Type.Array(Type.String(), { examples: ["['online', 'away']"] })),
          filter: Type.Optional(Type.String({ examples: ['my-nickname'] })),
          sort: Type.Optional(Type.Any()),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.messages',
    describeRoute({
      tags: ['Channels'],
      summary: 'Get Channel Messages',
      description:
        "Lists all the channel's messages. Permissions required: `view-c-room`, `view-joined-room`\n\n### Changelog\n\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n|9.0.0   | Removed the `query` parameter.       |\n| 7.0.0  | Added `mentionIds`, `starredIds`, `pinned` query parameters.|        \n| 0.59.0  | Added                                        |",
      operationId: 'get-api-v1-channels.messages',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    messages: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          rid: Type.Optional(Type.String()),
                          msg: Type.Optional(Type.String()),
                          ts: Type.Optional(Type.String()),
                          u: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                              name: Type.Optional(Type.String()),
                            }),
                          ),
                          _updatedAt: Type.Optional(Type.String()),
                          urls: Type.Optional(Type.Array(Type.Object({}))),
                          mentions: Type.Optional(Type.Array(Type.Object({}))),
                          channels: Type.Optional(Type.Array(Type.Object({}))),
                          md: Type.Optional(
                            Type.Array(
                              Type.Object({
                                type: Type.Optional(Type.String()),
                                value: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      type: Type.Optional(Type.String()),
                                      value: Type.Optional(Type.String()),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                          ),
                          replies: Type.Optional(Type.Array(Type.String())),
                          tcount: Type.Optional(Type.Integer()),
                          tlm: Type.Optional(Type.String()),
                          attachments: Type.Optional(Type.Array(AttachmentSchema)),
                          editedAt: Type.Optional(Type.String()),
                          editedBy: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                            }),
                          ),
                          reactions: Type.Optional(Type.Object({})),
                          t: Type.Optional(Type.String()),
                          _hidden: Type.Optional(Type.Boolean()),
                          parent: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    messages: [
                      {
                        _id: 'uASTuwBEu7SBDAxxh',
                        rid: '6513afeda2f73c7460e18c86',
                        msg: 'threaads produced links',
                        ts: '2023-09-27T04:36:47.522Z',
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie', name: 'test test' },
                        _updatedAt: '2023-09-27T04:36:47.698Z',
                        urls: [],
                        mentions: [],
                        channels: [],
                        md: [
                          {
                            type: 'PARAGRAPH',
                            value: [{ type: 'PLAIN_TEXT', value: 'threaads produced links' }],
                          },
                        ],
                      },
                      {
                        _id: 'B7Yms4bCvgJsitrBq',
                        rid: '6513afeda2f73c7460e18c86',
                        msg: 'always do',
                        ts: '2023-09-27T04:34:38.818Z',
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie', name: 'test test' },
                        _updatedAt: '2023-09-27T04:34:38.900Z',
                        urls: [],
                        mentions: [],
                        channels: [],
                        md: [
                          {
                            type: 'PARAGRAPH',
                            value: [{ type: 'PLAIN_TEXT', value: 'always do' }],
                          },
                        ],
                      },
                      {
                        _id: '3rfQYmS8MzCKnQbcu',
                        rid: '6513afeda2f73c7460e18c86',
                        msg: '',
                        ts: '2023-09-27T04:34:34.259Z',
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie', name: 'test test' },
                        _updatedAt: '2023-09-27T04:36:38.258Z',
                        urls: [],
                        mentions: [],
                        channels: [],
                        replies: ['rbAXPnMktTFbNpwtJ'],
                        tcount: 0,
                        tlm: '2023-09-27T04:34:50.746Z',
                        attachments: [],
                        editedAt: '2023-09-27T04:36:19.494Z',
                        editedBy: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie' },
                        reactions: {},
                        t: 'rm',
                      },
                      {
                        _id: '6513b143a2f73c7460e18c88',
                        rid: '6513afeda2f73c7460e18c86',
                        msg: 'test messages',
                        ts: '2023-09-27T04:34:34.259Z',
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie', name: 'test test' },
                        _updatedAt: '2023-09-27T04:36:19.486Z',
                        urls: [],
                        mentions: [],
                        channels: [],
                        md: [
                          {
                            type: 'PARAGRAPH',
                            value: [{ type: 'PLAIN_TEXT', value: 'test messages' }],
                          },
                        ],
                        replies: ['rbAXPnMktTFbNpwtJ'],
                        tcount: 1,
                        tlm: '2023-09-27T04:34:50.746Z',
                        _hidden: true,
                        parent: '3rfQYmS8MzCKnQbcu',
                        editedAt: '2023-09-27T04:36:19.485Z',
                        editedBy: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie' },
                      },
                    ],
                    count: 4,
                    offset: 0,
                    total: 4,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String(),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Any()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          mentionIds: Type.Optional(Type.String()),
          starredIds: Type.Optional(Type.String()),
          pinned: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.moderators',
    describeRoute({
      tags: ['Channels'],
      summary: 'Get Channel Moderators',
      description:
        '\nList all the moderators in a channel.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.70.0 | Added        |',
      operationId: 'get-api-v1-channels.moderators',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    moderators: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          username: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    moderators: [{ _id: 'rocket.cat', username: 'rocket.cat', name: 'Rocket.Cat' }],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(Type.String()),
          roomName: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.online',
    describeRoute({
      tags: ['Channels'],
      summary: 'List Online Users in a Channel',
      description:
        'List all online users in a particular channel. \n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Made the `_id` parameter required.       |\n|0.52.0   | Added       |\n|7.0.0   | Replaced `query` parameter with `_id` parameter       |',
      operationId: 'get-api-v1-channels.online',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    online: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          username: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    online: [
                      { _id: '47cRd58HnWwpqxhaZ', username: 'test' },
                      { _id: 'BsxzC22xQ43taWdff', username: 'uniqueusername' },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ _id: Type.String({ examples: ['5HmCfpoB7jp2uibTC'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.open',
    describeRoute({
      tags: ['Channels'],
      summary: 'Add Channel to User List',
      description:
        "Add a channel back to the user's list of channels in the workspace's sidebar.\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `query` parameter.       |\n|0.48.0   | Added       |",
      operationId: 'post-api-v1-channels.open',
      responses: { '200': TrueSuccessResponse, '401': AuthorizationErrorResponse },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ roomId: Type.String({ description: "The channel's ID." }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.removeLeader',
    describeRoute({
      tags: ['Channels'],
      summary: 'Remove Channel  Leader',
      description:
        'Remove the `leader` role from a user in a channel. \n\nPermission required: `set-leader` .\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|0.75.0  | Added       |\n',
      operationId: 'post-api-v1-channels.removeLeader',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'User is not a leader': {
                  value: {
                    success: false,
                    error: 'User is not a leader [error-user-not-leader]',
                    errorType: 'error-user-not-leader',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ description: "The channel's id" }),
          userId: Type.String({ description: "The user's id" }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.removeModerator',
    describeRoute({
      tags: ['Channels'],
      summary: 'Remove Channel Moderator',
      description:
        'Remove the `moderator` role from a user in a channel.\n\nPermission required: `set-moderator`.\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|0.49.4  | Added       |\n',
      operationId: 'post-api-v1-channels.removeModerator',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                    details: Type.Optional(Type.Object({ method: Type.Optional(Type.String()) })),
                  }),
                ),
              ),
              examples: {
                'User is not a moderator': {
                  value: {
                    success: false,
                    error: 'User is not a moderator [error-user-not-moderator]',
                    errorType: 'error-user-not-moderator',
                    details: { method: 'removeRoomModerator' },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ description: "The channel's id" }),
          userId: Type.String({ description: "The user's id" }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.removeOwner',
    describeRoute({
      tags: ['Channels'],
      summary: 'Remove Channel Owner',
      description:
        'Remove the `owner` role from a user in a channel. \n\nPermission required:`set-owner`.\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|0.49.4  | Added       |\n',
      operationId: 'post-api-v1-channels.removeOwner',
      responses: { '200': TrueSuccessResponse, '401': AuthorizationErrorResponse },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ description: "The channel's id" }),
          userId: Type.String({ description: "The user's id" }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.rename',
    describeRoute({
      tags: ['Channels'],
      summary: 'Rename a Channel',
      description:
        'Change the name of a channel. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.48.0  | Added        | ',
      operationId: 'pos-api-v1-channels.rename',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    channel: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        usernames: Type.Optional(Type.Array(Type.String())),
                        msgs: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    channel: {
                      _id: 'ByehQjC44FwMeiLbX',
                      name: 'new-name',
                      t: 'c',
                      usernames: ['testing1'],
                      msgs: 4,
                      u: { _id: 'aobEdbYhXfu5hkeqG', username: 'testing1' },
                      ts: '2016-12-09T15:08:58.042Z',
                      ro: false,
                      sysMes: true,
                      _updatedAt: '2016-12-09T15:57:44.686Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                    details: Type.Optional(
                      Type.Object({
                        method: Type.Optional(Type.String()),
                        action: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'No permission': {
                  value: {
                    success: false,
                    error: 'Editing room is not allowed [error-action-not-allowed]',
                    errorType: 'error-action-not-allowed',
                    details: { method: 'saveRoomSettings', action: 'Editing_room' },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ description: "The channel's ID." }),
          name: Type.String({
            description: 'The new name of the channel. It can not be the same as the current name.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.roles',
    describeRoute({
      tags: ['Channels'],
      summary: 'Get Channel Roles',
      description:
        "Lists all user's roles in the channel.\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|0.65.0  | Added        |",
      operationId: 'get-api-v1-channels.roles',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    roles: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          rid: Type.Optional(Type.String()),
                          u: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                              name: Type.Optional(Type.String()),
                            }),
                          ),
                          roles: Type.Optional(Type.Array(Type.String())),
                        }),
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    roles: [
                      {
                        _id: 'rGNoXwYuZshq9FENQ',
                        rid: 'WDuJLFkjwk6L7LdFC',
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie' },
                        roles: ['owner'],
                      },
                      {
                        _id: '64ef8a982c26843a68c1f7ae',
                        rid: 'WDuJLFkjwk6L7LdFC',
                        u: { _id: '5fRTXMt7DMJbpPJfh', username: 'test.test', name: 'Testtest' },
                        roles: ['leader'],
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(Type.String()),
          roomName: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setAnnouncement',
    describeRoute({
      tags: ['Channels'],
      summary: 'Set Channel Announcement',
      description:
        'Set an announcement for the channel. Permission required: `edit-room`\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|0.63.0  | Added        |',
      operationId: 'post-api-v1-channels.setAnnouncement',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    announcement: Type.Optional(Type.String()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Example: { value: { announcement: 'Test out everything', success: true } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ description: "The channel's id" }),
          announcement: Type.String({ description: 'The announcement to set for the channel.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setCustomFields',
    describeRoute({
      tags: ['Channels'],
      summary: 'Set Channel Custom Fields',
      description:
        "Sets the custom fields for a channel. Permission required: `edit-room`.\n\nSee the <a href='https://docs.rocket.chat/docs/custom-fields' target='_blank'>Configure Custom Fields for Users</a> document for configuration information.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.62.0  | Added        |",
      operationId: 'post-api-v1-channels.setCustomFields',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    channel: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        fname: Type.Optional(Type.String()),
                        customFields: Type.Optional(
                          Type.Object({ organization: Type.Optional(Type.String()) }),
                        ),
                        topic: Type.Optional(Type.String()),
                        broadcast: Type.Optional(Type.Boolean()),
                        encrypted: Type.Optional(Type.Boolean()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        msgs: Type.Optional(Type.Integer()),
                        usersCount: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        default: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                        lastMessage: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            rid: Type.Optional(Type.String()),
                            msg: Type.Optional(Type.String()),
                            ts: Type.Optional(Type.String()),
                            u: Type.Optional(
                              Type.Object({
                                _id: Type.Optional(Type.String()),
                                username: Type.Optional(Type.String()),
                                name: Type.Optional(Type.String()),
                              }),
                            ),
                            _updatedAt: Type.Optional(Type.String()),
                            urls: Type.Optional(Type.Array(Type.Object({}))),
                            mentions: Type.Optional(Type.Array(Type.Object({}))),
                            channels: Type.Optional(Type.Array(Type.Object({}))),
                            md: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  type: Type.Optional(Type.String()),
                                  value: Type.Optional(
                                    Type.Array(
                                      Type.Object({
                                        type: Type.Optional(Type.String()),
                                        value: Type.Optional(Type.String()),
                                      }),
                                    ),
                                  ),
                                }),
                              ),
                            ),
                          }),
                        ),
                        lm: Type.Optional(Type.String()),
                        announcement: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    channel: {
                      _id: 'WDuJLFkjwk6L7LdFC',
                      fname: 'new',
                      customFields: { organization: 'tra-la-la' },
                      topic: '',
                      broadcast: false,
                      encrypted: false,
                      name: 'new',
                      t: 'c',
                      msgs: 72,
                      usersCount: 45,
                      u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie' },
                      ts: '2023-04-05T22:34:38.936Z',
                      ro: false,
                      default: false,
                      sysMes: true,
                      _updatedAt: '2023-09-27T05:24:34.363Z',
                      lastMessage: {
                        _id: 'mBfC3sbNhfwcL4AQu',
                        rid: 'WDuJLFkjwk6L7LdFC',
                        msg: 'It should be good',
                        ts: '2023-09-16T07:37:59.691Z',
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'test.test', name: 'test test' },
                        _updatedAt: '2023-09-16T07:37:59.815Z',
                        urls: [],
                        mentions: [],
                        channels: [],
                        md: [
                          {
                            type: 'PARAGRAPH',
                            value: [{ type: 'PLAIN_TEXT', value: 'It should be good' }],
                          },
                        ],
                      },
                      lm: '2023-09-16T07:37:59.691Z',
                      announcement: 'Test out everything',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description:
              "The channel's ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value.",
          }),
          customFields: Type.Object(
            { organization: Type.Optional(Type.String()) },
            { description: 'The custom fields to set for the channel.' },
          ),
          organization: Type.Unknown(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setDefault',
    describeRoute({
      tags: ['Channels'],
      summary: 'Set Default Channel',
      description:
        'Set whether the channel is a default channel or not. All new users will automatically join this channel. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.66.0  | Added        |',
      operationId: 'post-api-v1-channels.setDefault',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    channel: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        msgs: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                        usernames: Type.Optional(Type.Array(Type.String())),
                        joinCodeRequired: Type.Optional(Type.Boolean()),
                        muted: Type.Optional(Type.Array(Type.Object({}))),
                        default: Type.Optional(Type.Boolean()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    channel: {
                      _id: 'ByehQjC44FwMeiLbX',
                      name: 'testing0',
                      t: 'c',
                      msgs: 0,
                      u: { _id: 'aiPqNoGkjpNDiRx6d', username: 'goose160' },
                      ts: '2017-01-05T18:02:50.754Z',
                      ro: true,
                      sysMes: true,
                      _updatedAt: '2017-01-05T19:02:24.429Z',
                      usernames: ['goose160', 'graywolf336'],
                      joinCodeRequired: true,
                      muted: [],
                      default: true,
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ description: 'The channel ID.' }),
          default: Type.Boolean({ description: 'Boolean of whether the room is default or not.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setDescription',
    describeRoute({
      tags: ['Channels'],
      summary: 'Set Channel Description',
      description:
        'Set the description for a channel. Permission required: `edit-room`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.48.4  | Added        |',
      operationId: 'post-api-v1-channels.setDescription',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    description: Type.Optional(Type.String()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: { Success: { value: { description: 'Testing the room', success: true } } },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ description: 'The channel ID.' }),
          description: Type.String({ description: 'The description to set for the channel.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setJoinCode',
    describeRoute({
      tags: ['Channels'],
      summary: 'Set Channel Join Code',
      description:
        'Set the code required to join the channel. If it is set, users must use the join code to successfully join the channel. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.49.0  | Added        |',
      operationId: 'post-api-v1-channels.setJoinCode',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    channel: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        fname: Type.Optional(Type.String()),
                        customFields: Type.Optional(
                          Type.Object({ organization: Type.Optional(Type.String()) }),
                        ),
                        topic: Type.Optional(Type.String()),
                        broadcast: Type.Optional(Type.Boolean()),
                        encrypted: Type.Optional(Type.Boolean()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        msgs: Type.Optional(Type.Integer()),
                        usersCount: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        default: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                        lastMessage: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            rid: Type.Optional(Type.String()),
                            msg: Type.Optional(Type.String()),
                            ts: Type.Optional(Type.String()),
                            u: Type.Optional(
                              Type.Object({
                                _id: Type.Optional(Type.String()),
                                username: Type.Optional(Type.String()),
                                name: Type.Optional(Type.String()),
                              }),
                            ),
                            _updatedAt: Type.Optional(Type.String()),
                            urls: Type.Optional(Type.Array(Type.Object({}))),
                            mentions: Type.Optional(Type.Array(Type.Object({}))),
                            channels: Type.Optional(Type.Array(Type.Object({}))),
                            md: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  type: Type.Optional(Type.String()),
                                  value: Type.Optional(
                                    Type.Array(
                                      Type.Object({
                                        type: Type.Optional(Type.String()),
                                        value: Type.Optional(Type.String()),
                                      }),
                                    ),
                                  ),
                                }),
                              ),
                            ),
                          }),
                        ),
                        lm: Type.Optional(Type.String()),
                        announcement: Type.Optional(Type.String()),
                        description: Type.Optional(Type.String()),
                        joinCodeRequired: Type.Optional(Type.Boolean()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    channel: {
                      _id: 'WDuJLFkjwk6L7LdFC',
                      fname: 'new',
                      customFields: { organization: 'tra-la-la' },
                      topic: '',
                      broadcast: false,
                      encrypted: false,
                      name: 'new',
                      t: 'c',
                      msgs: 73,
                      usersCount: 45,
                      u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie' },
                      ts: '2023-04-05T22:34:38.936Z',
                      ro: false,
                      default: true,
                      sysMes: true,
                      _updatedAt: '2023-09-27T05:40:39.687Z',
                      lastMessage: {
                        _id: 'mBfC3sbNhfwcL4AQu',
                        rid: 'WDuJLFkjwk6L7LdFC',
                        msg: 'It should be good',
                        ts: '2023-09-16T07:37:59.691Z',
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'test.test', name: 'test test' },
                        _updatedAt: '2023-09-16T07:37:59.815Z',
                        urls: [],
                        mentions: [],
                        channels: [],
                        md: [
                          {
                            type: 'PARAGRAPH',
                            value: [{ type: 'PLAIN_TEXT', value: 'It should be good' }],
                          },
                        ],
                      },
                      lm: '2023-09-16T07:37:59.691Z',
                      announcement: 'Test out everything',
                      description: 'Testing the room',
                      joinCodeRequired: true,
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ description: "The channel's ID." }),
          joinCode: Type.String({
            description: 'The join code that will be required for any user to join this channel.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setPurpose',
    describeRoute({
      tags: ['Channels'],
      summary: 'Set Channel Purpose',
      description:
        'Set the purpose or description of the channel.\nIt is the same as Set Channel Description. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.48.0  | Added        |',
      operationId: 'post-api-v1-channels.setPurpose',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    purpose: Type.Optional(Type.String()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: { Success: { value: { purpose: 'greetings', success: true } } },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ description: "The channel's id" }),
          purpose: Type.String({ description: 'The description to set for the channel.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setReadOnly',
    describeRoute({
      tags: ['Channels'],
      summary: 'Set Channel ReadOnly',
      description:
        'Set a channel to be read-only or not. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.49.0  | Added        |',
      operationId: 'post-api-v1-channels.setReadOnly',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    channel: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        msgs: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                        usernames: Type.Optional(Type.Array(Type.String())),
                        joinCodeRequired: Type.Optional(Type.Boolean()),
                        muted: Type.Optional(Type.Array(Type.Object({}))),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    channel: {
                      _id: 'ByehQjC44FwMeiLbX',
                      name: 'testing0',
                      t: 'c',
                      msgs: 0,
                      u: { _id: 'aiPqNoGkjpNDiRx6d', username: 'goose160' },
                      ts: '2017-01-05T18:02:50.754Z',
                      ro: true,
                      sysMes: true,
                      _updatedAt: '2017-01-05T19:02:24.429Z',
                      usernames: ['goose160', 'graywolf336'],
                      joinCodeRequired: true,
                      muted: [],
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ description: 'The channel ID.' }),
          readOnly: Type.Boolean({
            description: 'Boolean of whether the room is read-only or not.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setTopic',
    describeRoute({
      tags: ['Channels'],
      summary: 'Set Channel Topic',
      description:
        'Set the topic for a channel. Permission required: `edit-room`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.13.0  | Added        |',
      operationId: 'post-api-v1-channels.setTopic',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    topic: Type.Optional(Type.String()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: { value: { topic: 'Discuss all of the testing', success: true } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ description: "The channel's ID." }),
          topic: Type.String({ description: "The channel's topic" }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setType',
    describeRoute({
      tags: ['Channels'],
      summary: 'Set Channel Type',
      description:
        'Set the channel type. The channel type can be either `c` (public) or `p` (private). The following permissions are required:\n* `create-c`: To change a private group to a public channel.\n* `create-p`: To change a public channel to a private room.\n\nFor ABAC-managed private rooms, changing the type from `p` to `c` is rejected with `error-action-not-allowed`.\nWhen the type changes to `c` (public) and the room has ABAC attributes, all ABAC attributes on the room are cleared as part of the conversion.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.5.0   | Added ABAC behavior for `p` -> `c`: ABAC-managed private rooms are rejected, and successful conversions to public clear room ABAC attributes. |\n| 0.49.0  | Added       |',
      operationId: 'post-api-v1-channels.setType',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    channel: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        msgs: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                        usernames: Type.Optional(Type.Array(Type.String())),
                        joinCodeRequired: Type.Optional(Type.Boolean()),
                        muted: Type.Optional(Type.Array(Type.Object({}))),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    channel: {
                      _id: 'ByehQjC44FwMeiLbX',
                      name: 'testing0',
                      t: 'p',
                      msgs: 0,
                      u: { _id: 'aiPqNoGkjpNDiRx6d', username: 'goose160' },
                      ts: '2017-01-05T18:02:50.754Z',
                      ro: false,
                      sysMes: true,
                      _updatedAt: '2017-01-05T19:02:24.429Z',
                      usernames: ['goose160', 'graywolf336'],
                      joinCodeRequired: true,
                      muted: [],
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                    details: Type.Optional(
                      Type.Object({
                        method: Type.Optional(Type.String()),
                        action: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'ABAC-managed room conversion blocked': {
                  value: {
                    success: false,
                    error:
                      'Changing an ABAC managed private room to public is not allowed [error-action-not-allowed]',
                    errorType: 'error-action-not-allowed',
                    details: { method: 'saveRoomSettings', action: 'Change_Room_Type' },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description:
              "The channel's ID. Alternatively, enter the `channelName` parameter and provide the channel's name as the value.",
          }),
          type: Type.String({
            description:
              "The channel's type. The type of room this channel should be, either c or p. \n\n`c` is for channel and `p` is for private.",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.unarchive',
    describeRoute({
      tags: ['Channels'],
      summary: 'Unarchive a Channel',
      description:
        'Unarchive a channel. Permission required: `unarchive-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.48.0   | Added       |',
      operationId: 'post-api-v1-channels.unarchive',
      responses: { '200': TrueSuccessResponse, '401': AuthorizationErrorResponse },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(
            Type.String({
              description: 'The channel ID that you want to unarchive.',
              examples: ['ByehQjC44FwMeiLbX'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.getAllUserMentionsByChannel',
    describeRoute({
      tags: ['Channels'],
      summary: 'Get User Mentions in a Channel',
      description:
        'Get all the mentions of the authenticated user in a channel.\n\n### Changelog\n| Version | Description|\n| ------- | -----------|\n|9.0.0   | Removed the `query` parameter.       |\n|0.63.0  | Added       |',
      operationId: 'get-api-v1-channels.getAllUserMentionsByChannel',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    mentions: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          rid: Type.Optional(Type.String()),
                          msg: Type.Optional(Type.String()),
                          ts: Type.Optional(Type.String()),
                          u: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                              name: Type.Optional(Type.String()),
                            }),
                          ),
                          _updatedAt: Type.Optional(Type.String()),
                          urls: Type.Optional(Type.Array(Type.Object({}))),
                          mentions: Type.Optional(
                            Type.Array(
                              Type.Object({
                                _id: Type.Optional(Type.String()),
                                username: Type.Optional(Type.String()),
                                name: Type.Optional(Type.String()),
                                type: Type.Optional(Type.String()),
                              }),
                            ),
                          ),
                          channels: Type.Optional(Type.Array(Type.Object({}))),
                          md: Type.Optional(
                            Type.Array(
                              Type.Object({
                                type: Type.Optional(Type.String()),
                                value: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      type: Type.Optional(Type.String()),
                                      value: Type.Optional(
                                        Type.Object({
                                          type: Type.Optional(Type.String()),
                                          value: Type.Optional(Type.String()),
                                        }),
                                      ),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    mentions: [
                      {
                        _id: 'mPmJ6cPAazzphJmGe',
                        rid: '6513afeda2f73c7460e18c86',
                        msg: '@roxie',
                        ts: '2023-09-27T20:32:58.994Z',
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie', name: 'test test' },
                        _updatedAt: '2023-09-27T20:32:59.171Z',
                        urls: [],
                        mentions: [
                          {
                            _id: 'rbAXPnMktTFbNpwtJ',
                            username: 'roxie',
                            name: 'test test',
                            type: 'user',
                          },
                        ],
                        channels: [],
                        md: [
                          {
                            type: 'PARAGRAPH',
                            value: [
                              {
                                type: 'MENTION_USER',
                                value: { type: 'PLAIN_TEXT', value: 'roxie' },
                              },
                            ],
                          },
                        ],
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String(),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Any()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.getIntegrations',
    describeRoute({
      tags: ['Channels'],
      summary: 'Get Channel Integrations',
      description:
        "Retrieves the integrations that the channel has.\nThe endpoint requires at least one of the following integration permissions: \n- `manage-incoming-integrations`\n- `manage-own-incoming-integrations`\n- `manage-outgoing-integrations`\n- `manage-own-outgoing-integrations`. \n\nIt will return the integrations based on the user's permission. \n\n### Changelog\n| Version | Description                                     |\n| ------- | -------------------------------------------------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 1.1.0   | Separate permissions in `incoming` and `outgoing`. |\n| 0.49.0  | Added                                              |",
      operationId: 'get-api-v1-channels.getIntegrations',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    integrations: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          enabled: Type.Optional(Type.Boolean()),
                          username: Type.Optional(Type.String()),
                          alias: Type.Optional(Type.String()),
                          avatar: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          triggerWords: Type.Optional(Type.Array(Type.String())),
                          urls: Type.Optional(Type.Array(Type.String())),
                          token: Type.Optional(Type.String()),
                          script: Type.Optional(Type.String()),
                          scriptEnabled: Type.Optional(Type.Boolean()),
                          impersonateUser: Type.Optional(Type.Boolean()),
                          scriptCompiled: Type.Optional(Type.String()),
                          scriptError: Type.Optional(Type.String()),
                          type: Type.Optional(Type.String()),
                          userId: Type.Optional(Type.String()),
                          channel: Type.Optional(Type.Array(Type.Object({}))),
                          _createdAt: Type.Optional(Type.String()),
                          _createdBy: Type.Optional(
                            Type.Object({
                              username: Type.Optional(Type.String()),
                              _id: Type.Optional(Type.String()),
                            }),
                          ),
                          _updatedAt: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    integrations: [
                      {
                        _id: 'WMQDChpnYTRmFre9h',
                        enabled: true,
                        username: 'rocket.cat',
                        alias: 'Guggy',
                        avatar: 'http://res.guggy.com/logo_128.png',
                        name: 'Guggy',
                        triggerWords: ['!guggy', 'guggy', 'gif+'],
                        urls: ['http://text2gif.guggy.com/guggify'],
                        token: '8DFS89DMKLWEN',
                        script: "const config = {color: '#ffffff'};class Script{}",
                        scriptEnabled: true,
                        impersonateUser: false,
                        scriptCompiled:
                          'function _classCallCheck(instance,Constructor){if(!(instance instanceof Constructor));',
                        scriptError: '',
                        type: 'webhook-outgoing',
                        userId: 'rocket.cat',
                        channel: [],
                        _createdAt: '2017-01-05T17:06:05.660Z',
                        _createdBy: { username: 'graywolf336', _id: 'R4jgcQaQhvvK6K3iY' },
                        _updatedAt: '2017-01-05T17:06:05.660Z',
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String(),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Any()),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.convertToTeam',
    describeRoute({
      tags: ['Channels'],
      summary: 'Convert Channel to Team',
      description:
        'Convert a channel to a team.\n\nPermissions required: `create-team`, `edit-room`. Both permissions are checked against the target channel, whether you identify it by `channelId` or `channelName`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.7.0   | Enforced room permission checks regardless of whether the channel is identified by ID or name. |\n| 3.13.0  | Added |',
      operationId: 'post-api-v1-channels.convertToTeam',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    team: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        type: Type.Optional(Type.Integer()),
                        createdAt: Type.Optional(Type.String()),
                        createdBy: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        _updatedAt: Type.Optional(Type.String()),
                        roomId: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'Channel converted to team': {
                  value: {
                    team: {
                      _id: '65149c7ea2f73c7460e18cab',
                      name: 'messages',
                      type: 0,
                      createdAt: '2023-09-27T21:19:58.972Z',
                      createdBy: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie' },
                      _updatedAt: '2023-09-27T21:19:58.972Z',
                      roomId: '6513afeda2f73c7460e18c86',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Missing channel permissions': { value: { success: false, error: 'forbidden' } },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Union([Type.Any(), Type.Any()]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.saveNotification',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Set Room Notifications',
      description:
        "Set the <a href='https://docs.rocket.chat/docs/room-actions#manage-room-notifications' target='_blank'>notification settings</a> of a specific room.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.63.0  | Added        |",
      operationId: 'post-api-v1-rooms.saveNotification',
      responses: { '200': TrueSuccessResponse, '401': AuthorizationErrorResponse },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ description: "The channel's id" }),
          notifications: Type.Object(
            {
              desktopNotifications: Type.Optional(
                Type.String({
                  description:
                    'The value for desktop notifications. The options are: \n- nothing\n- mentions\n- all\n- default',
                }),
              ),
              disableNotifications: Type.Optional(
                Type.String({
                  description:
                    "The value to disable/enable channel's notifications. \n\nThe options are:\n- 0\n- 1",
                }),
              ),
              emailNotifications: Type.Optional(
                Type.String({
                  description:
                    'The value for email notifications. \nThe options are:\n- nothing\n- mentions\n- all\n- default',
                }),
              ),
              audioNotificationValue: Type.Optional(
                Type.String({ description: 'The value for audio notification sound.' }),
              ),
              desktopNotificationDuration: Type.Optional(
                Type.String({ description: 'The value for desktop notification duration.' }),
              ),
              audioNotifications: Type.Optional(
                Type.String({
                  description:
                    'The value for audio notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
                }),
              ),
              unreadAlert: Type.Optional(
                Type.String({
                  description:
                    'The value for unread alerts notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
                }),
              ),
              hideUnreadStatus: Type.Optional(
                Type.String({
                  description:
                    'The value to disable/enable number of unread messages. \nThe options are:\n- 0\n- 1',
                }),
              ),
              mobilePushNotifications: Type.Optional(
                Type.String({
                  description:
                    'The value for mobile push notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
                }),
              ),
            },
            { description: 'The object that contains the following parameters.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.saveDraft',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Save Room Draft',
      description:
        "Save or clear the authenticated user's message draft for a room or an existing thread. The user must have a subscription to the room.\n\nTo save a room draft, omit `tmid`. To save a thread draft, provide the ID of the thread's main message in `tmid`. Send an empty `draft` to clear the corresponding room or thread draft. The draft cannot exceed the workspace's `Message_MaxAllowedSize` setting.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.8.0   | Added the optional `tmid` parameter to save thread drafts |\n| 8.5.0   | Added |",
      operationId: 'post-api-v1-rooms.saveDraft',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Invalid subscription': {
                  value: {
                    success: false,
                    error: 'Invalid subscription [error-invalid-subscription]',
                    errorType: 'error-invalid-subscription',
                  },
                },
                'Draft exceeds maximum size': {
                  value: { success: false, error: 'error-message-size-exceeded' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            rid: Type.String({ minLength: 1, description: 'The room ID.' }),
            draft: Type.String({
              description: 'The draft text. Send an empty string to clear the draft.',
            }),
            tmid: Type.Optional(
              Type.String({
                pattern: '^[^.$]+$',
                minLength: 1,
                description:
                  "The ID of the thread's main message. Omit this parameter to save or clear the main room draft.",
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.adminRooms',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Get All Room Admins',
      description:
        'Retrieves all rooms and admin information.\n\nPermission required: `view-room-administration`\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 8.7.0  | Restored `customFields` in the response |\n| 2.4.0  | Added         |',
      operationId: 'get-api-v1-rooms.adminRooms',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    rooms: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          fname: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          broadcast: Type.Optional(Type.Boolean()),
                          federated: Type.Optional(Type.Boolean()),
                          name: Type.Optional(Type.String()),
                          t: Type.Optional(Type.String()),
                          msgs: Type.Optional(Type.Integer()),
                          usersCount: Type.Optional(Type.Integer()),
                          u: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                            }),
                          ),
                          ro: Type.Optional(Type.Boolean()),
                          default: Type.Optional(Type.Boolean()),
                          topic: Type.Optional(Type.String()),
                          announcement: Type.Optional(Type.String()),
                          customFields: Type.Optional(
                            Type.Object({}, { description: 'The custom fields set on the room.' }),
                          ),
                        }),
                      ),
                    ),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    rooms: [
                      {
                        _id: '654c9d1ca2f73c7460e1918b',
                        fname: 'animalGeography',
                        topic: '',
                        broadcast: false,
                        name: 'animalGeography',
                        t: 'p',
                        msgs: 4,
                        usersCount: 1,
                        u: { _id: 'CkCPNcvsvCDfmWLqC', username: 'kim.jane', name: 'kim.jane' },
                        ro: false,
                        default: false,
                        customFields: { department: 'engineering', priority: 'high' },
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          types: Type.Optional(Type.Array(Type.String())),
          filter: Type.Optional(Type.String()),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.cleanHistory',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Clear Room History',
      description:
        "Cleans up a room by removing messages from the provided time range. For details, see the <a href='https://docs.rocket.chat/docs/room-actions#prune-messages-from-a-room' target='_blank'>Prune messages from a room</a> section.\n\nPermission required: `clean-channel-history`\n\n### Changelog\n| Version | Description            |\n| ------- | ---------------------- |\n| 9.1.0   | Added the `ignoreDiscussionOrigin` parameter. |\n| 0.67.0  | Added fields `limit`, `excludePinned`, `filesOnly` and `users` |\n| 0.64.0  | Added                  |",
      operationId: 'get-api-v1-rooms.cleanHistory',
      responses: { '200': TrueSuccessResponse, '401': AuthorizationErrorResponse },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ description: 'The room ID.' }),
          latest: Type.String({ description: 'The end of time range of messages.' }),
          oldest: Type.String({ description: 'The start of the time range of messages.' }),
          inclusive: Type.Optional(
            Type.Boolean({
              description:
                'Whether messages which land on the latest and oldest dates should be included. By default, the value is false.',
            }),
          ),
          excludePinned: Type.Optional(
            Type.Boolean({
              description:
                'Whether pinned messages should be deleted. By default, the value is false.',
            }),
          ),
          filesOnly: Type.Optional(
            Type.Boolean({
              description:
                'Whether to only delete files and keep messages intact. By default, the value is false.',
            }),
          ),
          users: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Specific set of users whose content to delete. By default, the value is [], that is, everyone.',
            }),
          ),
          limit: Type.Optional(
            Type.Integer({
              description: 'The amount of messages to prune. By default, the value is 0 (all).',
            }),
          ),
          ignoreDiscussion: Type.Optional(
            Type.Boolean({
              description: "If true, discussions aren't pruned. By default, the value is false.",
              default: false,
            }),
          ),
          ignoreDiscussionOrigin: Type.Optional(
            Type.Boolean({
              description:
                'If true, keeps the message each discussion started from, and its file. Takes effect only when `ignoreDiscussion` is true. Applies to discussions started after the workspace was updated; older discussions are pruned as before. By default, the value is false.',
              default: false,
            }),
          ),
          ignoreThreads: Type.Optional(
            Type.Boolean({
              description: "If true, threads aren't pruned. By default, the value is false.",
              default: false,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.history',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Get Room History',
      description:
        'Returns the message history of a room of any type, with cursor-based pagination. Hidden system messages are excluded.\n\nWhen the **Allow Anonymous Read** (`Accounts_AllowAnonymousRead`) setting is enabled, public channels can be read without authentication.\n\nThis endpoint replaces the `loadHistory`, `loadNextMessages`, and `loadSurroundingMessages` Realtime API methods, which were removed in 9.0.0.\n\nPermission required: `preview-c-room` (only to read a public channel you have not joined)\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
      operationId: 'get-api-v1-rooms.history',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    messages: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          rid: Type.Optional(Type.String()),
                          msg: Type.Optional(Type.String()),
                          ts: Type.Optional(Type.String()),
                          u: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                              name: Type.Optional(Type.String()),
                            }),
                          ),
                          _updatedAt: Type.Optional(Type.String()),
                          mentions: Type.Optional(Type.Array(Type.Object({}))),
                          channels: Type.Optional(Type.Array(Type.Object({}))),
                        }),
                        { description: 'The messages, ordered newest first.' },
                      ),
                    ),
                    cursor: Type.Optional(
                      Type.Object({
                        next: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'The cursor for newer messages, or `null` if there are none.',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        previous: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'The cursor for older messages, or `null` if there are none.',
                            }),
                            Type.Null(),
                          ]),
                        ),
                      }),
                    ),
                    firstUnread: Type.Optional(
                      Type.Object(
                        {},
                        {
                          description:
                            'The oldest unread message that was not loaded in this response. Returned only when `lastSeen` is provided and unread messages exist beyond the returned messages.',
                        },
                      ),
                    ),
                    unreadNotLoaded: Type.Optional(
                      Type.Integer({
                        description:
                          'The number of unread messages newer than `lastSeen` that were not loaded in this response.',
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    messages: [
                      {
                        _id: 'Xq8sLpW3nZr2TmKeA',
                        rid: '6GFJ3tbmHiyHbahmC',
                        msg: 'The release checklist is ready for review.',
                        ts: '2026-09-23T10:05:00.000Z',
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'dana.reyes', name: 'Dana Reyes' },
                        _updatedAt: '2026-09-23T10:05:00.000Z',
                        mentions: [],
                        channels: [],
                      },
                      {
                        _id: 'Bv5nTq7RkWz3YpLcD',
                        rid: '6GFJ3tbmHiyHbahmC',
                        msg: 'Thanks, I will take a look this afternoon.',
                        ts: '2026-09-23T10:00:00.000Z',
                        u: { _id: 'kP3wQz8LmNvT5rXyB', username: 'sam.okafor', name: 'Sam Okafor' },
                        _updatedAt: '2026-09-23T10:00:00.000Z',
                        mentions: [],
                        channels: [],
                      },
                    ],
                    cursor: { next: null, previous: '1790157600000' },
                    unreadNotLoaded: 0,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Cursor Conflict': {
                  value: {
                    success: false,
                    error:
                      'Only one of "next", "previous" and "aroundId" can be provided [error-cursor-conflict]',
                    errorType: 'error-cursor-conflict',
                  },
                },
                'Invalid Cursor': {
                  value: {
                    success: false,
                    error: 'Invalid pagination cursor [error-invalid-cursor]',
                    errorType: 'error-invalid-cursor',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description:
            'Forbidden. You cannot access the room, or the room is a public channel that you have not joined and you do not have the `preview-c-room` permission.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: { 'Permission Error': { value: { success: false, error: 'forbidden' } } },
            },
          },
        },
        '404': {
          description:
            'Not Found. The room does not exist, or the message in `aroundId` is not a visible message in the room.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: { 'Not Found': { value: { success: false, error: 'Resource not found' } } },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String(),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          previous: Type.Optional(Type.String()),
          next: Type.Optional(Type.String()),
          aroundId: Type.Optional(Type.String()),
          lastSeen: Type.Optional(Type.String({ format: 'date-time' })),
          showThreadMessages: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.info',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Get Room Information',
      description:
        'Retrieves the information about the room.\n\nUsers with the `view-room-administration` permission can also retrieve public and private rooms they are not a member of, except private rooms managed by ABAC. Users without this permission who request a private room they are not a member of receive a `400` error with `not-allowed`.\n\nThe endpoint ignores the removed `fields` and `query` parameters and returns the full room object.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Removed the `fields` parameter. Users with `view-room-administration` can read rooms they are not a member of, except ABAC-managed rooms. |\n| 9.0.0   | Added the `classificationBanner` and `abacRequiredAttributes` response fields. |\n|0.72.0   | Added       |',
      operationId: 'get-api-v1-rooms.info',
      responses: {
        '200': {
          description:
            "OK\n\nThe response includes the following objects:\n* `parent`: Represents the parent of a room. For discussions, this is the room where the discussion was created, identified by `prid`. For rooms inside a team, the parent will be the team's main room, identified by `team.roomId`. For other rooms, this property is undefined.\n* `team`: Represents the team a room is part of. For rooms inside a team, this is the team identified by the `teamId` property. For everything else, this is undefined.\n* `classificationBanner`: The ABAC classification banner that applies to the room, returned at the top level next to `room`. Returned only when the workspace has the ABAC license, ABAC and classification banners are enabled, and a configured banner applies. An ABAC-managed room gets the banner built from its attributes. Rooms that are not ABAC managed, including public and private channels, DMs and discussions, get a banner only from the optional non-ABAC banner list (`nonAbacBanner`) in the banner configuration. Omnichannel rooms never get a banner. The response holds only the resolved banner, never the banner configuration.\n* `abacRequiredAttributes`: The attribute keys that every ABAC room must carry. Returned only when ABAC is enabled and **Enforce ABAC across all workspace rooms** is on. The list is empty when no attribute is required.",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    room: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        ts: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        usernames: Type.Optional(Type.Array(Type.Object({}))),
                        msgs: Type.Optional(Type.Integer()),
                        usersCount: Type.Optional(Type.Integer()),
                        _updatedAt: Type.Optional(Type.String()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                            name: Type.Optional(Type.String()),
                          }),
                        ),
                        default: Type.Optional(Type.Boolean()),
                        lastMessage: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            t: Type.Optional(Type.String()),
                            rid: Type.Optional(Type.String()),
                            ts: Type.Optional(Type.String()),
                            msg: Type.Optional(Type.String()),
                            alias: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            attachments: Type.Optional(Type.Array(Type.Object({}))),
                            file: Type.Optional(
                              Type.Object({
                                _id: Type.Optional(Type.String()),
                                name: Type.Optional(Type.String()),
                                type: Type.Optional(Type.String()),
                              }),
                            ),
                            u: Type.Optional(
                              Type.Object({
                                _id: Type.Optional(Type.String()),
                                username: Type.Optional(Type.String()),
                                name: Type.Optional(Type.String()),
                              }),
                            ),
                            groupable: Type.Optional(Type.Boolean()),
                            drid: Type.Optional(Type.String()),
                            _updatedAt: Type.Optional(Type.String()),
                          }),
                        ),
                        lm: Type.Optional(Type.String()),
                      }),
                    ),
                    classificationBanner: Type.Optional(
                      Type.Object(
                        {
                          style: Type.Optional(Type.Literal('classic')),
                          uppercase: Type.Optional(Type.Boolean()),
                          monospace: Type.Optional(Type.Boolean()),
                          text: Type.Optional(
                            Type.String({ description: 'The banner text shown in the room.' }),
                          ),
                          segments: Type.Optional(
                            Type.Array(
                              Type.Object({
                                attrId: Type.Optional(
                                  Type.String({
                                    description:
                                      'The `id` of the attribute entry in the banner configuration.',
                                  }),
                                ),
                                text: Type.Optional(Type.String()),
                              }),
                              {
                                description:
                                  'One entry per attribute shown in the banner of an ABAC-managed room. Empty for a banner from the non-ABAC banner list.',
                              },
                            ),
                          ),
                          backgroundColor: Type.Optional(
                            Type.String({
                              description: 'The banner background color, in `#RRGGBB` format.',
                            }),
                          ),
                          color: Type.Optional(
                            Type.String({
                              description: 'The banner text color, in `#RRGGBB` format.',
                            }),
                          ),
                        },
                        {
                          description:
                            'The classification banner that applies to the room. Present only when a configured banner applies. Contains the resolved banner only, not the banner configuration.',
                        },
                      ),
                    ),
                    abacRequiredAttributes: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'Attribute keys required in every ABAC room. Present only while ABAC enforcement across all workspace rooms is on.',
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    room: {
                      _id: '66ed2dba40141d95f32c292b',
                      fname: 'new-channel',
                      _updatedAt: '2024-09-20T12:29:08.284Z',
                      customFields: {},
                      topic: '',
                      broadcast: false,
                      encrypted: false,
                      name: 'new-channel',
                      t: 'p',
                      msgs: 3,
                      usersCount: 2,
                      u: { _id: 'C38WSSzrGd2NCjzqJ', username: 'test.cat', name: 'test.cat' },
                      ts: '2024-09-20T08:09:30.417Z',
                      ro: false,
                      teamId: '66c82d78237405fc05fc1ef1',
                      default: false,
                      sysMes: true,
                      lastMessage: {
                        _id: 'xZhJfE4rmaosjHZCe',
                        rid: '66ed2dba40141d95f32c292b',
                        msg: 'testing',
                        alias: null,
                        ts: '2024-09-20T12:27:53.356Z',
                        u: { _id: 'C38WSSzrGd2NCjzqJ', username: 'test.cat', name: 'test.cat' },
                        _updatedAt: '2024-09-20T12:27:53.397Z',
                        urls: [],
                        mentions: [],
                        channels: [],
                        md: [
                          { type: 'PARAGRAPH', value: [{ type: 'PLAIN_TEXT', value: 'testing' }] },
                        ],
                      },
                      lm: '2024-09-20T12:27:53.356Z',
                    },
                    team: {
                      _id: '66c82d78237405fc05fc1ef1',
                      name: 'test-team',
                      type: 0,
                      roomId: '66c82d78237405fc05fc1eef',
                    },
                    parent: {
                      _id: '66c82d78237405fc05fc1eef',
                      fname: 'test-team',
                      name: 'test-team',
                      t: 'c',
                    },
                    success: true,
                  },
                },
                'ABAC enforcement on': {
                  value: {
                    room: {
                      _id: '66ed2dba40141d95f32c292c',
                      fname: 'locked-room',
                      _updatedAt: '2026-10-28T14:44:10.512Z',
                      name: 'locked-room',
                      t: 'p',
                      msgs: 0,
                      usersCount: 1,
                      u: { _id: 'C38WSSzrGd2NCjzqJ', username: 'test.cat', name: 'test.cat' },
                      ts: '2026-10-28T14:40:02.118Z',
                      ro: false,
                      default: false,
                      sysMes: true,
                    },
                    abacRequiredAttributes: ['clearance'],
                    success: true,
                  },
                },
                'ABAC room with classification banner': {
                  value: {
                    room: {
                      _id: '66ed2dba40141d95f32c292d',
                      fname: 'navigation-control',
                      _updatedAt: '2026-10-28T18:20:41.208Z',
                      name: 'navigation-control',
                      t: 'p',
                      msgs: 0,
                      usersCount: 1,
                      u: { _id: 'C38WSSzrGd2NCjzqJ', username: 'test.cat', name: 'test.cat' },
                      ts: '2026-10-28T18:20:40.917Z',
                      ro: false,
                      default: false,
                      sysMes: true,
                    },
                    classificationBanner: {
                      style: 'classic',
                      uppercase: false,
                      monospace: false,
                      text: 'NAV CONTROL',
                      segments: [{ attrId: 'dept', text: 'NAV CONTROL' }],
                      backgroundColor: '#007a33',
                      color: '#FFFFFF',
                    },
                    success: true,
                  },
                },
                'Non-ABAC room with classification banner': {
                  value: {
                    room: {
                      _id: '66ed2dba40141d95f32c292e',
                      fname: 'general-updates',
                      _updatedAt: '2026-10-28T18:05:12.330Z',
                      name: 'general-updates',
                      t: 'c',
                      msgs: 0,
                      usersCount: 1,
                      u: { _id: 'C38WSSzrGd2NCjzqJ', username: 'test.cat' },
                      ts: '2026-10-28T18:05:12.104Z',
                      ro: false,
                      default: false,
                      sysMes: true,
                    },
                    classificationBanner: {
                      style: 'classic',
                      uppercase: false,
                      monospace: false,
                      text: 'UNCLASSIFIED',
                      segments: [],
                      backgroundColor: '#1d74f5',
                      color: '#FFFFFF',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The parameter "roomId" or "roomName" is required [error-roomid-param-not-provided]',
                    errorType: 'error-roomid-param-not-provided',
                  },
                },
                'Room not found': {
                  value: {
                    success: false,
                    error:
                      'The required "roomId" or "roomName" param provided does not match any channel [error-room-not-found]',
                    errorType: 'error-room-not-found',
                  },
                },
                'ABAC room the caller cannot access': {
                  value: { success: false, error: 'not-allowed', errorType: 'Not Allowed' },
                },
                'Private room the caller is not a member of': {
                  value: { success: false, error: 'not-allowed', errorType: 'Not Allowed' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(Type.String()),
          roomName: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.getDiscussions',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Get Room Discussions',
      description:
        "Get all <a href='https://docs.rocket.chat/docs/discussions' target='_blank'>discussions</a> of a room. \n\n### Changelog\n| Version | Description   |\n| ------- | --------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 1.0.0   | Added         |",
      operationId: 'get-api-v1-rooms.getDiscussions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    discussions: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          fname: Type.Optional(Type.String()),
                          _updatedAt: Type.Optional(Type.String()),
                          topic: Type.Optional(Type.String()),
                          prid: Type.Optional(Type.String()),
                          encrypted: Type.Optional(Type.Boolean()),
                          name: Type.Optional(Type.String()),
                          t: Type.Optional(Type.String()),
                          msgs: Type.Optional(Type.Integer()),
                          usersCount: Type.Optional(Type.Integer()),
                          u: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                              name: Type.Optional(Type.String()),
                            }),
                          ),
                          ts: Type.Optional(Type.String()),
                          ro: Type.Optional(Type.Boolean()),
                          default: Type.Optional(Type.Boolean()),
                          sysMes: Type.Optional(Type.Boolean()),
                          lastMessage: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              rid: Type.Optional(Type.String()),
                              msg: Type.Optional(Type.String()),
                              ts: Type.Optional(Type.String()),
                              u: Type.Optional(
                                Type.Object({
                                  _id: Type.Optional(Type.String()),
                                  username: Type.Optional(Type.String()),
                                  name: Type.Optional(Type.String()),
                                }),
                              ),
                              _updatedAt: Type.Optional(Type.String()),
                              urls: Type.Optional(Type.Array(Type.Object({}))),
                              mentions: Type.Optional(Type.Array(Type.Object({}))),
                              channels: Type.Optional(Type.Array(Type.Object({}))),
                              md: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    type: Type.Optional(Type.String()),
                                    value: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          type: Type.Optional(Type.String()),
                                          value: Type.Optional(Type.String()),
                                        }),
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                            }),
                          ),
                          lm: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    discussions: [
                      {
                        _id: '6514d34ea2f73c7460e18cb4',
                        fname: 'test-discussion',
                        _updatedAt: '2023-09-28T01:14:04.275Z',
                        topic: 'general',
                        prid: 'GENERAL',
                        encrypted: false,
                        name: 'M75nSgA3uYsnTbKRu',
                        t: 'c',
                        msgs: 1,
                        usersCount: 1,
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie', name: 'test test' },
                        ts: '2023-09-28T01:13:50.574Z',
                        ro: false,
                        default: false,
                        sysMes: true,
                        lastMessage: {
                          _id: 'pnm4kh84HfncDEZj7',
                          rid: '6514d34ea2f73c7460e18cb4',
                          msg: 'Hi guys , this is for SWE team',
                          ts: '2023-09-28T01:14:04.119Z',
                          u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie', name: 'test test' },
                          _updatedAt: '2023-09-28T01:14:04.233Z',
                          urls: [],
                          mentions: [],
                          channels: [],
                          md: [
                            {
                              type: 'PARAGRAPH',
                              value: [
                                { type: 'PLAIN_TEXT', value: 'Hi guys , this is for SWE team' },
                              ],
                            },
                          ],
                        },
                        lm: '2023-09-28T01:14:04.119Z',
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomName: Type.Optional(Type.String()),
          roomId: Type.Optional(Type.String()),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.get',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Get Rooms',
      description:
        'Get all opened rooms (all joined public & private channels and all DMs) of the authenticated user.\n\n### Changelog\n| Version | Description   |\n| ------- | --------------|\n| 0.72.0  | Added         |',
      operationId: 'get-api-v1-rooms.get',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    update: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          ts: Type.Optional(Type.String()),
                          t: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          usernames: Type.Optional(Type.Array(Type.String())),
                          msgs: Type.Optional(Type.Integer()),
                          usersCount: Type.Optional(Type.Integer()),
                          _updatedAt: Type.Optional(Type.String()),
                          u: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                              name: Type.Optional(Type.String()),
                            }),
                          ),
                          default: Type.Optional(Type.Boolean()),
                          lastMessage: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              t: Type.Optional(Type.String()),
                              rid: Type.Optional(Type.String()),
                              ts: Type.Optional(Type.String()),
                              msg: Type.Optional(Type.String()),
                              alias: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              attachments: Type.Optional(Type.Array(AttachmentSchema)),
                              file: Type.Optional(
                                Type.Object({
                                  _id: Type.Optional(Type.String()),
                                  name: Type.Optional(Type.String()),
                                  type: Type.Optional(Type.String()),
                                }),
                              ),
                              u: Type.Optional(
                                Type.Object({
                                  _id: Type.Optional(Type.String()),
                                  username: Type.Optional(Type.String()),
                                  name: Type.Optional(Type.String()),
                                }),
                              ),
                              groupable: Type.Optional(Type.Boolean()),
                              drid: Type.Optional(Type.String()),
                              _updatedAt: Type.Optional(Type.String()),
                              urls: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    url: Type.Optional(Type.String()),
                                    meta: Type.Optional(Type.Object({})),
                                  }),
                                ),
                              ),
                              mentions: Type.Optional(Type.Array(Type.Object({}))),
                              channels: Type.Optional(Type.Array(Type.Object({}))),
                              md: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    type: Type.Optional(Type.String()),
                                    value: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          type: Type.Optional(Type.String()),
                                          value: Type.Optional(Type.String()),
                                        }),
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                            }),
                          ),
                          lm: Type.Optional(Type.String()),
                          uids: Type.Optional(Type.Array(Type.String())),
                          ro: Type.Optional(Type.Boolean()),
                          sysMes: Type.Optional(Type.Boolean()),
                        }),
                      ),
                    ),
                    remove: Type.Optional(Type.Array(Type.Object({}))),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    update: [
                      {
                        _id: 'GENERAL',
                        ts: '2024-02-14T14:34:49.365Z',
                        t: 'c',
                        name: 'general',
                        usernames: [],
                        msgs: 55,
                        usersCount: 36,
                        _updatedAt: '2024-07-16T08:49:34.732Z',
                        u: { _id: 'rocket.cat', username: 'rocket.cat', name: 'Rocket.Cat' },
                        default: true,
                        lastMessage: {
                          _id: '668fc2bbffe932842327c1ff',
                          t: 'discussion-created',
                          rid: 'GENERAL',
                          ts: '2024-07-11T11:32:11.220Z',
                          msg: 'Discussion',
                          u: { _id: '5m4hjvzCTRCqwPrD2', username: 'Rama', name: 'Raghav Ram' },
                          groupable: false,
                          drid: '668fc2bbffe932842327c1fd',
                          _updatedAt: '2024-07-11T11:32:11.220Z',
                        },
                        lm: '2024-07-11T11:32:11.220Z',
                      },
                      {
                        _id: 'WbYJfC5kTArcECGkpfZ3bvXC72pobjFPLJ',
                        t: 'd',
                        usernames: ['user2', 'user1'],
                        usersCount: 2,
                        msgs: 2,
                        ts: '2024-07-10T13:48:14.998Z',
                        uids: ['WbYJfC5kTArcECGkp', 'fZ3bvXC72pobjFPLJ'],
                        default: false,
                        ro: false,
                        sysMes: true,
                        _updatedAt: '2024-07-10T13:48:28.300Z',
                        lastMessage: {
                          _id: 'XHjLcN3pCe8snaoTm',
                          rid: 'WbYJfC5kTArcECGkpfZ3bvXC72pobjFPLJ',
                          msg: 'again',
                          ts: '2024-07-10T13:48:28.262Z',
                          u: { _id: 'fZ3bvXC72pobjFPLJ', username: 'user1', name: 'user1' },
                          _updatedAt: '2024-07-10T13:48:28.296Z',
                          urls: [],
                          mentions: [],
                          channels: [],
                          md: [
                            { type: 'PARAGRAPH', value: [{ type: 'PLAIN_TEXT', value: 'again' }] },
                          ],
                        },
                        lm: '2024-07-10T13:48:28.262Z',
                      },
                      {
                        _id: 'fZ3bvXC72pobjFPLJrocket.cat',
                        t: 'd',
                        usernames: ['user1', 'rocket.cat'],
                        usersCount: 2,
                        msgs: 15,
                        ts: '2024-02-21T02:00:01.657Z',
                        uids: ['fZ3bvXC72pobjFPLJ', 'rocket.cat'],
                        default: false,
                        ro: false,
                        sysMes: true,
                        _updatedAt: '2024-07-17T02:00:05.203Z',
                        lastMessage: {
                          rid: 'fZ3bvXC72pobjFPLJrocket.cat',
                          msg: '*Update your Rocket.Chat*\nNew version available (6.10.0)\nhttps://github.com/RocketChat/Rocket.Chat/releases/tag/6.10.0',
                          ts: '2024-07-17T02:00:05.161Z',
                          u: { _id: 'rocket.cat', username: 'rocket.cat', name: 'Rocket.Cat' },
                          _id: 'c4PzLLTy4fDSCmm4F',
                          _updatedAt: '2024-07-17T02:00:05.198Z',
                          urls: [
                            {
                              url: 'https://github.com/RocketChat/Rocket.Chat/releases/tag/6.10.0',
                              meta: {},
                            },
                          ],
                          mentions: [],
                          channels: [],
                          md: [
                            {
                              type: 'PARAGRAPH',
                              value: [
                                {
                                  type: 'BOLD',
                                  value: [{ type: 'PLAIN_TEXT', value: 'Update your Rocket.Chat' }],
                                },
                              ],
                            },
                            {
                              type: 'PARAGRAPH',
                              value: [
                                { type: 'PLAIN_TEXT', value: 'New version available (6.10.0)' },
                              ],
                            },
                            {
                              type: 'PARAGRAPH',
                              value: [
                                {
                                  type: 'LINK',
                                  value: {
                                    src: {
                                      type: 'PLAIN_TEXT',
                                      value:
                                        'https://github.com/RocketChat/Rocket.Chat/releases/tag/6.10.0',
                                    },
                                    label: [
                                      {
                                        type: 'PLAIN_TEXT',
                                        value:
                                          'https://github.com/RocketChat/Rocket.Chat/releases/tag/6.10.0',
                                      },
                                    ],
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        lm: '2024-07-17T02:00:05.161Z',
                      },
                    ],
                    remove: [],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ updatedSince: Type.Optional(Type.String()) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.join',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Join a Room',
      description:
        "Join a room of any type, including public channels, private groups, and discussions. Unlike the <a href='https://developer.rocket.chat/apidocs/join-a-channel' target='_blank'>channels.join</a> endpoint, which only joins public channels, this endpoint applies to all kinds of rooms. \n\n### Changelog\n| Version      | Description |\n| ------------ | ----------- |\n| 8.6.0   | Added       |",
      operationId: 'post-api-v1-rooms.join',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    room: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        fname: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        msgs: Type.Optional(Type.Integer()),
                        usersCount: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        default: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    room: {
                      _id: 'ByehQjC44FwMeiLbX',
                      name: 'general',
                      fname: 'general',
                      t: 'c',
                      msgs: 8,
                      usersCount: 2,
                      u: {
                        _id: 'rocketchat.internal.admin.test',
                        username: 'rocketchat.internal.admin.test',
                      },
                      ts: '2026-01-16T12:00:04.783Z',
                      ro: false,
                      sysMes: true,
                      default: true,
                      _updatedAt: '2026-01-16T12:06:30.426Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Invalid params': {
                  value: {
                    success: false,
                    error: "Match error: Missing key 'roomId'",
                    errorType: 'error-invalid-params',
                  },
                },
                'Room not found': {
                  value: {
                    success: false,
                    error:
                      'The required "roomId" or "roomName" param provided does not match any channel [error-room-not-found]',
                    errorType: 'error-room-not-found',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object(
            {
              roomId: Type.String({
                description: 'The ID of the room to join. Provide either `roomId` or `roomName`.',
                examples: ['ByehQjC44FwMeiLbX'],
              }),
              joinCode: Type.Optional(
                Type.String({
                  description:
                    "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
                  examples: ['1234'],
                }),
              ),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              roomName: Type.String({
                description: 'The name of the room to join. Provide either `roomId` or `roomName`.',
                examples: ['general'],
              }),
              joinCode: Type.Optional(
                Type.String({
                  description:
                    "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
                  examples: ['1234'],
                }),
              ),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.leave',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Leave Room',
      description:
        'Leave a room. The following permissions are required:\n* `leave-c`: To leave a public room.\n* `leave-p`: To leave private room.\n\n### Changelog\n| Version | Description   |\n| ------- | --------------|\n| 0.72.0  | Added         |',
      operationId: 'post-api-v1-rooms.leave',
      responses: { '200': TrueSuccessResponse, '401': AuthorizationErrorResponse },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(
            Type.String({
              description: 'The room ID that you want to leave.',
              examples: ['ByehQjC44FwMeiLbX'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.delete',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Delete Room',
      description:
        "Delete a room from the workspace. The following permissions are required:\n* `delete-c`: To delete a public room.\n* `delete-d`: To delete direct messages.\n* `delete-p`: To delete private rooms.\n* `delete-team`: To delete a team.\n* `delete-team-channel`: To delete a channel within a team, also requires the `delete-c` permission.\n* `delete-team-group`: To delete a private channel within a team, also requires the `delete-p` permission.\n\n> You can't use this endpoint to delete a team's main room. Use [Delete a Team endpoint](https://developer.rocket.chat/apidocs/delete-a-team) instead.\n\n### Changelog\n| Version | Description   |\n| ------- | --------------|\n| 5.4.0   | Added         |",
      operationId: 'get-api-v1-rooms.delete',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1: Missing roomId': {
                  value: { success: false, error: "The 'roomId' param is required" },
                },
                'Example 2: Missing Permission': { value: { success: true, error: 'string' } },
                'Example 3: Cannot Delete Team Channel': {
                  value: {
                    success: false,
                    error: 'Cannot delete a team channel [error-cannot-delete-team-channel]',
                    errorType: 'error-cannot-delete-team-channel',
                    details: { method: 'eraseRoom' },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description: 'The room ID that you want to delete.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.favorite',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Favorite/Unfavourite a Room',
      description:
        'Mark/Unmark a room as favourite.\n\n### Changelog\n| Version | Description   |\n| ------- | --------------|\n| 0.64.0   | Added        |',
      operationId: 'post-api-v1-rooms.favorite',
      responses: { '200': TrueSuccessResponse, '401': AuthorizationErrorResponse },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description:
              "The room ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value. You must be a member of the room.",
          }),
          favorite: Type.Boolean({
            description: 'A boolean to mark the room as favourite or not.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.autocomplete.availableForTeams',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Autocomplete Room Name for Team',
      description: 'Autocompletes room name available for conversion to team.',
      operationId: 'get-api-v1-rooms.autocomplete.availableForTeams',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    items: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          fname: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          t: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'Match error': {
                  value: {
                    items: [{ _id: 'siyr2oWQJBjQjhLwr', fname: 'try', name: 'try', t: 'c' }],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.autocomplete.channelAndPrivate',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Autocomplete Room Name for Private and Public Rooms',
      operationId: 'get-api-v1-rooms.autocomplete.channelAndPrivate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    items: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          fname: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          t: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    items: [
                      {
                        _id: '664f0d525df46832f75b1860',
                        fname: 'rancher',
                        name: 'rancher',
                        t: 'p',
                      },
                      { _id: '6630e94ad2226209149c67e2', fname: 'random', name: 'random', t: 'c' },
                      {
                        _id: '664f148f5df46832f75b18b2',
                        fname: 'ranmowe',
                        name: 'ranmowe',
                        t: 'p',
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Selector Param Required': {
                  value: { success: false, error: "The 'selector' param is required" },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      description:
        'List the public and private rooms whose names match a given string, excluding <a href="https://docs.rocket.chat/docs/discussions" target="_blank">discussions</a>, <a href="https://docs.rocket.chat/docs/direct-messages" target="_blank">DMs</a>, and <a href="https://docs.rocket.chat/docs/omnichannel" target="_blank">omnichannel rooms</a>. The endpoint is valuable when performing search operations. It returns only rooms that the user belongs to.',
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ selector: Type.String({ examples: ['{"name":"ran"}'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.autocomplete.adminRooms',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Admin Autocomplete Room Name for Private and Public Rooms',
      operationId: 'get-api-v1-rooms.autocomplete.adminRooms',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    items: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          fname: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          t: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    items: [
                      {
                        _id: '664f0d815df46832f75b1877',
                        fname: 'rangig',
                        name: 'Ch9xkYwGHnsLe7CQR',
                        t: 'c',
                      },
                      {
                        _id: '664f0d525df46832f75b1860',
                        fname: 'rancher',
                        name: 'rancher',
                        t: 'p',
                      },
                      { _id: '6630e94ad2226209149c67e2', fname: 'random', name: 'random', t: 'c' },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Selector Param Required': {
                  value: { success: false, error: "The 'selector' param is required" },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      description:
        'List public and private rooms whose names match a given string, excluding <a href="https://docs.rocket.chat/docs/direct-messages" target="_blank">DMs</a>, and <a href="https://docs.rocket.chat/docs/omnichannel" target="_blank">omnichannel rooms</a>. This endpoint is valuable when performing search operations. Only workspace administrators can use it. Any one of the following permissions are required:\n* `view-room-administration`\n* `can-audit`',
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ selector: Type.String({ examples: ['{"name":"ran"}'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.adminRooms.getRoom',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Get Admin of Room',
      description:
        'Retrieves the admin of a room.\n\nPermission required: `view-room-administration`\n\n### Changelog\n| Version | Description     |\n| ------- | --------------- |\n| 8.7.0   | Restored `customFields` in the response |\n| 2.4.0   | Added           |',
      operationId: 'get-api-v1-rooms.adminRooms.getRoom',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    _id: Type.Optional(Type.String()),
                    name: Type.Optional(Type.String()),
                    fname: Type.Optional(Type.String()),
                    t: Type.Optional(Type.String()),
                    msgs: Type.Optional(Type.Integer()),
                    usersCount: Type.Optional(Type.Integer()),
                    u: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        username: Type.Optional(Type.String()),
                      }),
                    ),
                    ro: Type.Optional(Type.Boolean()),
                    default: Type.Optional(Type.Boolean()),
                    customFields: Type.Optional(
                      Type.Object({}, { description: 'The custom fields set on the room.' }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    _id: 'ukFsHiySDhMkQyyyF',
                    name: 'freightwave',
                    fname: 'freightwave',
                    t: 'p',
                    msgs: 4,
                    usersCount: 1,
                    u: { _id: 'Gd6iymRZBK4C6wqHN', username: 'bruno.raymundo' },
                    ro: false,
                    default: false,
                    customFields: { department: 'engineering', priority: 'high' },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ rid: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.saveRoomSettings',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Save Room Settings',
      description:
        'Updates the settings of an existing room.\n\nFor ABAC-managed rooms, the following guardrails apply:\n\n- Changing `roomAnnouncement`, `roomTopic`, or `roomDescription` is rejected with `error-action-not-allowed`.\n- Setting `default: true` on an ABAC-managed room is rejected with `error-action-not-allowed`.\n- Changing `roomType` from `p` to `c` is rejected with `error-action-not-allowed`. The same guard applies to private rooms in ABAC-managed private teams.\n- When `roomType` changes to `c` (public) and conversion is allowed, existing room ABAC attributes are cleared as part of the conversion.\n\nPermission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ------------|\n| 8.5.0   | Added ABAC guardrails: announcement, topic, description, default flag, and conversion to public are blocked on ABAC-managed rooms. |\n| 3.13.0  | Added       |',
      operationId: 'post-api-v1-rooms.saveRoomSettings',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    rid: Type.Optional(Type.String()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: { Success: { value: { rid: 'JZ8Y2dLfYhsg323Rf', success: true } } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                    details: Type.Optional(
                      Type.Object({
                        method: Type.Optional(Type.String()),
                        action: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Invalid room': {
                  value: {
                    success: false,
                    error: 'Invalid room [error-invalid-room]',
                    errorType: 'error-invalid-room',
                  },
                },
                'ABAC-managed room type conversion blocked': {
                  value: {
                    success: false,
                    error:
                      'Changing an ABAC managed private room to public is not allowed [error-action-not-allowed]',
                    errorType: 'error-action-not-allowed',
                    details: { method: 'saveRoomSettings', action: 'Change_Room_Type' },
                  },
                },
                'ABAC-managed room default blocked': {
                  value: {
                    success: false,
                    error:
                      'Setting an ABAC managed room as default is not allowed [error-action-not-allowed]',
                    errorType: 'error-action-not-allowed',
                    details: { method: 'saveRoomSettings', action: 'Viewing_room_administration' },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.String({ description: 'The room ID.' }),
          roomName: Type.Optional(Type.String({ description: 'The name of the room.' })),
          roomDescription: Type.Optional(
            Type.String({ description: 'The description of the room.' }),
          ),
          roomAvatar: Type.Optional(Type.String({ description: 'The base64 image.' })),
          featured: Type.Optional(
            Type.Boolean({ description: 'Whether the room is featured or not.' }),
          ),
          roomTopic: Type.Optional(Type.String({ description: 'The topic of the room.' })),
          roomAnnouncement: Type.Optional(
            Type.String({ description: 'The announcement of the room.' }),
          ),
          roomCustomFields: Type.Optional(
            Type.Object({}, { description: 'An object of the custom fields of the room.' }),
          ),
          roomType: Type.Optional(
            Type.String({
              description:
                'The type of the room. It could be `c` for public rooms or `p` for private rooms.',
            }),
          ),
          readOnly: Type.Optional(
            Type.Boolean({ description: 'Whether the room is read-only or not.' }),
          ),
          reactWhenReadOnly: Type.Optional(
            Type.Boolean({ description: 'Whether users can react when the room is read-only.' }),
          ),
          systemMessages: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The system messages that the room supports.',
            }),
          ),
          default: Type.Optional(
            Type.Boolean({ description: 'Whether the room is the default room or not.' }),
          ),
          joinCode: Type.Optional(Type.String({ description: 'The join code of the room.' })),
          streamingOptions: Type.Optional(
            Type.Object({}, { description: 'The streaming options of the room.' }),
          ),
          retentionEnabled: Type.Optional(
            Type.Boolean({ description: 'Whether retention is enabled for the room or not.' }),
          ),
          retentionMaxAge: Type.Optional(
            Type.String({
              description: 'The maximum age (in days) of messages to be retained in the room.',
            }),
          ),
          retentionExcludePinned: Type.Optional(
            Type.Boolean({
              description: 'Whether to exclude pinned messages from retention or not.',
            }),
          ),
          retentionFilesOnly: Type.Optional(
            Type.Boolean({ description: 'Whether to retain only files in the room or not.' }),
          ),
          retentionIgnoreThreads: Type.Optional(
            Type.Boolean({
              description: 'Whether to ignore threads when retaining messages or not.',
            }),
          ),
          retentionOverrideGlobal: Type.Optional(
            Type.Boolean({
              description: 'Whether to override the global retention settings for the room or not.',
            }),
          ),
          encrypted: Type.Optional(
            Type.Boolean({ description: 'Whether the room is encrypted or not.' }),
          ),
          favorite: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'The favorite settings of the room. Whether the room is marked as favorite and whether it is set as the default room.',
              },
            ),
          ),
          sidepanel: Type.Optional(
            Type.Object(
              {
                items: Type.Optional(
                  Type.Array(Type.String({ examples: ['["discussions", "channels"]'] }), {
                    description: 'The options are `discussions` and `channels`.',
                  }),
                ),
              },
              {
                description:
                  "List the team's channels or discussions to be displayed in the sidepanel.",
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.nameExists',
    describeRoute({
      summary: 'Check if Room Name Exists',
      description: 'Check if the room name exists',
      tags: ['Rooms'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    exists: Type.Optional(Type.Boolean()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: { Success: { value: { exists: true, success: true } } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'roomName is required': {
                  value: {
                    success: false,
                    error: "must have required property 'roomName' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-rooms.nameExists',
    }),
    validator('query', toStandardSchemaV1(Type.Object({ roomName: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.changeArchivationState',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Change Room Archive State',
      description:
        'Archive or unarchive a room. Permissions required:\n* `archive-room`: To archive a room.\n* `unarchive-room`: To unarchive a room.\n\n### Changelog\n| Version | Description      |\n| ------- | ---------------- |\n| 3.3.0  | Added             |',
      operationId: 'post-api-v1-rooms.autocomplete.channelAndPrivate',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                    details: Type.Optional(Type.Object({ method: Type.Optional(Type.String()) })),
                  }),
                ),
              ),
              examples: {
                'Invalid Room': {
                  value: {
                    success: false,
                    error: 'Invalid room [error-invalid-room]',
                    errorType: 'error-invalid-room',
                    details: { method: 'unarchiveRoom' },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.String({ description: 'The room Id.' }),
          action: Type.String({ description: 'It can either be archive or otherwise unarchived.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.export',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Export Room',
      description:
        'Export room messages to a file or email. When exporting to a file, the ZIP file is stored in the `/tmp` directory on the Rocket.Chat server, and its details are recorded in the `rocketchat_user_data_files` collection in MongoDB.\n\nPermission required: `mail-messages`\n\n### Changelog\n\n| Version | Description                          |\n| ------- | ------------------------------------ |\n| 3.8.0   | Added                                |\n',
      operationId: 'post-api-v1-rooms.export',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Invalid Room ID': {
                  value: {
                    success: false,
                    error: '[error-invalid-room]',
                    errorType: 'error-invalid-room',
                  },
                },
                'Invalid Format': {
                  value: {
                    success: false,
                    error: '[error-invalid-format]',
                    errorType: 'error-invalid-format',
                  },
                },
                'Invalid Params': {
                  value: {
                    success: false,
                    error: '[error-invalid-params]',
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.String({ description: 'The room ID.' }),
          type: Type.String({
            description:
              'How you want the room to be exported. The type of export selected determines the remaining required parameters. It can be either `email` or `file`.',
          }),
          dateFrom: Type.Optional(
            Type.String({
              description:
                'Start date to begin fetching. Use `dateFrom` if  the type is `file`. By default, it selects the oldest possible date.',
            }),
          ),
          dateTo: Type.Optional(
            Type.String({
              description:
                'End date for fetching. By default it selects the current date. Use `dateTo` if  the `type` is  `file`.',
            }),
          ),
          format: Type.Optional(
            Type.String({
              description:
                'The file type to export as. It can either be `html` or `json`. Use `format` if  the `type` is  `file`.',
            }),
          ),
          toUsers: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of users that should recieve the export. ecieve the export. It is required if `type` is `email`.',
            }),
          ),
          toEmails: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of any additional emails that should recieve the export. It is required if `type` is `email`. ',
            }),
          ),
          messages: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of  messageId for  the messages that should be exported. It is required if `type` is `email`.  ',
            }),
          ),
          subject: Type.Optional(
            Type.String({
              description: 'The subject of the email. It is required if `type` is `email`. ',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.muteUser',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Mute User in Room',
      description:
        'Mute a particular user in a room. Permission required: `mute-user`. The room becomes read-only for the muted user. They can still view messages but cannot send any until unmuted.\n\n### Changelog\n\n| Version | Description                          |\n| ------- | ------------------------------------ |\n| 6.8.0   | Added                                |\n',
      operationId: 'post-api-v1-rooms.muteUser',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Invalid User': {
                  value: {
                    success: false,
                    error:
                      'The required "userId" or "username" param provided does not match any users [error-invalid-user]',
                    errorType: 'error-invalid-user',
                  },
                },
                'Invalid Params': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'userId'\n must have required property 'username'\n must match exactly one schema in oneOf [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.String({
            description:
              'The user that you want to mute. Alternatively, use the `username` parameter and enter the username as the value.',
            examples: ['CkCPNfjfhiwWLqC'],
          }),
          roomId: Type.String({ description: 'The room ID.', examples: ['JZ8Y2dLfYhsg323Rf'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.unmuteUser',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Unmute User in Room',
      description:
        'Unmute a particular user in a room. Permission required: `mute-user`\n\n### Changelog\n\n| Version | Description                          |\n| ------- | ------------------------------------ |\n| 6.8.0   | Added                                |\n',
      operationId: 'post-api-v1-rooms.unmuteUser',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Invalid User': {
                  value: {
                    success: false,
                    error:
                      'The required "userId" or "username" param provided does not match any users [error-invalid-user]',
                    errorType: 'error-invalid-user',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'userId'\n must have required property 'username'\n must match exactly one schema in oneOf [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.String({
            description:
              'The user that you want to unmute. Alternatively, use the `username` parameter.',
            examples: ['CkCPNfjfhiwWLqC'],
          }),
          roomId: Type.String({ description: 'The room ID.', examples: ['JZ8Y2dLfYhsg323Rf'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.createDiscussion',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Create Discussion',
      description:
        'Creates a new discussion for the room. It requires at least one of the following permissions: `start-discussion` OR `start-discussion-other-user`, AND must be with the following setting enabled: `Discussion_enabled`.\nThe caller must be a member of the parent room. Apps are exempt from this check.\n\nWhen **Force end-to-end encryption on private rooms** is enabled, you cannot create a discussion under an unencrypted private room. Make the parent room public or enable encryption on it before creating the discussion.\n\n### Changelog\n| Version | Description                                                                                   |\n| ------- | --------------------------------------------------------------------------------------------- |\n| 9.0.0   | Requires the caller to be a member of the parent room. Apps are exempt.                       |\n| 8.8.0   | Added forced encryption checks for private-room discussions.                                      |\n| 1.0.0   | Added                                                                                         |',
      operationId: 'post-api-v1-rooms.createDiscussion',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    discussion: Type.Optional(
                      Type.Object({
                        rid: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        fname: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        msgs: Type.Optional(Type.Integer()),
                        usersCount: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        topic: Type.Optional(Type.String()),
                        prid: Type.Optional(Type.String()),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        default: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                        _id: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    discussion: {
                      rid: 'cgk88DHLHexwMaFWh',
                      name: 'WJNEAM7W45wRYitHo',
                      fname: 'Discussion Name',
                      t: 'p',
                      msgs: 0,
                      usersCount: 0,
                      u: {
                        _id: 'rocketchat.internal.admin.test',
                        username: 'rocketchat.internal.admin.test',
                      },
                      topic: 'general',
                      prid: 'GENERAL',
                      ts: '2019-04-03T01:35:32.271Z',
                      ro: false,
                      sysMes: true,
                      default: false,
                      _updatedAt: '2019-04-03T01:35:32.280Z',
                      _id: 'cgk88DHLHexwMaFWh',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                    details: Type.Optional(Type.Object({ method: Type.Optional(Type.String()) })),
                  }),
                ),
              ),
              examples: {
                'Private room encryption is enforced': {
                  value: {
                    success: false,
                    error:
                      'Workspace policy requires all private rooms to be encrypted. To create this discussion, make the parent channel public or enable encryption on it. [error-encrypted-private-rooms-enforced-discussion]',
                    errorType: 'error-encrypted-private-rooms-enforced-discussion',
                  },
                },
                'Not a member of the parent room': {
                  value: {
                    success: false,
                    error: 'You must join the room to create a discussion [error-user-not-in-room]',
                    errorType: 'error-user-not-in-room',
                    details: { method: 'DiscussionCreation' },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          prid: Type.String({ description: 'Parent room ID of the discussion.' }),
          t_name: Type.String({ description: 'Discussion name.' }),
          users: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Array of users to join in the discussion, if not provided, it will be an empty array. (Note: if provided, it must be an array).',
            }),
          ),
          pmid: Type.Optional(
            Type.String({
              description: 'Parent message ID (if the discussion comes from a message).',
            }),
          ),
          reply: Type.Optional(Type.String({ description: 'The reply of the discussion.' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.images',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Get Room Images',
      description: 'Retrieves the images of a room that you are a member of.',
      operationId: 'get-api-v1-rooms.images',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    files: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          size: Type.Optional(Type.Integer()),
                          type: Type.Optional(Type.String()),
                          rid: Type.Optional(Type.String()),
                          userId: Type.Optional(Type.String()),
                          store: Type.Optional(Type.String()),
                          _updatedAt: Type.Optional(Type.String()),
                          identify: Type.Optional(
                            Type.Object({
                              format: Type.Optional(Type.String()),
                              size: Type.Optional(
                                Type.Object({
                                  width: Type.Optional(Type.Integer()),
                                  height: Type.Optional(Type.Integer()),
                                }),
                              ),
                            }),
                          ),
                          complete: Type.Optional(Type.Boolean()),
                          etag: Type.Optional(Type.String()),
                          path: Type.Optional(Type.String()),
                          progress: Type.Optional(Type.Integer()),
                          token: Type.Optional(Type.String()),
                          uploadedAt: Type.Optional(Type.String()),
                          uploading: Type.Optional(Type.Boolean()),
                          url: Type.Optional(Type.String()),
                          typeGroup: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    files: [
                      {
                        _id: '666fdecb4ac1a8e6404ededd',
                        name: 'oauth-screen.png',
                        size: 78441,
                        type: 'image/png',
                        rid: '6630e42b72f069422b1022c1',
                        userId: 'yuT9xp9eEd6HqB3n8',
                        store: 'GridFS:Uploads',
                        _updatedAt: '2024-06-17T06:59:23.608Z',
                        identify: { format: 'png', size: { width: 1580, height: 884 } },
                        complete: true,
                        etag: 'yvaG9cjz6YRRdMg4L',
                        path: '/file-upload/666fdecb4ac1a8e6404ededd/oauth-screen.png',
                        progress: 1,
                        token: '1888eA0A0B',
                        uploadedAt: '2024-06-17T06:59:23.602Z',
                        uploading: false,
                        url: 'https://pro.writing-demo.dev.rocket.chat/file-upload/666fdecb4ac1a8e6404ededd/oauth-screen.png',
                        typeGroup: 'image',
                      },
                      {
                        _id: '666fddea4ac1a8e6404eded7',
                        name: '11.jpg',
                        size: 83832,
                        type: 'image/jpeg',
                        rid: '6630e42b72f069422b1022c1',
                        userId: 'yuT9xp9eEd6HqB3n8',
                        store: 'GridFS:Uploads',
                        _updatedAt: '2024-06-17T06:55:38.044Z',
                        identify: { format: 'jpeg', size: { width: 839, height: 932 } },
                        complete: true,
                        etag: '3jZf7SJZFCPpf9JK8',
                        path: '/file-upload/666fddea4ac1a8e6404eded7/11.jpg',
                        progress: 1,
                        token: '498bb849C8',
                        uploadedAt: '2024-06-17T06:55:38.029Z',
                        uploading: false,
                        url: 'https://pro.writing-demo.dev.rocket.chat/file-upload/666fddea4ac1a8e6404eded7/11.jpg',
                        typeGroup: 'image',
                      },
                    ],
                    count: 50,
                    offset: 0,
                    total: 2,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Invalid Params': {
                  value: {
                    success: false,
                    error: "must have required property 'roomId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ examples: ['6630e42b72f069422b1022c1'] }),
          startingFromId: Type.Optional(Type.String()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/audit/rooms.members',
    describeRoute({
      summary: 'Audit and Get Room Members',
      tags: ['Rooms'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    members: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          status: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          username: Type.Optional(Type.String()),
                          _updatedAt: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    members: [
                      {
                        _id: 'FSA63o85Poa2EQvAH',
                        status: 'offline',
                        name: 'cat kate',
                        username: 'cat.kate',
                        _updatedAt: '2024-08-27T09:07:03.795Z',
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'roomId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      operationId: 'get-api-v1-audit-rooms.members',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nAudit any public or private room and view the room members. You don\'t need to be a member of the room.\n\nPermission required: `view-members-list-all-rooms`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 6.12.0   | Added       |',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ examples: ['66cd971f6fcbb8e8b3cf8e69'] }),
          filter: Type.Optional(Type.String()),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Any()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.membersOrderedByRole',
    describeRoute({
      summary: 'Get Room Members Ordered by Role',
      tags: ['Rooms'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    members: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          username: Type.Optional(Type.String()),
                          status: Type.Optional(Type.String()),
                          _updatedAt: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          roles: Type.Optional(Type.Array(Type.String())),
                        }),
                      ),
                    ),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    members: [
                      {
                        _id: 'C38WSSzrGd2NCjzqJ',
                        username: 'test.cat',
                        status: 'online',
                        _updatedAt: '2025-01-22T07:49:47.830Z',
                        name: 'test.cat',
                        roles: ['owner'],
                      },
                      {
                        _id: 'P2dgWPPw5veigwcdK',
                        status: 'offline',
                        _updatedAt: '2025-01-22T07:13:19.734Z',
                        name: 'Fun Smith',
                        username: 'fun.smith',
                        roles: ['moderator'],
                      },
                      {
                        _id: 'CNmyTxexxauJ4wrTW',
                        username: 'agent1',
                        status: 'offline',
                        _updatedAt: '2025-01-22T07:32:57.238Z',
                        name: 'agent1',
                      },
                      {
                        _id: 'FSA63o85Poa2EQvAH',
                        status: 'offline',
                        name: 'cat kate',
                        username: 'cat.kate',
                        _updatedAt: '2025-01-22T08:04:12.251Z',
                        roles: ['leader'],
                      },
                    ],
                    count: 4,
                    offset: 0,
                    total: 4,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'roomId'\n must have required property 'roomName'\n must match exactly one schema in oneOf [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      operationId: 'get-api-v1-rooms.membersOrderedByRole',
      description:
        'Get room members ordered by their roles. This endpoint sorts the members according to their role in the room in the order `Owners` > `Moderators` > all other members. This can be reversed using the query paramter `sort={"rolePriority":-1}`. You need not be a member of the room.\n\nIf the room is a broadcast room, you need the `view-broadcast-member-list` permission to view the room members.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Returns `403` instead of `401` when the caller is not authorized.       |\n| 7.3.0   | Added       |',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ examples: ['66cd971f6fcbb8e8b3cf8e69'] }),
          roomName: Type.Optional(Type.String({ examples: ['test-team'] })),
          filter: Type.Optional(Type.String({ examples: ['user'] })),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String()),
          status: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.create',
    describeRoute({
      tags: ['Teams'],
      summary: 'Create a New Team',
      description:
        "Create a new public or private team in the workspace.\n\nPermission required: `create-team`. When you create a team from an existing room by passing `room.id`, you also need the `edit-room` permission for that room. To create an ABAC-managed private team with `abacAttributes`, you also need the `create-abac-managed-room` permission.\n\nWhile **Enforce ABAC across all workspace rooms** is on, new private teams must be ABAC-managed and carry every attribute listed in **Attributes required in all ABAC rooms**.\n\nCreating a team from an existing room with `room.id` removes that room's ABAC attributes and records the removal in the ABAC audit log. If the room has attributes, you also need the `abac-management` and `manage-abac-admin-rooms` permissions or `edit-room-abac-attributes` in that room.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Creating a team from an existing room removes the room's ABAC attributes. |\n| 9.0.0   | Added the `abacAttributes` parameter and the `skippedMembers` response field. |\n| 8.7.0   | Enforced room permission checks when creating a team from an existing room. |\n| 3.13.0  | Added |",
      operationId: 'post-api-v1-teams.create',
      responses: {
        '200': {
          description: 'OK\n\nNote that the `roomId` is main room ID of the team.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    team: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        type: Type.Optional(Type.Integer()),
                        createdAt: Type.Optional(Type.String()),
                        createdBy: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        _updatedAt: Type.Optional(Type.String()),
                        roomId: Type.Optional(Type.String()),
                      }),
                    ),
                    skippedMembers: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          "Usernames of the requested members who were not added because they do not meet the team's ABAC attributes. Returned only when `abacAttributes` was sent and at least one member was skipped.",
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'Team created': {
                  value: {
                    team: {
                      _id: '651619e3a2f73c7460e18cc5',
                      name: 'teamName',
                      type: 0,
                      createdAt: '2023-09-29T00:27:15.189Z',
                      createdBy: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie' },
                      _updatedAt: '2023-09-29T00:27:15.189Z',
                      roomId: '651619e3a2f73c7460e18cc7',
                    },
                    success: true,
                  },
                },
                'ABAC-managed private team created': {
                  value: {
                    team: {
                      _id: '6720f2b4c4d5e6f7a8b9c0e2',
                      name: 'secret-projects-team',
                      type: 1,
                      createdAt: '2026-10-28T15:25:40.117Z',
                      createdBy: { _id: 'aB3dE5fG7hJ9kL1mN', username: 'jane.doe' },
                      _updatedAt: '2026-10-28T15:25:40.117Z',
                      roomId: '6720f2b4c4d5e6f7a8b9c0e4',
                    },
                    skippedMembers: ['john.roe', 'max.poe'],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                    details: Type.Optional(
                      Type.Object(
                        {},
                        {
                          description:
                            'Present only when a specific attribute or cause is at fault.',
                        },
                      ),
                    ),
                  }),
                ),
              ),
              examples: {
                'Invalid team type': {
                  value: {
                    success: false,
                    error: 'must be equal to one of the allowed values',
                    errorType: 'error-invalid-params',
                  },
                },
                'ABAC not enabled': {
                  value: {
                    success: false,
                    error: 'error-abac-not-enabled',
                    errorType: 'error-abac-not-enabled',
                  },
                },
                'ABAC attributes on a public team': {
                  value: {
                    success: false,
                    error: 'error-abac-attributes-private-rooms-only',
                    errorType: 'error-abac-attributes-private-rooms-only',
                  },
                },
                'Creator does not meet the ABAC attributes': {
                  value: {
                    success: false,
                    error: 'error-abac-creator-not-admitted',
                    errorType: 'error-abac-creator-not-admitted',
                    details: { cause: 'error-only-compliant-users-can-be-added-to-abac-rooms' },
                  },
                },
                'ABAC attributes with an existing room': {
                  value: {
                    success: false,
                    error: 'error-abac-attributes-room-conversion',
                    errorType: 'error-abac-attributes-room-conversion',
                  },
                },
                'ABAC attributes with another owner': {
                  value: {
                    success: false,
                    error: 'error-abac-attributes-owner-must-be-caller',
                    errorType: 'error-abac-attributes-owner-must-be-caller',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Missing room permissions': { value: { success: false, error: 'forbidden' } },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'The team name.' }),
          type: Type.Union([Type.Literal(0), Type.Literal(1)], {
            description:
              'Privacy of the team (0 - Public, 1 - Private). Any other value is rejected with a 400 error.',
          }),
          members: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The user IDs to add to the team when it is created.',
            }),
          ),
          room: Type.Optional(
            Type.Object({
              id: Type.Optional(
                Type.String({
                  description: "The ID of an existing room to use as the team's main room.",
                }),
              ),
              readOnly: Type.Optional(Type.Boolean()),
            }),
          ),
          sidepanel: Type.Optional(
            Type.Object(
              {
                items: Type.Optional(
                  Type.Array(Type.String({ examples: ['["discussions", "channels"]'] }), {
                    description: 'The options are `discussions` and `channels`.',
                  }),
                ),
              },
              {
                description:
                  "List the team's channels or discussions to be displayed in the sidepanel.",
              },
            ),
          ),
          owner: Type.Optional(Type.String({ description: 'Set the owner of the team.' })),
          abacAttributes: Type.Optional(
            Type.Record(Type.String(), Type.Array(Type.String()), {
              description:
                'Optional. Creates the team as an ABAC-managed private team with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. The team `type` must be `1` (private); a public team (`type` `0`) is rejected with `error-abac-attributes-private-rooms-only`, not converted to private. You cannot combine it with `room.id`, and `owner`, if sent, must be the caller. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no team is created. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
              examples: [{ clearance: ['secret'] }],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.listAll',
    describeRoute({
      tags: ['Teams'],
      summary: 'Get List of All Teams',
      description:
        'Lists all the teams and their information.\n\nPermission required: `view-all-teams`',
      operationId: 'get-api-v1-teams.listAll',
      responses: {
        '200': {
          description: 'OK\nNote that the `roomId` is main room ID of the team.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    teams: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          type: Type.Optional(Type.Integer()),
                          createdAt: Type.Optional(Type.String()),
                          createdBy: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                            }),
                          ),
                          _updatedAt: Type.Optional(Type.String()),
                          roomId: Type.Optional(Type.String()),
                          rooms: Type.Optional(Type.Integer()),
                          numberOfUsers: Type.Optional(Type.Integer()),
                        }),
                      ),
                    ),
                    total: Type.Optional(Type.Integer()),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    teams: [
                      {
                        _id: '63f3efc4b000b6b6d86704b2',
                        name: 'test-audit',
                        type: 0,
                        createdAt: '2023-02-20T22:10:12.733Z',
                        createdBy: { _id: 'rbAXPnMktTFbNpwtJ', username: 'test.test' },
                        _updatedAt: '2023-02-20T22:10:12.843Z',
                        roomId: '6GFJ3tbmHiyHbahmC',
                        rooms: 0,
                        numberOfUsers: 2,
                      },
                      {
                        _id: '6435624052492a08c3a756fd',
                        name: 'Test-team',
                        type: 0,
                        createdAt: '2023-04-11T13:36:00.496Z',
                        createdBy: { _id: 'rYhzFRd2QZjNwAAXX', username: 'rodriq' },
                        _updatedAt: '2023-04-11T13:36:00.855Z',
                        roomId: 'h5gPM3Wpip8nEFwbu',
                        rooms: 0,
                        numberOfUsers: 2,
                      },
                      {
                        _id: '65149c7ea2f73c7460e18cab',
                        name: 'messages',
                        type: 0,
                        createdAt: '2023-09-27T21:19:58.972Z',
                        createdBy: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie' },
                        _updatedAt: '2023-09-27T21:19:59.038Z',
                        roomId: '6513afeda2f73c7460e18c86',
                        rooms: 0,
                        numberOfUsers: 2,
                      },
                    ],
                    total: 3,
                    count: 3,
                    offset: 0,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.list',
    describeRoute({
      tags: ['Teams'],
      summary: 'Get List of Teams',
      description:
        'Lists the public and private teams the request sender is part of.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `query` parameter.       |',
      operationId: 'get-api-v1-teams.list',
      responses: {
        '200': {
          description: 'OK\n\nNote that the `roomId` is main room id of the team.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    teams: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          type: Type.Optional(Type.Integer()),
                          createdAt: Type.Optional(Type.String()),
                          createdBy: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                            }),
                          ),
                          _updatedAt: Type.Optional(Type.String()),
                          roomId: Type.Optional(Type.String()),
                          rooms: Type.Optional(Type.Integer()),
                          numberOfUsers: Type.Optional(Type.Integer()),
                        }),
                      ),
                    ),
                    total: Type.Optional(Type.Integer()),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    teams: [
                      {
                        _id: '63f3efc4b000b6b6d86704b2',
                        name: 'test-audit',
                        type: 0,
                        createdAt: '2023-02-20T22:10:12.733Z',
                        createdBy: { _id: 'rbAXPnMktTFbNpwtJ', username: 'test.test' },
                        _updatedAt: '2023-02-20T22:10:12.843Z',
                        roomId: '6GFJ3tbmHiyHbahmC',
                        rooms: 0,
                        numberOfUsers: 2,
                      },
                      {
                        _id: '65149c7ea2f73c7460e18cab',
                        name: 'messages',
                        type: 0,
                        createdAt: '2023-09-27T21:19:58.972Z',
                        createdBy: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie' },
                        _updatedAt: '2023-09-27T21:19:59.038Z',
                        roomId: '6513afeda2f73c7460e18c86',
                        rooms: 0,
                        numberOfUsers: 2,
                      },
                    ],
                    total: 2,
                    count: 2,
                    offset: 0,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sort: Type.Optional(Type.Any()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.info',
    describeRoute({
      tags: ['Teams'],
      summary: 'Get Team Info',
      description:
        "Gets a team's information. If the team is not public, the request sender must be a member of the team, or must have the `view-all-teams` permission.",
      operationId: 'get-api-v1-teams.info',
      responses: {
        '200': {
          description: 'OK\n\nNote that the `roomId` is main room id of the team.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    teamInfo: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        type: Type.Optional(Type.Integer()),
                        createdAt: Type.Optional(Type.String()),
                        createdBy: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        _updatedAt: Type.Optional(Type.String()),
                        roomId: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    teamInfo: {
                      _id: '607e0d9b49d493189836bfac',
                      name: 'Team1',
                      type: 1,
                      createdAt: '2021-04-19T23:09:15.106Z',
                      createdBy: { _id: 'FL2fZL4ERhwA3gWiS', username: 'some.username' },
                      _updatedAt: '2021-04-19T23:09:15.106Z',
                      roomId: 'Dgh2xwJ3NFKWvKSqY',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String()),
          teamName: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.update',
    describeRoute({
      tags: ['Teams'],
      summary: 'Update a Team',
      description:
        "Updates an existing team (name and type). \n\nPermission required: `edit-team`\n\nWhile ABAC is enabled, an ABAC-managed private team cannot be made public. The request fails with `error-action-not-allowed` and no change is applied, including a name change sent in the same request. While ABAC is disabled, making the team public removes the team room's ABAC attributes. In that case, you also need the `abac-management` and `manage-abac-admin-rooms` permissions or `edit-room-abac-attributes` in the team room.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Refused making an ABAC-managed team public while ABAC is enabled, with `error-action-not-allowed`. Making a team public while ABAC is disabled removes its ABAC attributes. |",
      operationId: 'post-api-v1-teams.update',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'ABAC-managed team cannot be made public': {
                  value: {
                    success: false,
                    error:
                      'Changing an ABAC managed private room to public is not allowed [error-action-not-allowed]',
                    errorType: 'error-action-not-allowed',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.String({ description: 'The team ID.' }),
          data: Type.Object(
            { name: Type.Optional(Type.String()), type: Type.Optional(Type.Integer()) },
            { description: 'The new team name and type (0 - public, 1 - private).' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.addMembers',
    describeRoute({
      tags: ['Teams'],
      summary: 'Add Members to the Team',
      description:
        'Add members to a team.\n\nPermissions required: `add-team-member` or `edit-team-member`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- | \n| 9.0.0   | Assigning roles now requires the matching permission: `set-owner`, `set-moderator` or `set-leader` for those roles, and `access-permissions` for any other role except `member`. |',
      operationId: 'post-api-v1-teams.addMembers',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Invalid Params': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'members'\n must have required property 'teamName'\n must match exactly one schema in oneOf",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: { 'Permission Error': { value: { success: false, error: 'forbidden' } } },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.String({
            description:
              "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          }),
          members: Type.Array(
            Type.Object({
              userId: Type.Optional(Type.String()),
              roles: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    "To assign roles, you also need the permission for each role in the team's main room: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error.",
                }),
              ),
            }),
            { description: 'The users (IDs and roles) to add to the team.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.updateMember',
    describeRoute({
      tags: ['Teams'],
      summary: 'Update Team Member Info',
      description:
        "Updates a team member's roles. \n\nPermission required: `edit-team-member`\n\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Assigning roles now requires the matching permission: `set-owner`, `set-moderator` or `set-leader` for those roles, and `access-permissions` for any other role except `member`. |",
      operationId: 'post-api-v1-teams.updateMembers',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Invalid Params': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'member'\n must have required property 'teamName'\n must match exactly one schema in oneOf",
                    errorType: 'error-invalid-params',
                  },
                },
                'Invalid Team Id': { value: { success: false, error: 'team-does-not-exist' } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: { 'Permission Error': { value: { success: false, error: 'forbidden' } } },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.String({
            description:
              "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          }),
          member: Type.Object(
            {
              userId: Type.Optional(Type.String({ description: 'Enter the user ID.' })),
              roles: Type.Optional(
                Type.Array(Type.Any(), {
                  description:
                    "You also need the permission for each role you add or remove: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error. ",
                }),
              ),
            },
            { description: 'The users (IDs and roles) to add or update in the team.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.members',
    describeRoute({
      tags: ['Teams'],
      summary: 'List Team Members',
      description: 'List all members of a team. Permission required: `view-all-teams`',
      operationId: 'get-api-v1-teams.members',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    members: Type.Optional(
                      Type.Array(
                        Type.Object({
                          user: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                              name: Type.Optional(Type.String()),
                              status: Type.Optional(Type.String()),
                              settings: Type.Optional(
                                Type.Object({
                                  preferences: Type.Optional(
                                    Type.Object({ themeAppearence: Type.Optional(Type.String()) }),
                                  ),
                                  profile: Type.Optional(Type.Object({})),
                                }),
                              ),
                            }),
                          ),
                          roles: Type.Optional(Type.Array(Type.String())),
                          createdBy: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                            }),
                          ),
                          createdAt: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    total: Type.Optional(Type.Integer()),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    members: [
                      {
                        user: {
                          _id: 'rbAXPnMktTFbNpwtJ',
                          username: 'roxie',
                          name: 'test test',
                          status: 'offline',
                          settings: { preferences: { themeAppearence: 'light' }, profile: {} },
                        },
                        roles: ['owner'],
                        createdBy: { _id: 'rbAXPnMktTFbNpwtJ', username: 'test.test' },
                        createdAt: '2023-02-20T22:10:12.740Z',
                      },
                      {
                        user: {
                          _id: '5fRTXMt7DMJbpPJfh',
                          username: 'test.test',
                          name: 'Testtest',
                          status: 'offline',
                          settings: { profile: {} },
                        },
                        createdBy: { _id: 'rbAXPnMktTFbNpwtJ', username: 'test.test' },
                        createdAt: '2023-07-11T00:23:01.346Z',
                      },
                    ],
                    total: 2,
                    count: 2,
                    offset: 0,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamName: Type.Optional(Type.String()),
          teamId: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          username: Type.Optional(Type.String()),
          status: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.leave',
    describeRoute({
      tags: ['Teams'],
      summary: 'Leave a Team',
      description: 'Leave a team',
      operationId: 'post-api-v1-teams.leave',
      responses: { '200': TrueSuccessResponse, '401': AuthorizationErrorResponse },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.String({
            description:
              "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          }),
          rooms: Type.Array(Type.String(), {
            description: 'The team room IDs to remove the user from.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.removeMember',
    describeRoute({
      tags: ['Teams'],
      summary: 'Remove Member from Team',
      description: 'Removes a member from a team. \n\nPermission required: `edit-team-member`',
      operationId: 'post-api-v1-teams.removeMember',
      responses: { '200': TrueSuccessResponse, '401': AuthorizationErrorResponse },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.String({
            description:
              "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          }),
          userId: Type.String({ description: 'The user ID to remove from the team.' }),
          rooms: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The rooms (IDs) from which the user should be removed.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.delete',
    describeRoute({
      tags: ['Teams'],
      summary: 'Delete a Team',
      description:
        "Removes a team. \n\nPermission required: `delete-team`\n\nThe deletion completes even if the team's main room no longer exists, for example after an interrupted deletion. In that case, the main room is skipped, the team is removed, and the team name becomes available again. You can retry an interrupted deletion with this endpoint.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Succeeds when the main room is missing. |\n| 3.13.0  | Added |",
      operationId: 'post-api-v1-teams.delete',
      responses: { '200': TrueSuccessResponse, '401': AuthorizationErrorResponse },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          teamName: Type.Optional(
            Type.String({
              description:
                'Enter the team name. This parameter is required if `teamId` is not provided.',
            }),
          ),
          teamId: Type.Optional(
            Type.String({
              description:
                'Enter the team ID. This parameter is required if `teamName` is not provided.',
            }),
          ),
          roomsToRemove: Type.Optional(
            Type.Array(Type.String({ examples: ['8dugqGhuRvCBLdZft'] }), {
              description: 'The room IDs to delete along with the team.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.autocomplete',
    describeRoute({
      tags: ['Teams'],
      summary: 'Autocomplete Team',
      description: 'List the teams whose names match a given pattern.',
      operationId: 'get-api-v1-teams.autocomplete',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    teams: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          fname: Type.Optional(Type.String()),
                          t: Type.Optional(Type.String()),
                          teamId: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    teams: [
                      {
                        _id: 'Dgh2xwJ3NFKWvKSqY',
                        name: 'team1',
                        fname: 'team1',
                        t: 'p',
                        teamId: '607e0d9b49d493189836bfac',
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.convertToChannel',
    describeRoute({
      tags: ['Teams'],
      summary: 'Convert Team to Channel',
      description:
        "Convert a team to a channel. Permission required: `convert-team`\n\nThe team's main room loses its ABAC attributes in this operation. The removal is recorded in the ABAC audit log as an `abac.object.attributes.removed` event for the room, with `reason` `api` and `change` `all-deleted`. If the team room has attributes, you also need the `abac-management` and `manage-abac-admin-rooms` permissions or `edit-room-abac-attributes` in the team room. Otherwise the request fails with `error-abac-not-authorized-to-modify-room` before anything changes.\nRooms that leave the team keep their attributes.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Converting a team to a channel removes the team room's ABAC attributes. |",
      operationId: 'post-api-v1-teams.convertToChannel',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Invalid Team Id': { value: { success: false, error: 'team-does-not-exist' } },
                'Team Id or Team name is required': {
                  value: { success: false, error: 'missing-teamId-or-teamName' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.String({
            description: 'The team ID that you want to convert to a channel.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.addRooms',
    describeRoute({
      tags: ['Teams'],
      summary: 'Add Rooms to a Team',
      description:
        'Add existing rooms to a team.\n\nPermission required: `move-room-to-team`\n\nRooms moved into the team lose their ABAC attributes. Each removal is recorded in the ABAC audit log as an `abac.object.attributes.removed` event for the room, with `reason` `api` and `change` `all-deleted`. If a room has attributes, you also need the `abac-management` and `manage-abac-admin-rooms` permissions or `edit-room-abac-attributes` in that room. Otherwise the request fails with `error-abac-not-authorized-to-modify-room` before anything changes.\nIf you are not a member of a private room in `rooms`, the request fails with `invalid-room` and no room is moved, even with administrator permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Moving a room into a team removes its ABAC attributes. |',
      operationId: 'post-api-v1-teams.addRooms',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    rooms: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          fname: Type.Optional(Type.String()),
                          customFields: Type.Optional(Type.Object({})),
                          description: Type.Optional(Type.String()),
                          broadcast: Type.Optional(Type.Boolean()),
                          encrypted: Type.Optional(Type.Boolean()),
                          federated: Type.Optional(Type.Boolean()),
                          name: Type.Optional(Type.String()),
                          t: Type.Optional(Type.String()),
                          msgs: Type.Optional(Type.Integer()),
                          usersCount: Type.Optional(Type.Integer()),
                          u: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                            }),
                          ),
                          ts: Type.Optional(Type.String()),
                          ro: Type.Optional(Type.Boolean()),
                          default: Type.Optional(Type.Boolean()),
                          sysMes: Type.Optional(Type.Boolean()),
                          _updatedAt: Type.Optional(Type.String()),
                          lm: Type.Optional(Type.String()),
                          lastMessage: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              t: Type.Optional(Type.String()),
                              msg: Type.Optional(Type.String()),
                              groupable: Type.Optional(Type.Boolean()),
                              blocks: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    type: Type.Optional(Type.String()),
                                    blockId: Type.Optional(Type.String()),
                                    callId: Type.Optional(Type.String()),
                                    appId: Type.Optional(Type.String()),
                                  }),
                                ),
                              ),
                              ts: Type.Optional(Type.String()),
                              u: Type.Optional(
                                Type.Object({
                                  _id: Type.Optional(Type.String()),
                                  username: Type.Optional(Type.String()),
                                  name: Type.Optional(Type.String()),
                                }),
                              ),
                              rid: Type.Optional(Type.String()),
                              _updatedAt: Type.Optional(Type.String()),
                              urls: Type.Optional(Type.Array(Type.Object({}))),
                              mentions: Type.Optional(Type.Array(Type.Object({}))),
                              channels: Type.Optional(Type.Array(Type.Object({}))),
                            }),
                          ),
                          teamId: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    rooms: [
                      {
                        _id: 'JKa7R9zu2DinBhBN9',
                        fname: 'Livestream',
                        customFields: {},
                        description: '',
                        broadcast: false,
                        encrypted: false,
                        federated: false,
                        name: 'Livestream',
                        t: 'c',
                        msgs: 15,
                        usersCount: 3,
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie' },
                        ts: '2023-02-22T17:15:26.989Z',
                        ro: false,
                        default: false,
                        sysMes: true,
                        _updatedAt: '2023-09-26T01:05:39.641Z',
                        lm: '2023-09-14T12:06:00.594Z',
                        lastMessage: {
                          _id: 'rtf5JoPLQup3X7Aof',
                          t: 'videoconf',
                          msg: '',
                          groupable: false,
                          blocks: [
                            {
                              type: 'video_conf',
                              blockId: '6502f728a2f73c7460df6f71',
                              callId: '6502f728a2f73c7460df6f71',
                              appId: 'videoconf-core',
                            },
                          ],
                          ts: '2023-09-14T12:06:00.594Z',
                          u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'test.test', name: 'test test' },
                          rid: 'JKa7R9zu2DinBhBN9',
                          _updatedAt: '2023-09-14T12:06:00.685Z',
                          urls: [],
                          mentions: [],
                          channels: [],
                        },
                        teamId: '63f3efc4b000b6b6d86704b2',
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Room not accessible': { value: { success: false, error: 'invalid-room' } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.String({
            description:
              "Enter the team ID to which you want to add the rooms. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          }),
          rooms: Type.Array(Type.String(), {
            description: 'The IDs of the rooms to be added to the team.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.removeRoom',
    describeRoute({
      tags: ['Teams'],
      summary: 'Remove Room from the Team',
      description:
        'Removes a room from a team. \n\nPermissions required: `remove-team-channel`, `view-all-team-channels`',
      operationId: 'post-api-v1-teams.removeRoom',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    room: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        fname: Type.Optional(Type.String()),
                        customFields: Type.Optional(Type.Object({})),
                        description: Type.Optional(Type.String()),
                        broadcast: Type.Optional(Type.Boolean()),
                        encrypted: Type.Optional(Type.Boolean()),
                        federated: Type.Optional(Type.Boolean()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        msgs: Type.Optional(Type.Integer()),
                        usersCount: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        default: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                        lm: Type.Optional(Type.String()),
                        lastMessage: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            t: Type.Optional(Type.String()),
                            msg: Type.Optional(Type.String()),
                            groupable: Type.Optional(Type.Boolean()),
                            blocks: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  type: Type.Optional(Type.String()),
                                  blockId: Type.Optional(Type.String()),
                                  callId: Type.Optional(Type.String()),
                                  appId: Type.Optional(Type.String()),
                                }),
                              ),
                            ),
                            ts: Type.Optional(Type.String()),
                            u: Type.Optional(
                              Type.Object({
                                _id: Type.Optional(Type.String()),
                                username: Type.Optional(Type.String()),
                                name: Type.Optional(Type.String()),
                              }),
                            ),
                            rid: Type.Optional(Type.String()),
                            _updatedAt: Type.Optional(Type.String()),
                            urls: Type.Optional(Type.Array(Type.Object({}))),
                            mentions: Type.Optional(Type.Array(Type.Object({}))),
                            channels: Type.Optional(Type.Array(Type.Object({}))),
                          }),
                        ),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    room: {
                      _id: 'JKa7R9zu2DinBhBN9',
                      fname: 'Livestream',
                      customFields: {},
                      description: '',
                      broadcast: false,
                      encrypted: false,
                      federated: false,
                      name: 'Livestream',
                      t: 'c',
                      msgs: 15,
                      usersCount: 3,
                      u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie' },
                      ts: '2023-02-22T17:15:26.989Z',
                      ro: false,
                      default: false,
                      sysMes: true,
                      _updatedAt: '2023-09-29T05:51:47.779Z',
                      lm: '2023-09-14T12:06:00.594Z',
                      lastMessage: {
                        _id: 'rtf5JoPLQup3X7Aof',
                        t: 'videoconf',
                        msg: '',
                        groupable: false,
                        blocks: [
                          {
                            type: 'video_conf',
                            blockId: '6502f728a2f73c7460df6f71',
                            callId: '6502f728a2f73c7460df6f71',
                            appId: 'videoconf-core',
                          },
                        ],
                        ts: '2023-09-14T12:06:00.594Z',
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'test.test', name: 'test test' },
                        rid: 'JKa7R9zu2DinBhBN9',
                        _updatedAt: '2023-09-14T12:06:00.685Z',
                        urls: [],
                        mentions: [],
                        channels: [],
                      },
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          teamName: Type.Optional(
            Type.String({
              description:
                'Enter the team name. This parameter is required if `teamId` is not provided.',
              examples: ['team01'],
            }),
          ),
          teamId: Type.Optional(
            Type.String({
              description:
                'Enter the team ID. This parameter is required if `teamName` is not provided.',
              examples: ['d8eiFT9fIwfs'],
            }),
          ),
          roomId: Type.Optional(
            Type.String({
              description: 'The room ID to be removed from the team.',
              examples: ['8dugqGhuRvCBLdZft'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.updateRoom',
    describeRoute({
      tags: ['Teams'],
      summary: 'Update Room in a Team',
      description:
        'Updates a room from a team. \n\nPermissions required: `edit-team-channel`, `view-all-team-channels`',
      operationId: 'post-api-v1-teams.updateRoom',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    room: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        fname: Type.Optional(Type.String()),
                        customFields: Type.Optional(Type.Object({})),
                        description: Type.Optional(Type.String()),
                        broadcast: Type.Optional(Type.Boolean()),
                        encrypted: Type.Optional(Type.Boolean()),
                        federated: Type.Optional(Type.Boolean()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        msgs: Type.Optional(Type.Integer()),
                        usersCount: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        default: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                        lm: Type.Optional(Type.String()),
                        lastMessage: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            t: Type.Optional(Type.String()),
                            msg: Type.Optional(Type.String()),
                            groupable: Type.Optional(Type.Boolean()),
                            blocks: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  type: Type.Optional(Type.String()),
                                  blockId: Type.Optional(Type.String()),
                                  callId: Type.Optional(Type.String()),
                                  appId: Type.Optional(Type.String()),
                                }),
                              ),
                            ),
                            ts: Type.Optional(Type.String()),
                            u: Type.Optional(
                              Type.Object({
                                _id: Type.Optional(Type.String()),
                                username: Type.Optional(Type.String()),
                                name: Type.Optional(Type.String()),
                              }),
                            ),
                            rid: Type.Optional(Type.String()),
                            _updatedAt: Type.Optional(Type.String()),
                            urls: Type.Optional(Type.Array(Type.Object({}))),
                            mentions: Type.Optional(Type.Array(Type.Object({}))),
                            channels: Type.Optional(Type.Array(Type.Object({}))),
                          }),
                        ),
                        teamId: Type.Optional(Type.String()),
                        teamDefault: Type.Optional(Type.Boolean()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    room: {
                      _id: 'JKa7R9zu2DinBhBN9',
                      fname: 'Livestream',
                      customFields: {},
                      description: '',
                      broadcast: false,
                      encrypted: false,
                      federated: false,
                      name: 'Livestream',
                      t: 'c',
                      msgs: 16,
                      usersCount: 4,
                      u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie' },
                      ts: '2023-02-22T17:15:26.989Z',
                      ro: false,
                      default: false,
                      sysMes: true,
                      _updatedAt: '2023-09-29T06:00:18.859Z',
                      lm: '2023-09-14T12:06:00.594Z',
                      lastMessage: {
                        _id: 'rtf5JoPLQup3X7Aof',
                        t: 'videoconf',
                        msg: '',
                        groupable: false,
                        blocks: [
                          {
                            type: 'video_conf',
                            blockId: '6502f728a2f73c7460df6f71',
                            callId: '6502f728a2f73c7460df6f71',
                            appId: 'videoconf-core',
                          },
                        ],
                        ts: '2023-09-14T12:06:00.594Z',
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'test.test', name: 'test test' },
                        rid: 'JKa7R9zu2DinBhBN9',
                        _updatedAt: '2023-09-14T12:06:00.685Z',
                        urls: [],
                        mentions: [],
                        channels: [],
                      },
                      teamId: '63f3efc4b000b6b6d86704b2',
                      teamDefault: true,
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ description: 'The room ID that you want to update.' }),
          isDefault: Type.Boolean({
            description: 'Sets the room as auto-join (true) or not (false).',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.listRooms',
    describeRoute({
      tags: ['Teams'],
      summary: 'List Rooms of a Team',
      description:
        'List all rooms in a team. Permissions required: `view-all-teams`, `view-all-team-channels`',
      operationId: 'get-api-v1-teams.listRooms',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    rooms: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          fname: Type.Optional(Type.String()),
                          customFields: Type.Optional(Type.Object({})),
                          description: Type.Optional(Type.String()),
                          broadcast: Type.Optional(Type.Boolean()),
                          encrypted: Type.Optional(Type.Boolean()),
                          federated: Type.Optional(Type.Boolean()),
                          name: Type.Optional(Type.String()),
                          t: Type.Optional(Type.String()),
                          msgs: Type.Optional(Type.Integer()),
                          usersCount: Type.Optional(Type.Integer()),
                          u: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                            }),
                          ),
                          ts: Type.Optional(Type.String()),
                          ro: Type.Optional(Type.Boolean()),
                          default: Type.Optional(Type.Boolean()),
                          sysMes: Type.Optional(Type.Boolean()),
                          _updatedAt: Type.Optional(Type.String()),
                          lm: Type.Optional(Type.String()),
                          lastMessage: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              t: Type.Optional(Type.String()),
                              msg: Type.Optional(Type.String()),
                              groupable: Type.Optional(Type.Boolean()),
                              blocks: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    type: Type.Optional(Type.String()),
                                    blockId: Type.Optional(Type.String()),
                                    callId: Type.Optional(Type.String()),
                                    appId: Type.Optional(Type.String()),
                                  }),
                                ),
                              ),
                              ts: Type.Optional(Type.String()),
                              u: Type.Optional(
                                Type.Object({
                                  _id: Type.Optional(Type.String()),
                                  username: Type.Optional(Type.String()),
                                  name: Type.Optional(Type.String()),
                                }),
                              ),
                              rid: Type.Optional(Type.String()),
                              _updatedAt: Type.Optional(Type.String()),
                              urls: Type.Optional(Type.Array(Type.Object({}))),
                              mentions: Type.Optional(Type.Array(Type.Object({}))),
                              channels: Type.Optional(Type.Array(Type.Object({}))),
                            }),
                          ),
                          teamId: Type.Optional(Type.String()),
                          teamDefault: Type.Optional(Type.Boolean()),
                        }),
                      ),
                    ),
                    total: Type.Optional(Type.Integer()),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    rooms: [
                      {
                        _id: 'JKa7R9zu2DinBhBN9',
                        fname: 'Livestream',
                        customFields: {},
                        description: '',
                        broadcast: false,
                        encrypted: false,
                        federated: false,
                        name: 'Livestream',
                        t: 'c',
                        msgs: 16,
                        usersCount: 4,
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie' },
                        ts: '2023-02-22T17:15:26.989Z',
                        ro: false,
                        default: false,
                        sysMes: true,
                        _updatedAt: '2023-09-29T06:02:30.250Z',
                        lm: '2023-09-14T12:06:00.594Z',
                        lastMessage: {
                          _id: 'rtf5JoPLQup3X7Aof',
                          t: 'videoconf',
                          msg: '',
                          groupable: false,
                          blocks: [
                            {
                              type: 'video_conf',
                              blockId: '6502f728a2f73c7460df6f71',
                              callId: '6502f728a2f73c7460df6f71',
                              appId: 'videoconf-core',
                            },
                          ],
                          ts: '2023-09-14T12:06:00.594Z',
                          u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'test.test', name: 'test test' },
                          rid: 'JKa7R9zu2DinBhBN9',
                          _updatedAt: '2023-09-14T12:06:00.685Z',
                          urls: [],
                          mentions: [],
                          channels: [],
                        },
                        teamId: '63f3efc4b000b6b6d86704b2',
                        teamDefault: true,
                      },
                    ],
                    total: 1,
                    count: 1,
                    offset: 0,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String()),
          teamName: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.listRoomsOfUser',
    describeRoute({
      tags: ['Teams'],
      summary: 'List User Rooms of a Team',
      description:
        "Lists only the team's rooms that a particular user has joined.\n\nPermissions required: `view-all-teams`, `view-all-team-channels`",
      operationId: 'get-api-v1-teams.listRoomsOfUser',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    rooms: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          fname: Type.Optional(Type.String()),
                          customFields: Type.Optional(Type.Object({})),
                          description: Type.Optional(Type.String()),
                          broadcast: Type.Optional(Type.Boolean()),
                          encrypted: Type.Optional(Type.Boolean()),
                          federated: Type.Optional(Type.Boolean()),
                          name: Type.Optional(Type.String()),
                          t: Type.Optional(Type.String()),
                          msgs: Type.Optional(Type.Integer()),
                          usersCount: Type.Optional(Type.Integer()),
                          u: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                            }),
                          ),
                          ts: Type.Optional(Type.String()),
                          ro: Type.Optional(Type.Boolean()),
                          default: Type.Optional(Type.Boolean()),
                          sysMes: Type.Optional(Type.Boolean()),
                          _updatedAt: Type.Optional(Type.String()),
                          lm: Type.Optional(Type.String()),
                          lastMessage: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              t: Type.Optional(Type.String()),
                              msg: Type.Optional(Type.String()),
                              groupable: Type.Optional(Type.Boolean()),
                              blocks: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    type: Type.Optional(Type.String()),
                                    blockId: Type.Optional(Type.String()),
                                    callId: Type.Optional(Type.String()),
                                    appId: Type.Optional(Type.String()),
                                  }),
                                ),
                              ),
                              ts: Type.Optional(Type.String()),
                              u: Type.Optional(
                                Type.Object({
                                  _id: Type.Optional(Type.String()),
                                  username: Type.Optional(Type.String()),
                                  name: Type.Optional(Type.String()),
                                }),
                              ),
                              rid: Type.Optional(Type.String()),
                              _updatedAt: Type.Optional(Type.String()),
                              urls: Type.Optional(Type.Array(Type.Object({}))),
                              mentions: Type.Optional(Type.Array(Type.Object({}))),
                              channels: Type.Optional(Type.Array(Type.Object({}))),
                            }),
                          ),
                          teamId: Type.Optional(Type.String()),
                          teamDefault: Type.Optional(Type.Boolean()),
                          isLastOwner: Type.Optional(Type.Boolean()),
                        }),
                      ),
                    ),
                    total: Type.Optional(Type.Integer()),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    rooms: [
                      {
                        _id: 'JKa7R9zu2DinBhBN9',
                        fname: 'Livestream',
                        customFields: {},
                        description: '',
                        broadcast: false,
                        encrypted: false,
                        federated: false,
                        name: 'Livestream',
                        t: 'c',
                        msgs: 16,
                        usersCount: 4,
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie' },
                        ts: '2023-02-22T17:15:26.989Z',
                        ro: false,
                        default: false,
                        sysMes: true,
                        _updatedAt: '2023-09-29T06:02:30.250Z',
                        lm: '2023-09-14T12:06:00.594Z',
                        lastMessage: {
                          _id: 'rtf5JoPLQup3X7Aof',
                          t: 'videoconf',
                          msg: '',
                          groupable: false,
                          blocks: [
                            {
                              type: 'video_conf',
                              blockId: '6502f728a2f73c7460df6f71',
                              callId: '6502f728a2f73c7460df6f71',
                              appId: 'videoconf-core',
                            },
                          ],
                          ts: '2023-09-14T12:06:00.594Z',
                          u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'test.test', name: 'test test' },
                          rid: 'JKa7R9zu2DinBhBN9',
                          _updatedAt: '2023-09-14T12:06:00.685Z',
                          urls: [],
                          mentions: [],
                          channels: [],
                        },
                        teamId: '63f3efc4b000b6b6d86704b2',
                        teamDefault: true,
                        isLastOwner: true,
                      },
                    ],
                    total: 1,
                    count: 1,
                    offset: 0,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamName: Type.Optional(Type.String()),
          teamId: Type.Optional(Type.String()),
          userId: Type.String(),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.listChildren',
    describeRoute({
      tags: ['Teams'],
      summary: 'List Rooms and Discussions of a Team',
      description:
        "Lists a particular team's public rooms, discussions, and the rooms (public/private) a user is part of from the team's main room.\nCurrently, this endpoint returns the discussions from the parent team rooms only; discussions from sub-channels are not returned.",
      operationId: 'get-api-v1-teams.listChildren',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer()),
                    data: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          fname: Type.Optional(Type.String()),
                          _updatedAt: Type.Optional(Type.String()),
                          topic: Type.Optional(Type.String()),
                          broadcast: Type.Optional(Type.Boolean()),
                          encrypted: Type.Optional(Type.Boolean()),
                          name: Type.Optional(Type.String()),
                          t: Type.Optional(Type.String()),
                          msgs: Type.Optional(Type.Integer()),
                          usersCount: Type.Optional(Type.Integer()),
                          u: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                              name: Type.Optional(Type.String()),
                            }),
                          ),
                          ts: Type.Optional(Type.String()),
                          ro: Type.Optional(Type.Boolean()),
                          default: Type.Optional(Type.Boolean()),
                          sysMes: Type.Optional(Type.Boolean()),
                          teamId: Type.Optional(Type.String()),
                          teamMain: Type.Optional(Type.Boolean()),
                          lastMessage: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              rid: Type.Optional(Type.String()),
                              msg: Type.Optional(Type.String()),
                              ts: Type.Optional(Type.String()),
                              u: Type.Optional(
                                Type.Object({
                                  _id: Type.Optional(Type.String()),
                                  username: Type.Optional(Type.String()),
                                  name: Type.Optional(Type.String()),
                                }),
                              ),
                              _updatedAt: Type.Optional(Type.String()),
                              urls: Type.Optional(Type.Array(Type.Object({}))),
                              mentions: Type.Optional(Type.Array(Type.Object({}))),
                              channels: Type.Optional(Type.Array(Type.Object({}))),
                              md: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    type: Type.Optional(Type.String()),
                                    value: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          type: Type.Optional(Type.String()),
                                          value: Type.Optional(Type.String()),
                                        }),
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                            }),
                          ),
                          lm: Type.Optional(Type.String()),
                          customFields: Type.Optional(Type.Object({})),
                        }),
                      ),
                    ),
                    offset: Type.Optional(Type.Integer()),
                    count: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    total: 2,
                    data: [
                      {
                        _id: '66c82d78237405fc05fc1eef',
                        fname: 'test-team',
                        _updatedAt: '2024-09-20T12:27:38.725Z',
                        topic: '',
                        broadcast: false,
                        encrypted: false,
                        name: 'test-team',
                        t: 'c',
                        msgs: 3,
                        usersCount: 1,
                        u: { _id: 'C38WSSzrGd2NCjzqJ', username: 'test.cat', name: 'test.cat' },
                        ts: '2024-08-23T06:34:32.413Z',
                        ro: false,
                        default: false,
                        sysMes: true,
                        teamId: '66c82d78237405fc05fc1ef1',
                        teamMain: true,
                        lastMessage: {
                          _id: 'ZaeoxcCsHLutRkh9m',
                          rid: '66c82d78237405fc05fc1eef',
                          msg: 'testing',
                          ts: '2024-09-20T12:27:38.634Z',
                          u: { _id: 'C38WSSzrGd2NCjzqJ', username: 'test.cat', name: 'test.cat' },
                          _updatedAt: '2024-09-20T12:27:38.686Z',
                          urls: [],
                          mentions: [],
                          channels: [],
                          md: [
                            {
                              type: 'PARAGRAPH',
                              value: [{ type: 'PLAIN_TEXT', value: 'testing' }],
                            },
                          ],
                        },
                        lm: '2024-09-20T12:27:38.634Z',
                      },
                      {
                        _id: '66ed2dba40141d95f32c292b',
                        fname: 'new-channel',
                        _updatedAt: '2024-09-20T12:29:08.284Z',
                        customFields: {},
                        topic: '',
                        broadcast: false,
                        encrypted: false,
                        name: 'new-channel',
                        t: 'p',
                        msgs: 3,
                        usersCount: 2,
                        u: { _id: 'C38WSSzrGd2NCjzqJ', username: 'test.cat', name: 'test.cat' },
                        ts: '2024-09-20T08:09:30.417Z',
                        ro: false,
                        teamId: '66c82d78237405fc05fc1ef1',
                        default: false,
                        sysMes: true,
                        lastMessage: {
                          _id: 'xZhJfE4rmaosjHZCe',
                          rid: '66ed2dba40141d95f32c292b',
                          msg: 'testing',
                          ts: '2024-09-20T12:27:53.356Z',
                          u: { _id: 'C38WSSzrGd2NCjzqJ', username: 'test.cat', name: 'test.cat' },
                          _updatedAt: '2024-09-20T12:27:53.397Z',
                          urls: [],
                          mentions: [],
                          channels: [],
                          md: [
                            {
                              type: 'PARAGRAPH',
                              value: [{ type: 'PLAIN_TEXT', value: 'testing' }],
                            },
                          ],
                        },
                        lm: '2024-09-20T12:27:53.356Z',
                      },
                    ],
                    offset: 0,
                    count: 50,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'teamId'\n must have required property 'teamName'\n must have required property 'roomId'\n must match exactly one schema in oneOf [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamName: Type.Optional(Type.String()),
          teamId: Type.Optional(Type.String()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Any()),
          filter: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          roomId: Type.Optional(Type.String({ examples: ['66c82d78237405fc05fc1eef'] })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.online',
    describeRoute({
      tags: ['Groups'],
      summary: 'Get Group Online Users',
      description:
        'Lists all online users of a particular group (private channel). You will not be able to view the users if you are not a member of this private channel, unless you have admin permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Made the `_id` parameter required. Returns `403` with `errorType: error-forbidden` instead of `400` when refused.       |\n| 0.52.0  | Added       |\n|7.0.0   | Replaced `query` parameter with `_id` parameter       |        ',
      operationId: 'get-api-v1-groups.online',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    online: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          username: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    online: [
                      { _id: '47cRd58HnWwpqxhaZ', username: 'test' },
                      { _id: 'BsxzC22xQ43taWdff', username: 'uniqueusername' },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Invalid or missing query parameter': {
                  value: { success: false, error: 'Invalid query' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Error if you are not a member of the private channel': {
                  value: {
                    success: false,
                    error: 'Not Allowed [error-not-allowed]',
                    errorType: 'error-forbidden',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ _id: Type.String({ examples: ['5HmCfpoB7jp2uibTC'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.getIntegrations',
    describeRoute({
      tags: ['Groups'],
      summary: 'Get Group Integrations',
      description:
        "Retrieves the integrations that the group/channel has. At least one of the following integration permissions is required:\n* `manage-incoming-integrations`\n* `manage-own-incoming-integrations`\n* `manage-outgoing-integrations`\n* `manage-own-outgoing-integrations`\n\nIt will return the integrations based on the user's permission. \n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `fields` and `query` parameters. Returns `403` with `errorType: error-forbidden` instead of `400` when refused.       |\n| 1.1.0  | Separate permissions in incoming and outgoing. |\n| 0.49.0 | Added                                          |",
      operationId: 'get-api-v1-groups.getIntegrations',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    integrations: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          enabled: Type.Optional(Type.Boolean()),
                          username: Type.Optional(Type.String()),
                          alias: Type.Optional(Type.String()),
                          avatar: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          triggerWords: Type.Optional(Type.Array(Type.String())),
                          urls: Type.Optional(Type.Array(Type.String())),
                          token: Type.Optional(Type.String()),
                          script: Type.Optional(Type.String()),
                          scriptEnabled: Type.Optional(Type.Boolean()),
                          impersonateUser: Type.Optional(Type.Boolean()),
                          scriptCompiled: Type.Optional(Type.String()),
                          scriptError: Type.Optional(Type.String()),
                          type: Type.Optional(Type.String()),
                          userId: Type.Optional(Type.String()),
                          channel: Type.Optional(Type.Array(Type.String())),
                          _createdAt: Type.Optional(Type.String()),
                          _createdBy: Type.Optional(
                            Type.Object({
                              username: Type.Optional(Type.String()),
                              _id: Type.Optional(Type.String()),
                            }),
                          ),
                          _updatedAt: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    integrations: [
                      {
                        _id: 'WMQDChpnYTRmFre9h',
                        enabled: true,
                        username: 'rocket.cat',
                        alias: 'Guggy',
                        avatar: 'http://res.guggy.com/logo_128.png',
                        name: 'Guggy',
                        triggerWords: ['!guggy', 'guggy', 'gif+'],
                        urls: ['http://text2gif.guggy.com/guggify'],
                        token: '8DFS89DMKLWEN',
                        script:
                          "const config = {\n    color: '#ffffff'\n};\n\nclass Script {\n    prepare_outgoing_request({ request }) {\n        const trigger = request.data.trigger_word + ' ';\n        const phrase = request.data.text.replace(trigger, '');\n        request.headers['Content-Type']='application/json';\n        request.headers['apiKey']=request.data.token;\n        return {\n            url: request.url,\n            headers: request.headers,\n            data: {format: 'gif', sentence: phrase},\n            method: 'POST'\n        };\n    }\n\n    process_outgoing_response({ request, response }) {\n        if(response.content.gif) {\n            return {\n                content: {\n                    attachments: [\n                        {\n                            image_url: response.content.gif,\n                            color: ((config['color'] != '') ? '#' + config['color'].replace('#', '') : '#ffffff')\n                        }\n                    ]\n                }\n            };\n        } else {\n            return {\n                content: {\n                    text: 'Sorry I don\\'t have a photo for you :disappointed_relieved:'\n                }\n            };\n        }\n    }\n}",
                        scriptEnabled: true,
                        impersonateUser: false,
                        scriptCompiled:
                          "function _classCallCheck(instance,Constructor){if(!(instance instanceof Constructor)){throw new TypeError('Cannot call a class as a function')}}var config={color:'#ffffff'};var Script=function(){function Script(){_classCallCheck(this,Script)}Script.prototype.prepare_outgoing_request=function prepare_outgoing_request(_ref){var request=_ref.request;var trigger=request.data.trigger_word+' ';var phrase=request.data.text.replace(trigger,'');request.headers['Content-Type']='application/json';request.headers['apiKey']=request.data.token;return{url:request.url,headers:request.headers,data:{format:'gif',sentence:phrase},method:'POST'}};Script.prototype.process_outgoing_response=function process_outgoing_response(_ref2){var request=_ref2.request;var response=_ref2.response;if(response.content.gif){return{content:{attachments:[{image_url:response.content.gif,color:config['color']!=''?'#'+config['color'].replace('#',''):'#ffffff'}]}}}else{return{content:{text:'Sorry I don\\'t have a photo for you :disappointed_relieved:'}}}};return Script}();",
                        scriptError: '',
                        type: 'webhook-outgoing',
                        userId: 'rocket.cat',
                        channel: ['#private-group-name'],
                        _createdAt: '2017-01-05T17:06:05.660Z',
                        _createdBy: { username: 'graywolf336', _id: 'R4jgcQaQhvvK6K3iY' },
                        _updatedAt: '2017-01-05T17:06:05.660Z',
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The parameter "roomId" or "roomName" is required [error-room-param-not-provided]',
                    errorType: 'error-room-param-not-provided',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 2': {
                  value: {
                    success: false,
                    error: 'User does not have the permissions required for this action',
                    errorType: 'error-forbidden',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ examples: ['6731de043b74d3c57d334d0c'] }),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Any()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.addAll',
    describeRoute({
      tags: ['Groups'],
      summary: 'Add All Users to Group',
      description:
        'Add all workspace users to the private channel. You can do this if you are a member of the private channel or have admin permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.55.0  | Added       |',
      operationId: 'post-api-v1-groups.addAll',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    channel: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        usernames: Type.Optional(Type.Array(Type.String())),
                        msgs: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    channel: {
                      _id: 'ByehQjC44FwMeiLbX',
                      name: 'groupname',
                      t: 'p',
                      usernames: ['example', 'rocket.cat'],
                      msgs: 0,
                      u: { _id: 'aobEdbYhXfu5hkeqG', username: 'example' },
                      ts: '2016-05-30T13:42:25.304Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The required "roomId" or "roomName" param provided does not match any group [error-room-not-found]',
                    errorType: 'error-room-not-found',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description:
              "Enter the group ID. Alternatively, you can enter the name using the `roomName` query parameter. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          }),
          activeUsersOnly: Type.Optional(
            Type.Boolean({ description: 'Add only active users to the room.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.addLeader',
    describeRoute({
      tags: ['Groups'],
      summary: 'Add Group Leader',
      description:
        "Assign the `leader` role to a user in a private channel. Learn more about roles from the <a href='https://docs.rocket.chat/docs/roles-in-rocketchat' target='_blank'>Roles in Rocket.Chat</a> document.\n\nPermission required:  `set-leader` \n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.58.0  | Added.      |",
      operationId: 'post-api-v1-groups.addLeader',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'User is already a leader': {
                  value: {
                    success: false,
                    error: 'User is already a leader [error-user-already-leader]',
                    errorType: 'error-user-already-leader',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description: "The groups's (private channel) ID.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
          userId: Type.String({ description: "The user's ID.", examples: ['oCHkav5Zf6vmpu2W2'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.addModerator',
    describeRoute({
      tags: ['Groups'],
      summary: 'Add Group Moderator',
      description:
        "Assign the `moderator` role to a user in a private channel. Learn more about roles from the <a href='https://docs.rocket.chat/docs/roles-in-rocketchat' target='_blank'>Roles in Rocket.Chat</a> document.\n\nPermission required: `set-moderator`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.49.4  | Added.      |",
      operationId: 'post-api-v1-groups.addModerator',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The required "roomId" or "roomName" param provided does not match any group [error-room-not-found]',
                    errorType: 'error-room-not-found',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description: "The groups's (private channel) ID.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
          userId: Type.String({ description: "The user's ID.", examples: ['nSYqWzZ4GsKTX4dyK'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.addOwner',
    describeRoute({
      tags: ['Groups'],
      summary: 'Add Group Owner',
      description:
        "Assign `owner` role for a user in the current private channel. Learn more about roles from the <a href='https://docs.rocket.chat/docs/roles-in-rocketchat' target='_blank'>Roles in Rocket.Chat</a> document.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.49.4  | Added.      |",
      operationId: 'post-api-v1-groups.addOwner',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The required "roomId" or "roomName" param provided does not match any group [error-room-not-found]',
                    errorType: 'error-room-not-found',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description: "Enter the group's (private channel) ID.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
          userId: Type.String({
            description: "Enter the user's ID.",
            examples: ['nSYqWzZ4GsKTX4dyK'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.archive',
    describeRoute({
      tags: ['Groups'],
      summary: 'Archive a Group',
      description:
        'Archive a private channel. You need the `archive-room` permission.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 0.48.0  | Added       |',
      operationId: 'post-api-v1-groups.archive',
      responses: {
        '200': TrueSuccessResponse,
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'No permission': {
                  value: {
                    success: false,
                    error: 'Not authorized [error-not-authorized]',
                    errorType: 'error-forbidden',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description:
              "The group ID that you want to archive. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.close',
    describeRoute({
      tags: ['Groups'],
      summary: 'Close Group',
      description:
        "Hides the private channel from the list of channels in the workspace sidebar, only if you're part of the group. It will reappear when someone sends a new message. You can search for hidden channels using the workspace **Directory**.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |",
      operationId: 'post-api-v1-groups.close',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The required "roomId" or "roomName" param provided does not match any group [error-room-not-found]',
                    errorType: 'error-room-not-found',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(
            Type.String({
              description:
                "The group ID that you want to close. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
              examples: ['ByehQjC44FwMeiLbX'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.counters',
    describeRoute({
      tags: ['Groups'],
      summary: 'Get Group Counters',
      description:
        'Get the private channel information for the authenticated user. \n\nPermission required: `view-room-administration`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.65.0  | Added       |',
      operationId: 'get-api-v1-groups.counters',
      responses: {
        '200': {
          description:
            'OK\n\n**Note** The response returns the following information:\n- joined - Boolean flag that shows the particular user has joined the room or not.\n- members - Count of current room members.\n- unreads - Count of unread messages for specified user (calling user or for the provided `userId`).\n- unreadsFrom - Start date-time of unread interval for specified user.\n- msgs - Count of messages in the room.\n- latest - End date-time of unread interval for specified user (or date-time of last posted message).\n- userMentions - Count of user mentions in messages.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    joined: Type.Optional(Type.Boolean()),
                    members: Type.Optional(Type.Integer()),
                    unreads: Type.Optional(Type.Integer()),
                    unreadsFrom: Type.Optional(Type.String()),
                    msgs: Type.Optional(Type.Integer()),
                    latest: Type.Optional(Type.String()),
                    userMentions: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    joined: true,
                    members: 1,
                    unreads: 1,
                    unreadsFrom: '2018-02-18T21:51:20.091Z',
                    msgs: 1,
                    latest: '2018-02-23T17:20:17.345Z',
                    userMentions: 0,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The required "roomId" or "roomName" param provided does not match any group [error-room-not-found]',
                    errorType: 'error-room-not-found',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(Type.String()),
          roomName: Type.Optional(Type.String()),
          userId: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.create',
    describeRoute({
      tags: ['Groups'],
      summary: 'Create Group',
      description:
        "Create a new private channel, optionally including specified users. Refer to the <a href='https://docs.rocket.chat/docs/channels' target='_blank'>Channels</a> documents for information on the available room options.\n\nThe following permissions are required:\n* `create-p`: This permission is required to create a private channel.\n* `create-team-group`: This permission is required if you want to create a private channel from an existing team.\n* `create-abac-managed-room`: This permission is required if you send `abacAttributes`.\n\nWhile **Enforce ABAC across all workspace rooms** is on, new private channels must be ABAC-managed and carry every attribute listed in **Attributes required in all ABAC rooms**.\n\n### Changelog\n| Version | Description                                                                                 |\n| ------- | ------------------------------------------------------------------------------------------- |\n| 9.0.0   | Added the `extraData.xmppFederated` parameter.                                              |\n| 9.0.0   | Added the `abacAttributes` parameter and the `skippedMembers` response field.               |\n| 8.8.0   | Added support for enforcing end-to-end encryption when creating private rooms.             |\n| 6.4.1   | Added `excludeSelf` param                                                                   |\n| 0.35.0  | Added                                                                                       |",
      operationId: 'post-api-v1-groups.create',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    group: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        msgs: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                        usersCount: Type.Optional(Type.Integer()),
                        abacAttributes: Type.Optional(
                          Type.Array(
                            Type.Object({
                              key: Type.Optional(Type.String()),
                              values: Type.Optional(Type.Array(Type.String())),
                            }),
                            {
                              description:
                                "The room's ABAC attributes. Returned when the private channel was created with `abacAttributes`.",
                            },
                          ),
                        ),
                        xmppFederation: Type.Optional(XmppFederationSchema),
                      }),
                    ),
                    skippedMembers: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          "Usernames of the requested members who were not added because they do not meet the room's ABAC attributes. Returned only when `abacAttributes` was sent and at least one member was skipped.",
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    group: {
                      _id: 'NtR6RQ7NvzA9ejecX',
                      name: 'testing',
                      t: 'p',
                      msgs: 0,
                      u: { _id: 'aobEdbYhXfu5hkeqG', username: 'tester' },
                      ts: '2016-12-09T16:53:06.761Z',
                      ro: false,
                      sysMes: true,
                      _updatedAt: '2016-12-09T16:53:06.761Z',
                    },
                    success: true,
                  },
                },
                'ABAC-managed private channel': {
                  value: {
                    group: {
                      _id: '6720f1a3c4d5e6f7a8b9c0d1',
                      name: 'secret-projects',
                      t: 'p',
                      msgs: 0,
                      usersCount: 1,
                      u: { _id: 'aB3dE5fG7hJ9kL1mN', username: 'jane.doe' },
                      ts: '2026-10-28T15:20:11.402Z',
                      ro: false,
                      sysMes: true,
                      _updatedAt: '2026-10-28T15:20:11.402Z',
                      abacAttributes: [{ key: 'department', values: ['engineering'] }],
                    },
                    skippedMembers: ['john.roe', 'max.poe'],
                    success: true,
                  },
                },
                'XMPP federated private channel': {
                  value: {
                    group: {
                      _id: 'Hn4WcV8sQe2YtJ6aR',
                      name: 'xmpp-private',
                      t: 'p',
                      msgs: 0,
                      usersCount: 1,
                      u: { _id: 'aobEdbYhXfu5hkeqG', username: 'tester' },
                      ts: '2026-10-29T13:06:40.118Z',
                      ro: false,
                      sysMes: true,
                      _updatedAt: '2026-10-29T13:06:40.190Z',
                      xmppFederation: {
                        version: 1,
                        role: 'host-muc',
                        muc: 'xmpp-private@conference.chat.example.com',
                        origin: 'chat.example.com',
                      },
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                    details: Type.Optional(
                      Type.Object(
                        {},
                        {
                          description:
                            'Present only when a specific attribute or cause is at fault.',
                        },
                      ),
                    ),
                  }),
                ),
              ),
              examples: {
                'Name is required': {
                  value: { success: false, error: 'Body param "name" is required' },
                },
                'Private room encryption is enforced': {
                  value: {
                    success: false,
                    error:
                      'Workspace policy requires all private rooms to be encrypted. [error-encrypted-private-rooms-enforced]',
                    errorType: 'error-encrypted-private-rooms-enforced',
                  },
                },
                'ABAC not enabled': {
                  value: {
                    success: false,
                    error: 'error-abac-not-enabled',
                    errorType: 'error-abac-not-enabled',
                  },
                },
                'ABAC attributes not allowed': {
                  value: {
                    success: false,
                    error: 'error-abac-attributes-not-allowed',
                    errorType: 'error-abac-attributes-not-allowed',
                  },
                },
                'ABAC value not assignable': {
                  value: {
                    success: false,
                    error: 'error-abac-attribute-not-assignable',
                    errorType: 'error-abac-attribute-not-assignable',
                    details: {
                      cause: 'error-invalid-attribute-values',
                      attributes: [{ key: 'clearance', values: ['topsecret'] }],
                    },
                  },
                },
                'Creator does not meet the ABAC attributes': {
                  value: {
                    success: false,
                    error: 'error-abac-creator-not-admitted',
                    errorType: 'error-abac-creator-not-admitted',
                    details: { cause: 'error-only-compliant-users-can-be-added-to-abac-rooms' },
                  },
                },
                'Invalid ABAC attribute values': {
                  value: {
                    success: false,
                    error: 'error-abac-invalid-attributes',
                    errorType: 'error-abac-invalid-attributes',
                    details: { cause: 'error-invalid-attribute-values' },
                  },
                },
                'Required ABAC attributes missing': {
                  value: {
                    success: false,
                    error: 'error-abac-attributes-required',
                    errorType: 'error-abac-attributes-required',
                  },
                },
                'XMPP federation not enabled': {
                  value: {
                    success: false,
                    error: 'XMPP federation is not enabled [error-xmpp-federation-disabled]',
                    errorType: 'error-xmpp-federation-disabled',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            description: 'The name of the new private group.',
            examples: ['groupname'],
          }),
          readOnly: Type.Optional(
            Type.Boolean({
              description:
                'Set if the private channel is read-only or not. The default value is false.',
              examples: [false],
            }),
          ),
          members: Type.Optional(
            Type.Array(Type.String({ examples: ['rocket.cat'] }), {
              description: 'The users to add to the private channel when it is created.',
            }),
          ),
          excludeSelf: Type.Optional(
            Type.Boolean({
              description:
                'If set to true, the user calling the endpoint is not added as a member of the private channel. The default value is false.',
              examples: [false],
            }),
          ),
          customFields: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'You add custom fields for private rooms using this parameter. Enter the key and value that you want to associate with this room. For example, `{ "company": "sell-and-more" }`. The custom fields are not displayed in the workspace UI.',
              },
            ),
          ),
          abacAttributes: Type.Optional(
            Type.Record(Type.String(), Type.Array(Type.String()), {
              description:
                'Optional. Creates the private channel as an ABAC-managed room with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no room is created. A value outside the values you are offered returns `error-abac-invalid-attributes`. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
              examples: [{ clearance: ['secret'] }],
            }),
          ),
          extraData: Type.Optional(
            Type.Object(
              {
                broadcast: Type.Optional(
                  Type.Boolean({
                    description: 'Whether the group should be a broadcast group. False by default.',
                  }),
                ),
                encrypted: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether the private room should use end-to-end encryption. When **Force end-to-end encryption on private rooms** is enabled, omit this field or set it to `true`. Setting it to `false` returns the `error-encrypted-private-rooms-enforced` error. Federated private rooms are exempt from this policy.',
                  }),
                ),
                teamId: Type.Optional(
                  Type.String({
                    description:
                      'Enter the team ID for which you want to create a group. You will get an error if the team does not exist.',
                  }),
                ),
                xmppFederated: Type.Optional(
                  Type.Boolean({
                    description:
                      "Set to `true` to create the private channel as an XMPP federated room that users on remote XMPP servers can join. Its XMPP address is built from the private channel name, the MUC subdomain, and the domain set for the native XMPP server.\nThe native XMPP server must be enabled with a valid domain. Otherwise, the request fails with `error-xmpp-federation-disabled`. You can't combine it with `federated`, `encrypted`, `broadcast`, or `readOnly`; the request fails with `error-xmpp-room-options-not-allowed`. With `abacAttributes`, the request fails with `error-abac-federated-room-attributes`.\nThe created private channel is returned with an `xmppFederation` object that holds its XMPP address in `muc`.",
                    examples: [true],
                  }),
                ),
              },
              {
                description:
                  'Enter the following details for the object:\n\nNote: For more information, see <a href="https://docs.rocket.chat/docs/channels" target="_blank">Channels</a>.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.delete',
    describeRoute({
      tags: ['Groups'],
      summary: 'Delete Group',
      description:
        'Delete a private room.\n\nThe following permissions are required: \n* `delete-p`: To delete a private channel.\n* `delete-team-group`: To delete a private channel that is part of a team.\n\n### Changelog\n| Version | Description              |\n| ------- | ------------------------ |\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 0.71.0  | Removed `group` property |\n| 0.49.0  | Added                    |',
      operationId: 'post-api-v1-groups.delete',
      responses: {
        '200': TrueSuccessResponse,
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'No permission': {
                  value: {
                    success: false,
                    error: 'Not allowed [error-not-allowed]',
                    errorType: 'error-forbidden',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(
            Type.String({
              description:
                "Enter the room ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
              examples: ['ByehQjC44FwMeiLbX'],
            }),
          ),
          roomName: Type.Optional(
            Type.String({
              description:
                'Enter the room name. This parameter is required if no `roomId` is provided.',
              examples: ['private-abc'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.history',
    describeRoute({
      tags: ['Groups'],
      summary: 'Get Group History',
      description:
        'Retrieves the messages from a private channel you belong to.\n\n### Changelog\n| Version | Description             |\n| ------- | ----------------------- |\n| 0.75.0  | Added `offset` property |\n| 0.48.0  | Added                   |',
      operationId: 'get-api-v1-groups.history',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    messages: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          rid: Type.Optional(Type.String()),
                          msg: Type.Optional(Type.String()),
                          ts: Type.Optional(Type.String()),
                          u: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                            }),
                          ),
                          _updatedAt: Type.Optional(Type.String()),
                          t: Type.Optional(Type.String()),
                          groupable: Type.Optional(Type.Boolean()),
                        }),
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    messages: [
                      {
                        _id: 'AkzpHAvZpdnuchw2a',
                        rid: 'ByehQjC44FwMeiLbX',
                        msg: 'hi',
                        ts: '2025-12-09T12:50:51.555Z',
                        u: { _id: 'y65tAmHs93aDChMWu', username: 'testing' },
                        _updatedAt: '2025-12-09T12:50:51.562Z',
                      },
                      {
                        _id: 'vkLMxcctR4MuTxreF',
                        t: 'uj',
                        rid: 'ByehQjC44FwMeiLbX',
                        ts: '2025-12-08T15:41:37.730Z',
                        msg: 'testing2',
                        u: { _id: 'bRtgdhzM6PD9F8pSx', username: 'testing2' },
                        groupable: false,
                        _updatedAt: '2025-12-08T16:03:25.235Z',
                      },
                      {
                        _id: 'bfRW658nEyEBg75rc',
                        t: 'uj',
                        rid: 'ByehQjC44FwMeiLbX',
                        ts: '2025-12-07T15:47:49.099Z',
                        msg: 'testing',
                        u: { _id: 'nSYqWzZ4GsKTX4dyK', username: 'testing1' },
                        groupable: false,
                        _updatedAt: '2025-12-07T15:47:49.099Z',
                      },
                      {
                        _id: 'pbuFiGadhRZTKouhB',
                        t: 'uj',
                        rid: 'ByehQjC44FwMeiLbX',
                        ts: '2025-12-06T17:57:38.635Z',
                        msg: 'testing',
                        u: { _id: 'y65tAmHs93aDChMWu', username: 'testing' },
                        groupable: false,
                        _updatedAt: '2025-12-06T17:57:38.635Z',
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The parameter "roomId" or "roomName" is required [error-room-param-not-provided]',
                    errorType: 'error-room-param-not-provided',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String(),
          latest: Type.Optional(Type.String()),
          oldest: Type.Optional(Type.String()),
          inclusive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          unreads: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.info',
    describeRoute({
      tags: ['Groups'],
      summary: 'Get Group Information',
      description:
        'Retrieves the information about a private channel you belong to.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
      operationId: 'get-api-v1-groups.info',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    group: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        fname: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        msgs: Type.Optional(Type.Integer()),
                        usersCount: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        customFields: Type.Optional(Type.Object({})),
                        broadcast: Type.Optional(Type.Boolean()),
                        encrypted: Type.Optional(Type.Boolean()),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        default: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    group: {
                      _id: 'ByehQjC44FwMeiLbX',
                      name: 'testing',
                      fname: 'testing',
                      t: 'p',
                      msgs: 0,
                      usersCount: 2,
                      u: { _id: 'HKKPmF8rZh45GMHWH', username: 'marc.anp' },
                      customFields: {},
                      broadcast: false,
                      encrypted: false,
                      ts: '2020-05-21T13:16:24.749Z',
                      ro: false,
                      default: false,
                      sysMes: true,
                      _updatedAt: '2020-05-21T13:16:24.772Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The parameter "roomId" or "roomName" is required [error-room-param-not-provided]',
                    errorType: 'error-room-param-not-provided',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(Type.String()),
          roomName: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.invite',
    describeRoute({
      tags: ['Groups'],
      summary: 'Invite Users to Group',
      description:
        'Invite one user or bulk users to a private channel. Any of the following permissions are required:\n* `add-user-to-joined-room`: This permission is required if you want to add users to the channel that you have joined.\n* `add-user-to-any-p-room`: This permission is required to add users to any private channel.\n\nYou can identify the group by `roomId` or `roomName`, and the user(s) by `userId`, `username`, `userIds`, or `usernames`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 0.48.0  | Added       |',
      operationId: 'post-api-v1-groups.invite',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    group: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        ts: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        usernames: Type.Optional(Type.Array(Type.String())),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        msgs: Type.Optional(Type.Integer()),
                        _updatedAt: Type.Optional(Type.String()),
                        lm: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    group: {
                      _id: 'ByehQjC44FwMeiLbX',
                      ts: '2016-11-30T21:23:04.737Z',
                      t: 'p',
                      name: 'testing',
                      usernames: ['testing', 'testing1'],
                      u: { _id: 'aobEdbYhXfu5hkeqG', username: 'testing1' },
                      msgs: 1,
                      _updatedAt: '2016-12-09T12:50:51.575Z',
                      lm: '2016-12-09T12:50:51.555Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                    details: Type.Optional(Type.Object({ method: Type.Optional(Type.String()) })),
                  }),
                ),
              ),
              examples: {
                'Room parameter required': {
                  value: {
                    success: false,
                    error:
                      'The parameter "roomId" or "roomName" is required [error-room-param-not-provided]',
                    errorType: 'error-room-param-not-provided',
                  },
                },
                'User parameter required': {
                  value: {
                    success: false,
                    error:
                      'Please provide "userId" or "username" or "userIds" or "usernames" as param [error-users-params-not-provided]',
                    errorType: 'error-users-params-not-provided',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Permission required': {
                  value: {
                    success: false,
                    error: 'Not allowed [error-not-allowed]',
                    errorType: 'error-forbidden',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(
            Type.String({
              description:
                "The group ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
              examples: ['ByehQjC44FwMeiLbX'],
            }),
          ),
          roomName: Type.Optional(
            Type.String({
              description: 'The group name. This parameter is required if no `roomId` is provided.',
              examples: ['private-abc'],
            }),
          ),
          userId: Type.Optional(
            Type.String({
              description:
                'The ID of the user to be invited. This parameter is required if no `username`, `userIds`, or `usernames` is provided.',
              examples: ['nSYqWzZ4GsKTX4dyK'],
            }),
          ),
          username: Type.Optional(
            Type.String({
              description:
                'The username of the user to be invited. This parameter is required if no `userId`, `userIds`, or `usernames` is provided.',
              examples: ['john.doe'],
            }),
          ),
          userIds: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of user IDs to invite. This parameter is required if no `userId`, `username`, or `usernames` is provided.',
              examples: [['nSYqWzZ4GsKTX4dyK', 'SYqWzZ4Gsasdfgh']],
            }),
          ),
          usernames: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of usernames to invite. This parameter is required if no `userId`, `username`, or `userIds` is provided.',
              examples: [['john.doe', 'jane.doe']],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.kick',
    describeRoute({
      tags: ['Groups'],
      summary: 'Remove User from Group',
      description:
        'Remove a user from the private group/channel. Permission required: `kick-user-from-any-p-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 0.48.0  | Added       |',
      operationId: 'post-api-v1-groups.kick',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    group: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        usernames: Type.Optional(Type.Array(Type.String())),
                        msgs: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    group: {
                      _id: 'ByehQjC44FwMeiLbX',
                      name: 'invite-me',
                      t: 'p',
                      usernames: ['testing1'],
                      msgs: 0,
                      u: { _id: 'aobEdbYhXfu5hkeqG', username: 'testing1' },
                      ts: '2016-12-09T15:08:58.042Z',
                      ro: false,
                      sysMes: true,
                      _updatedAt: '2016-12-09T15:22:40.656Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'No permission': {
                  value: {
                    success: false,
                    error: 'Not allowed [error-not-allowed]',
                    errorType: 'error-forbidden',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description: 'Enter the private room ID from which you want to remove the user.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
          userId: Type.String({
            description: 'Enter the user ID that you want to remove.',
            examples: ['nSYqWzZ4GsKTX4dyK'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.leave',
    describeRoute({
      tags: ['Groups'],
      summary: 'Leave Group',
      description:
        'Leave a private channel. Leave a private channel. If a group owner is leaving, they must set another owner before leaving the group. Permission required: `leave-p`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
      operationId: 'post-groups.leave',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    group: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        usernames: Type.Optional(Type.Array(Type.String())),
                        msgs: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    group: {
                      _id: 'ByehQjC44FwMeiLbX',
                      name: 'invite-me',
                      t: 'p',
                      usernames: ['testing2'],
                      msgs: 0,
                      u: { _id: 'aobEdbYhXfu5hkeqG', username: 'testing1' },
                      ts: '2016-12-09T15:08:58.042Z',
                      ro: false,
                      sysMes: true,
                      _updatedAt: '2016-12-09T15:22:40.656Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                    details: Type.Optional(Type.Object({ method: Type.Optional(Type.String()) })),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'You are the last owner. Please set new owner before leaving the room. [error-you-are-last-owner]',
                    errorType: 'error-you-are-last-owner',
                    details: { method: 'leaveRoom' },
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error:
                      'The parameter "roomId" or "roomName" is required [error-room-param-not-provided]',
                    errorType: 'error-room-param-not-provided',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(
            Type.String({
              description: 'The group ID that you want to leave.',
              examples: ['ByehQjC44FwMeiLbX'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.listAll',
    describeRoute({
      tags: ['Groups'],
      summary: 'Get List of User Groups',
      description:
        "Lists all the private groups/channels of the workspace.\n\nPermission required: `view-room-administration`\n\n### Changelog\n| Version | Description                    |\n| ------- | ------------------------------ |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 0.62.0  | Add 'query' parameter support. |\n| 0.59.0  | Added                          |",
      operationId: 'get-api-v1-groups.listAll',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    groups: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          fname: Type.Optional(Type.String()),
                          t: Type.Optional(Type.String()),
                          msgs: Type.Optional(Type.Integer()),
                          u: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                            }),
                          ),
                          customFields: Type.Optional(
                            Type.Object({ companyId: Type.Optional(Type.String()) }),
                          ),
                          ts: Type.Optional(Type.String()),
                          ro: Type.Optional(Type.Boolean()),
                          sysMes: Type.Optional(Type.Boolean()),
                          _updatedAt: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    offset: Type.Optional(Type.Integer()),
                    count: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    groups: [
                      {
                        _id: 'xA52DRDM7dqx2PfTp',
                        name: 'private1',
                        fname: 'private1',
                        t: 'p',
                        msgs: 0,
                        u: { _id: '3WpJQkDHhrWPBvXuW', username: 'admin' },
                        customFields: { companyId: 'org1' },
                        ts: '2018-01-21T21:05:06.729Z',
                        ro: false,
                        sysMes: true,
                        _updatedAt: '2018-01-21T21:05:06.729Z',
                      },
                    ],
                    offset: 0,
                    count: 1,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Any()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.list',
    describeRoute({
      tags: ['Groups'],
      summary: 'Get Groups',
      description:
        'Lists all the private channels you are a member of.\n\n### Changelog\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n| 0.67.0  | Removed `query` parameter support.           |\n| 0.62.0  | Add `query` parameter support.               |\n| 0.49.0  | Count and offset query parameters supported. |\n| 0.33.0  | Added                                        |',
      operationId: 'get-api-v1-groups.list',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    groups: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          t: Type.Optional(Type.String()),
                          msgs: Type.Optional(Type.Integer()),
                          u: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                            }),
                          ),
                          ts: Type.Optional(Type.String()),
                          ro: Type.Optional(Type.Boolean()),
                          sysMes: Type.Optional(Type.Boolean()),
                          _updatedAt: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    offset: Type.Optional(Type.Integer()),
                    count: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    groups: [
                      {
                        _id: 'ByehQjC44FwMeiLbX',
                        name: 'test-test',
                        t: 'p',
                        msgs: 0,
                        u: { _id: 'aobEdbYhXfu5hkeqG', username: 'testing1' },
                        ts: '2016-12-09T15:08:58.042Z',
                        ro: false,
                        sysMes: true,
                        _updatedAt: '2016-12-09T15:22:40.656Z',
                      },
                      {
                        _id: 't7qapfhZjANMRAi5w',
                        name: 'testing',
                        t: 'p',
                        msgs: 0,
                        u: { _id: 'y65tAmHs93aDChMWu', username: 'testing2' },
                        ts: '2016-12-01T15:08:58.042Z',
                        ro: false,
                        sysMes: true,
                        _updatedAt: '2016-12-09T15:22:40.656Z',
                      },
                    ],
                    offset: 0,
                    count: 1,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.members',
    describeRoute({
      tags: ['Groups'],
      summary: 'List Group Members',
      description:
        'Lists the members of a private group. \n\nPermission required if the room is broadcast.: `view-broadcast-member-list`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.59.0  | Added       |',
      operationId: 'get-api-v1-groups.members',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    members: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          status: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          utcOffset: Type.Optional(Type.Integer()),
                          username: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    members: [
                      {
                        _id: 'Q4GkX6RMepGDdQ7YJ',
                        status: 'online',
                        name: 'Marc Pow',
                        utcOffset: -3,
                        username: 'marc.pow',
                      },
                      {
                        _id: 'rocket.cat',
                        name: 'Rocket.Cat',
                        username: 'rocket.cat',
                        status: 'online',
                        utcOffset: 0,
                      },
                    ],
                    count: 2,
                    offset: 0,
                    total: 2,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The parameter "roomId" or "roomName" is required [error-room-param-not-provided]',
                    errorType: 'error-room-param-not-provided',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(Type.String()),
          roomName: Type.Optional(Type.String()),
          sort: Type.Optional(Type.Any()),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(Type.Array(Type.String())),
          filter: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.messages',
    describeRoute({
      tags: ['Groups'],
      summary: 'Get Group Messages',
      description:
        'Lists all the messages in a private channel. \n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `query` parameter.       |\n| 7.0.0  | Added `mentionIds`, `starredIds`, `pinned` query parameters.|\n| 0.59.0  | Added       |',
      operationId: 'get-api-v1-groups.messages',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    messages: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          rid: Type.Optional(Type.String()),
                          msg: Type.Optional(Type.String()),
                          ts: Type.Optional(Type.String()),
                          u: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                              name: Type.Optional(Type.String()),
                            }),
                          ),
                          _updatedAt: Type.Optional(Type.String()),
                          reactions: Type.Optional(
                            Type.Object({
                              ':frowning2:': Type.Optional(
                                Type.Object({
                                  usernames: Type.Optional(Type.Array(Type.String())),
                                }),
                              ),
                            }),
                          ),
                          mentions: Type.Optional(Type.Array(Type.Object({}))),
                          channels: Type.Optional(Type.Array(Type.Object({}))),
                          starred: Type.Optional(
                            Type.Object({ _id: Type.Optional(Type.String()) }),
                          ),
                          t: Type.Optional(Type.String()),
                          groupable: Type.Optional(Type.Boolean()),
                          attachments: Type.Optional(Type.Array(AttachmentSchema)),
                        }),
                      ),
                    ),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    messages: [
                      {
                        _id: 'CeXwh5eBbdrtvnqG6',
                        rid: 'agh2Sucgb54RQ8dDo',
                        msg: 's',
                        ts: '2018-10-05T13:48:21.616Z',
                        u: { _id: 'KPkEYwKKBKZnEEPpt', username: 'marc.pow', name: 'Marc Pow' },
                        _updatedAt: '2018-10-05T13:48:49.535Z',
                        reactions: { ':frowning2:': { usernames: ['marcos.defendi'] } },
                        mentions: [],
                        channels: [],
                        starred: { _id: 'KPkEYwKKBKZnEEPpt' },
                      },
                      {
                        _id: 'MrAeupRiF9TvhMesK',
                        t: 'room_changed_privacy',
                        rid: 'agh2Sucgb54RQ8dDo',
                        ts: '2018-10-05T00:11:16.998Z',
                        msg: 'Private Group',
                        u: {
                          _id: 'rocketchat.internal.admin.test',
                          username: 'rocketchat.internal.admin.test',
                        },
                        groupable: false,
                        _updatedAt: '2018-10-05T00:11:16.998Z',
                      },
                    ],
                    count: 2,
                    offset: 0,
                    total: 2,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'roomId'\n must have required property 'roomName'\n must match exactly one schema in oneOf [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(Type.String()),
          roomName: Type.Optional(Type.String()),
          sort: Type.Optional(Type.Any()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          mentionIds: Type.Optional(Type.String()),
          starredIds: Type.Optional(Type.String()),
          pinned: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.moderators',
    describeRoute({
      tags: ['Groups'],
      summary: 'Get Group Moderators',
      description:
        'Lists the moderators of a private channel.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.70.0  | Added       |',
      operationId: 'get-api-v1-groups.moderators',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    moderators: Type.Optional(Type.Array(Type.Object({}))),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    moderators: [{ _id: 'hifeRG56fjlsp', username: 'marc.cat', name: 'Marc Cat' }],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The parameter "roomId" or "roomName" is required [error-room-param-not-provided]',
                    errorType: 'error-room-param-not-provided',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.Optional(Type.String()),
          roomName: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.open',
    describeRoute({
      tags: ['Groups'],
      summary: 'Add Group to List',
      description:
        "Use this endpoint to add the private group/channel back to the list of rooms in the workspace sidebar, if you have used the <a href='https://developer.rocket.chat/apidocs/close-group' target='_blank'>groups.close</a> endpoint to remove the channel from the sidebar.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |",
      operationId: 'post-api-v1-groups.open',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The parameter "roomId" or "roomName" is required [error-room-param-not-provided]',
                    errorType: 'error-room-param-not-provided',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description:
              'The room ID that you want to add to the sidebar. Alternatively, you can use the `roomName` parameter and enter the room name, instead of the ID.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.removeLeader',
    describeRoute({
      tags: ['Groups'],
      summary: 'Remove Group Leader',
      description:
        'Remove the `leader` role from a user in a private channel. \n\nPermission required: `set-leader`\n\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n| 0.58.0  | Added       |',
      operationId: 'post-api-v1-groups.removeLeader',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'User is not a leader': {
                  value: {
                    success: false,
                    error: 'User is not a leader [error-user-not-leader]',
                    errorType: 'error-user-not-leader',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
          userId: Type.String({ description: 'The user ID.', examples: ['oCHkav5Zf6vmpu2W2'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.removeModerator',
    describeRoute({
      tags: ['Groups'],
      summary: 'Remove Group Moderator',
      description:
        'Remove the `moderator` role from a user in a private channel. \n\nPermission required: `set-moderator`\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n| 0.49.4  | Added       |',
      operationId: 'post-api-v1-groups.removeModerator',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The parameter "roomId" or "roomName" is required [error-room-param-not-provided]',
                    errorType: 'error-room-param-not-provided',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error:
                      'The required "userId" or "username" param was not provided [error-user-param-not-provided]',
                    errorType: 'error-user-param-not-provided',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
          userId: Type.String({
            description:
              'The ID of the user to be removed from moderator role. Alternatively, you can use the `userName` parameter and enter the username, instead of the ID.',
            examples: ['oCHkav5Zf6vmpu2W2'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.removeOwner',
    describeRoute({
      tags: ['Groups'],
      summary: 'Remove Group Owner',
      description:
        'Remove the `owner` role from a user in a private channel. \n\nPermission required: `set-owner` \n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n| 0.49.4  | Added       |\n',
      operationId: 'post-api-v1-groups.removeOwner',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The parameter "roomId" or "roomName" is required [error-room-param-not-provided]',
                    errorType: 'error-room-param-not-provided',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error:
                      'The required "userId" or "username" param was not provided [error-user-param-not-provided]',
                    errorType: 'error-user-param-not-provided',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
          userId: Type.String({
            description: 'The ID of the user to be removed as owner ',
            examples: ['oCHkav5Zf6vmpu2W2'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.rename',
    describeRoute({
      tags: ['Groups'],
      summary: 'Rename Group',
      description:
        'Rename a private channel. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
      operationId: 'post-api-v1-groups.rename',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    group: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        usernames: Type.Optional(Type.Array(Type.String())),
                        msgs: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    group: {
                      _id: 'ByehQjC44FwMeiLbX',
                      name: 'new-name',
                      t: 'p',
                      usernames: ['testing1'],
                      msgs: 4,
                      u: { _id: 'aobEdbYhXfu5hkeqG', username: 'testing1' },
                      ts: '2016-12-09T15:08:58.042Z',
                      ro: false,
                      sysMes: true,
                      _updatedAt: '2016-12-09T15:57:44.686Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: { success: false, error: 'The bodyParam "name" is required' },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error:
                      'The parameter "roomId" or "roomName" is required [error-room-param-not-provided]',
                    errorType: 'error-room-param-not-provided',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description:
              "The private group's ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
          name: Type.String({
            description:
              'The new name of the private group. It can not be the same as another or the existing name.',
            examples: ['newname'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setAnnouncement',
    describeRoute({
      tags: ['Groups'],
      summary: 'Set Group Announcement',
      description:
        'Set the private channel announcement. Announcements are displayed at the top of the rooms, under the header.\nPermission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.70.0  | Added       |',
      operationId: 'post-api-v1-groups.setAnnouncement',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    announcement: Type.Optional(Type.String()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: { value: { announcement: 'Test out everything.', success: true } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
          announcement: Type.String({
            description: 'The announcement to set for the private group.',
            examples: ['Test announcement'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setCustomFields',
    describeRoute({
      tags: ['Groups'],
      summary: 'Set Group Custom Fields',
      description:
        'Set custom fields for the private channel. These custom fields are not displayed on the workspace UI.\nPermission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.62.0  | Added       |',
      operationId: 'post-api-v1-groups.setCustomFields',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    group: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        fname: Type.Optional(Type.String()),
                        _updatedAt: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        msgs: Type.Optional(Type.Integer()),
                        usersCount: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                            name: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        sidepanel: Type.Optional(
                          Type.Object({ items: Type.Optional(Type.Array(Type.String())) }),
                        ),
                        teamId: Type.Optional(Type.String()),
                        teamMain: Type.Optional(Type.Boolean()),
                        rolePrioritiesCreated: Type.Optional(Type.Integer()),
                        lastMessage: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            rid: Type.Optional(Type.String()),
                            msg: Type.Optional(Type.String()),
                            ts: Type.Optional(Type.String()),
                            u: Type.Optional(
                              Type.Object({
                                _id: Type.Optional(Type.String()),
                                username: Type.Optional(Type.String()),
                                name: Type.Optional(Type.String()),
                              }),
                            ),
                            _updatedAt: Type.Optional(Type.String()),
                            urls: Type.Optional(Type.Array(Type.Object({}))),
                            mentions: Type.Optional(Type.Array(Type.Object({}))),
                            channels: Type.Optional(Type.Array(Type.Object({}))),
                            md: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  type: Type.Optional(Type.String()),
                                  value: Type.Optional(
                                    Type.Array(
                                      Type.Object({
                                        type: Type.Optional(Type.String()),
                                        value: Type.Optional(Type.String()),
                                      }),
                                    ),
                                  ),
                                }),
                              ),
                            ),
                          }),
                        ),
                        lm: Type.Optional(Type.String()),
                        encrypted: Type.Optional(Type.Boolean()),
                        e2eKeyId: Type.Optional(Type.String()),
                        retention: Type.Optional(
                          Type.Object({
                            enabled: Type.Optional(Type.Boolean()),
                            overrideGlobal: Type.Optional(Type.Boolean()),
                          }),
                        ),
                        announcement: Type.Optional(Type.String()),
                        announcementDetails: Type.Optional(Type.String()),
                        customFields: Type.Optional(
                          Type.Object({ company: Type.Optional(Type.String()) }),
                        ),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    group: {
                      _id: '66c88dae237405fc05fc1f06',
                      fname: 'api-team2',
                      _updatedAt: '2025-11-20T08:26:12.813Z',
                      name: 'api-team2',
                      t: 'p',
                      msgs: 17,
                      usersCount: 2,
                      u: { _id: 'C38WSSzrGd2NCjzqJ', username: 'test.cat', name: 'test.cat' },
                      ts: '2024-08-23T13:25:02.959Z',
                      ro: false,
                      sidepanel: { items: ['discussions'] },
                      teamId: '66c88daf237405fc05fc1f08',
                      teamMain: true,
                      rolePrioritiesCreated: 2,
                      lastMessage: {
                        _id: '3yXev48EfPnBwfvDN',
                        rid: '66c88dae237405fc05fc1f06',
                        msg: 'hello world',
                        ts: '2025-10-28T06:32:52.861Z',
                        u: { _id: 'C38WSSzrGd2NCjzqJ', username: 'test.cat', name: 'Test Cat' },
                        _updatedAt: '2025-10-28T06:32:52.983Z',
                        urls: [],
                        mentions: [],
                        channels: [],
                        md: [
                          {
                            type: 'PARAGRAPH',
                            value: [{ type: 'PLAIN_TEXT', value: 'hello world' }],
                          },
                        ],
                      },
                      lm: '2025-10-28T06:32:52.861Z',
                      encrypted: false,
                      e2eKeyId: '8ee4c64e1012',
                      retention: { enabled: false, overrideGlobal: false },
                      announcement: 'testing announcement',
                      announcementDetails: null,
                      customFields: { company: 'sell-and-more' },
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: 'The bodyParam "customFields" is required with a type like object.',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error:
                      'The parameter "roomId" or "roomName" is required [error-room-param-not-provided]',
                    errorType: 'error-room-param-not-provided',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description:
              "The private group's ID. Alternatively, use the `roomName` parameter and provide the room's name as the value. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['euzoT67Gx6nXcn66M'],
          }),
          customFields: Type.Object(
            {},
            { description: 'The custom fields to set for the private group.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setDescription',
    describeRoute({
      tags: ['Groups'],
      summary: 'Set Group Description',
      description:
        'Set the description for the private channel. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
      operationId: 'post-api-v1-groups.setDescription',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    description: Type.Optional(Type.String()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: { value: { description: 'Testing out everything.', success: true } },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: { success: false, error: 'The bodyParam "description" is required' },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error:
                      'The parameter "roomId" or "roomName" is required [error-room-param-not-provided]',
                    errorType: 'error-room-param-not-provided',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
          description: Type.String({
            description: 'Enter a description for the private channel.',
            examples: ['Test description'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setPurpose',
    describeRoute({
      tags: ['Groups'],
      summary: 'Set Group Purpose',
      description:
        '(Obsolete) Sets the description for the group/channel (the same as `groups.setDescription`).\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
      operationId: 'post-api-v1-groups.setPurpose',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    purpose: Type.Optional(Type.String()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: { value: { purpose: 'Testing out everything.', success: true } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({ description: 'The private group ID.' }),
          purpose: Type.String({ description: 'The group purpose' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setReadOnly',
    describeRoute({
      tags: ['Groups'],
      summary: 'Set Group as Read Only',
      description:
        "Set or unset a private channel as <a href='https://docs.rocket.chat/docs/channels#readonly-channels' target='_blank'>read-only</a>. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.49.0  | Added       |",
      operationId: 'post-api-v1-groups.setReadOnly',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    group: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        msgs: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                        usernames: Type.Optional(Type.Array(Type.String())),
                        joinCodeRequired: Type.Optional(Type.Boolean()),
                        muted: Type.Optional(Type.Array(Type.Object({}))),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    group: {
                      _id: 'ByehQjC44FwMei5LbX',
                      name: 'testing-private',
                      t: 'p',
                      msgs: 0,
                      u: { _id: 'aiPqNoGkjpNDiRx6d', username: 'goose160' },
                      ts: '2017-01-05T18:02:50.754Z',
                      ro: true,
                      sysMes: true,
                      _updatedAt: '2017-01-05T19:02:24.429Z',
                      usernames: ['goose160', 'graywolf336'],
                      joinCodeRequired: true,
                      muted: [],
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The parameter "roomId" or "roomName" is required [error-room-param-not-provided]',
                    errorType: 'error-room-param-not-provided',
                  },
                },
                'Example 2': {
                  value: { success: false, error: 'The bodyParam "readOnly" is required' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMei5LbX'],
          }),
          readOnly: Type.Boolean({
            description: 'Boolean to represent the group read-only status',
            examples: [true],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setTopic',
    describeRoute({
      tags: ['Groups'],
      summary: 'Set Group Topic',
      description:
        'Sets the topic for the private channel. The topic is displayed next to the room name in the header. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
      operationId: 'post-api-v1-groups.setTopic',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    topic: Type.Optional(Type.String()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: { Success: { value: { topic: 'Testing out everything.', success: true } } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: { success: false, error: 'The bodyParam "topic" is required' },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error:
                      'The parameter "roomId" or "roomName" is required [error-room-param-not-provided]',
                    errorType: 'error-room-param-not-provided',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description:
              "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
          topic: Type.String({
            description: "Enter the group's topic.",
            examples: ['QA discussions'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setType',
    describeRoute({
      tags: ['Groups'],
      summary: 'Set Group Type',
      description:
        "Set the room type. The group type can be either `c` (public) or `p` (private). Any of the following permissions are required:\n* `create-c`: This permission is required if you are changing a private channel to a public channel.\n* `create-p`: This permission is required if you are changing a public channel to a private room.\n* `create-team-channel`: This permission is required if you are changing a team's private channel to a public channel.\n* `create-team-group`: This permission is required if you are changing a team's public channel to a private room.\n\nFor ABAC-managed private rooms, changing the type from `p` to `c` is rejected with `error-action-not-allowed`.\nWhen the type changes to `c` (public) and the group has ABAC attributes, all ABAC attributes on the group are cleared as part of the conversion.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.5.0   | Added ABAC behavior for `p` -> `c`: ABAC-managed private rooms are rejected, and successful conversions to public clear group ABAC attributes. |\n| 0.49.0  | Added       |",
      operationId: 'post-api-v1-groups.setType',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    group: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        msgs: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        sysMes: Type.Optional(Type.Boolean()),
                        _updatedAt: Type.Optional(Type.String()),
                        usernames: Type.Optional(Type.Array(Type.String())),
                        joinCodeRequired: Type.Optional(Type.Boolean()),
                        muted: Type.Optional(Type.Array(Type.Object({}))),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    group: {
                      _id: 'ByehQjC44FwMeiLbX',
                      name: 'testing0',
                      t: 'c',
                      msgs: 0,
                      u: { _id: 'aiPqNoGkjpNDiRx6d', username: 'goose160' },
                      ts: '2017-01-05T18:02:50.754Z',
                      ro: false,
                      sysMes: true,
                      _updatedAt: '2017-01-05T19:02:24.429Z',
                      usernames: ['goose160', 'graywolf336'],
                      joinCodeRequired: true,
                      muted: [],
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                    details: Type.Optional(
                      Type.Object({
                        method: Type.Optional(Type.String()),
                        action: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Missing body param: type': {
                  value: { success: false, error: 'The bodyParam "type" is required' },
                },
                'ABAC-managed room conversion blocked': {
                  value: {
                    success: false,
                    error:
                      'Changing an ABAC managed private room to public is not allowed [error-action-not-allowed]',
                    errorType: 'error-action-not-allowed',
                    details: { method: 'saveRoomSettings', action: 'Change_Room_Type' },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description:
              "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          }),
          type: Type.String({ description: 'Enter the group type.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.unarchive',
    describeRoute({
      tags: ['Groups'],
      summary: 'Unarchive Group',
      description:
        'Unarchive a private channel. Permission required: `unarchive-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
      operationId: 'post-api-v1-groups.unarchive',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The parameter "roomId" or "roomName" is required [error-room-param-not-provided]',
                    errorType: 'error-room-param-not-provided',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description: 'The room ID that you want to unarchive.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.files',
    describeRoute({
      tags: ['Groups'],
      summary: 'Get Group Files',
      description:
        'Get all media files shared in a private channel.  \n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 0.64.0  | Change userId to user object in response       |\n| 0.59.0  | Added                                          |',
      operationId: 'get-api-v1-groups.files',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    files: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          size: Type.Optional(Type.Integer()),
                          type: Type.Optional(Type.String()),
                          rid: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          store: Type.Optional(Type.String()),
                          complete: Type.Optional(Type.Boolean()),
                          uploading: Type.Optional(Type.Boolean()),
                          extension: Type.Optional(Type.String()),
                          progress: Type.Optional(Type.Integer()),
                          user: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                              name: Type.Optional(Type.String()),
                            }),
                          ),
                          _updatedAt: Type.Optional(Type.String()),
                          instanceId: Type.Optional(Type.String()),
                          etag: Type.Optional(Type.String()),
                          path: Type.Optional(Type.String()),
                          token: Type.Optional(Type.String()),
                          uploadedAt: Type.Optional(Type.String()),
                          url: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    files: [
                      {
                        _id: 'S78TNnvaWGwdYRaCD',
                        name: 'images.jpeg',
                        size: 9778,
                        type: 'image/jpeg',
                        rid: 'GENERAL',
                        description: '',
                        store: 'GridFS:Uploads',
                        complete: true,
                        uploading: false,
                        extension: 'jpeg',
                        progress: 1,
                        user: {
                          _id: 'ksKsKmrjvxzkzxkww',
                          username: 'rocket.cat',
                          name: 'Rocket Cat',
                        },
                        _updatedAt: '2018-03-08T14:47:37.003Z',
                        instanceId: 'uZG54xuoKauKHykbQ',
                        etag: 'jPaviS9qG22xC5sDC',
                        path: '/file-upload/S78TNnvaWGwdYRaCD/images.jpeg',
                        token: '28cAb868d9',
                        uploadedAt: '2018-03-08T14:47:37.295Z',
                        url: '/file-upload/S78TNnvaWGwdYRaCD/images.jpeg',
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'roomId'\n must have required property 'roomName'\n must match exactly one schema in oneOf ",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roomName: Type.Optional(Type.String()),
          roomId: Type.Optional(Type.String()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Any()),
          typeGroup: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setEncrypted',
    describeRoute({
      tags: ['Groups'],
      summary: 'Set Group as Encrypted',
      description:
        "Set a private channel as encrypted. Learn about <a href='https://docs.rocket.chat/v1/docs/end-to-end-encryption-user-guide' target='_blank'>end-to-end encryption here</a>. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 3.13.0  | Added       |",
      operationId: 'post-api-v1-groups.setEncrypted',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    group: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        fname: Type.Optional(Type.String()),
                        description: Type.Optional(Type.String()),
                        broadcast: Type.Optional(Type.Boolean()),
                        encrypted: Type.Optional(Type.Boolean()),
                        teamMain: Type.Optional(Type.Boolean()),
                        name: Type.Optional(Type.String()),
                        t: Type.Optional(Type.String()),
                        msgs: Type.Optional(Type.Integer()),
                        usersCount: Type.Optional(Type.Integer()),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        ts: Type.Optional(Type.String()),
                        ro: Type.Optional(Type.Boolean()),
                        teamId: Type.Optional(Type.String()),
                        _updatedAt: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    group: {
                      _id: 'JZ8Y2dLfYhsg323Rf',
                      fname: 'test',
                      description: '',
                      broadcast: false,
                      encrypted: false,
                      teamMain: true,
                      name: 'test',
                      t: 'p',
                      msgs: 0,
                      usersCount: 1,
                      u: { _id: 'd26x6zSkaPSe5gCyy', username: 'rodriq' },
                      ts: '2021-10-22T11:59:17.029Z',
                      ro: false,
                      teamId: '6172a795c563fc000acc4629',
                      _updatedAt: '2021-10-22T12:00:11.496Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Invalid  RoomId or RoomName': {
                  value: {
                    success: false,
                    error:
                      'The required "roomId" or "roomName" param provided does not match any group [error-room-not-found]',
                    errorType: 'error-room-not-found',
                  },
                },
                'No RoomId or Roomname': {
                  value: {
                    success: false,
                    error:
                      'The parameter "roomId" or "roomName" is required [error-room-param-not-provided]',
                    errorType: 'error-room-param-not-provided',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          encrypted: Type.Boolean({ description: 'Whether or not to encrypt the room.' }),
          roomId: Type.String({
            description:
              'The group ID. Alternatively, use the `roomName` parameter and enter the group name.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.convertToTeam',
    describeRoute({
      tags: ['Groups'],
      summary: 'Convert a Group to Team',
      description:
        'Convert a private channel to a team. Permissions required: `create-team`, `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 3.13.0  | Added       |',
      operationId: 'post-api-v1-groups.convertToTeam',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    team: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        type: Type.Optional(Type.Integer()),
                        createdAt: Type.Optional(Type.String()),
                        createdBy: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                        _updatedAt: Type.Optional(Type.String()),
                        roomId: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    team: {
                      _id: '6172b15bc563fc000acc462e',
                      name: 'ddd',
                      type: 1,
                      createdAt: '2021-10-22T12:40:59.928Z',
                      createdBy: { _id: 'd26x6zSkaPSe5gCyy', username: 'rod' },
                      _updatedAt: '2021-10-22T12:40:59.928Z',
                      roomId: 'h3HLZkQdrWCPg2RN7',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Team name exists': {
                  value: { success: false, error: 'team-name-already-exists' },
                },
                'Room name is required': {
                  value: {
                    success: false,
                    error: 'The parameter "roomId" or "roomName" is required',
                  },
                },
                'Room not found': {
                  value: {
                    success: false,
                    error:
                      'The required "roomId" or "roomName" param provided does not match any group [error-room-not-found]',
                    errorType: 'error-room-not-found',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          roomId: Type.String({
            description: 'Enter the private channel that you want to convert to a private team.',
            examples: ['JZ8Y2dLfYhsg323Rf'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.roles',
    describeRoute({
      tags: ['Groups'],
      summary: 'List Group Roles',
      description:
        'List all the roles of users in the private channel.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.65.0  | Added       |',
      operationId: 'get-api-v1-groups.roles',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    roles: Type.Optional(
                      Type.Array(
                        Type.Object({
                          rid: Type.Optional(Type.String()),
                          u: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                              name: Type.Optional(Type.String()),
                            }),
                          ),
                          roles: Type.Optional(Type.Array(Type.String())),
                          _id: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    roles: [
                      {
                        rid: 'BaE62jfDLXK3Xo6BA',
                        u: {
                          _id: 'BkNkw3iKgNyhMbPyW',
                          username: 'ronnie.dio',
                          name: 'Ronnie James Dio',
                        },
                        roles: ['moderator'],
                        _id: 'ehPuGyZBedznJsQHp',
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The parameter "roomId" or "roomName" is required [error-room-param-not-provided]',
                    errorType: 'error-room-param-not-provided',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ roomId: Type.String({ examples: ['67ade8ef57422a89b02e2ce3'] }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/directory',
    describeRoute({
      tags: ['Directory'],
      summary: 'Directory',
      description:
        'Search workspace directory for users, channels and teams. \n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `query` parameter.       |\n| 8.9.0   | Changed the rate limit to 100 requests every 100 seconds per client IP addres. |\n| 7.0.0   | Added `type`, `workspace` and `text` query parameters |\n| 1.0.0   | Added workspace query param |\n| 0.65.0  | Added Pagination fields: count, total, offset |\n| 0.64.0  | Added |',
      operationId: 'get-api-v1-directory',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    result: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          createdAt: Type.Optional(Type.String()),
                          emails: Type.Optional(
                            Type.Array(
                              Type.Object({
                                address: Type.Optional(Type.String()),
                                verified: Type.Optional(Type.Boolean()),
                              }),
                            ),
                          ),
                          name: Type.Optional(Type.String()),
                          username: Type.Optional(Type.String()),
                          avatarETag: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    result: [
                      {
                        _id: 'jRca8kibJx8NkLJxt',
                        createdAt: '2018-04-13T12:46:26.517Z',
                        emails: [
                          { address: 'user.test.1523623548558@rocket.chat', verified: false },
                        ],
                        name: 'EditedRealNameuser.test.1523623548558',
                        username: 'editedusernameuser.test.1523623548558',
                        avatarETag: '6YbLtc4v9b4conXon',
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          workspace: Type.Optional(Type.String()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Any()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.open',
    describeRoute({
      tags: ['Rooms'],
      summary: 'Open a Room',
      description:
        'Marks a room as "open" for the user, i.e. removes it from the\nuser\'s list of hidden rooms and puts it back in the sidebar.',
      operationId: 'post-api-v1-rooms.open',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Missing roomId': {
                  value: {
                    success: false,
                    error: "must have required property 'roomId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ roomId: Type.String({ description: 'The ID of the room to open.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.hide',
    describeRoute({
      summary: 'Hide Room',
      tags: ['Rooms'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ success: Type.Optional(Type.Boolean()) })),
              ),
              examples: { 'Example 1': { value: { success: true } } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Error due to missing roomId': {
                  value: {
                    success: false,
                    error: "must have required property 'roomId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Room already hidden error': {
                  value: { success: false, error: 'error-room-already-hidden' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: { Forbidden: { value: { success: false, error: 'forbidden' } } },
            },
          },
        },
      },
      operationId: 'post-api-v1-rooms.hide',
      description:
        'Hide rooms without restrictions based on type. You can only hide a room if you have access to it.\n\n### Changelog\n\n| Version | Description                          |\n| ------- | ------------------------------------ |\n|9.0.0   | Returns `403` instead of `401` when the caller is not authorized.       |\n| 7.4.0   | Added                                |\n',
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ roomId: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/findOrCreateInvite',
    describeRoute({
      tags: ['Room Invites'],
      summary: 'Find or Create Invite',
      description:
        'Creates or return an existing invite with the specified parameters. \n\n<a href="https://docs.rocket.chat/docs/permissions" target="_blank">Permission</a> required: `create-invite-links`',
      operationId: 'post-api-v1-findOrCreateInvite',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      _id: Type.Optional(Type.String()),
                      days: Type.Optional(Type.Integer()),
                      maxUses: Type.Optional(Type.Integer()),
                      rid: Type.Optional(Type.String()),
                      userId: Type.Optional(Type.String()),
                      createdAt: Type.Optional(Type.String()),
                      expires: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      uses: Type.Optional(Type.Integer()),
                      _updatedAt: Type.Optional(Type.String()),
                    }),
                  ),
                ),
              ),
              examples: {
                Success: {
                  value: [
                    {
                      _id: 'kDKQ3H',
                      days: 1,
                      maxUses: 1,
                      rid: 's7CE842q9WtvLctD7',
                      userId: 'sNiDqHit5nGAGFg8X',
                      createdAt: '2019-12-20T03:31:56.774Z',
                      expires: '2019-12-21T03:31:56.774Z',
                      uses: 1,
                      _updatedAt: '2019-12-20T03:33:40.065Z',
                    },
                    {
                      _id: '99ScEP',
                      days: 1,
                      maxUses: 0,
                      rid: 's7CE842q9WtvLctD7',
                      userId: 'sNiDqHit5nGAGFg8X',
                      createdAt: '2019-12-20T03:38:20.485Z',
                      expires: '2019-12-21T03:38:20.485Z',
                      uses: 0,
                      _updatedAt: '2019-12-20T03:38:20.485Z',
                    },
                    {
                      _id: 'Y5JKM4',
                      days: 0,
                      maxUses: 1,
                      rid: 's7CE842q9WtvLctD7',
                      userId: 'sNiDqHit5nGAGFg8X',
                      createdAt: '2019-12-20T03:38:25.313Z',
                      expires: null,
                      uses: 1,
                      _updatedAt: '2019-12-20T03:38:40.116Z',
                    },
                  ],
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.String({ description: 'The room ID that the invite is being created for.' }),
          days: Type.Integer({
            description:
              'The number of days that the invite will be valid for. Send `0` for unlimited.',
          }),
          maxUses: Type.Integer({
            description: 'The number of times that the invite can be used. Send `0` for unlimited.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.roles',
    describeRoute({
      summary: 'Get Room Roles',
      tags: ['Rooms'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    roles: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          rid: Type.Optional(Type.String()),
                          u: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                              name: Type.Optional(Type.String()),
                            }),
                          ),
                          roles: Type.Optional(Type.Array(Type.String())),
                        }),
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    roles: [
                      {
                        _id: '668c75b2b319fc80bf0ed3a1',
                        rid: '658282732dd9f928ad989e98',
                        u: { _id: 'P2dgWPPw5veigwcdK', username: 'jane.doe', name: 'Jane Doe' },
                        roles: ['moderator'],
                      },
                      {
                        _id: '6819edfa30c9c71254e45d18',
                        rid: '658282732dd9f928ad989e98',
                        u: {
                          _id: '74HrDgvTTxT56o8R8',
                          username: 'mary.shelley',
                          name: 'Mary Shelley',
                        },
                        roles: ['leader'],
                      },
                      {
                        _id: '668c7717b319fc80bf0ed3b0',
                        rid: '658282732dd9f928ad989e98',
                        u: { _id: 'qHWhoJwwgk4bwcoNq', username: 'test.user' },
                        roles: ['moderator'],
                      },
                      {
                        _id: '6690c37ab319fc80bf0ed407',
                        rid: '658282732dd9f928ad989e98',
                        u: { _id: 'C38WSSzrGd2NCjzqJ', username: 'test.cat' },
                        roles: ['owner'],
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    errorType: Type.Optional(Type.String()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    errorType: 'error-invalid-params',
                    error: "must have required property 'rid'",
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-rooms.roles',
      description:
        "Get the list of roles in a specific room. This endpoint returns users with the `Owner`, `Leader`, and `Moderator` room roles. You can refer to the <a href='https://docs.rocket.chat/docs/roles-in-rocketchat' target='_blank'>Roles user guide</a> for more details on roles in Rocket.Chat.\n\n### Changelog\n| Version | Description                          |\n| ------- | ------------------------------------ |\n| 7.10.0   | Added                               |",
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ rid: Type.String({ examples: ['658282732dd9f928ad989e98'] }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.isMember',
    describeRoute({
      summary: 'Check Room Member',
      tags: ['Rooms'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    isMember: Type.Optional(Type.Boolean()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: { 'Example 1': { value: { isMember: true, success: true } } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'User not available in room': {
                  value: { success: false, error: 'error-user-not-found' },
                },
                'Missing user ID parameter': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'userId'\n must have required property 'username'\n must match exactly one schema in oneOf [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-rooms.isMember',
      description:
        'Use this endpoint to check whether or not a user is a member of a specific room. If the user is not a member of the room, an error response (`error-user-not-found`) is returned. You can only get the results for the rooms that you are a member of. Otherwise, you get a forbidden error response.',
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ roomId: Type.String(), userId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.autocomplete.channelAndPrivate.withPagination',
    describeRoute({
      summary: 'Autocomplete Room Name With Pagination',
      tags: ['Rooms'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    items: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          fname: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          t: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    items: [
                      {
                        _id: '66c82e1e237405fc05fc1ef4',
                        fname: 'api-team',
                        name: 'api-team',
                        t: 'c',
                      },
                      {
                        _id: '66c88dae237405fc05fc1f06',
                        fname: 'api-team2',
                        name: 'api-team2',
                        t: 'p',
                      },
                    ],
                    total: 4,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: { success: false, error: "The 'selector' param is required" },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-rooms.autocomplete.channelAndPrivate.withPagination',
      description:
        'List the public and private rooms whose names match a given string, excluding discussions, DMs, and omnichannel rooms. The endpoint is valuable when performing search operations. It returns only rooms that the user belongs to. This endpoint includes pagination query parameters.',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Any()),
          selector: Type.String({ examples: ['{"name":"api"}'] }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.media/:rid',
    describeRoute({
      summary: 'Upload Media Files to a Room',
      tags: ['Rooms'],
      responses: {
        '200': {
          description: 'OK',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    file: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        url: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    file: {
                      _id: '67109d6c25682c7469486008',
                      url: '/file-upload/67109d6c25682c7469486008/Screenshot%202024-10-15%20at%2010.17.39.png',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'post-api-v1-rooms.media',
      description:
        "Only users who have access to send messages in a room can upload files there. \n\nYou can't upload any file that exceeds the configured [Maximum File Upload Size](https://docs.rocket.chat/docs/file-upload#general-file-upload-settings1).\n\nTo upload media files to a room, follow these steps:\n 1. Call this endpoint first. This endpoint uploads the file to the database and returns a file object with the file ID and URL data. Save the file ID, you will need this to send the file in the next step.\n 2. To send the file to a room, use the <a href='https://developer.rocket.chat/apidocs/check-uploaded-file' target='_blank'>Send Uploaded File to a Room</a> endpoint.\n\n The upload is temporary and expires 24 hours after this call. If you don't confirm it within that window, it is discarded and never appears in the room. ",
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ rid: Type.String({ examples: ['674eca3e43725ce31dd9a2e8'] }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          file: Type.String({ description: 'The file to upload.' }),
          content: Type.Optional(
            Type.String({
              description:
                'A JSON-encoded object containing additional metadata for the uploaded file.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.mediaConfirm/:rid/:fileId',
    describeRoute({
      summary: 'Send Uploaded File to a Room',
      tags: ['Rooms'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        rid: Type.Optional(Type.String()),
                        ts: Type.Optional(Type.String()),
                        msg: Type.Optional(Type.String()),
                        file: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            name: Type.Optional(Type.String()),
                            type: Type.Optional(Type.String()),
                            size: Type.Optional(Type.Integer()),
                            format: Type.Optional(Type.String()),
                          }),
                        ),
                        files: Type.Optional(
                          Type.Array(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              name: Type.Optional(Type.String()),
                              type: Type.Optional(Type.String()),
                              size: Type.Optional(Type.Integer()),
                              format: Type.Optional(Type.String()),
                            }),
                          ),
                        ),
                        attachments: Type.Optional(
                          Type.Array(
                            Type.Object({
                              title: Type.Optional(Type.String()),
                              title_link: Type.Optional(Type.String()),
                              title_link_download: Type.Optional(Type.Boolean()),
                              image_dimensions: Type.Optional(
                                Type.Object({
                                  width: Type.Optional(Type.Integer()),
                                  height: Type.Optional(Type.Integer()),
                                }),
                              ),
                              image_preview: Type.Optional(Type.String()),
                              image_url: Type.Optional(Type.String()),
                              image_type: Type.Optional(Type.String()),
                              image_size: Type.Optional(Type.Integer()),
                              type: Type.Optional(Type.String()),
                            }),
                          ),
                        ),
                        u: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                            name: Type.Optional(Type.String()),
                          }),
                        ),
                        _updatedAt: Type.Optional(Type.String()),
                        urls: Type.Optional(Type.Array(Type.Object({}))),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    message: {
                      _id: '2ZABtFgt89fYYSw3Q',
                      rid: 'GENERAL',
                      ts: '2025-12-17T05:49:55.825Z',
                      msg: '',
                      file: {
                        _id: '69424442ddfe6ceaf280f93f',
                        name: '44.jpg',
                        type: 'image/jpeg',
                        size: 71224,
                        format: 'jpeg',
                      },
                      files: [
                        {
                          _id: '69424442ddfe6ceaf280f93f',
                          name: '44.jpg',
                          type: 'image/jpeg',
                          size: 71224,
                          format: 'jpeg',
                        },
                        {
                          _id: '69424483ddfe6ceaf280f941',
                          name: 'thumb-44.jpg',
                          type: 'image/jpeg',
                          size: 13473,
                          format: 'jpeg',
                        },
                      ],
                      attachments: [
                        {
                          title: '44.jpg',
                          title_link: '/file-upload/69424442ddfe6ceaf280f93f/44.jpg',
                          title_link_download: true,
                          image_dimensions: { width: 368, height: 360 },
                          image_preview:
                            '/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQgsW+OGY6OKR5o3hGJfr6n3n5JkvPdSpXal1BmuoReom//Z',
                          image_url: '/file-upload/69424483ddfe6ceaf280f941/44.jpg',
                          image_type: 'image/jpeg',
                          image_size: 71224,
                          type: 'file',
                        },
                      ],
                      u: { _id: 'C38WSSzrGd2NCjzqJ', username: 'test.cat', name: 'test cat' },
                      _updatedAt: '2025-12-17T05:49:55.959Z',
                      urls: [],
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: { success: false, error: '[invalid-file]', errorType: 'invalid-file' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-rooms.mediaConfirm-rid-fileId',
      description:
        "Use this endpoint to send an uploaded file to a room. You can use this endpoint only after calling the <a href='https://developer.rocket.chat/apidocs/upload-media-files-to-a-room' target='_blank'>Upload Media Files to a Room</a> endpoint and getting the file ID.\n\nCall it within 24 hours of the upload, using the same user account and room that uploaded the file. Otherwise, the request fails with `invalid-file`.",
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.String({ examples: ['66cd971f6fcbb8e8b3cf8e69'] }),
          fileId: Type.String({ examples: ['69424442ddfe6ceaf280f93f'] }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({
              description: 'Enter a file description.',
              examples: ['file description'],
            }),
          ),
          fileName: Type.Optional(
            Type.String({
              description: 'Overrides the file name stored during upload.',
              examples: ['renamed-file.jpg'],
            }),
          ),
          fileContent: Type.Optional(
            Type.Object({}, { description: 'Overrides the file content stored during upload.' }),
          ),
          emoji: Type.Optional(
            Type.String({
              description:
                'The emoji you enter will be displayed as the avatar when the message is sent.',
              examples: [':one:'],
            }),
          ),
          groupable: Type.Optional(
            Type.Boolean({ description: 'Whether or not multiple messages can be grouped.' }),
          ),
          msg: Type.Optional(
            Type.String({
              description: 'Enter a message to be sent with the file.',
              examples: ['hello world'],
            }),
          ),
          tmid: Type.Optional(
            Type.String({
              description: 'If you want to send the file to a thread, enter the thread ID here.',
              examples: ['ZSnsznbWKqppnRny5'],
            }),
          ),
          avatar: Type.Optional(
            Type.String({
              description:
                'Enter the avatar that will be displayed when the message is sent. You need the `message-impersonate` permission.',
              examples: ['https://picsum.photos/200'],
            }),
          ),
          alias: Type.Optional(
            Type.String({
              description:
                'Enter the alias that will be used instead of your username when sending the message. You need the `message-impersonate` permission.',
              examples: ['test user'],
            }),
          ),
          customFields: Type.Optional(
            Type.String({
              description:
                "Enter custom fields if you have defined them in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
              examples: ['{\\"priority\\": \\"low\\"}'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/uploads.delete',
    describeRoute({
      summary: 'Delete Uploaded File',
      tags: ['Rooms'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    deletedFiles: Type.Optional(Type.Array(Type.String())),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    deletedFiles: ['699e6b8a8eddae7c5eaed9c3', '699e6b8b8eddae7c5eaed9c5'],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    errorType: Type.Optional(Type.String()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    errorType: 'error-invalid-params',
                    error: "must have required property 'fileId'",
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-uploads.delete',
      description:
        "Delete a specific file uploaded to a room. The response includes the list of files that were successfully removed. It may include additional files such as image thumbnails. \n\nUsers can delete messages only in the following cases:\n * The **Allow Message Deleting** setting is enabled in the workspace's **<a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a>** settings.\n * If the `Block Message Deleting After (n) Minutes` message setting has a non-zero value, the `bypass-time-limit-edit-and-delete` permission is required to delete messages after the defined time limit.\n * In read-only rooms, the `post-readonly` permission is required to delete messages.\n * The `delete-own-message` permission is required to delete users' own messages.\n * The `delete-message` permission is required for users to delete messages from other users.\n \n ### Changelog\n | Version | Description |\n | ------- | ----------- |\n | 8.2.0   | Added       |",
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          fileId: Type.String({
            description:
              "Enter the file ID of the file that you want to delete. You can get this value from the <a href='https://developer.rocket.chat/apidocs/get-room-images' target='_blank'>Get Room Images</a> endpoint.",
            examples: ['699e6b8a8eddae7c5eaed9c3'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/listInvites',
    describeRoute({
      tags: ['Room Invites'],
      summary: 'List Invites',
      description:
        'Lists all of the invites on the workspace. \n\n<a href="https://docs.rocket.chat/docs/permissions" target="_blank">Permission</a> required: `create-invite-links`',
      operationId: 'get-api-v1-listInvites',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      _id: Type.Optional(Type.String()),
                      days: Type.Optional(Type.Integer()),
                      maxUses: Type.Optional(Type.Integer()),
                      rid: Type.Optional(Type.String()),
                      userId: Type.Optional(Type.String()),
                      createdAt: Type.Optional(Type.String()),
                      expires: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      uses: Type.Optional(Type.Integer()),
                      _updatedAt: Type.Optional(Type.String()),
                    }),
                  ),
                ),
              ),
              examples: {
                Success: {
                  value: [
                    {
                      _id: 'kDKQ3H',
                      days: 1,
                      maxUses: 1,
                      rid: 's7CE842q9WtvLctD7',
                      userId: 'sNiDqHit5nGAGFg8X',
                      createdAt: '2019-12-20T03:31:56.774Z',
                      expires: '2019-12-21T03:31:56.774Z',
                      uses: 1,
                      _updatedAt: '2019-12-20T03:33:40.065Z',
                    },
                    {
                      _id: '99ScEP',
                      days: 1,
                      maxUses: 0,
                      rid: 's7CE842q9WtvLctD7',
                      userId: 'sNiDqHit5nGAGFg8X',
                      createdAt: '2019-12-20T03:38:20.485Z',
                      expires: '2019-12-21T03:38:20.485Z',
                      uses: 0,
                      _updatedAt: '2019-12-20T03:38:20.485Z',
                    },
                    {
                      _id: 'Y5JKM4',
                      days: 0,
                      maxUses: 1,
                      rid: 's7CE842q9WtvLctD7',
                      userId: 'sNiDqHit5nGAGFg8X',
                      createdAt: '2019-12-20T03:38:25.313Z',
                      expires: null,
                      uses: 1,
                      _updatedAt: '2019-12-20T03:38:40.116Z',
                    },
                  ],
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/removeInvite/:_id',
    describeRoute({
      tags: ['Room Invites'],
      summary: 'Delete Invite by ID',
      description:
        "Deletes an invite from the workspace.\r\n\r\n<a href='https://docs.rocket.chat/docs/permissions' target='_blank'>Permission</a> required: `create-invite-links`",
      operationId: 'delete-api-v1-removeInvite-_id',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                    details: Type.Optional(Type.Object({ method: Type.Optional(Type.String()) })),
                  }),
                ),
              ),
              examples: {
                'Invalid Invitation Id': {
                  value: {
                    success: false,
                    error: 'Invalid Invitation _id [invalid-invitation-id]',
                    errorType: 'invalid-invitation-id',
                    details: { method: 'removeInvite' },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ _id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/useInviteToken',
    describeRoute({
      tags: ['Room Invites'],
      summary: 'Use Invite Token',
      description:
        'Uses an invite token to join a channel or room.\n\nThis endpoint also checks whether the user is banned from the target room before\nallowing them to use the invite link. A banned user must be unbanned first\nbefore they can join via an invite token.\n\n### Changelog\n| Version | Description |\n|---------|--------|\n| 8.4.0   | Added ban check — banned users can no longer join via invite token |',
      operationId: 'post-useInviteToken',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    room: Type.Optional(
                      Type.Object(
                        {
                          _id: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          topic: Type.Optional(Type.String()),
                        },
                        { description: 'The room information.' },
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    room: {
                      _id: 'sN9KJZX2aX7aXqB2a',
                      name: 'general',
                      topic: 'General discussion',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'User Is Banned': {
                  value: {
                    success: false,
                    error: 'User is banned from this room',
                    errorType: 'error-user-is-banned',
                  },
                },
                'Invalid Token': {
                  value: {
                    success: false,
                    error: 'Invalid invite token',
                    errorType: 'error-invalid-token',
                  },
                },
                'Token Expired': {
                  value: {
                    success: false,
                    error: 'Invite token has expired',
                    errorType: 'error-invite-token-expired',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ token: Type.String({ description: 'The invite token to use.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/rooms/:rid/attributes',
    describeRoute({
      summary: 'Replace room ABAC attributes',
      tags: ['ABAC'],
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(
                      Type.String({
                        description:
                          'Returned for ABAC error contract keys. Holds the same key as `error`.',
                      }),
                    ),
                    details: Type.Optional(
                      Type.Object(
                        {},
                        {
                          description:
                            'Returned for some ABAC error contract keys. Lists the refused values (`attributes`) or required keys (`keys`).',
                        },
                      ),
                    ),
                  }),
                ),
              ),
              examples: {
                'ABAC not enabled': { value: { success: false, error: 'error-abac-not-enabled' } },
                'Attribute definition missing': {
                  value: { success: false, error: 'error-attribute-definition-not-found' },
                },
                'Invalid attribute values': {
                  value: { success: false, error: 'error-invalid-attribute-values' },
                },
                'Federated room': {
                  value: {
                    success: false,
                    error: 'error-abac-federated-room-attributes',
                    errorType: 'error-abac-federated-room-attributes',
                  },
                },
                Discussion: {
                  value: {
                    success: false,
                    error: 'error-abac-discussion-room-attributes',
                    errorType: 'error-abac-discussion-room-attributes',
                  },
                },
                'Value not assignable': {
                  value: {
                    success: false,
                    error: 'error-abac-attribute-not-assignable',
                    errorType: 'error-abac-attribute-not-assignable',
                    details: { attributes: [{ key: 'destination', values: ['Brazil'] }] },
                  },
                },
                'Required attributes removed': {
                  value: {
                    success: false,
                    error: 'error-abac-required-attributes-removed',
                    errorType: 'error-abac-required-attributes-removed',
                    details: { keys: ['clearance'] },
                  },
                },
                'All attributes cleared': {
                  value: {
                    success: false,
                    error: 'error-abac-room-attributes-cleared',
                    errorType: 'error-abac-room-attributes-cleared',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Missing required ABAC permissions': {
                  value: {
                    success: false,
                    error:
                      'User does not have the permissions required for this action [error-unauthorized]',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'post-abac-rooms-rid-attributes',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Replaces the full ABAC attribute set for a room.\n- Sets the complete set of ABAC attributes on the specified room by providing an attributes object that maps attribute keys to arrays of allowed values; any previously assigned attributes not included in the request are removed. Send an empty `attributes` object to remove every attribute from the room.\n- Requires the ABAC license and the global setting `ABAC_Enabled` to be turned on.\n- Permissions required: `abac-management` and `manage-abac-admin-rooms`, or `edit-room-abac-attributes` in the room. Administrators and room owners have `edit-room-abac-attributes` by default.\n- Users who edit through `edit-room-abac-attributes` have extra limits. With the local Policy Decision Point and **Restrict room creators and editors to attributes they hold** on (the default), they can only add values they hold. While **Enforce ABAC across all workspace rooms** is on and attributes are required, they cannot remove a required attribute or every attribute. These errors use the ABAC error contract: the key is in both `error` and `errorType`, and `details` lists the refused values or keys. ABAC administrators are not subject to these limits.\n- With **Restrict room creators and editors to attributes they hold** off, a room owner can add a value they do not hold. The owner then loses access to the room along with every other member who does not hold it.\n- Room members without `edit-room-abac-attributes` and users who are not room members receive a `403` error.\n- The change applies as soon as the request succeeds. Members who do not hold every value listed for each key are removed from the room, including the caller. To see who would lose access before saving, call `POST /api/v1/abac/rooms.evaluateMembership` with the room ID and the proposed attributes.\n- Errors outside the ABAC error contract, such as `error-abac-not-enabled`, `error-invalid-attribute-values` and `error-attribute-definition-not-found`, return only `error`, without `errorType`.\n- Adding attributes to a federated room or a discussion is refused for every user.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Added the `edit-room-abac-attributes` room permission as an alternative to the ABAC administration permissions. An empty `attributes` object now clears the room. Federated rooms and discussions are refused. |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          attributes: Type.Optional(
            Type.Record(Type.String(), Type.Array(Type.String()), {
              description:
                'Map of attribute keys to the values the room requires, for example `{ "department": ["navControl"] }`. Replaces every attribute the room has. A member must hold every value listed for a key to keep access. Send an empty object to remove all attributes.',
              examples: [{ department: ['navControl'] }],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/abac/rooms/:rid/attributes',
    describeRoute({
      summary: 'Delete all ABAC attributes',
      tags: ['ABAC'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ success: Type.Optional(Type.Boolean()) })),
              ),
              examples: { Success: { value: { success: true } } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Room not found': { value: { success: false, error: 'error-room-not-found' } },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Unauthorized login attempt': {
                  value: { success: false, error: 'error-unauthorized' },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Missing required ABAC permissions': {
                  value: { success: false, error: 'error-not-authorized' },
                },
              },
            },
          },
        },
      },
      operationId: 'delete-abac-rooms-rid-attributes',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Clears all ABAC attributes from a room.\n- Removes every ABAC attribute key and value currently assigned to the specified room, leaving it with no ABAC attributes configured.\n- Requires the `abac-management` and `manage-abac-admin-rooms` permissions. This call does not require the global setting `ABAC_Enabled` to be on, so attributes can be cleared after disabling ABAC.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/abac/rooms/:rid/attributes/:key',
    describeRoute({
      summary: 'Set room ABAC attribute values',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ success: Type.Optional(Type.Boolean()) })),
              ),
              examples: { Success: { value: { success: true } } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(
                      Type.String({
                        description:
                          'Returned for ABAC error contract keys. Holds the same key as `error`.',
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Attribute definition missing': {
                  value: { success: false, error: 'error-attribute-definition-not-found' },
                },
                'Invalid attribute values': {
                  value: { success: false, error: 'error-invalid-attribute-values' },
                },
                'Room not found': { value: { success: false, error: 'error-room-not-found' } },
                'ABAC not enabled': { value: { success: false, error: 'error-abac-not-enabled' } },
                'Federated room': {
                  value: {
                    success: false,
                    error: 'error-abac-federated-room-attributes',
                    errorType: 'error-abac-federated-room-attributes',
                  },
                },
                Discussion: {
                  value: {
                    success: false,
                    error: 'error-abac-discussion-room-attributes',
                    errorType: 'error-abac-discussion-room-attributes',
                  },
                },
                'Empty values array': {
                  value: {
                    success: false,
                    error: 'must NOT have fewer than 1 items',
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Unauthorized login attempt': {
                  value: { success: false, error: 'error-unauthorized' },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Missing required ABAC permissions': {
                  value: {
                    success: false,
                    error:
                      'User does not have the permissions required for this action [error-unauthorized]',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'put-abac-rooms-rid-attributes-key',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Sets the values of a single ABAC attribute on a room.\n- Replaces the existing values for the given attribute key on the specified room with the provided values array (or creates the attribute if it does not yet exist), enforcing the global attribute definition and ABAC validation rules. Other keys on the room are not changed.\n- Members who do not hold every value of the key are removed from the room as soon as the values are saved.\n- Requires the ABAC license, the `abac-management` and `manage-abac-admin-rooms` permissions, and the global setting `ABAC_Enabled` to be turned on.\n- The `edit-room-abac-attributes` room permission does not grant access to this endpoint. Room owners who hold only that permission receive a `403` error. They can change a room\'s attributes with `POST /api/v1/abac/rooms/:rid/attributes`.\n- Errors such as `error-room-not-found` and `error-invalid-attribute-values` return only `error`, without `errorType` or `details`. An empty `values` array returns `error-invalid-params`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Federated rooms and discussions are refused with `error-abac-federated-room-attributes` and `error-abac-discussion-room-attributes`. |\n| 9.0.0   | Default rooms can carry ABAC attributes. Removed the `error-cannot-convert-default-room-to-abac` error. |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
      tags: ['ABAC'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ values: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/rooms/:rid/attributes/:key',
    describeRoute({
      summary: 'Add ABAC attribute key to room',
      tags: ['ABAC'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ success: Type.Optional(Type.Boolean()) })),
              ),
              examples: { Success: { value: { success: true } } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(
                      Type.String({
                        description:
                          'Returned for ABAC error contract keys. Holds the same key as `error`.',
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'ABAC not enabled': { value: { success: false, error: 'error-abac-not-enabled' } },
                'Attribute definition missing': {
                  value: { success: false, error: 'error-attribute-definition-not-found' },
                },
                'Invalid attribute values': {
                  value: { success: false, error: 'error-invalid-attribute-values' },
                },
                'Duplicate key on a room': {
                  value: { success: false, error: 'error-duplicate-attribute-key' },
                },
                'Federated room': {
                  value: {
                    success: false,
                    error: 'error-abac-federated-room-attributes',
                    errorType: 'error-abac-federated-room-attributes',
                  },
                },
                Discussion: {
                  value: {
                    success: false,
                    error: 'error-abac-discussion-room-attributes',
                    errorType: 'error-abac-discussion-room-attributes',
                  },
                },
                'Room not found': { value: { success: false, error: 'error-room-not-found' } },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Unauthorized login attempt': {
                  value: { success: false, error: 'error-unauthorized' },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Missing required ABAC permissions': {
                  value: {
                    success: false,
                    error:
                      'User does not have the permissions required for this action [error-unauthorized]',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'post-abac-rooms-rid-attributes-key',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Adds a single ABAC attribute key to a room.\n- Creates a new ABAC attribute on the specified room for the given key, assigning it the provided values array; fails if the room already has this key or if the key/values are not allowed by the global attribute definition.\n- Members who do not hold the attribute are removed from the room as soon as the attribute is added, including the room owner and the administrator who made the call.\n- Default rooms and team default rooms can carry attributes. New users and team members are only added automatically to the attributed rooms they qualify for.\n- Requires the ABAC license, the `abac-management` and `manage-abac-admin-rooms` permissions, and the global setting `ABAC_Enabled` to be turned on.\n- The `edit-room-abac-attributes` room permission does not grant access to this endpoint. Room owners who hold only that permission receive a `403` error. They can change a room\'s attributes with `POST /api/v1/abac/rooms/:rid/attributes`.\n- Errors such as `error-duplicate-attribute-key`, `error-room-not-found` and `error-invalid-attribute-values` return only `error`, without `errorType` or `details`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Federated rooms and discussions are refused with `error-abac-federated-room-attributes` and `error-abac-discussion-room-attributes`. |\n| 9.0.0   | Default rooms can carry ABAC attributes. Removed the `error-cannot-convert-default-room-to-abac` error. |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ values: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/abac/rooms/:rid/attributes/:key',
    describeRoute({
      summary: 'Delete room ABAC attribute key',
      tags: ['ABAC'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ success: Type.Optional(Type.Boolean()) })),
              ),
              examples: { Success: { value: { success: true } } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Room not found': { value: { success: false, error: 'error-room-not-found' } },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Unauthorized login attempt': {
                  value: { success: false, error: 'error-unauthorized' },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Missing required ABAC permissions': {
                  value: { success: false, error: 'error-not-authorized' },
                },
              },
            },
          },
        },
      },
      operationId: 'delete-abac-rooms-rid-attributes-key',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Removes a single ABAC attribute key from a room.\n- Deletes the specified attribute key and all its values from the room\'s ABAC configuration, leaving other attributes unchanged.\n- Requires the `abac-management` and `manage-abac-admin-rooms` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes',
    describeRoute({
      summary: 'List ABAC attribute definitions',
      tags: ['ABAC'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    attributes: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          key: Type.Optional(Type.String()),
                          values: Type.Optional(Type.Array(Type.String())),
                        }),
                      ),
                    ),
                    offset: Type.Optional(Type.Integer()),
                    count: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    success: true,
                    attributes: [
                      {
                        _id: '69778264070f6083845051e6',
                        key: 'departmentNumber',
                        values: ['department'],
                      },
                      {
                        _id: '697ca091070f60838450580d',
                        key: 'my_department',
                        values: ['eng', 'sales', 'hr', 'it'],
                      },
                    ],
                    offset: 0,
                    count: 25,
                    total: 5,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Invalid query': {
                  value: { success: false, error: 'error-invalid-query-parameters' },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Unauthorized login attempt': {
                  value: { success: false, error: 'error-unauthorized' },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Missing required ABAC permissions': {
                  value: { success: false, error: 'error-not-authorized' },
                },
              },
            },
          },
        },
      },
      operationId: 'get-abac-attributes',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Lists all ABAC attribute definitions.\n- Returns a paginated list of attribute definitions (key and allowed values).\n- Supports optional filtering by attribute key or value, and pagination via offset and count query parameters.\n- Requires the `abac-management` and `manage-abac-admin-room-attributes` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          key: Type.Optional(Type.String()),
          values: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/attributes',
    describeRoute({
      summary: 'Create ABAC attribute definition',
      tags: ['ABAC'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ success: Type.Optional(Type.Boolean()) })),
              ),
              examples: { Success: { value: { success: true } } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'ABAC disabled': { value: { success: false, error: 'error-abac-not-enabled' } },
                'Invalid attribute values': {
                  value: { success: false, error: 'error-invalid-attribute-values' },
                },
                'Invalid attribute key': {
                  value: { success: false, error: 'error-invalid-attribute-key' },
                },
                'Duplicate attribute key': {
                  value: { success: false, error: 'error-duplicate-attribute-key' },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Unauthorized login attempt': {
                  value: { success: false, error: 'error-unauthorized' },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Missing required ABAC permissions': {
                  value: { success: false, error: 'error-not-authorized' },
                },
              },
            },
          },
        },
      },
      operationId: 'post-abac-attributes',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Creates a new ABAC attribute definition.\n- Registers a global ABAC attribute by specifying its key and the list of allowed values, making it available for use on rooms and users.\n- Requires the ABAC license, the `abac-management` and `manage-abac-admin-room-attributes` permissions, and the global setting `ABAC_Enabled` to be turned on.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          key: Type.Optional(Type.String()),
          values: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/users/sync',
    describeRoute({
      summary: 'Sync users ABAC attributes from LDAP',
      tags: ['ABAC'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ success: Type.Optional(Type.Boolean()) })),
              ),
              examples: { Success: { value: { success: true } } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'ABAC disabled': { value: { success: false, error: 'error-abac-not-enabled' } },
                'Invalid body (schema validation)': {
                  value: { success: false, error: 'error-invalid-body-params' },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Unauthorized login attempt': {
                  value: { success: false, error: 'error-unauthorized' },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Missing required ABAC permissions': {
                  value: { success: false, error: 'error-not-authorized' },
                },
              },
            },
          },
        },
      },
      operationId: 'post-abac-users-sync',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Syncs ABAC attributes for specified users from LDAP.\n- Refreshes user ABAC attributes by reading current data from LDAP and applying the configured LDAP → ABAC attribute mapping.\n- Users can be identified by usernames, ids, emails, or ldapIds.\n- Requires the LDAP Enterprise and ABAC licenses, the `abac-management` and `manage-abac-admin-room-attributes` permissions, and the global setting `ABAC_Enabled` to be turned on.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          usernames: Type.Optional(Type.Array(Type.String())),
          ids: Type.Optional(Type.Array(Type.String())),
          emails: Type.Optional(Type.Array(Type.String())),
          ldapIds: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes/:_id',
    describeRoute({
      summary: 'Get ABAC attribute definition by ID',
      tags: ['ABAC'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    key: Type.Optional(Type.String()),
                    values: Type.Optional(Type.Array(Type.String())),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    success: true,
                    key: 'my_department',
                    values: ['eng', 'sales', 'hr', 'it'],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Attribute not found': {
                  value: { success: false, error: 'error-attribute-not-found' },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Unauthorized login attempt': {
                  value: { success: false, error: 'error-unauthorized' },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Missing required ABAC permissions': {
                  value: { success: false, error: 'error-not-authorized' },
                },
              },
            },
          },
        },
      },
      operationId: 'get-abac-attributes-:_id',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Retrieves a single ABAC attribute definition by ID.\n- Returns the attribute key and its allowed values for the definition identified by `_id`.\n- Requires the `abac-management` and `manage-abac-admin-room-attributes` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/abac/attributes/:_id',
    describeRoute({
      summary: 'Update ABAC attribute definition',
      tags: ['ABAC'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ success: Type.Optional(Type.Boolean()) })),
              ),
              examples: { Success: { value: { success: true } } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'ABAC disabled': { value: { success: false, error: 'error-abac-not-enabled' } },
                'Attribute not found': {
                  value: { success: false, error: 'error-attribute-not-found' },
                },
                'Attribute in use (cannot rename key / cannot remove used values)': {
                  value: { success: false, error: 'error-attribute-in-use' },
                },
                'Invalid values (e.g. empty values)': {
                  value: { success: false, error: 'error-invalid-attribute-values' },
                },
                'Duplicate attribute key (renaming to an existing key)': {
                  value: { success: false, error: 'error-duplicate-attribute-key' },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Unauthorized login attempt': {
                  value: { success: false, error: 'error-unauthorized' },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Missing required ABAC permissions': {
                  value: { success: false, error: 'error-not-authorized' },
                },
              },
            },
          },
        },
      },
      operationId: 'put-abac-attributes-:_id',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Updates an existing ABAC attribute definition.\n- Modifies the attribute identified by `_id`, allowing you to rename its key, change its list of allowed values, or both, subject to in-use and validation checks.\n- Requires the ABAC license, the `abac-management` and `manage-abac-admin-room-attributes` permissions, and the global setting `ABAC_Enabled` to be turned on.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          key: Type.String({ examples: ['my_department'] }),
          values: Type.Array(Type.String(), { examples: [['eng', 'sales']] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/abac/attributes/:_id',
    describeRoute({
      summary: 'Delete ABAC attribute definition by ID',
      tags: ['ABAC'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ success: Type.Optional(Type.Boolean()) })),
              ),
              examples: { Success: { value: { success: true } } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Attribute not found': {
                  value: { success: false, error: 'error-attribute-not-found' },
                },
                'Attribute in use': { value: { success: false, error: 'error-attribute-in-use' } },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Unauthorized login attempt': {
                  value: { success: false, error: 'error-unauthorized' },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Missing required ABAC permissions': {
                  value: { success: false, error: 'error-not-authorized' },
                },
              },
            },
          },
        },
      },
      operationId: 'delete-abac-attributes-:_id',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Deletes an ABAC attribute definition by ID.\n- Removes the attribute definition identified by `_id`. The delete fails if the attribute is currently in use, for example assigned to any room.\n- Requires the `abac-management` and `manage-abac-admin-room-attributes` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes/:key/is-in-use',
    describeRoute({
      summary: 'Check if ABAC attribute is in use',
      tags: ['ABAC'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    inUse: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: { Success: { value: { success: true, inUse: true } } },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Unauthorized login attempt': {
                  value: { success: false, error: 'error-unauthorized' },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Missing required ABAC permissions': {
                  value: { success: false, error: 'error-not-authorized' },
                },
              },
            },
          },
        },
      },
      operationId: 'get-abac-attributes-:key-is-in-use',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Checks whether an ABAC attribute definition is currently used by any room.\n- Requires the `abac-management` and `manage-abac-admin-room-attributes` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes.listKeys',
    describeRoute({
      tags: ['ABAC'],
      summary: 'List ABAC Attribute Keys',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\nLists the attribute keys in the active attribute store, sorted alphabetically. Use the returned keys as the values of the **Attributes required in all ABAC rooms** setting (`ABAC_Required_Attributes`), which applies while **Enforce ABAC across all workspace rooms** is on.\n\nEach item has a `key` and a `label`. Both hold the attribute key.\n\nPermission required: `manage-abac-admin-settings`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Added |',
      operationId: 'get-api-v1-abac-attributes.listKeys',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Array(
                        Type.Object({
                          key: Type.Optional(Type.String()),
                          label: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    data: [
                      { key: 'clearance', label: 'clearance' },
                      { key: 'department', label: 'department' },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Permission Error': {
                  value: {
                    success: false,
                    error:
                      'User does not have the permissions required for this action [error-unauthorized]',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes.listAssignable',
    describeRoute({
      tags: ['ABAC'],
      summary: 'List Assignable ABAC Attributes',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\nLists the ABAC attributes and values the caller can assign, sorted by key. ABAC must be enabled.\n\n* Without `rid`, the list covers a new ABAC-managed private room or team. Permission required: `create-abac-managed-room`.\n* With `rid`, the list covers the attributes of that existing room. Permissions required: `abac-management` and `manage-abac-admin-rooms`, or `edit-room-abac-attributes` in that room.\n\nWith the local attribute store, the list contains every attribute definition. When **Restrict room creators and editors to attributes they hold** is on, it is limited to the values the caller holds plus, with `rid`, the values the room already has. ABAC administrators editing an existing room and users with `bypass-abac-store-validation` are not limited. With an external attribute store such as Virtru, the list contains the caller\'s entitlements.\n\n`requiredKeys` lists the attribute keys every ABAC room must carry while **Enforce ABAC across all workspace rooms** is on. It is empty otherwise.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Added |',
      operationId: 'get-api-v1-abac-attributes.listAssignable',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    attributes: Type.Optional(
                      Type.Array(
                        Type.Object({
                          key: Type.Optional(Type.String()),
                          values: Type.Optional(Type.Array(Type.String())),
                        }),
                      ),
                    ),
                    requiredKeys: Type.Optional(Type.Array(Type.String())),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    attributes: [
                      { key: 'clearance', values: ['confidential', 'secret'] },
                      { key: 'department', values: ['engineering'] },
                    ],
                    requiredKeys: ['clearance'],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                    details: Type.Optional(
                      Type.Object(
                        {},
                        {
                          description:
                            'Present only when a specific attribute or cause is at fault.',
                        },
                      ),
                    ),
                  }),
                ),
              ),
              examples: {
                'ABAC not enabled': {
                  value: {
                    success: false,
                    error: 'error-abac-not-enabled',
                    errorType: 'error-abac-not-enabled',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Permission Error': {
                  value: {
                    success: false,
                    error:
                      'User does not have the permissions required for this action [error-unauthorized]',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ rid: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/rooms',
    describeRoute({
      summary: 'List rooms with ABAC attributes',
      tags: ['ABAC'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    rooms: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          t: Type.Optional(Type.String()),
                          abacAttributes: Type.Optional(
                            Type.Array(
                              Type.Object({
                                key: Type.Optional(Type.String()),
                                values: Type.Optional(Type.Array(Type.String())),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                    offset: Type.Optional(Type.Integer()),
                    count: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    success: true,
                    rooms: [
                      {
                        _id: 'ROOM_ID',
                        name: 'private-room',
                        t: 'p',
                        abacAttributes: [{ key: 'my_department', values: ['eng', 'sales'] }],
                      },
                    ],
                    offset: 0,
                    count: 25,
                    total: 1,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Invalid query': {
                  value: { success: false, error: 'error-invalid-query-parameters' },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Unauthorized login attempt': {
                  value: { success: false, error: 'error-unauthorized' },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Missing required ABAC permissions': {
                  value: { success: false, error: 'error-not-authorized' },
                },
              },
            },
          },
        },
      },
      operationId: 'get-abac-rooms',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Lists rooms with ABAC attributes.\n- Returns a paginated list of rooms that have ABAC attributes configured, with optional filtering by room name, attribute key, or attribute value using the `filter` and `filterType` query parameters.\n- Requires the `abac-management` and `manage-abac-admin-rooms` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          filter: Type.Optional(Type.String()),
          filterType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/rooms.evaluateMembership',
    describeRoute({
      tags: ['ABAC'],
      summary: 'Evaluate ABAC Room Membership',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\nPreviews which users would be admitted to a private room with the given ABAC attributes, without saving anything. ABAC must be enabled. The request body takes one of two forms:\n\n* **New room**: send `members` and `attributes` (and optionally `excludeSelf`) to preview who would be added when creating an ABAC-managed private room or team. The response sorts the named users into `compliant`, `nonCompliant` and `inconclusive`, and returns the caller\'s own verdict in `creator`. If the caller does not meet the attributes and `excludeSelf` is not `true`, the request fails with `error-abac-creator-not-admitted`. Permission required: `create-abac-managed-room`. The named users, plus the caller unless `excludeSelf` is `true`, cannot exceed the **API_User_Limit** setting.\n* **Existing room**: send `rid` and the proposed `attributes` to preview which current members keep or lose access if the room\'s attributes change. Results are paginated with the `after` cursor and can be narrowed with `filter` and `group`. Each member has a `verdict`. On the first page, `editor` holds the caller\'s own verdict when the caller is a member. Permissions required: `abac-management` and `manage-abac-admin-rooms`, or `edit-room-abac-attributes` in that room. Room members without that permission and users who are not room members receive a `403` error.\n\nA member is `compliant` only if they hold every value listed for each key. The existing room form does not accept `count` or `offset` in the body (`error-invalid-params`), and ignores them as query parameters.\n\nSuccessful new room previews are recorded in the ABAC audit log as an `abac.membership.evaluated` event. Existing room previews and failed requests are not recorded. The endpoint is rate limited to 20 requests every 10 seconds, except for users with the `abac-management` and `manage-abac-admin-rooms` permissions.\n\nABAC errors such as `error-abac-not-enabled` use the ABAC error contract: the key is returned in both `error` and `errorType`, and `details` names the attribute or cause at fault when there is one. `error-room-not-found` and `error-invalid-attribute-values` return only `error`, without `errorType`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Added |',
      operationId: 'post-api-v1-abac-rooms.evaluateMembership',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    compliant: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          username: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                        }),
                        { description: 'New room form. Users who would be added.' },
                      ),
                    ),
                    nonCompliant: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          username: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                        }),
                        { description: 'New room form. Users who would be skipped.' },
                      ),
                    ),
                    inconclusive: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          username: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                        }),
                        { description: 'New room form. Users whose access could not be decided.' },
                      ),
                    ),
                    creator: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('compliant'),
                          Type.Literal('nonCompliant'),
                          Type.Literal('inconclusive'),
                        ],
                        { description: "New room form. The caller's verdict." },
                      ),
                    ),
                    members: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          username: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          verdict: Type.Optional(
                            Type.Union([
                              Type.Literal('compliant'),
                              Type.Literal('nonCompliant'),
                              Type.Literal('inconclusive'),
                            ]),
                          ),
                          roles: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                "The member's room roles, for example `owner`. Omitted for members without a room role.",
                            }),
                          ),
                        }),
                        { description: 'Existing room form. The evaluated members on this page.' },
                      ),
                    ),
                    count: Type.Optional(
                      Type.Integer({
                        description: 'Existing room form. Number of members returned on this page.',
                      }),
                    ),
                    checked: Type.Optional(
                      Type.Integer({
                        description:
                          'Existing room form. Number of members checked to build this page.',
                      }),
                    ),
                    total: Type.Optional(
                      Type.Integer({
                        description:
                          'Existing room form. Total number of room members, when known.',
                      }),
                    ),
                    next: Type.Optional(
                      Type.Object(
                        {
                          _id: Type.Optional(Type.String()),
                          username: Type.Optional(Type.String()),
                        },
                        {
                          description:
                            'Existing room form. Cursor to pass as `after` for the next page. Absent on the last page.',
                        },
                      ),
                    ),
                    editor: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('compliant'),
                          Type.Literal('nonCompliant'),
                          Type.Literal('inconclusive'),
                        ],
                        {
                          description:
                            "Existing room form, first page only. The caller's verdict when the caller is a room member.",
                        },
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'New room': {
                  value: {
                    compliant: [
                      { _id: 'aB3dE5fG7hJ9kL1mN', username: 'jane.doe', name: 'Jane Doe' },
                    ],
                    nonCompliant: [
                      { _id: 'pQ2rS4tU6vW8xY0zA', username: 'john.roe', name: 'John Roe' },
                    ],
                    inconclusive: [],
                    creator: 'compliant',
                    success: true,
                  },
                },
                'Existing room': {
                  value: {
                    members: [
                      {
                        _id: 'pQ2rS4tU6vW8xY0zA',
                        username: 'john.roe',
                        name: 'John Roe',
                        verdict: 'nonCompliant',
                        roles: ['owner'],
                      },
                    ],
                    count: 1,
                    checked: 12,
                    total: 12,
                    editor: 'compliant',
                    success: true,
                  },
                },
                'Existing room, all members': {
                  value: {
                    members: [
                      {
                        _id: 'aB3dE5fG7hJ9kL1mN',
                        username: 'jane.doe',
                        name: 'Jane Doe',
                        verdict: 'compliant',
                        roles: ['owner'],
                      },
                      {
                        _id: 'pQ2rS4tU6vW8xY0zA',
                        username: 'john.roe',
                        name: 'John Roe',
                        verdict: 'nonCompliant',
                      },
                    ],
                    checked: 2,
                    total: 2,
                    count: 2,
                    editor: 'compliant',
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                    details: Type.Optional(
                      Type.Object(
                        {},
                        {
                          description:
                            'Present only when a specific attribute or cause is at fault.',
                        },
                      ),
                    ),
                  }),
                ),
              ),
              examples: {
                'ABAC not enabled': {
                  value: {
                    success: false,
                    error: 'error-abac-not-enabled',
                    errorType: 'error-abac-not-enabled',
                  },
                },
                'Too many members': {
                  value: {
                    success: false,
                    error: 'error-abac-preview-too-many-members',
                    errorType: 'error-abac-preview-too-many-members',
                  },
                },
                'Value not assignable': {
                  value: {
                    success: false,
                    error: 'error-abac-attribute-not-assignable',
                    errorType: 'error-abac-attribute-not-assignable',
                    details: {
                      cause: 'error-invalid-attribute-values',
                      attributes: [{ key: 'clearance', values: ['topsecret'] }],
                    },
                  },
                },
                'Creator not admitted': {
                  value: {
                    success: false,
                    error: 'error-abac-creator-not-admitted',
                    errorType: 'error-abac-creator-not-admitted',
                  },
                },
                'Missing members or rid': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'members'\n must have required property 'rid'\n must match exactly one schema in oneOf",
                    errorType: 'error-invalid-params',
                  },
                },
                'Missing attributes': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'members'\n must have required property 'attributes'\n must match exactly one schema in oneOf",
                    errorType: 'error-invalid-params',
                  },
                },
                'Room not found': { value: { success: false, error: 'error-room-not-found' } },
                'Invalid attribute values': {
                  value: { success: false, error: 'error-invalid-attribute-values' },
                },
                'Decision unavailable': {
                  value: {
                    success: false,
                    error: 'error-abac-decision-unavailable',
                    errorType: 'error-abac-decision-unavailable',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Permission Error': {
                  value: {
                    success: false,
                    error:
                      'User does not have the permissions required for this action [error-unauthorized]',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          members: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'New room form only (required). Usernames of the users to evaluate. Values must be unique.',
              examples: [['jane.doe', 'john.roe']],
            }),
          ),
          excludeSelf: Type.Optional(
            Type.Boolean({
              description:
                'New room form only. If `true`, the caller is not evaluated as a member. Defaults to `false`.',
              examples: [false],
              default: false,
            }),
          ),
          rid: Type.Optional(
            Type.String({
              description:
                'Existing room form only (required). The ID of the private room whose members you want to evaluate.',
              examples: ['64f0a1c2b3d4e5f6a7b8c9d0'],
            }),
          ),
          attributes: Type.Record(Type.String(), Type.Array(Type.String()), {
            description:
              'Required. Map of attribute keys to the values to evaluate. Keys and values can contain letters, digits, `_` and `-`. Each key takes 1 to 10 unique values, and up to 10 keys are allowed.\nIn the new room form, at least one key is required. In the existing room form, an empty object previews clearing all attributes.',
            examples: [{ clearance: ['secret'] }],
          }),
          filter: Type.Optional(
            Type.String({
              description:
                'Existing room form only. Text to search members by. Matches the username or the name.',
              examples: ['jane'],
            }),
          ),
          group: Type.Optional(
            Type.Union([Type.Literal('loses'), Type.Literal('retains')], {
              description:
                'Existing room form only. Return only the members who would lose access (`loses`) or keep it (`retains`).',
              examples: ['loses'],
            }),
          ),
          after: Type.Optional(
            Type.Object(
              { _id: Type.Optional(Type.String()), username: Type.Optional(Type.String()) },
              {
                description:
                  'Existing room form only. The `next` cursor from the previous response, used to fetch the next page.',
                examples: [{ _id: 'aB3dE5fG7hJ9kL1mN', username: 'jane.doe' }],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/audit',
    describeRoute({
      summary: 'List ABAC audit events',
      tags: ['ABAC'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    events: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          ts: Type.Optional(Type.String()),
                          t: Type.Optional(
                            Type.String({
                              description:
                                'The event type, for example `abac.membership.evaluated`, `abac.attribute.changed`, `abac.object.attribute.changed` or `abac.action.performed`.',
                            }),
                          ),
                          actor: Type.Optional(
                            Type.Object({
                              type: Type.Optional(Type.String()),
                              _id: Type.Optional(Type.String()),
                              username: Type.Optional(Type.String()),
                              ip: Type.Optional(Type.String()),
                              useragent: Type.Optional(Type.String()),
                            }),
                          ),
                          data: Type.Optional(
                            Type.Array(
                              Type.Object({
                                key: Type.Optional(Type.String()),
                                value: Type.Optional(Type.Any()),
                              }),
                              {
                                description:
                                  'Event details as a list of key and value pairs. The keys depend on the event type.',
                              },
                            ),
                          ),
                        }),
                      ),
                    ),
                    offset: Type.Optional(Type.Integer()),
                    count: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    success: true,
                    events: [
                      {
                        _id: '6720f3c5c4d5e6f7a8b9c0f3',
                        t: 'abac.membership.evaluated',
                        ts: '2026-10-28T15:30:02.215Z',
                        actor: {
                          type: 'user',
                          _id: 'aB3dE5fG7hJ9kL1mN',
                          username: 'jane.doe',
                          ip: '203.0.113.10',
                          useragent: 'Mozilla/5.0',
                        },
                        data: [
                          { key: 'reason', value: 'api' },
                          { key: 'attributes', value: [{ key: 'clearance', values: ['secret'] }] },
                          {
                            key: 'subjects',
                            value: [{ _id: 'pQ2rS4tU6vW8xY0zA', username: 'john.roe' }],
                          },
                        ],
                      },
                    ],
                    offset: 0,
                    count: 25,
                    total: 1,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Invalid query': {
                  value: { success: false, error: 'error-invalid-query-parameters' },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Unauthorized login attempt': {
                  value: { success: false, error: 'error-unauthorized' },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Missing required ABAC permissions': {
                  value: { success: false, error: 'error-not-authorized' },
                },
              },
            },
          },
        },
      },
      operationId: 'get-abac-audit',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Lists ABAC audit events.\n- Returns a paginated audit log of ABAC-related actions (attribute changes, room attribute changes/removals, ABAC actions, and membership previews), filterable by time range (`start`, `end`) and optional `actor`, with optional sorting.\n- Membership previews are recorded only for successful new room previews from `POST /api/v1/abac/rooms.evaluateMembership`. Existing room previews and failed requests are not recorded.\n- Requires the ABAC and Auditing licenses, the `abac-management` and `view-abac-admin-audit` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Added the `abac.membership.evaluated` event, recorded by `POST /api/v1/abac/rooms.evaluateMembership`. |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `view-abac-admin-audit` granular permission requirement. |',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(Type.String()),
          end: Type.Optional(Type.String()),
          actor: Type.Optional(Type.String()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/pdp/health',
    describeRoute({
      tags: ['ABAC'],
      summary: 'Get PDP Health Status',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\nChecks the health and availability of the configured Policy Decision Point (PDP)\nfor Attribute-Based Access Control (ABAC).\n\nThis endpoint is used by administrators to verify that the external PDP service\nis operational and properly configured. It includes rate limiting to prevent abuse.\n\nPermissions required: `abac-management` and `manage-abac-admin-settings`.\n\n### Changelog\n| Version | Description |\n|---------|--------|\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-settings` granular permission requirement. |\n| 8.4.0   | Added endpoint to check external PDP health status |',
      operationId: 'get-abac-pdp-health',
      responses: {
        '200': {
          description: 'OK - PDP is available and healthy',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    available: Type.Optional(
                      Type.Literal(true, {
                        description: 'Indicates whether the PDP is available.',
                      }),
                    ),
                    message: Type.Optional(Type.String({ description: 'Health check message.' })),
                    success: Type.Optional(
                      Type.Boolean({ description: 'Indicates if the request was successful.' }),
                    ),
                  }),
                ),
              ),
              examples: {
                'PDP Healthy': {
                  value: { available: true, message: 'ABAC_PDP_Health_OK', success: true },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - PDP is unavailable or unhealthy',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    available: Type.Optional(
                      Type.Literal(false, {
                        description: 'Indicates whether the PDP is available.',
                      }),
                    ),
                    message: Type.Optional(
                      Type.String({
                        description: 'Error message describing why the PDP is unavailable.',
                      }),
                    ),
                    success: Type.Optional(
                      Type.Boolean({ description: 'Indicates if the request was successful.' }),
                    ),
                  }),
                ),
              ),
              examples: {
                'PDP Unavailable': {
                  value: { available: false, message: 'ABAC_PDP_Health_Not_OK', success: false },
                },
                'Connection Error': {
                  value: {
                    available: false,
                    message: 'Failed to connect to external PDP service',
                    success: false,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Permission Error': {
                  value: { success: false, error: 'You do not have permission to manage ABAC' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions.get',
    describeRoute({
      summary: 'Get All Subscriptions',
      description:
        "Get the room notification subscription details and the latest updates. Note that the unread counter value depends on your settings in the **Manage** > **Workspace** > <a href='https://docs.rocket.chat/docs/general' target='_blank'>**General**</a> section.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|8.8.0             | Added the `threadDrafts` field |\n|0.60.0            | Added       |",
      operationId: 'get-api-v1-subscriptions.get',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    update: Type.Optional(Type.Array(SubscriptionSchema)),
                    remove: Type.Optional(Type.Array(Type.Object({}))),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    update: [
                      {
                        t: 'c',
                        ts: '2017-11-25T15:08:17.249Z',
                        name: 'general',
                        fname: null,
                        rid: 'GENERAL',
                        u: { _id: 'EoyAmF4mxx5HxJHJB', username: 'rocket.cat', name: 'Rocket Cat' },
                        open: true,
                        alert: true,
                        unread: 1,
                        userMentions: 1,
                        groupMentions: 0,
                        _updatedAt: '2017-11-25T15:08:17.249Z',
                        _id: '5ALsG3QhpJfdMpyc8',
                      },
                    ],
                    remove: [],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      tags: ['Subscriptions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          updatedSince: Type.Optional(Type.String({ examples: ['2017-11-25T15:08:17.248Z'] })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions.getOne',
    describeRoute({
      summary: 'Get Subscription Room',
      description:
        "Get the notification subscription details for a specific room. Note that the unread counter value depends on your settings at the **Manage** > **Workspace** > <a href='https://docs.rocket.chat/docs/general' target='_blank'>**General**</a> section.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|8.8.0             | Added the `threadDrafts` field |\n|0.63.0            | Added       |",
      operationId: 'get-api-v1-subscriptions.getOne',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    subscription: Type.Optional(SubscriptionSchema),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    result: [
                      {
                        _id: 'jRca8kibJx8NkLJxt',
                        createdAt: '2018-04-13T12:46:26.517Z',
                        emails: [
                          { address: 'user.test.1523623548558@rocket.chat', verified: false },
                        ],
                        name: 'EditedRealNameuser.test.1523623548558',
                        username: 'editedusernameuser.test.1523623548558',
                        avatarETag: '6YbLtc4v9b4conXon',
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Invalid Parameter': {
                  value: {
                    success: false,
                    error: "must have required property 'roomId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      tags: ['Subscriptions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ roomId: Type.String({ examples: ['ByehQjC44FwMeiLbX'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions.read',
    describeRoute({
      summary: 'Mark Channel as Read',
      operationId: 'post-api-v1-subscriptions.read',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Invalid Parameter': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'rid'\n must have required property 'roomId'\n must match a schema in anyOf [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      description:
        '### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.11.0            | `roomId` can be used as argument instead of `rid`.       |\n|0.61.0            | Added       |',
      tags: ['Subscriptions'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({
            roomId: Type.String({
              description: 'The room ID.',
              examples: ['L6su9mxwdDkvdSaT9hvzu8z6mHFigiXy6Y'],
            }),
            readThreads: Type.Optional(Type.Boolean()),
          }),
          Type.Object({
            rid: Type.String({
              description: 'The room ID.',
              examples: ['L6su9mxwdDkvdSaT9hvzu8z6mHFigiXy6Y'],
            }),
            readThreads: Type.Optional(Type.Boolean()),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions.unread',
    describeRoute({
      summary: 'Mark Channel as Unread',
      operationId: 'post-api-v1-subscriptions.unread',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Invalid Parameter': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'roomId'\n must have required property 'firstUnreadMessage'\n must match a schema in anyOf [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      description:
        'Mark messages as unread by room ID or from a message. \n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.65.0            | Added       |',
      tags: ['Subscriptions'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({ roomId: Type.String({ description: 'The room ID.' }) }),
          Type.Object({
            firstUnreadMessage: Type.Object({
              _id: Type.Optional(Type.String({ description: 'The message ID.' })),
              ' _id': Type.Unknown(),
            }),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
