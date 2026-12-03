import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { TrueSuccessResponse, AuthorizationErrorResponse } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/v1/chat.delete',
    describeRoute({
      tags: ['Chat'],
      summary: 'Delete Chat Message',
      description:
        "Delete a chat message. Users can delete messages only in the following cases:\n  * The **Allow Message Deleting** setting is enabled in the workspace's **Message** settings.\n  * If the **Block Message Deleting After (n) Minutes** message setting has a non-zero value, the `bypass-time-limit-edit-and-delete` permission is required to delete messages after the defined time limit.\n  * In read-only rooms, the `post-readonly` permission is required to delete messages, or the user must be unmuted.\n  * The `delete-own-message` permission is required to delete users' own messages.\n  * The `delete-message` permission is required for users to delete messages from other users.\n\nYou can delete a message by its `roomId` and `msgId`, or delete a message by its `fileId` to remove the message that holds an uploaded file.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n| 8.6.0            | Added `fileId` to delete a message by the file it contains. |\n| 0.48.0           | Added       |\n",
      operationId: 'post-api-v1-chat.delete',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    ts: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        rid: Schema.optionalKey(Schema.String),
                        u: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            username: Schema.optionalKey(Schema.String),
                            name: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    _id: 'jEnjsxuoDJamGjbH2',
                    ts: '1696533809813',
                    message: {
                      _id: 'jEnjsxuoDJamGjbH2',
                      rid: '6GFJ3tbmHiyHbahmC',
                      u: { _id: '5fRTXMt7DMJbpPJfh', username: 'test.test', name: 'Testtest' },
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Invalid Message ID': {
                  value: {
                    success: false,
                    error: 'No message found with the id of \\"MvHcX2WKSrmdArmktz\\".',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The room ID. Required when deleting by `msgId`.',
            }),
          ),
          msgId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the message to delete. Required together with `roomId`.',
            }),
          ),
          fileId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the uploaded file whose message you want to delete. Use this instead of `roomId` and `msgId` to delete the message that contains the file.',
            }),
          ),
          asUser: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Should the message be deleted as the user who sent it? It is `false` by default.',
            }),
          ),
        }).annotate({
          description: 'Provide either `roomId` and `msgId` together, or `fileId` on its own.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.react',
    describeRoute({
      tags: ['Chat'],
      summary: 'React to Message',
      description:
        'React or unreact to a chat message.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|0.64.0            | Added parameter "shouldReact" to make endpoint work like a setter|\n|0.63.0            | Emoji has to exist                                               |\n|0.62.2            |Added                                                             |',
      operationId: 'post-api-v1-chat.react',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The required "messageId" param is missing. [error-messageid-param-not-provided]',
                    errorType: 'error-messageid-param-not-provided',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error:
                      'The provided "messageId" does not match any existing message. [error-message-not-found]',
                    errorType: 'error-message-not-found',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageId: Schema.String.annotate({ description: 'The message ID to react to.' }),
          emoji: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The emoji to react with. It's required if you aren't using the `reaction` parameter.",
            }),
          ),
          reaction: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The reaction to use. It's required if you aren't using the `emoji` parameter.",
            }),
          ),
          shouldReact: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Boolean to specify if the reaction should be added or removed.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.update',
    describeRoute({
      tags: ['Chat'],
      summary: 'Update Message',
      description:
        'Update a specific message.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 6.12.0           | Fixed `customFields` not updating if `text` was unchanged |\n| 6.4.0            | Add previewUrls param       |        \n| 0.49.0           | Added       |',
      operationId: 'post-api-v1-chat.update',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        rid: Schema.optionalKey(Schema.String),
                        msg: Schema.optionalKey(Schema.String),
                        ts: Schema.optionalKey(Schema.String),
                        u: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            username: Schema.optionalKey(Schema.String),
                            name: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        urls: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              url: Schema.optionalKey(Schema.String),
                              meta: Schema.optionalKey(Schema.Struct({})),
                              ignoreParse: Schema.optionalKey(Schema.Boolean),
                            }),
                          ),
                        ),
                        mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        md: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              type: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    type: Schema.optionalKey(Schema.String),
                                    value: Schema.optionalKey(Schema.String),
                                  }),
                                ),
                              ),
                            }),
                          ),
                        ),
                        editedAt: Schema.optionalKey(Schema.String),
                        editedBy: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            username: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    message: {
                      _id: 'vzGBzSwy6jJQDwtZe',
                      rid: '64f0f82c2c26843a68c1f7ba',
                      msg: 'Updated list of links! https://google.com https://hola.org/ https://www.usepayday.com/ https://www.getbumpa.com/ https://www.atlassian.com/software/jira http://localhost:3000/',
                      ts: '2023-09-20T17:27:59.945Z',
                      u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie', name: 'test test' },
                      _updatedAt: '2023-09-20T22:22:45.793Z',
                      urls: [
                        { url: 'https://google.com', meta: {} },
                        { url: 'https://hola.org/', meta: {}, ignoreParse: true },
                        {
                          url: 'https://www.atlassian.com/software/jira',
                          meta: {},
                          ignoreParse: true,
                        },
                        { url: 'http://localhost:3000/', meta: {} },
                      ],
                      mentions: [],
                      channels: [],
                      md: [
                        {
                          type: 'PARAGRAPH',
                          value: [
                            { type: 'PLAIN_TEXT', value: 'Updated list of links! ' },
                            {
                              type: 'LINK',
                              value: {
                                src: { type: 'PLAIN_TEXT', value: 'https://google.com' },
                                label: [{ type: 'PLAIN_TEXT', value: 'https://google.com' }],
                              },
                            },
                            { type: 'PLAIN_TEXT', value: ' ' },
                            {
                              type: 'LINK',
                              value: {
                                src: { type: 'PLAIN_TEXT', value: 'https://hola.org/' },
                                label: [{ type: 'PLAIN_TEXT', value: 'https://hola.org/' }],
                              },
                            },
                            { type: 'PLAIN_TEXT', value: ' ' },
                            {
                              type: 'LINK',
                              value: {
                                src: {
                                  type: 'PLAIN_TEXT',
                                  value: 'https://www.atlassian.com/software/jira',
                                },
                                label: [
                                  {
                                    type: 'PLAIN_TEXT',
                                    value: 'https://www.atlassian.com/software/jira',
                                  },
                                ],
                              },
                            },
                            { type: 'PLAIN_TEXT', value: ' ' },
                            {
                              type: 'LINK',
                              value: {
                                src: { type: 'PLAIN_TEXT', value: 'http://localhost:3000/' },
                                label: [{ type: 'PLAIN_TEXT', value: 'http://localhost:3000/' }],
                              },
                            },
                          ],
                        },
                      ],
                      editedAt: '2023-09-20T22:22:45.737Z',
                      editedBy: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie' },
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The required "messageId" param is missing. [error-messageid-param-not-provided]',
                    errorType: 'error-messageid-param-not-provided',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({ description: 'The room ID where the message is.' }),
          msgId: Schema.String.annotate({ description: 'The message ID to update.' }),
          text: Schema.String.annotate({ description: 'Updated text for the message.' }),
          previewUrls: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'An array to define which URL previews should be retrieved from each message.',
            }),
          ),
          customFields: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                "You can add custom fields for messages. For example, set priorities for messages.\n\nYou must enable this option and define the validation in the workspace settings. See the <a href='https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/message' target='_blank'>Message</a> settings for further information.",
              jsonSchemaExamples: [{ priority: 'high' }],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.reportMessage',
    describeRoute({
      tags: ['Chat'],
      summary: 'Report Message',
      description:
        "<a href='https://docs.rocket.chat/docs/message-actions#report-a-message-or-user' target='_blank'>Report</a> a specific message.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.64.0           | Added       |",
      operationId: 'post-api-v1-chat.reportMessage',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'messageId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: "must have required property 'description' [error-invalid-params]",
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageId: Schema.String.annotate({ description: 'The message ID to report.' }),
          description: Schema.String.annotate({ description: 'The description of report.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.followMessage',
    describeRoute({
      tags: ['Chat'],
      summary: 'Follow Message',
      description:
        'Follow a message to receive notifications.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 8.9.0            | Changed the rate limit to 5 requests every 5 seconds per client IP address. |\n| 1.0.0            | Added       |',
      operationId: 'post-api-v1-chat.followMessage',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: '[The required "mid" body param is missing.]',
                    errorType: 'The required "mid" body param is missing.',
                  },
                },
                'Invalid message ID': {
                  value: {
                    success: false,
                    error: 'Invalid message [error-invalid-message]',
                    errorType: 'error-invalid-message',
                    details: { method: 'followMessage' },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mid: Schema.String.annotate({ description: 'The `id` of the message to follow.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.unfollowMessage',
    describeRoute({
      tags: ['Chat'],
      summary: 'Unfollow Message',
      description:
        'Unfollow a message.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 8.9.0            | Changed the rate limit to 5 requests every 5 seconds per client IP address. |\n| 1.0.0            | Added       |',
      operationId: 'post-api-v1-chat.unfollowMessage',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: '[The required "mid" body param is missing.]',
                    errorType: 'The required "mid" body param is missing.',
                  },
                },
                'Invalid message ID': {
                  value: {
                    success: false,
                    error: 'Invalid message [error-invalid-message]',
                    errorType: 'error-invalid-message',
                    details: { method: 'unfollowMessage' },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mid: Schema.String.annotate({ description: 'The message ID to unfollow.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getMessage',
    describeRoute({
      tags: ['Chat'],
      summary: 'Get Message',
      description:
        'Get a single chat message. You must have permission to access the room where the message resides.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.47.0       | Added       |',
      operationId: 'get-api-v1-chat.getMessage',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        rid: Schema.optionalKey(Schema.String),
                        msg: Schema.optionalKey(Schema.String),
                        alias: Schema.optionalKey(Schema.String),
                        ts: Schema.optionalKey(Schema.String),
                        u: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            username: Schema.optionalKey(Schema.String),
                            name: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        reactions: Schema.optionalKey(
                          Schema.Struct({
                            ':frowning2:': Schema.optionalKey(
                              Schema.Struct({
                                usernames: Schema.optionalKey(Schema.Array(Schema.String)),
                              }),
                            ),
                          }),
                        ),
                        mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        starred: Schema.optionalKey(
                          Schema.Struct({ _id: Schema.optionalKey(Schema.String) }),
                        ),
                        t: Schema.optionalKey(Schema.String),
                        groupable: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    message: {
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: { success: false, error: 'The "msgId" query parameter must be provided.' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ msgId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getThreadsList',
    describeRoute({
      tags: ['Chat'],
      summary: 'List Threads',
      description:
        "Get a list of the <a href='https://docs.rocket.chat/docs/threads' target='_blank'>thread</a> conversations in a room.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|1.0.0             | Added       |",
      operationId: 'get-chat.getThreadsList',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    threads: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          rid: Schema.optionalKey(Schema.String),
                          msg: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          u: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          md: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                type: Schema.optionalKey(Schema.String),
                                value: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      type: Schema.optionalKey(Schema.String),
                                      value: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                          ),
                          reactions: Schema.optionalKey(
                            Schema.Struct({
                              ':smile:': Schema.optionalKey(
                                Schema.Struct({
                                  usernames: Schema.optionalKey(Schema.Array(Schema.String)),
                                }),
                              ),
                            }),
                          ),
                          starred: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          pinned: Schema.optionalKey(Schema.Boolean),
                          pinnedAt: Schema.optionalKey(Schema.String),
                          pinnedBy: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          replies: Schema.optionalKey(Schema.Array(Schema.String)),
                          tcount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          tlm: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    threads: [
                      {
                        _id: 'NZieMNQDEdMDmLLip',
                        rid: '6GFJ3tbmHiyHbahmC',
                        msg: 'hola',
                        ts: '2023-10-05T20:30:51.052Z',
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie', name: 'test test' },
                        _updatedAt: '2023-10-16T22:57:27.362Z',
                        urls: [],
                        mentions: [],
                        channels: [],
                        md: [{ type: 'PARAGRAPH', value: [{ type: 'PLAIN_TEXT', value: 'hola' }] }],
                        reactions: { ':smile:': { usernames: ['test.test'] } },
                        starred: [],
                        pinned: true,
                        pinnedAt: '2023-10-05T20:59:44.433Z',
                        pinnedBy: { _id: '5fRTXMt7DMJbpPJfh', username: 'test.test' },
                        replies: ['rbAXPnMktTFbNpwtJ'],
                        tcount: 2,
                        tlm: '2023-10-16T22:57:27.158Z',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          rid: Schema.String,
          type: Schema.optionalKey(Schema.String),
          text: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getDeletedMessages',
    describeRoute({
      tags: ['Chat'],
      summary: 'Get Deleted Messages',
      description:
        'Get deleted messages from a specific date.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.73.0           | Added       |',
      operationId: 'get-api-v1-chat.getDeletedMessages',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messages: Schema.optionalKey(
                      Schema.Array(Schema.Struct({ _id: Schema.optionalKey(Schema.String) })),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    messages: [
                      { _id: 'wKBW2YwrPahpag4zA' },
                      { _id: 'SJXYBbageAo8bo7rX' },
                      { _id: 'jEnjsxuoDJamGjbH2' },
                    ],
                    count: 3,
                    offset: 0,
                    total: 3,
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: '[The required "roomId" query param is missing.]',
                    errorType: 'The required "roomId" query param is missing.',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: '[The required "since" query param is missing.]',
                    errorType: 'The required "since" query param is missing.',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          since: Schema.String,
          roomId: Schema.String,
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getDiscussions',
    describeRoute({
      tags: ['Chat'],
      summary: 'Get Discussions of A Room',
      description:
        "Gets the <a href='https://docs.rocket.chat/docs/discussions' target='_blank'>discussions</a> in a room. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 2.4.0            | Added       |",
      operationId: 'get-api-v1-chat.getDiscussions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          t: Schema.optionalKey(Schema.String),
                          rid: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          msg: Schema.optionalKey(Schema.String),
                          u: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          groupable: Schema.optionalKey(Schema.Boolean),
                          drid: Schema.optionalKey(Schema.String),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          dcount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          dlm: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    messages: [
                      {
                        _id: '652dc4dda2f73c7460e18df8',
                        t: 'discussion-created',
                        rid: '6GFJ3tbmHiyHbahmC',
                        ts: '2023-10-16T23:18:53.926Z',
                        msg: 'test discuss',
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie', name: 'test test' },
                        groupable: false,
                        drid: '652dc4dda2f73c7460e18df6',
                        _updatedAt: '2023-10-16T23:19:18.992Z',
                        dcount: 2,
                        dlm: '2023-10-16T23:19:18.748Z',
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: 'The required "roomId" query param is missing. [error-invalid-params]',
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Incorrect room ID': {
                  value: {
                    success: false,
                    error: 'error-not-allowed',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String,
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          text: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getMentionedMessages',
    describeRoute({
      tags: ['Chat'],
      summary: 'Get Mentioned Messages',
      description:
        'Get the messages in which you are mentioned (users are mentioned with the `@` symbol). Visit the [Messages](https://docs.rocket.chat/docs/messages#mention-users) user guide to learn more.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 2.2.0        | Added       |',
      operationId: 'get-api-v1-chat.getMentionedMessages',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          rid: Schema.optionalKey(Schema.String),
                          msg: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          u: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          mentions: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                _id: Schema.optionalKey(Schema.String),
                                username: Schema.optionalKey(Schema.String),
                                name: Schema.optionalKey(Schema.String),
                                type: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          ),
                          channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          md: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                type: Schema.optionalKey(Schema.String),
                                value: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      type: Schema.optionalKey(Schema.String),
                                      value: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    messages: [
                      {
                        _id: 'p93m92bPRudzoJ7oW',
                        rid: '6GFJ3tbmHiyHbahmC',
                        msg: '@test.john hello',
                        ts: '2023-10-16T23:27:02.945Z',
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie', name: 'test test' },
                        _updatedAt: '2023-10-16T23:27:03.071Z',
                        urls: [],
                        mentions: [
                          {
                            _id: '5fRTXMt7DMJbpPJfh',
                            username: 'test.john',
                            name: 'Test John',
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
                                value: { type: 'PLAIN_TEXT', value: 'test.john' },
                              },
                              { type: 'PLAIN_TEXT', value: ' hello' },
                            ],
                          },
                        ],
                      },
                      {
                        _id: '4Q8nmha5doDHus5YR',
                        rid: '6GFJ3tbmHiyHbahmC',
                        msg: '@test.john',
                        ts: '2023-10-16T23:26:38.611Z',
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie', name: 'test test' },
                        _updatedAt: '2023-10-16T23:26:38.728Z',
                        urls: [],
                        mentions: [
                          {
                            _id: '5fRTXMt7DMJbpPJfh',
                            username: 'test.john',
                            name: 'Test John',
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
                                value: { type: 'PLAIN_TEXT', value: 'test.john' },
                              },
                            ],
                          },
                        ],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: 'The required "roomId" query param is missing. [error-invalid-params]',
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Incorrect room ID': {
                  value: {
                    success: false,
                    error: 'error-not-allowed',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String,
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getMessageReadReceipts',
    describeRoute({
      tags: ['Chat'],
      summary: 'Get Message Read Receipts',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nGet the <a href=\'https://docs.rocket.chat/docs/message-actions#read-receipts\' target=\'_blank\'>read receipts</a> of messages.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n| 0.63.0          | Added       |',
      operationId: 'get-api-v1-chat.getMessageReadReceipts',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    receipts: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          roomId: Schema.optionalKey(Schema.String),
                          userId: Schema.optionalKey(Schema.String),
                          messageId: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          user: Schema.optionalKey(
                            Schema.Struct({
                              username: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                              _id: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    receipts: [
                      {
                        _id: 'HksCYdTpCiM9DZ7Sa',
                        roomId: 'GENERAL',
                        userId: 'nvw6PBrXTejp4sfQt',
                        messageId: 'WyDsZzjk2wHogtWK2',
                        ts: '2018-02-26T20:34:03.907Z',
                        user: {
                          username: 'rocket.cat',
                          name: 'Rocket cat',
                          _id: 'nvw6PBrXTejp4sfQt',
                        },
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: { error: "The required 'messageId' param is missing.", success: false },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          messageId: Schema.String,
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getPinnedMessages',
    describeRoute({
      tags: ['Chat'],
      summary: 'Get Pinned Messages',
      description:
        "Get the <a href='https://docs.rocket.chat/docs/message-actions#pin-messages' target='_blank'>pinned messages</a> of a room. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 2.0.0           | Added       |",
      operationId: 'get-api-v1-chat.getPinnedMessages',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          rid: Schema.optionalKey(Schema.String),
                          msg: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          u: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          md: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                type: Schema.optionalKey(Schema.String),
                                value: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      type: Schema.optionalKey(Schema.String),
                                      value: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                          ),
                          pinned: Schema.optionalKey(Schema.Boolean),
                          pinnedAt: Schema.optionalKey(Schema.String),
                          pinnedBy: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          reactions: Schema.optionalKey(
                            Schema.Struct({
                              ':smile:': Schema.optionalKey(
                                Schema.Struct({
                                  usernames: Schema.optionalKey(Schema.Array(Schema.String)),
                                }),
                              ),
                            }),
                          ),
                          starred: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          replies: Schema.optionalKey(Schema.Array(Schema.String)),
                          tcount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          tlm: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    messages: [
                      {
                        _id: 'ycHhPqyoN2BZHt3Ag',
                        rid: '6GFJ3tbmHiyHbahmC',
                        msg: 'ekaara',
                        ts: '2023-02-25T16:08:30.000Z',
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie', name: 'test test' },
                        _updatedAt: '2023-10-16T23:30:58.917Z',
                        urls: [],
                        mentions: [],
                        channels: [],
                        md: [
                          { type: 'PARAGRAPH', value: [{ type: 'PLAIN_TEXT', value: 'ekaara' }] },
                        ],
                        pinned: true,
                        pinnedAt: '2023-10-16T23:30:58.917Z',
                        pinnedBy: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie' },
                      },
                      {
                        _id: 'Ay9jYg48gzjfpy7pk',
                        rid: '6GFJ3tbmHiyHbahmC',
                        msg: 'wassup',
                        ts: '2023-10-05T19:10:10.055Z',
                        u: { _id: '5fRTXMt7DMJbpPJfh', username: 'test.john', name: 'Testtest' },
                        _updatedAt: '2023-10-16T23:30:42.393Z',
                        urls: [],
                        mentions: [],
                        channels: [],
                        md: [
                          { type: 'PARAGRAPH', value: [{ type: 'PLAIN_TEXT', value: 'wassup' }] },
                        ],
                        pinned: true,
                        pinnedAt: '2023-10-16T23:30:42.393Z',
                        pinnedBy: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie' },
                      },
                      {
                        _id: 'NZieMNQDEdMDmLLip',
                        rid: '6GFJ3tbmHiyHbahmC',
                        msg: 'hola',
                        ts: '2023-10-05T20:30:51.052Z',
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie', name: 'test test' },
                        _updatedAt: '2023-10-16T22:57:27.362Z',
                        urls: [],
                        mentions: [],
                        channels: [],
                        md: [{ type: 'PARAGRAPH', value: [{ type: 'PLAIN_TEXT', value: 'hola' }] }],
                        reactions: { ':smile:': { usernames: ['test.test'] } },
                        starred: [],
                        pinned: true,
                        pinnedAt: '2023-10-05T20:59:44.433Z',
                        pinnedBy: { _id: '5fRTXMt7DMJbpPJfh', username: 'test.test' },
                        replies: ['rbAXPnMktTFbNpwtJ'],
                        tcount: 2,
                        tlm: '2023-10-16T22:57:27.158Z',
                      },
                    ],
                    count: 3,
                    offset: 0,
                    total: 3,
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The required "roomId" query param is missing. [error-roomId-param-not-provided]',
                    errorType: 'error-roomId-param-not-provided',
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Incorrect room ID': {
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String,
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.getMessages',
    describeRoute({
      tags: ['Chat'],
      summary: 'Get Multiple Messages From Different Rooms',
      description:
        'Fetches up to 100 messages by ID in a single request. The messages can belong to different rooms. IDs that do not match a visible message are skipped. You must have access to every room containing the requested messages.\n\nThis endpoint replaces the `getMessages` Realtime API method, which was removed in 9.0.0.\n\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
      operationId: 'post-api-v1-chat.getMessages',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          rid: Schema.optionalKey(Schema.String),
                          msg: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          u: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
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
                        rid: 'GENERAL',
                        msg: 'Standup moved to 10:30 today.',
                        ts: '2026-09-22T08:15:00.000Z',
                        u: { _id: 'kP3wQz8LmNvT5rXyB', username: 'sam.okafor', name: 'Sam Okafor' },
                        _updatedAt: '2026-09-22T08:15:00.000Z',
                        mentions: [],
                        channels: [],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Missing Parameter': {
                  value: {
                    success: false,
                    error: "must have required property 'messageIds' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description:
            'Forbidden. At least one of the messages belongs to a room you cannot access.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: { 'Permission Error': { value: { success: false, error: 'forbidden' } } },
            },
          },
        },
        '404': {
          description: 'Not Found. None of the IDs match a visible message.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            messageIds: Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            )
              .check(Schema.isMinLength(1), Schema.isMaxLength(100))
              .annotate({
                description: 'The IDs of the messages to fetch.',
                jsonSchemaExamples: [['Xq8sLpW3nZr2TmKeA', 'Bv5nTq7RkWz3YpLcD']],
              }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['messageIds'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getStarredMessages',
    describeRoute({
      tags: ['Chat'],
      summary: 'Get Starred Messages',
      description:
        "Get the <a href='https://docs.rocket.chat/docs/message-actions#star-messages' target='_blank'>starred messages</a> of the authenticated user in a room. \n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 2.2.0        | Added       |",
      operationId: 'get-api-v1-chat.getStarredMessages',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          t: Schema.optionalKey(Schema.String),
                          rid: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          msg: Schema.optionalKey(Schema.String),
                          u: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          groupable: Schema.optionalKey(Schema.Boolean),
                          drid: Schema.optionalKey(Schema.String),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          dcount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          dlm: Schema.optionalKey(Schema.String),
                          starred: Schema.optionalKey(
                            Schema.Array(Schema.Struct({ _id: Schema.optionalKey(Schema.String) })),
                          ),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    messages: [
                      {
                        _id: '652dc4dda2f73c7460e18df8',
                        t: 'discussion-created',
                        rid: '6GFJ3tbmHiyHbahmC',
                        ts: '2023-10-16T23:18:53.926Z',
                        msg: 'test discuss',
                        u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie', name: 'test test' },
                        groupable: false,
                        drid: '652dc4dda2f73c7460e18df6',
                        _updatedAt: '2023-10-17T12:51:07.826Z',
                        dcount: 3,
                        dlm: '2023-10-16T23:25:58.375Z',
                        starred: [{ _id: '5fRTXMt7DMJbpPJfh' }],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: 'The required "roomId" query param is missing. [error-invalid-params]',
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Incorrect room ID': {
                  value: {
                    success: false,
                    error: 'error-not-allowed',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String,
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getThreadMessages',
    describeRoute({
      tags: ['Chat'],
      summary: 'Get Thread Messages',
      description:
        "Get <a href='https://docs.rocket.chat/docs/threads' target='_blank'>thread</a> messages.\n\nUse `aroundId` to load the replies surrounding a specific message. When you provide `aroundId`, the server calculates the page offset around that message instead of using the requested `offset`, and returns the calculated value in the response. Hidden message-history records are excluded from the returned messages and pagination totals.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 8.8.0        | Added the `aroundId` parameter and excluded hidden message-history records from results and pagination totals |\n| 1.2.0        | Remove `tlm` field which is not supported |\n| 1.1.0        | Update example results - original message in thread is not returned |\n| 1.0.0        | Added       |",
      operationId: 'get-api-v1-chat.getThreadMessages',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          rid: Schema.optionalKey(Schema.String),
                          msg: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          u: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          replies: Schema.optionalKey(Schema.Array(Schema.String)),
                          tcount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          tlm: Schema.optionalKey(Schema.String),
                          tmid: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of visible replies returned in this response.',
                      }),
                    ),
                    offset: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The starting offset of the returned page. When you provide `aroundId`, this is the offset calculated by the server.',
                      }),
                    ),
                    total: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The total number of visible replies in the thread. Hidden message-history records are excluded.',
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    messages: [
                      {
                        _id: 'gcGai9bRREqokjyPc',
                        rid: 'GENERAL',
                        msg: 'Test',
                        ts: '2019-04-08T13:15:52.017Z',
                        u: { _id: 'p4a8YxvLQEHmiBKTS', username: 'marc.dev', name: 'Marc Dev' },
                        _updatedAt: '2019-04-08T14:40:27.789Z',
                        mentions: [],
                        channels: [],
                        replies: ['p4a8YxvLQEHmiBKTS'],
                        tcount: 5,
                        tlm: '2019-04-08T14:40:27.724Z',
                      },
                      {
                        _id: 'GfhiiJjcjKFyYMuMY',
                        rid: 'GENERAL',
                        tmid: 'gcGai9bRREqokjyPc',
                        msg: 'This is a test!',
                        ts: '2019-04-08T13:20:22.238Z',
                        u: { _id: 'p4a8YxvLQEHmiBKTS', username: 'marc.dev', name: 'Marc Dev' },
                        _updatedAt: '2019-04-08T13:20:22.265Z',
                        mentions: [],
                        channels: [],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Missing parameter': {
                  value: {
                    success: false,
                    error: 'The required "tmid" query param is missing. [error-invalid-params]',
                    errorType: 'error-invalid-params',
                  },
                },
                'Invalid Message': {
                  value: {
                    success: false,
                    error: 'Invalid Message [error-invalid-message]',
                    errorType: 'error-invalid-message',
                  },
                },
                'Invalid aroundId': {
                  value: {
                    success: false,
                    error:
                      'The provided "aroundId" does not belong to the thread [error-invalid-message]',
                    errorType: 'error-invalid-message',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          tmid: Schema.String,
          aroundId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.readThread',
    describeRoute({
      tags: ['Chat'],
      summary: 'Mark Thread as Read',
      description:
        "Marks a single thread as read for the authenticated user and removes it from the unread thread list in the user's subscription.\n\nUse this endpoint when you need to mark one thread as read. The `subscriptions.read` endpoint operates on an entire room and cannot identify a single thread.\n\nThis endpoint replaces the `readThreads` realtime method, which was removed in 9.0.0.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|8.8.0            | Added       |",
      operationId: 'post-api-v1-chat.readThread',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'The request is invalid, or the message or room does not exist.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Invalid message': {
                  value: {
                    success: false,
                    error: 'Invalid Message [error-invalid-message]',
                    errorType: 'error-invalid-message',
                  },
                },
                'Room not found': {
                  value: {
                    success: false,
                    error: 'This room does not exist [error-room-does-not-exist]',
                    errorType: 'error-room-does-not-exist',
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Threads disabled': {
                  value: {
                    success: false,
                    error: 'Threads Disabled [error-not-allowed]',
                    errorType: 'error-forbidden',
                  },
                },
                'Room access denied': {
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            tmid: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: "The ID of the thread's main message." }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['tmid'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.ignoreUser',
    describeRoute({
      tags: ['Chat'],
      summary: 'Ignore User',
      description:
        'Ignore or unignore a user in chat.\n\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.64.0       | Added       |',
      operationId: 'get-api-v1-chat.ignoreUser',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Missing RoomId': {
                  value: {
                    success: false,
                    error:
                      'The required "rid" param is missing. [error-room-id-param-not-provided]',
                    errorType: 'error-room-id-param-not-provided',
                  },
                },
                'Missing UserId': {
                  value: {
                    success: false,
                    error:
                      'The required "userId" param is missing. [error-user-id-param-not-provided]',
                    errorType: 'error-user-id-param-not-provided',
                  },
                },
                'Invalid room or user ID': {
                  value: {
                    success: false,
                    error: 'Invalid subscription [error-invalid-subscription]',
                    errorType: 'error-invalid-subscription',
                    details: { method: 'ignoreUser' },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.String,
          userId: Schema.String,
          ignore: Schema.String.check(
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
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.pinMessage',
    describeRoute({
      tags: ['Chat'],
      summary: 'Pin Message',
      description:
        "<a href='https://docs.rocket.chat/docs/message-actions#pin-messages' target='_blank'>Pin</a> a chat message to the channel.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.59.0       | Added       |",
      operationId: 'post-api-v1-chat.pinMessage',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        t: Schema.optionalKey(Schema.String),
                        rid: Schema.optionalKey(Schema.String),
                        ts: Schema.optionalKey(Schema.String),
                        msg: Schema.optionalKey(Schema.String),
                        u: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            username: Schema.optionalKey(Schema.String),
                            name: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        groupable: Schema.optionalKey(Schema.Boolean),
                        attachments: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              text: Schema.optionalKey(Schema.String),
                              author_name: Schema.optionalKey(Schema.String),
                              author_icon: Schema.optionalKey(Schema.String),
                              ts: Schema.optionalKey(Schema.String),
                              attachments: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            }),
                          ),
                        ),
                        _updatedAt: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    message: {
                      _id: '651f23c0a2f73c7460e18d1a',
                      t: 'message_pinned',
                      rid: '6GFJ3tbmHiyHbahmC',
                      ts: '2023-10-05T20:59:44.503Z',
                      msg: '',
                      u: { _id: '5fRTXMt7DMJbpPJfh', username: 'test.test', name: 'Testtest' },
                      groupable: false,
                      attachments: [
                        {
                          text: 'hola',
                          author_name: 'roxie',
                          author_icon: '/avatar/roxie',
                          ts: '2023-10-05T20:30:51.052Z',
                          attachments: [],
                        },
                      ],
                      _updatedAt: '2023-10-05T20:59:44.521Z',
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The required "messageId" param is missing. [error-messageid-param-not-provided]',
                    errorType: 'error-messageid-param-not-provided',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error:
                      'The provided "messageId" does not match any existing message. [error-message-not-found]',
                    errorType: 'error-message-not-found',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageId: Schema.String.annotate({
            description: 'The message ID that you want to pin.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.unPinMessage',
    describeRoute({
      tags: ['Chat'],
      summary: 'Unpin a message',
      description:
        'Remove a pinned message from the channel.\n\n### Changelog\n| Version      | Description | \n| -------------| ------------|\n| 0.59.0       | Added       |',
      operationId: 'post-api-v1-chat.unPinMessage',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Missing Parameter': {
                  value: {
                    success: false,
                    error:
                      'The required "messageId" param is missing. [error-messageid-param-not-provided]',
                    errorType: 'error-messageid-param-not-provided',
                  },
                },
                'Invalid Parameter': {
                  value: {
                    success: false,
                    error:
                      'The provided "messageId" does not match any existing message. [error-message-not-found]',
                    errorType: 'error-message-not-found',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageId: Schema.String.annotate({
            description: 'The message ID you want to to unpin.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.postMessage',
    describeRoute({
      tags: ['Chat'],
      summary: 'Post Message',
      description:
        "Send messages to channels or users on your workspace.\n\n**Note**: You can only send the `alias` and `avatar` properties if your user has the `message-impersonate` (**Impersonate other users**) permission. By default, only the `bot` and `app` roles have this permission.\n\nThe server removes markdown trees (`md` and `descriptionMd`) from `attachments` before it saves the message. It does not generate a new `md` for the attachment.\n\nThe request body accepts only the top-level properties listed here. Any other property, such as `blocks` or a message field that only the server sets (for example `pinned`, `u`, or `ts`), fails. To send blocks, use `chat.sendMessage`.\n\n### Change Log\n| Version | Description |\n| ------- |---------------------------------------------------------------------------- |\n| 9.0.0   | Stripped `md` and `descriptionMd` from `attachments` before saving the message. |\n| 6.8.0   | Added custom fields to messages.                                             |\n| 6.2.0   | Rejected request body properties that are not listed.                        |\n| 2.4.0   | Added validation on user's identity                                          |\n| 0.49.0  | The `channel` can now be a room's id.                                        |\n| 0.48.0  | Information about the sent message is now returned.                          |\n| 0.17.0  | Messages aren't always processed as from BOT and urls are parsed by default. |\n| 0.14.0  | Internally using `processWebhookMessage` which enabled more features.        |\n| 0.13.0  | Added                                                                        |",
      operationId: 'post-api-v1-chat.postMessage',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    channel: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(
                      Schema.Struct({
                        alias: Schema.optionalKey(Schema.String),
                        msg: Schema.optionalKey(Schema.String),
                        attachments: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        parseUrls: Schema.optionalKey(Schema.Boolean),
                        groupable: Schema.optionalKey(Schema.Boolean),
                        emoji: Schema.optionalKey(Schema.String),
                        ts: Schema.optionalKey(Schema.String),
                        u: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            username: Schema.optionalKey(Schema.String),
                            name: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        rid: Schema.optionalKey(Schema.String),
                        _id: Schema.optionalKey(Schema.String),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        md: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    ts: 1793706003432,
                    channel: '#general',
                    message: {
                      alias: '',
                      msg: 'This is a test!',
                      attachments: [],
                      parseUrls: true,
                      groupable: false,
                      ts: '2026-11-03T11:40:03.388Z',
                      u: { _id: 'y65tAmHs93aDChMWu', username: 'graywolf336', name: 'Gray Wolf' },
                      rid: 'GENERAL',
                      _id: 'jC9chsFddTvsbFQG7',
                      _updatedAt: '2026-11-03T11:40:03.392Z',
                      md: [
                        {
                          type: 'PARAGRAPH',
                          value: [{ type: 'PLAIN_TEXT', value: 'This is a test!' }],
                        },
                      ],
                      mentions: [],
                      channels: [],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Invalid Room': {
                  value: {
                    success: false,
                    error: '[invalid-channel]',
                    errorType: 'invalid-channel',
                  },
                },
                'Missing Room ID and Channel': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'roomId'\n must have required property 'channel'\n must match exactly one schema in oneOf",
                    errorType: 'error-invalid-params',
                  },
                },
                'Unsupported Properties': {
                  value: {
                    success: false,
                    error:
                      "must NOT have additional properties\n must have required property 'channel'\n must match exactly one schema in oneOf",
                    errorType: 'error-invalid-params',
                  },
                },
                'Room ID and Channel Combined': {
                  value: {
                    success: false,
                    error:
                      'must NOT have additional properties\n must NOT have additional properties\n must match exactly one schema in oneOf',
                    errorType: 'error-invalid-params',
                  },
                },
                'Missing Permission for Alias or Avatar': {
                  value: { success: false, error: 'Not enough permission' },
                },
                'Invalid Attachment Field': {
                  value: {
                    success: false,
                    error: 'Invalid attachment field, title and value is required',
                  },
                },
                'Custom Fields Not Enabled': {
                  value: { success: false, error: 'Custom fields not enabled' },
                },
                'Invalid Custom Fields': {
                  value: { success: false, error: 'Invalid custom fields' },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            alias: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The name to display on the message instead of your name. Your username is still displayed.',
              }),
            ),
            avatar: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The URL of an image to display as the message avatar.',
              }),
            ),
            emoji: Schema.optionalKey(
              Schema.String.annotate({
                description: 'An emoji to display as the message avatar.',
                jsonSchemaExamples: [':smile:'],
              }),
            ),
            roomId: Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
              description:
                'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `channel`. With an array, the message is posted to each room, and the response describes only the first one.',
              jsonSchemaExamples: ['#general'],
            }),
            text: Schema.optionalKey(
              Schema.String.annotate({ description: 'The message text to send.' }),
            ),
            parseUrls: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
              }),
            ),
            attachments: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  audio_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
                    }),
                  ),
                  author_icon: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "Displays a tiny icon to the left of the author's name.",
                    }),
                  ),
                  author_link: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Providing this makes the author's name clickable and points to the provided link.",
                    }),
                  ),
                  author_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Name of the author.' }),
                  ),
                  collapsed: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                    }),
                  ),
                  color: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
                    }),
                  ),
                  fields: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        short: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether this field should be a short field.',
                          }),
                        ),
                        title: Schema.String.annotate({ description: 'The title of this field.' }),
                        value: Schema.String.annotate({
                          description:
                            'The value of this field, displayed underneath the title value.',
                        }),
                      }),
                    ),
                  ),
                  image_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The URL of the image to display in the attachment.',
                    }),
                  ),
                  message_link: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
                    }),
                  ),
                  text: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The text to display in the attachment.',
                    }),
                  ),
                  thumb_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The URL of a thumbnail image to display to the left of the attachment text.',
                    }),
                  ),
                  title: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Title to display for this attachment, displays under the author.',
                    }),
                  ),
                  title_link: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Providing this makes the title clickable, pointing to this link.',
                    }),
                  ),
                  title_link_download: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'When this is true, a download icon appears and clicking this saves the link to file.',
                    }),
                  ),
                  ts: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Displays the time next to the text portion.',
                    }),
                  ),
                  video_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
                    }),
                  ),
                }),
              ),
            ),
            tmid: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The message ID of the original message to reply to or to create a thread on. Only available with `roomId`.',
              }),
            ),
            customFields: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
                jsonSchemaExamples: [{ priority: 'high' }],
              }),
            ),
          }),
          Schema.Struct({
            alias: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The name to display on the message instead of your name. Your username is still displayed.',
              }),
            ),
            avatar: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The URL of an image to display as the message avatar.',
              }),
            ),
            channel: Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
              description:
                'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `roomId`. With an array, the message is posted to each room, and the response describes only the first one.',
              jsonSchemaExamples: ['#test-room'],
            }),
            emoji: Schema.optionalKey(
              Schema.String.annotate({
                description: 'An emoji to display as the message avatar.',
                jsonSchemaExamples: [':smile:'],
              }),
            ),
            text: Schema.optionalKey(
              Schema.String.annotate({ description: 'The message text to send.' }),
            ),
            parseUrls: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
              }),
            ),
            attachments: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  audio_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
                    }),
                  ),
                  author_icon: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "Displays a tiny icon to the left of the author's name.",
                    }),
                  ),
                  author_link: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Providing this makes the author's name clickable and points to the provided link.",
                    }),
                  ),
                  author_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Name of the author.' }),
                  ),
                  collapsed: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                    }),
                  ),
                  color: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
                    }),
                  ),
                  fields: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        short: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether this field should be a short field.',
                          }),
                        ),
                        title: Schema.String.annotate({ description: 'The title of this field.' }),
                        value: Schema.String.annotate({
                          description:
                            'The value of this field, displayed underneath the title value.',
                        }),
                      }),
                    ),
                  ),
                  image_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The URL of the image to display in the attachment.',
                    }),
                  ),
                  message_link: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
                    }),
                  ),
                  text: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The text to display in the attachment.',
                    }),
                  ),
                  thumb_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The URL of a thumbnail image to display to the left of the attachment text.',
                    }),
                  ),
                  title: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Title to display for this attachment, displays under the author.',
                    }),
                  ),
                  title_link: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Providing this makes the title clickable, pointing to this link.',
                    }),
                  ),
                  title_link_download: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'When this is true, a download icon appears and clicking this saves the link to file.',
                    }),
                  ),
                  ts: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Displays the time next to the text portion.',
                    }),
                  ),
                  video_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
                    }),
                  ),
                }),
              ),
            ),
            customFields: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
                jsonSchemaExamples: [{ priority: 'high' }],
              }),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.search',
    describeRoute({
      tags: ['Chat'],
      summary: 'Search Message',
      description:
        'Search for messages by room ID and text message. \n\n### Changelog\n| Version      | Description | \n| -------------| ------------|\n| 0.67.0       | Changed limit query parameter to count|\n| 0.60.0       | Added       |\n',
      operationId: 'get-api-v1-chat.search',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          rid: Schema.optionalKey(Schema.String),
                          msg: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          u: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          score: Schema.optionalKey(Schema.Number),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    messages: [
                      {
                        _id: 'px9KLW9G2SfD5DKFt',
                        rid: 'GENERAL',
                        msg: 'this is a test',
                        ts: '2018-03-27T14:44:00.549Z',
                        u: { _id: 'RtMDEYc28fQ5aHpf4', username: 'marc.dev', name: 'Marc Dev' },
                        mentions: [],
                        channels: [],
                        _updatedAt: '2018-03-27T14:44:00.550Z',
                        score: 0.5833333333333334,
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Missing roomId': {
                  value: {
                    success: false,
                    error:
                      'The required "roomId" query param is missing. [error-roomId-param-not-provided]',
                    errorType: 'error-roomId-param-not-provided',
                  },
                },
                'Missing searchText': {
                  value: {
                    success: false,
                    error:
                      'The required "searchText" query param is missing. [error-searchText-param-not-provided]',
                    errorType: 'error-searchText-param-not-provided',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          roomId: Schema.String,
          searchText: Schema.String,
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.sendMessage',
    describeRoute({
      tags: ['Chat'],
      summary: 'Send Message',
      description:
        "Send a message to one room. Unlike `chat.postMessage`, this endpoint accepts `_id`, `blocks`, and `tshow`, but it can't send to more than one room.\n\n**Note**: You can only send the `alias` and `avatar` properties if your user has the `message-impersonate` (**Impersonate other users**) permission. By default, only the `bot` and `app` roles have this permission.\n\nThe server removes markdown trees (`md` and `descriptionMd`) from `attachments` before it saves the message. It does not generate a new `md` for the attachment.\n\n### Change Log\n| Version | Description                         |\n| ------- | ----------------------------------- |\n| 9.0.0   | Rejected `message` fields that are not part of the request body, such as fields that only the server sets, and `blocks` with an invalid structure. Stripped `md` and `descriptionMd` from `attachments` before saving the message. |\n| 6.8.0   | Added custom fields to messages.    |\n| 6.4.0   | Added the `previewUrls` parameter.  |\n| 2.4.0   | Added validation on user's identity |\n| 0.60.0  | Added                               |",
      operationId: 'post-api-v1-chat.sendMessage',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.Struct({
                        rid: Schema.optionalKey(Schema.String),
                        msg: Schema.optionalKey(Schema.String),
                        ts: Schema.optionalKey(Schema.String),
                        u: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            username: Schema.optionalKey(Schema.String),
                            name: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        md: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        _id: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    message: {
                      rid: 'GENERAL',
                      msg: 'Hello from the API',
                      ts: '2026-11-03T13:57:54.003Z',
                      u: { _id: 'i5FdM4ssFgAcQP62k', username: 'rocket.cat', name: 'Rocket.Cat' },
                      _id: 'dy8Qx3XXH9wKR9AMP',
                      _updatedAt: '2026-11-03T13:57:54.056Z',
                      md: [
                        {
                          type: 'PARAGRAPH',
                          value: [{ type: 'PLAIN_TEXT', value: 'Hello from the API' }],
                        },
                      ],
                      mentions: [],
                      channels: [],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                    details: Schema.optionalKey(
                      Schema.Struct({ method: Schema.optionalKey(Schema.String) }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Missing Message': {
                  value: {
                    success: false,
                    error: "must have required property 'message'",
                    errorType: 'error-invalid-params',
                  },
                },
                'Thread Show Without Thread ID': {
                  value: {
                    success: false,
                    error: 'tshow provided but missing tmid [invalid-params]',
                    errorType: 'invalid-params',
                    details: { method: 'sendMessage' },
                  },
                },
                'Missing Room ID': {
                  value: {
                    success: false,
                    error: "The 'rid' property on the message object is missing.",
                  },
                },
                'Invalid Room': { value: { success: false, error: 'error-invalid-room' } },
                'Unsupported Message Fields': {
                  value: {
                    success: false,
                    error: "The message fields cannot be set through 'chat.sendMessage': ts, u",
                  },
                },
                'System Message Type': {
                  value: {
                    success: false,
                    error: "Cannot send system messages using 'chat.sendMessage'",
                  },
                },
                'Invalid Blocks': {
                  value: {
                    success: false,
                    error: 'must be array',
                    errorType: 'error-invalid-params',
                  },
                },
                'Invalid Block Item': {
                  value: {
                    success: false,
                    error: 'must be object',
                    errorType: 'error-invalid-params',
                  },
                },
                'Missing Input Element': {
                  value: {
                    success: false,
                    error: "must have required property 'element'",
                    errorType: 'error-invalid-params',
                  },
                },
                'Linear Scale Not Numeric': {
                  value: {
                    success: false,
                    error:
                      'Invalid blocks: blocks[0].elements[0] must have numeric minValue and maxValue',
                  },
                },
                'Linear Scale Too Large': {
                  value: {
                    success: false,
                    error: 'Invalid blocks: blocks[0].elements[0] cannot have more than 100 points',
                  },
                },
                'Invalid App ID': {
                  value: {
                    success: false,
                    error:
                      'Invalid blocks: blocks[0].appId must contain only letters, digits, "-" and "_"',
                  },
                },
                'Blocks Nested Too Deeply': {
                  value: {
                    success: false,
                    error: 'Invalid blocks: blocks[0].d.a.a.a.a.a.a.a.a.a.a is nested too deeply',
                  },
                },
                'Message Not an Object': {
                  value: {
                    success: false,
                    error: 'must be object',
                    errorType: 'error-invalid-params',
                  },
                },
                'Missing Permission for Alias or Avatar': {
                  value: { success: false, error: 'Not enough permission' },
                },
                'Invalid Attachment Field': {
                  value: {
                    success: false,
                    error: 'Invalid attachment field, title and value is required',
                  },
                },
                'Custom Fields Not Enabled': {
                  value: { success: false, error: 'Custom fields not enabled' },
                },
                'Invalid Custom Fields': {
                  value: { success: false, error: 'Invalid custom fields' },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.Struct({
            t: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The message type, for example `e2e`. A system message type, such as `uj`, fails.',
              }),
            ),
            rid: Schema.String.annotate({
              description: 'The room ID where the message is to be sent.',
            }),
            msg: Schema.optionalKey(
              Schema.String.annotate({ description: 'The message text to send.' }),
            ),
            alias: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The name to display on the message instead of your name. Your username is still displayed. Requires the `message-impersonate` permission.',
              }),
            ),
            emoji: Schema.optionalKey(
              Schema.String.annotate({ description: 'An emoji to display as the message avatar.' }),
            ),
            avatar: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The URL of an image to display as the message avatar. Requires the `message-impersonate` permission.',
              }),
            ),
            attachments: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  audio_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Audio file to attach. See <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio' target='_blank'>HTML audio element</a> for information.",
                    }),
                  ),
                  author_icon: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "Displays a tiny icon to the left of the author's name.",
                    }),
                  ),
                  author_link: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Providing this makes the author name clickable and points to this link.',
                    }),
                  ),
                  author_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Name of the author.' }),
                  ),
                  collapsed: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                    }),
                  ),
                  color: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color' target='_blank'>background-css</a> for the supported format.",
                    }),
                  ),
                  fields: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        short: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether this field should be a short field.',
                          }),
                        ),
                        title: Schema.String.annotate({ description: 'The title of this field.' }),
                        value: Schema.String.annotate({
                          description:
                            'The value of this field, displayed underneath the title value.',
                        }),
                      }),
                    ),
                  ),
                  image_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The URL of the image to display in the attachment.',
                    }),
                  ),
                  message_link: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Only applicable if the `ts` parameter is provided, as it makes the time clickable to this link.',
                    }),
                  ),
                  text: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The text to display in the attachment.',
                    }),
                  ),
                  thumb_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The URL of a thumbnail image to display to the left of the attachment text.',
                    }),
                  ),
                  title: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Title to display for this attachment, displays under the author.',
                    }),
                  ),
                  title_link: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Providing this makes the title clickable, pointing to this link.',
                    }),
                  ),
                  title_link_download: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'When this is true, a download icon appears and clicking this saves the link to file.',
                    }),
                  ),
                  ts: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Displays the time next to the text portion.',
                    }),
                  ),
                  video_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video' target='_blank'>HTML video element</a> for information.",
                    }),
                  ),
                }),
              ).annotate({
                description: 'An array of attachment objects with the following properties.',
              }),
            ),
            tmid: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The ID of the message to reply to in a thread.',
              }),
            ),
            tshow: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to `true` to also show the thread reply in the room. Requires `tmid`.',
              }),
            ),
            blocks: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  type: Schema.optionalKey(Schema.String),
                  text: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.String),
                      text: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  fields: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        type: Schema.optionalKey(Schema.String),
                        text: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                }),
              ).annotate({
                description:
                  "An array of UI Kit blocks to display in the message. See the **Message with Blocks** example and the <a href='https://developer.rocket.chat/docs/blocks' target='_blank'>Apps-Engine UI Blocks documentation</a>.\n\nThe request fails if:\n* `blocks` is not an array of objects.\n* The `elements` of an `actions` or `context` block is missing or is not an array of objects.\n* The `fields` of a `section` block is not an array of objects.\n* An `input` block has no `element` object.\n* A `linear_scale` element has a non-numeric `minValue` or `maxValue`, or more than 100 points.\n* An `appId` contains characters other than letters, digits, `-`, and `_`.\n* A block is nested more than 10 levels deep.\n\nBlocks with an unknown `type` or an unexpected `text` shape are saved as sent.",
              }),
            ),
            customFields: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
                jsonSchemaExamples: [{ priority: 'high' }],
              }),
            ),
            _id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The ID to give the new message. It must not match the ID of an existing message. If you don't send it, the server generates one.",
                jsonSchemaExamples: ['Kx7Pq2LmZr4TnB9vW'],
              }),
            ),
            location: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  "A GeoJSON geometry to attach to the message, such as a `Point` with `coordinates` as `[longitude, latitude]`. Invalid GeoJSON, or a longitude or latitude out of range, fails. The server doesn't check the coordinate order, so swapped coordinates that are still in range are saved without an error. The web client shows a `Point` as a **Shared location** link to a map.",
                jsonSchemaExamples: [{ type: 'Point', coordinates: [-46.6333, -23.5505] }],
              }),
            ),
            groupable: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Set to `false` to show the message with its own header instead of grouping it with the sender's previous message.",
                jsonSchemaExamples: [false],
              }),
            ),
            parseUrls: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to `false` to stop the server from extracting URLs from the message text. The message is saved with no `urls` entries and no link preview. Links in the message markdown (`md`) are still parsed.',
                jsonSchemaExamples: [true],
              }),
            ),
            text: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A separate text field that the server saves as sent. It is not an alias of `msg`: the server does not generate `md` from it, and the web client does not display it. Use `msg` for the message text.',
                jsonSchemaExamples: ['Hello from the API'],
              }),
            ),
            e2e: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The encryption state of an end-to-end encrypted message: `pending` or `done`.',
                jsonSchemaExamples: ['pending'],
              }),
            ),
            e2eMentions: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Mentions in an end-to-end encrypted message, as `e2eUserMentions` and `e2eChannelMentions` arrays.',
                jsonSchemaExamples: [{ e2eUserMentions: ['@john.doe'], e2eChannelMentions: [] }],
              }),
            ),
            content: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'The encrypted content of an end-to-end encrypted message. Set `algorithm` to `rc.v1.aes-sha2` or `rc.v2.aes-sha2`, and `ciphertext` to the encrypted text. With `rc.v2.aes-sha2`, also send `iv` and `kid`. The server saves the object as sent and does not validate its properties.',
                jsonSchemaExamples: [
                  {
                    algorithm: 'rc.v2.aes-sha2',
                    ciphertext: 'kTnW8xZq0r2YbPpL3sVd',
                    iv: 'c2FtcGxlLWl2LXZhbHVl',
                    kid: 'a1b2c3d4-kid',
                  },
                ],
              }),
            ),
          }).annotate({
            description:
              'Accepts only the properties listed here. Any other property, such as an unknown property or one that only the server sets (for example `u`, `ts`, `md`, `urls`, or `pinned`), fails.',
          }),
          previewUrls: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'The URLs in `msg` to preview.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.starMessage',
    describeRoute({
      tags: ['Chat'],
      summary: 'Star Message',
      description:
        "<a href='https://docs.rocket.chat/docs/message-actions#star-messages' target='_blank'>Star</a> a message.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.59.0       | Added       |",
      operationId: 'post-api-v1-chat.starMessage',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The required "messageId" param is required. [error-messageid-param-not-provided]',
                    errorType: 'error-messageid-param-not-provided',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error:
                      'The provided "messageId" does not match any existing message. [error-message-not-found]',
                    errorType: 'error-message-not-found',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageId: Schema.String.annotate({ description: 'The message ID to star.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.unStarMessage',
    describeRoute({
      tags: ['Chat'],
      summary: 'Unstar Message',
      description:
        'Unstar a message.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.59.0           | Added       |',
      operationId: 'post-api-v1-chat.unStarMessage',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      'The required "messageId" param is required. [error-messageid-param-not-provided]',
                    errorType: 'error-messageid-param-not-provided',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error:
                      'The provided "messageId" does not match any existing message. [error-message-not-found]',
                    errorType: 'error-message-not-found',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageId: Schema.String.annotate({ description: 'The message ID to unstar.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.syncThreadsList',
    describeRoute({
      tags: ['Chat'],
      summary: 'Sync Thread List',
      description:
        'List the threads of a room along with any data updates from a specified date.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 1.0.0        | Added       |',
      operationId: 'get-api-v1-chat.syncThreadsList',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    threads: Schema.optionalKey(
                      Schema.Struct({
                        update: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              rid: Schema.optionalKey(Schema.String),
                              msg: Schema.optionalKey(Schema.String),
                              ts: Schema.optionalKey(Schema.String),
                              u: Schema.optionalKey(
                                Schema.Struct({
                                  _id: Schema.optionalKey(Schema.String),
                                  username: Schema.optionalKey(Schema.String),
                                  name: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              _updatedAt: Schema.optionalKey(Schema.String),
                              mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              replies: Schema.optionalKey(Schema.Array(Schema.String)),
                              tcount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              tlm: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        remove: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              rid: Schema.optionalKey(Schema.String),
                              msg: Schema.optionalKey(Schema.String),
                              ts: Schema.optionalKey(Schema.String),
                              u: Schema.optionalKey(
                                Schema.Struct({
                                  _id: Schema.optionalKey(Schema.String),
                                  username: Schema.optionalKey(Schema.String),
                                  name: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              _updatedAt: Schema.optionalKey(Schema.String),
                              mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              replies: Schema.optionalKey(Schema.Array(Schema.String)),
                              tcount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              tlm: Schema.optionalKey(Schema.String),
                              _deletedAt: Schema.optionalKey(Schema.String),
                              __collection__: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    threads: {
                      update: [
                        {
                          _id: 'J8Sqi5zPw62WgE4Md',
                          rid: 'GENERAL',
                          msg: 'test1',
                          ts: '2019-04-16T18:16:00.614Z',
                          u: {
                            _id: 'rocketchat.internal.admin.test',
                            username: 'rocketchat.internal.admin.test',
                            name: 'RocketChat Internal Admin Test',
                          },
                          _updatedAt: '2019-04-16T18:17:09.749Z',
                          mentions: [],
                          channels: [],
                          replies: ['rocketchat.internal.admin.test'],
                          tcount: 1,
                          tlm: '2019-04-16T18:17:09.672Z',
                        },
                        {
                          _id: 'hbs2ZAjHH2JXrP7C7',
                          rid: 'GENERAL',
                          msg: 'another test',
                          ts: '2019-04-16T18:13:20.403Z',
                          u: {
                            _id: 'rocketchat.internal.admin.test',
                            username: 'rocketchat.internal.admin.test',
                            name: 'RocketChat Internal Admin Test',
                          },
                          _updatedAt: '2019-04-16T18:30:46.722Z',
                          mentions: [],
                          channels: [],
                          replies: ['rocketchat.internal.admin.test'],
                          tcount: 1,
                          tlm: '2019-04-16T18:30:46.615Z',
                        },
                      ],
                      remove: [
                        {
                          _id: 'GXwCSs4cx6456WBJk',
                          rid: 'GENERAL',
                          msg: 'test',
                          ts: '2019-04-16T18:13:39.217Z',
                          u: {
                            _id: 'rocketchat.internal.admin.test',
                            username: 'rocketchat.internal.admin.test',
                            name: 'RocketChat Internal Admin Test',
                          },
                          _updatedAt: '2019-04-16T18:16:00.696Z',
                          mentions: [],
                          channels: [],
                          replies: ['rocketchat.internal.admin.test'],
                          tcount: 1,
                          tlm: '2019-04-16T18:16:00.614Z',
                          _deletedAt: '2019-04-16T18:16:13.508Z',
                          __collection__: 'message',
                        },
                      ],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Missing rid': {
                  value: {
                    success: false,
                    error:
                      'The required "rid" query param is missing. [error-room-id-param-not-provided]',
                    errorType: 'error-room-id-param-not-provided',
                  },
                },
                'Missing updatedSince': {
                  value: {
                    success: false,
                    error:
                      'The required param "updatedSince" is missing. [error-updatedSince-param-invalid]',
                    errorType: 'error-updatedSince-param-invalid',
                  },
                },
                'Invalid Date': {
                  value: {
                    success: false,
                    error:
                      'The "updatedSince" query parameter must be a valid date. [error-updatedSince-param-invalid]',
                    errorType: 'error-updatedSince-param-invalid',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(Schema.Unknown),
          rid: Schema.String.annotate({ jsonSchemaExamples: ['J8Sqi5zPw62WgE4Md'] }),
          updatedSince: Schema.String.annotate({ jsonSchemaExamples: ['2026-01-01T00:00:00Z'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.syncThreadMessages',
    describeRoute({
      tags: ['Chat'],
      summary: 'Sync Thread Messages',
      description:
        'List the messages in a thread along with any data updates from a specified date.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 1.0.0        | Added       |',
      operationId: 'get-api-v1-chat.syncThreadMessages',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messages: Schema.optionalKey(
                      Schema.Struct({
                        update: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              rid: Schema.optionalKey(Schema.String),
                              tmid: Schema.optionalKey(Schema.String),
                              msg: Schema.optionalKey(Schema.String),
                              ts: Schema.optionalKey(Schema.String),
                              u: Schema.optionalKey(
                                Schema.Struct({
                                  _id: Schema.optionalKey(Schema.String),
                                  username: Schema.optionalKey(Schema.String),
                                  name: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              _updatedAt: Schema.optionalKey(Schema.String),
                              mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            }),
                          ),
                        ),
                        remove: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    messages: {
                      update: [
                        {
                          _id: '8BciMkvotHLpmpDEG',
                          rid: 'GENERAL',
                          tmid: 'hbs2ZAjHH2JXrP7C7',
                          msg: 'test',
                          ts: '2019-04-16T18:30:46.615Z',
                          u: {
                            _id: 'rocketchat.internal.admin.test',
                            username: 'rocketchat.internal.admin.test',
                            name: 'RocketChat Internal Admin Test',
                          },
                          _updatedAt: '2019-04-16T18:30:46.669Z',
                          mentions: [],
                          channels: [],
                        },
                      ],
                      remove: [],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: 'The required "tmid" query param is missing. [error-invalid-params]',
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error:
                      'The required param "updatedSince" is missing. [error-updatedSince-param-invalid]',
                    errorType: 'error-updatedSince-param-invalid',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          updatedSince: Schema.String,
          tmid: Schema.String,
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.syncMessages',
    describeRoute({
      tags: ['Chat'],
      summary: 'Sync Messages',
      description:
        'List updated and deleted messages in a room. Use `lastUpdate` to retrieve changes made after a specific date. To limit the results to messages originally sent at or after a specific date, use `fromTs` together with `lastUpdate`.\n\nYou can also paginate updated or deleted messages with the `next`, `previous`, and `type` parameters. This endpoint replaces the `loadMissedMessages` method, which was removed in 9.0.0.\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 8.8.0        | Added the `fromTs` parameter. |\n| 1.0.0        | Added       |',
      operationId: 'get-api-v1-chat.syncMessages',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Struct({
                        updated: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              rid: Schema.optionalKey(Schema.String),
                              u: Schema.optionalKey(
                                Schema.Struct({
                                  _id: Schema.optionalKey(Schema.String),
                                  username: Schema.optionalKey(Schema.String),
                                  name: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              msg: Schema.optionalKey(Schema.String),
                              ts: Schema.optionalKey(Schema.String),
                              _updatedAt: Schema.optionalKey(Schema.String),
                              alias: Schema.optionalKey(Schema.String),
                              token: Schema.optionalKey(Schema.String),
                              unread: Schema.optionalKey(Schema.Boolean),
                              urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              md: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    type: Schema.optionalKey(Schema.String),
                                    value: Schema.optionalKey(
                                      Schema.Array(
                                        Schema.Struct({
                                          type: Schema.optionalKey(Schema.String),
                                          value: Schema.optionalKey(Schema.String),
                                        }),
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              t: Schema.optionalKey(Schema.String),
                              groupable: Schema.optionalKey(Schema.Boolean),
                            }),
                          ),
                        ),
                        deleted: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              _id: Schema.String,
                              _deletedAt: Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            }),
                          ),
                        ),
                        cursor: Schema.optionalKey(
                          Schema.Struct({
                            next: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            previous: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          }),
                        ),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    result: {
                      updated: [
                        {
                          _id: 'ak3WdaLbf4P7ZW3wQ',
                          rid: '5qW6ssMFyzWjJev69',
                          u: {
                            _id: 'FWfHnJmcudrCagGDX',
                            username: '555192857993',
                            name: '555192857993',
                          },
                          msg: 'teste',
                          ts: '2021-09-24T19:19:47.911Z',
                          _updatedAt: '2021-09-24T19:19:48.048Z',
                          alias: 'mauricio pretto',
                          token: 'do554ryecscmfrrxyxpvm',
                          unread: true,
                          urls: [],
                          mentions: [],
                          channels: [],
                          md: [
                            { type: 'PARAGRAPH', value: [{ type: 'PLAIN_TEXT', value: 'teste' }] },
                          ],
                        },
                        {
                          _id: '2ttrNPABcCKbsbEtB',
                          t: 'livechat-started',
                          msg: '',
                          groupable: false,
                          ts: '2021-09-24T19:19:46.523Z',
                          u: {
                            _id: 'FWfHnJmcudrCagGDX',
                            username: '555192857993',
                            name: '555192857993',
                          },
                          rid: '5qW6ssMFyzWjJev69',
                          unread: true,
                          _updatedAt: '2021-09-24T19:19:46.691Z',
                          urls: [],
                          mentions: [],
                          channels: [],
                        },
                      ],
                      deleted: [],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: 'The required "roomId" query param is missing [error-param-required]',
                    errorType: 'error-param-required',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error:
                      'The "type" or "lastUpdate" parameters must be provided [error-param-required]',
                    errorType: 'error-param-required',
                  },
                },
                'Example 3': {
                  value: {
                    success: false,
                    error:
                      'The "lastUpdate" query parameter must be a valid date [error-lastUpdate-param-invalid]',
                    errorType: 'error-lastUpdate-param-invalid',
                  },
                },
                'Example 4': {
                  value: {
                    success: false,
                    error:
                      'The "fromTs" parameter can only be used together with "lastUpdate" [error-fromTs-requires-lastUpdate]',
                    errorType: 'error-fromTs-requires-lastUpdate',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String,
          count: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          lastUpdate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          fromTs: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          next: Schema.optionalKey(Schema.String),
          previous: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['UPDATED', 'DELETED'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getURLPreview',
    describeRoute({
      summary: 'Get URL Preview',
      tags: ['Chat'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    urlPreview: Schema.optionalKey(
                      Schema.Struct({
                        url: Schema.optionalKey(Schema.String),
                        meta: Schema.optionalKey(Schema.Struct({})),
                        headers: Schema.optionalKey(
                          Schema.Struct({
                            contentLength: Schema.optionalKey(Schema.String),
                            contentType: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        ignoreParse: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    urlPreview: {
                      url: 'http://www.w3schools.com/tags/movie.mp4',
                      meta: {},
                      headers: { contentLength: '318465', contentType: 'video/mp4' },
                      ignoreParse: true,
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'url' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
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
      operationId: 'get-api-v1-chat.getURLPreview',
      description:
        'Use this endpoint to get a URL preview that can be used in the send and update message endpoints.',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({ jsonSchemaExamples: ['Xnb2kLD2Pnhdwe3RH'] }),
          url: Schema.String.annotate({
            jsonSchemaExamples: ['http://www.w3schools.com/tags/movie.mp4'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/im.blockUser',
    describeRoute({
      tags: ['Direct Messages'],
      summary: 'Block User in DM',
      description:
        'Blocks or unblocks the other user in a direct message room. This endpoint replaces the `blockUser` and `unblockUser` DDP methods, which were removed in 9.0.0.\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n| 8.6.0        | Added       |',
      operationId: 'post-api-v1-im.blockUser',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Invalid room': {
                  value: {
                    success: false,
                    error: '[invalid-channel]',
                    errorType: 'invalid-channel',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({ description: 'The direct message room ID.' }),
          block: Schema.Boolean.annotate({
            description: 'Set to `true` to block the other user, or `false` to unblock them.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.close',
    describeRoute({
      tags: ['Direct Messages'],
      summary: 'Close DM',
      description:
        "Removes the direct message from the user's list of direct messages.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.48.0       | Added       |",
      operationId: 'post-api-v1-im.close',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'RoomId is required': {
                  value: {
                    success: false,
                    error: 'Body param "roomId" is required [error-room-param-not-provided]',
                    errorType: 'error-room-param-not-provided',
                  },
                },
                'Invalid room ID or user is not member of room': {
                  value: { success: false, error: 'The user is not subscribed to the room' },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ roomId: Schema.String.annotate({ description: 'The room ID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.counters',
    describeRoute({
      tags: ['Direct Messages'],
      summary: 'Get DM Counters',
      description:
        'Gets counters and information of direct messages. Permission required: `view-room-administration`.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.65.0           | Added       |',
      operationId: 'get-api-v1-im.counters',
      responses: {
        '200': {
          description:
            'OK\n\n**Note**\n- `joined`: Boolean flag that shows that user has joined the room or not.\n- `members`: Count of current room members.\n- `unreads`: Count of unread messages for specified user (calling user or provided user ID).\n- `unreadsFrom`: Start date-time of unread interval for specified user.\n- `msgs`: Count of messages in the room.\n- `latest`: End date-time of unread interval for specified user (or date-time of last posted message).\n- `userMentions` - Count of user mentions in messages.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    joined: Schema.optionalKey(Schema.Boolean),
                    members: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    unreads: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    unreadsFrom: Schema.optionalKey(Schema.String),
                    msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    latest: Schema.optionalKey(Schema.String),
                    userMentions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    joined: true,
                    members: 2,
                    unreads: 4,
                    unreadsFrom: '2023-10-30T20:30:47.975Z',
                    msgs: 10,
                    latest: '2023-10-30T20:37:17.160Z',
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: 'Query param "roomId" is required [error-room-param-not-provided]',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ roomId: Schema.String, userId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.create',
    describeRoute({
      tags: ['Direct Messages'],
      summary: 'Create DM',
      description:
        'Create a direct message session with another user or more than one user.\n\nThe username must belong to a user in the workspace, unless it is a federated username and federation is enabled. \n\n### Changelog\n| Version | Description              |\n| ------- | ------------------------ |\n| 9.0.0   | Required the `create-d-other-users` permission instead of `view-room-administration` to use `excludeSelf`. Limited the response `room` object to `_id`, `rid`, `t`, and `usernames`. Rejected usernames that do not exist instead of creating the room without them. |\n| 3.18.0  | Added excludeSelf option |\n| 3.1.0   | Added usernames fields   |\n| 0.59.0  | Added                    |',
      operationId: 'post-api-v1-dm.create',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    room: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        t: Schema.optionalKey(Schema.String),
                        rid: Schema.optionalKey(Schema.String),
                        usernames: Schema.optionalKey(Schema.Array(Schema.String)),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    room: {
                      _id: '6a1f0c9e2b7d4e8f9a3c5b21',
                      t: 'd',
                      rid: '6a1f0c9e2b7d4e8f9a3c5b21',
                      usernames: ['g1', 'rocket.cat'],
                    },
                    success: true,
                  },
                },
                'Exclude Self': {
                  value: {
                    room: {
                      _id: '64f1a2b3c4d5e6f708192a3b',
                      rid: '64f1a2b3c4d5e6f708192a3b',
                      t: 'd',
                      usernames: ['kim.dok', 'g1'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                    details: Schema.optionalKey(
                      Schema.Struct({ method: Schema.optionalKey(Schema.String) }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Empty Usernames': { value: { success: false, error: 'invalid username' } },
                'Missing parameter': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'usernames'\n must have required property 'username'\n must match exactly one schema in oneOf",
                    errorType: 'error-invalid-params',
                  },
                },
                'Invalid User': {
                  value: {
                    success: false,
                    error: 'Invalid user [error-invalid-user]',
                    errorType: 'error-invalid-user',
                    details: { method: 'createDirectMessage' },
                  },
                },
                'Permission Error': {
                  value: {
                    success: false,
                    error: 'Not allowed [error-not-allowed]',
                    errorType: 'error-not-allowed',
                    details: { method: 'createDirectMessage' },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            username: Schema.String.annotate({
              description: 'The username of the user to open a direct message session.',
              jsonSchemaExamples: ['kim.dok'],
            }),
            excludeSelf: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. With a single `username`, the request fails with `error-invalid-user`. Use `usernames` with at least two usernames instead.',
                jsonSchemaExamples: [false],
              }),
            ),
          }),
          Schema.Struct({
            usernames: Schema.String.annotate({
              description:
                'Comma-separated list of usernames to open a multiple direct message session.',
              jsonSchemaExamples: ['kim.dok,g1'],
            }),
            excludeSelf: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. Include at least two usernames. A single username, in `username` or `usernames`, fails with `error-invalid-user`. An empty `usernames` value fails with `invalid username`.',
                jsonSchemaExamples: [true],
              }),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.delete',
    describeRoute({
      tags: ['Direct Messages'],
      summary: 'Delete DM',
      description:
        'Delete a DM. Permission required: `view-room-administration`.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|3.18.0        | Added       |',
      operationId: 'post-api-v1-im.delete',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'roomId'\n must have required property 'username'\n must match exactly one schema in oneOf [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Invalid room ID or username': {
                  value: {
                    success: false,
                    error: '[invalid-channel]',
                    errorType: 'invalid-channel',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            roomId: Schema.String.annotate({
              description:
                "The room ID of the DM. This parameter is required if you don't enter the `username` parameter.",
            }),
          }),
          Schema.Struct({
            username: Schema.String.annotate({
              description: 'The username of the user in the DM.',
            }),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.files',
    describeRoute({
      tags: ['Direct Messages'],
      summary: 'Get DM Files',
      description:
        'Get all files in a DM. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|0.64.0            | Change `userId` to `user` object in response|\n|0.59.0            | Added       |',
      operationId: 'get-api-v1-im.files',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    files: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          type: Schema.optionalKey(Schema.String),
                          rid: Schema.optionalKey(Schema.String),
                          userId: Schema.optionalKey(Schema.String),
                          store: Schema.optionalKey(Schema.String),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          complete: Schema.optionalKey(Schema.Boolean),
                          etag: Schema.optionalKey(Schema.String),
                          path: Schema.optionalKey(Schema.String),
                          progress: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          token: Schema.optionalKey(Schema.String),
                          uploadedAt: Schema.optionalKey(Schema.String),
                          uploading: Schema.optionalKey(Schema.Boolean),
                          url: Schema.optionalKey(Schema.String),
                          typeGroup: Schema.optionalKey(Schema.String),
                          user: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    files: [
                      {
                        _id: '6542e355a2f73c7460e18ef6',
                        name: '2023-11-01_21-13-38.snagx',
                        size: 652277,
                        type: 'application/octet-stream',
                        rid: '5fRTXMt7DMJbpPJfhgzvcvpov9G4TxbGFS',
                        userId: '5fRTXMt7DMJbpPJfh',
                        store: 'GridFS:Uploads',
                        _updatedAt: '2023-11-01T23:46:29.216Z',
                        complete: true,
                        etag: '7qDc9jBurptfmrAxr',
                        path: '/file-upload/6542e355a2f73c7460e18ef6/2023-11-01_21-13-38.snagx',
                        progress: 1,
                        token: 'eAD959d9A8',
                        uploadedAt: '2023-11-01T23:46:29.196Z',
                        uploading: false,
                        url: 'http://localhost:3000/file-upload/6542e355a2f73c7460e18ef6/2023-11-01_21-13-38.snagx',
                        typeGroup: 'application',
                        user: {
                          _id: '5fRTXMt7DMJbpPJfh',
                          username: 'test.john',
                          name: 'Test John',
                        },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          typeGroup: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          roomId: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.history',
    describeRoute({
      tags: ['Direct Messages'],
      summary: 'DM History',
      description:
        'Retrieves the message history from a direct message.\n### Change Log\n| Version | Description             |\n| ------- | ----------------------- |\n| 0.75.0  | Added `offset` property |\n| 0.48.0  | Added                   |',
      operationId: 'get-api-v1-im.history',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          rid: Schema.optionalKey(Schema.String),
                          msg: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          u: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          t: Schema.optionalKey(Schema.String),
                          groupable: Schema.optionalKey(Schema.Boolean),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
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
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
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
                'Example 2': {
                  value: {
                    success: false,
                    error: '[invalid-channel]',
                    errorType: 'invalid-channel',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String,
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          latest: Schema.optionalKey(Schema.String),
          oldest: Schema.optionalKey(Schema.String),
          inclusive: Schema.optionalKey(Schema.String),
          showThreadMessages: Schema.optionalKey(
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
          unreads: Schema.optionalKey(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.list.everyone',
    describeRoute({
      tags: ['Direct Messages'],
      summary: 'List All DMs',
      description:
        'List all DMs in the workspace.  \n\nPermission required:`view-room-administration`.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|0.49.0        | Added       |',
      operationId: 'get-api-v1-im.list.everyone',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ims: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          t: Schema.optionalKey(Schema.String),
                          usernames: Schema.optionalKey(Schema.Array(Schema.String)),
                          usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          ts: Schema.optionalKey(Schema.String),
                          uids: Schema.optionalKey(Schema.Array(Schema.String)),
                          default: Schema.optionalKey(Schema.Boolean),
                          ro: Schema.optionalKey(Schema.Boolean),
                          sysMes: Schema.optionalKey(Schema.Boolean),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          _USERNAMES: Schema.optionalKey(Schema.Array(Schema.String)),
                          lastMessage: Schema.optionalKey(
                            Schema.Struct({
                              rid: Schema.optionalKey(Schema.String),
                              msg: Schema.optionalKey(Schema.String),
                              ts: Schema.optionalKey(Schema.String),
                              u: Schema.optionalKey(
                                Schema.Struct({
                                  _id: Schema.optionalKey(Schema.String),
                                  username: Schema.optionalKey(Schema.String),
                                  name: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              _id: Schema.optionalKey(Schema.String),
                              _updatedAt: Schema.optionalKey(Schema.String),
                              urls: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    url: Schema.optionalKey(Schema.String),
                                    meta: Schema.optionalKey(Schema.Struct({})),
                                  }),
                                ),
                              ),
                              mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              md: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    type: Schema.optionalKey(Schema.String),
                                    value: Schema.optionalKey(
                                      Schema.Array(
                                        Schema.Struct({
                                          type: Schema.optionalKey(Schema.String),
                                          value: Schema.optionalKey(
                                            Schema.Array(
                                              Schema.Struct({
                                                type: Schema.optionalKey(Schema.String),
                                                value: Schema.optionalKey(Schema.String),
                                                src: Schema.optionalKey(
                                                  Schema.Struct({
                                                    type: Schema.optionalKey(Schema.String),
                                                    value: Schema.optionalKey(Schema.String),
                                                  }),
                                                ),
                                                label: Schema.optionalKey(
                                                  Schema.Array(
                                                    Schema.Struct({
                                                      type: Schema.optionalKey(Schema.String),
                                                      value: Schema.optionalKey(Schema.String),
                                                    }),
                                                  ),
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
                            }),
                          ),
                          lm: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    ims: [
                      {
                        _id: 'rYhzFRd2QZjNwAAXXrocket.cat',
                        t: 'd',
                        usernames: ['rocket.cat', 'rodriq'],
                        usersCount: 2,
                        msgs: 20,
                        ts: '2023-01-25T02:00:18.095Z',
                        uids: ['rYhzFRd2QZjNwAAXX', 'rocket.cat'],
                        default: false,
                        ro: false,
                        sysMes: true,
                        _updatedAt: '2023-06-22T02:00:10.474Z',
                        _USERNAMES: ['rocket.cat', 'rodriq'],
                        lastMessage: {
                          rid: 'rYhzFRd2QZjNwAAXXrocket.cat',
                          msg: '*Update your Rocket.Chat*\nNew version available (6.2.8)\nhttps://github.com/RocketChat/Rocket.Chat/releases/tag/6.2.8',
                          ts: '2023-06-22T02:00:10.367Z',
                          u: { _id: 'rocket.cat', username: 'rocket.cat', name: 'Rocket.Cat' },
                          _id: 'T2KoWNeAgJM4zvTvt',
                          _updatedAt: '2023-06-22T02:00:10.453Z',
                          urls: [
                            {
                              url: 'https://github.com/RocketChat/Rocket.Chat/releases/tag/6.2.8',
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
                                { type: 'PLAIN_TEXT', value: 'New version available (6.2.8)' },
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
                                        'https://github.com/RocketChat/Rocket.Chat/releases/tag/6.2.8',
                                    },
                                    label: [
                                      {
                                        type: 'PLAIN_TEXT',
                                        value:
                                          'https://github.com/RocketChat/Rocket.Chat/releases/tag/6.2.8',
                                      },
                                    ],
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        lm: '2023-06-22T02:00:10.367Z',
                      },
                      {
                        _id: '6xia7f5JEYM4Fjxzt',
                        t: 'd',
                        usernames: ['rodriq'],
                        usersCount: 2,
                        msgs: 0,
                        ts: '2023-01-30T11:43:22.047Z',
                        uids: ['rYhzFRd2QZjNwAAXX'],
                        default: false,
                        ro: false,
                        sysMes: true,
                        _updatedAt: '2023-01-31T14:40:37.483Z',
                        _USERNAMES: ['rodriq'],
                        lm: '2023-01-30T11:43:30.046Z',
                      },
                    ],
                    offset: 0,
                    count: 2,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.list',
    describeRoute({
      tags: ['Direct Messages'],
      summary: 'List DMs',
      description:
        'List all the DMs of the authenticated user. \n\n### Change Log\n\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n|9.0.0   | Removed the `fields` parameter.       |\n| 0.67.0  | Remove `query` parameter support.            |\n| 0.62.0  | Add `query` parameter support.               |\n| 0.49.0  | Count and offset query parameters supported. |\n| 0.48.0  | Added                                        |',
      operationId: 'get-api-v1-im.list',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ims: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          t: Schema.optionalKey(Schema.String),
                          usernames: Schema.optionalKey(Schema.Array(Schema.String)),
                          usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          ts: Schema.optionalKey(Schema.String),
                          uids: Schema.optionalKey(Schema.Array(Schema.String)),
                          encrypted: Schema.optionalKey(Schema.Boolean),
                          default: Schema.optionalKey(Schema.Boolean),
                          ro: Schema.optionalKey(Schema.Boolean),
                          sysMes: Schema.optionalKey(Schema.Boolean),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          _USERNAMES: Schema.optionalKey(Schema.Array(Schema.String)),
                          e2eKeyId: Schema.optionalKey(Schema.String),
                          lastMessage: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              rid: Schema.optionalKey(Schema.String),
                              msg: Schema.optionalKey(Schema.String),
                              ts: Schema.optionalKey(Schema.String),
                              u: Schema.optionalKey(
                                Schema.Struct({
                                  _id: Schema.optionalKey(Schema.String),
                                  username: Schema.optionalKey(Schema.String),
                                  name: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              _updatedAt: Schema.optionalKey(Schema.String),
                              urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              mentions: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    _id: Schema.optionalKey(Schema.String),
                                    username: Schema.optionalKey(Schema.String),
                                    name: Schema.optionalKey(Schema.String),
                                    type: Schema.optionalKey(Schema.String),
                                  }),
                                ),
                              ),
                              channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              md: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    type: Schema.optionalKey(Schema.String),
                                    value: Schema.optionalKey(
                                      Schema.Array(
                                        Schema.Struct({
                                          type: Schema.optionalKey(Schema.String),
                                          value: Schema.optionalKey(Schema.String),
                                        }),
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                            }),
                          ),
                          lm: Schema.optionalKey(Schema.String),
                          topic: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    ims: [
                      {
                        _id: '5fRTXMt7DMJbpPJfhrbAXPnMktTFbNpwtJ',
                        t: 'd',
                        usernames: ['roxie', 'test.john'],
                        usersCount: 2,
                        msgs: 10,
                        ts: '2023-07-11T01:37:04.552Z',
                        uids: ['5fRTXMt7DMJbpPJfh', 'rbAXPnMktTFbNpwtJ'],
                        encrypted: true,
                        default: false,
                        ro: false,
                        sysMes: true,
                        _updatedAt: '2023-10-30T20:37:17.317Z',
                        _USERNAMES: ['test.test', 'test.test'],
                        e2eKeyId: 'eyJhbGciOiJB',
                        lastMessage: {
                          _id: 'qpx24HcNoTZCoj7jZ',
                          rid: '5fRTXMt7DMJbpPJfhrbAXPnMktTFbNpwtJ',
                          msg: 'gvjkbvjjgi',
                          ts: '2023-10-30T20:37:17.160Z',
                          u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie', name: 'test test' },
                          _updatedAt: '2023-10-30T20:37:17.267Z',
                          urls: [],
                          mentions: [],
                          channels: [],
                          md: [
                            {
                              type: 'PARAGRAPH',
                              value: [{ type: 'PLAIN_TEXT', value: 'gvjkbvjjgi' }],
                            },
                          ],
                        },
                        lm: '2023-10-30T20:37:17.160Z',
                        topic: 'Discuss all of the testing',
                      },
                      {
                        _id: '65400fc3a2f73c7460e18e9f',
                        t: 'd',
                        usernames: ['roxie', 'hookdeck.write', 'test.john'],
                        usersCount: 3,
                        msgs: 8,
                        ts: '2023-10-30T20:19:15.092Z',
                        uids: ['5fRTXMt7DMJbpPJfh', 'hFDuCPam7sWziWFYa', 'rbAXPnMktTFbNpwtJ'],
                        encrypted: true,
                        default: false,
                        ro: false,
                        sysMes: true,
                        _updatedAt: '2023-10-30T20:36:41.696Z',
                        _USERNAMES: ['roxie', 'hookdeck.write', 'test.john'],
                        topic: 'Discuss all of the testing',
                        lastMessage: {
                          _id: 'dgDTvDAXN4eCLptr8',
                          rid: '65400fc3a2f73c7460e18e9f',
                          msg: '@test.john',
                          ts: '2023-10-30T20:36:41.494Z',
                          u: { _id: 'rbAXPnMktTFbNpwtJ', username: 'roxie', name: 'test test' },
                          _updatedAt: '2023-10-30T20:36:41.613Z',
                          urls: [],
                          mentions: [
                            {
                              _id: '5fRTXMt7DMJbpPJfh',
                              username: 'test.john',
                              name: 'Test John',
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
                                  value: { type: 'PLAIN_TEXT', value: 'test.john' },
                                },
                              ],
                            },
                          ],
                        },
                        lm: '2023-10-30T20:36:41.494Z',
                      },
                    ],
                    offset: 0,
                    count: 2,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.members',
    describeRoute({
      tags: ['Direct Messages'],
      summary: 'List DM Members',
      description:
        'List all the members of a DM. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `query` parameter.       |\n|0.59.0             | Added       |',
      operationId: 'get-api-v1-im.members',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    members: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          username: Schema.optionalKey(Schema.String),
                          status: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          utcOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          statusText: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    members: [
                      {
                        _id: '5fRTXMt7DMJbpPJfh',
                        username: 'test.john',
                        status: 'online',
                        name: 'Test John',
                        utcOffset: 1,
                        statusText: '',
                      },
                      {
                        _id: 'rbAXPnMktTFbNpwtJ',
                        username: 'roxie',
                        status: 'offline',
                        name: 'test test',
                        utcOffset: 1,
                        statusText: 'On a vacation',
                      },
                      {
                        _id: 'hFDuCPam7sWziWFYa',
                        status: 'offline',
                        name: 'Hookdeck Write',
                        utcOffset: 1,
                        username: 'hookdeck.write',
                      },
                    ],
                    count: 3,
                    offset: 0,
                    total: 3,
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'roomId'\n must have required property 'username'\n must match exactly one schema in oneOf [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: '[invalid-channel]',
                    errorType: 'invalid-channel',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          roomId: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.messages',
    describeRoute({
      tags: ['Direct Messages'],
      summary: 'List DM Messages',
      description:
        'List all the messages in a DM. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 7.0.0  | Added `mentionIds`, `starredIds`, `pinned` query parameters.|         \n|0.59.0            | Added       |',
      operationId: 'get-api-v1-im.messages',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          rid: Schema.optionalKey(Schema.String),
                          msg: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          u: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          md: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                type: Schema.optionalKey(Schema.String),
                                value: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      type: Schema.optionalKey(Schema.String),
                                      value: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    messages: [
                      {
                        _id: 'dGNzxH29pFm4Qhufh',
                        rid: '5fRTXMt7DMJbpPJfhgzvcvpov9G4TxbGFS',
                        msg: 'DO we have any updates today?',
                        ts: '2023-11-01T23:20:57.357Z',
                        u: { _id: '5fRTXMt7DMJbpPJfh', username: 'test.john', name: 'Test John' },
                        _updatedAt: '2023-11-01T23:20:57.406Z',
                        urls: [],
                        mentions: [],
                        channels: [],
                        md: [
                          {
                            type: 'PARAGRAPH',
                            value: [{ type: 'PLAIN_TEXT', value: 'DO we have any updates today?' }],
                          },
                        ],
                      },
                      {
                        _id: 'aiaCSRkxPcNGHqvtC',
                        rid: '5fRTXMt7DMJbpPJfhgzvcvpov9G4TxbGFS',
                        msg: 'Hows it going?',
                        ts: '2023-11-01T23:20:51.504Z',
                        u: { _id: '5fRTXMt7DMJbpPJfh', username: 'test.john', name: 'Test John' },
                        _updatedAt: '2023-11-01T23:20:51.549Z',
                        urls: [],
                        mentions: [],
                        channels: [],
                        md: [
                          {
                            type: 'PARAGRAPH',
                            value: [{ type: 'PLAIN_TEXT', value: 'Hows it going?' }],
                          },
                        ],
                      },
                      {
                        _id: 'dLjcNr8ovyeCqqJW5',
                        rid: '5fRTXMt7DMJbpPJfhgzvcvpov9G4TxbGFS',
                        msg: 'Hi buddy',
                        ts: '2023-11-01T23:20:47.991Z',
                        u: { _id: '5fRTXMt7DMJbpPJfh', username: 'test.john', name: 'Test John' },
                        _updatedAt: '2023-11-01T23:20:48.085Z',
                        urls: [],
                        mentions: [],
                        channels: [],
                        md: [
                          { type: 'PARAGRAPH', value: [{ type: 'PLAIN_TEXT', value: 'Hi buddy' }] },
                        ],
                      },
                    ],
                    count: 3,
                    offset: 0,
                    total: 3,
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Missing Parameter': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'roomId'\n must have required property 'username'\n must match exactly one schema in oneOf [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Invalid Channel': {
                  value: {
                    success: false,
                    error: '[invalid-channel]',
                    errorType: 'invalid-channel',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          roomId: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          mentionIds: Schema.optionalKey(Schema.String),
          starredIds: Schema.optionalKey(Schema.String),
          pinned: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.messages.others',
    describeRoute({
      tags: ['Direct Messages'],
      summary: 'Message Others',
      description:
        'Retrieves the messages from any direct message in the server.  For this method to work, navigate to  **Manage > Workspace > Settings > General > REST API > Enable Direct Message History Endpoint** and enable it. \n\nPermission required: `view-room-administration`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|0.50.0  | Added                   |',
      operationId: 'get-api-v1-im.messages.others',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          rid: Schema.optionalKey(Schema.String),
                          msg: Schema.optionalKey(Schema.String),
                          ts: Schema.optionalKey(Schema.String),
                          u: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              username: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          t: Schema.optionalKey(Schema.String),
                          groupable: Schema.optionalKey(Schema.Boolean),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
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
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                    details: Schema.optionalKey(
                      Schema.Struct({ route: Schema.optionalKey(Schema.String) }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: 'This endpoint is disabled [error-endpoint-disabled]',
                    errorType: 'error-endpoint-disabled',
                    details: { route: '/api/v1/dm.messages.others' },
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: 'The parameter "roomId" is required [error-roomid-param-not-provided]',
                    errorType: 'error-roomid-param-not-provided',
                  },
                },
                'Example 3': {
                  value: {
                    success: false,
                    error: 'No direct message room found by the id of: john [error-room-not-found]',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String,
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.open',
    describeRoute({
      tags: ['Direct Messages'],
      summary: 'Open DM',
      description:
        "Adds a DM back to the user's list of direct messages.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.48.0           | Added       |",
      operationId: 'post-api-v1-im.open',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Missing Parameter': {
                  value: {
                    success: false,
                    error: 'Body param "roomId" is required [error-room-param-not-provided]',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ roomId: Schema.String.annotate({ description: 'The room ID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.setTopic',
    describeRoute({
      tags: ['Direct Messages'],
      summary: 'Set DM Topic',
      description:
        'Set the topic of a DM.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.48.0           | Added       |',
      operationId: 'post-api-v1-im.setTopic',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    topic: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Example: { value: { topic: 'Discuss all of the testing', success: true } },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    success: false,
                    error: 'Body param "roomId" is required [error-room-param-not-provided]',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({ description: 'The room ID of the direct message.' }),
          topic: Schema.String.annotate({ description: 'The topic of the DM.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/autotranslate.getProviderUiMetadata',
    describeRoute({
      tags: ['Auto-Translate'],
      summary: 'Get Translation Providers',
      description:
        'Lists the auto-translate providers registered in the workspace.\n\nThis endpoint replaces the `autoTranslate.getProviderUiMetadata` Realtime API method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
      operationId: 'get-api-v1-autotranslate.getProviderUiMetadata',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    providers: Schema.optionalKey(
                      Schema.Record(
                        Schema.String,
                        Schema.Struct({
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'The provider name.' }),
                          ),
                          displayName: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The provider name to display in the UI.',
                            }),
                          ),
                        }),
                      ).annotate({
                        description: 'The registered providers, keyed by provider name.',
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    providers: {
                      'google-translate': { name: 'google-translate', displayName: 'Google' },
                      'deepl-translate': { name: 'deepl-translate', displayName: 'DeepL' },
                      'microsoft-translate': {
                        name: 'microsoft-translate',
                        displayName: 'Microsoft',
                      },
                      'libre-translate': { name: 'libre-translate', displayName: 'LibreTranslate' },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/autotranslate.getSupportedLanguages',
    describeRoute({
      tags: ['Auto-Translate'],
      summary: 'Get Supported Languages',
      description:
        'Get the list of languages supported by the translation service provider.\nMake sure that the auto-translate feature is configured in your workspace. For details, see the <a href="https://docs.rocket.chat/v1/docs/auto-translate-messages" target="_blank">Auto-Translate</a> user guide.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.3.0          | Added       |',
      operationId: 'get-api-v1-autotranslate.getSupportedLanguages',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    languages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          name: Schema.optionalKey(Schema.String),
                          supports_formality: Schema.optionalKey(Schema.Boolean),
                          language: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    languages: [
                      { name: 'Arabic', supports_formality: false, language: 'ar' },
                      { name: 'Bulgarian', supports_formality: false, language: 'bg' },
                      { name: 'Czech', supports_formality: false, language: 'cs' },
                      { name: 'German', supports_formality: true, language: 'de' },
                      {
                        name: 'Spanish (Latin American)',
                        supports_formality: true,
                        language: 'es-419',
                      },
                      { name: 'Estonian', supports_formality: false, language: 'et' },
                      { name: 'Indonesian', supports_formality: false, language: 'id' },
                      { name: 'Korean', supports_formality: false, language: 'ko' },
                      { name: 'Lithuanian', supports_formality: false, language: 'lt' },
                      {
                        name: 'Portuguese (Brazilian)',
                        supports_formality: true,
                        language: 'pt-BR',
                      },
                      { name: 'Thai', supports_formality: false, language: 'th' },
                      { name: 'Vietnamese', supports_formality: false, language: 'vi' },
                      { name: 'Chinese (simplified)', supports_formality: false, language: 'zh' },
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Target Language Required': {
                  value: {
                    success: false,
                    error: "must have required property 'targetLanguage' [error-invalid-params]",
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
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ targetLanguage: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/autotranslate.saveSettings',
    describeRoute({
      tags: ['Auto-Translate'],
      summary: 'Save Auto-Translate  Settings',
      description:
        'Saves autotranslate settings for a room.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.3.0          | Added       |',
      operationId: 'post-api-v1-autotranslate.saveSettings',
      responses: { '200': TrueSuccessResponse, '401': AuthorizationErrorResponse },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({ description: "The room's id to apply setting." }),
          field: Schema.String.annotate({
            description: "The setting to apply to user's subscription.",
          }),
          value: Schema.Boolean.annotate({
            description:
              'Boolean if the setting is autoTranslate and a string (the language) if the setting is autoTranslateLanguage.',
          }),
          defaultLanguage: Schema.optionalKey(
            Schema.String.annotate({ description: 'The default language.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/autotranslate.translateMessage',
    describeRoute({
      tags: ['Auto-Translate'],
      summary: 'Translate Message',
      description:
        'Auto-translates the provided message.\n\nThe caller must have access to the room that contains the message.\nIf the caller is not a room member (or otherwise cannot access it), the endpoint returns `403 Forbidden` and no translation is performed.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.3.0          | Added       |\n|8.5.0          | Added room-access check. |',
      operationId: 'post-api-v1-autotranslate.translateMessage',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        rid: Schema.optionalKey(Schema.String),
                        msg: Schema.optionalKey(Schema.String),
                        ts: Schema.optionalKey(Schema.String),
                        u: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            username: Schema.optionalKey(Schema.String),
                            name: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        translations: Schema.optionalKey(
                          Schema.Struct({ en: Schema.optionalKey(Schema.String) }),
                        ),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    message: {
                      _id: 'Fq7sQNSnDEfzj8qoS',
                      rid: 'GENERAL',
                      msg: 'Isso é um teste',
                      ts: '2019-06-27T15:35:20.753Z',
                      u: { _id: 'pC6Z2N2ijivxdsYSu', username: 'marcos', name: 'marcos' },
                      _updatedAt: '2019-06-27T15:47:01.486Z',
                      mentions: [],
                      channels: [],
                      translations: { en: 'This is a test' },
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              examples: {
                'Invalid Params': {
                  value: {
                    success: false,
                    error: 'Invalid request body. [error-invalid-params]',
                    errorType: 'error-invalid-params',
                  },
                },
                'Message Not Found': { value: { success: false, error: 'Message not found.' } },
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ success: Schema.Literal(false), error: Schema.String }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageId: Schema.String.annotate({ description: "The message's id to be translated." }),
          targetLanguage: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The target language that the message will be translated.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
