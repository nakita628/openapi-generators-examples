import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AuthorizationErrorResponse } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/v1/integrations.create',
    describeRoute({
      tags: ['Integration'],
      summary: 'Create Integration',
      description:
        "Use this endpoint to create an incoming or outgoing integration. For details, see <a href='https://docs.rocket.chat/docs/integrations' target='_blank'>Integrations</a>.\n\nFrom Rocket.Chat 9.0.0, scripts are stored and run as written, without Babel. Existing scripts keep their transpiled version until they're edited and saved on Rocket.Chat 9.0.0 or later. See <a href='https://docs.rocket.chat/docs/integrations#script-compatibility' target='_blank'>Script compatibility</a> for the script patterns that must be updated.\n\nPermissions required to create incoming integrations:\n* `manage-incoming-integrations`\n* `manage-own-incoming-integrations`\n\nPermissions required to create outgoing integrations:\n* `manage-outgoing-integrations`\n* `manage-own-outgoing-integrations`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Removed `skipTranspile`.       |\n|8.4.0            | Added `skipTranspile` field to opt-out of Babel transpilation |\n|1.1.0            | Separate permissions in incoming and outgoing.       |\n|0.49.0            | Added       |",
      operationId: 'post-api-v1-integrations-create',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    integration: v.partial(
                      v.object({
                        type: v.string(),
                        username: v.string(),
                        channel: v.array(v.string()),
                        scriptEnabled: v.boolean(),
                        name: v.string(),
                        enabled: v.boolean(),
                        scriptEngine: v.string(),
                        overrideDestinationChannelEnabled: v.boolean(),
                        token: v.string(),
                        userId: v.string(),
                        _createdAt: v.string(),
                        _createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
                        _id: v.string(),
                      }),
                    ),
                    success: v.boolean(),
                  }),
                ),
              ),
              examples: {
                'Incoming integration example': {
                  value: {
                    integration: {
                      type: 'webhook-incoming',
                      username: 'test.cat',
                      channel: ['#general'],
                      scriptEnabled: true,
                      name: 'test.cat',
                      enabled: true,
                      scriptEngine: 'isolated-vm',
                      overrideDestinationChannelEnabled: false,
                      token: 'XuHp73MccmCvJ9m3fKdQK6HKW9tjhBcbTKKHCSSLsv7qn4fk',
                      userId: 'CkCPNcvsvCDfmWLqC',
                      _createdAt: '2024-01-10T14:12:07.739Z',
                      _createdBy: { _id: 'CkCPNcvsvCDfmWLqC', username: 'test.cat' },
                      _id: '659ea5b72dd9f928ada3e43e',
                    },
                    success: true,
                  },
                },
                'Outgoing integration example': {
                  value: {
                    integration: {
                      type: 'webhook-outgoing',
                      username: 'test.cat',
                      channel: ['#general'],
                      scriptEnabled: true,
                      name: 'test.cat',
                      enabled: true,
                      event: 'sendMessage',
                      urls: ['https://text2gif.guggy.com/guggify'],
                      scriptEngine: 'isolated-vm',
                      userId: 'CkCPNcvsvCDfmWLqC',
                      _createdAt: '2024-01-10T14:12:52.201Z',
                      _createdBy: { _id: 'CkCPNcvsvCDfmWLqC', username: 'test.cat' },
                      _id: '659ea5e42dd9f928ada3e451',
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
                v.partial(
                  v.object({ success: v.boolean(), error: v.string(), errorType: v.string() }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'type'\n must have required property 'type'\n must match exactly one schema in oneOf [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'username'\n must have required property 'username'\n must match exactly one schema in oneOf [error-invalid-params]",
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
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    validator(
      'json',
      v.object({
        type: v.pipe(
          v.string(),
          v.description(
            'The type of integration to create. The possible values are:\r\n* `webhook-incoming`\r\n* `webhook-outgoing`',
          ),
        ),
        username: v.pipe(v.string(), v.description('The username to post this the messages as.')),
        channel: v.pipe(
          v.string(),
          v.description(
            'The channel, group, or @username. The value can also be `all_public_channels`, `all_private_groups`, or `all_direct_messages`. Comma separated for more than one.',
          ),
          v.metadata({ examples: ['#general'] }),
        ),
        scriptEnabled: v.pipe(v.boolean(), v.description('Whether the script should be enabled.')),
        script: v.optional(
          v.pipe(
            v.string(),
            v.description('The script that is triggered when this integration is triggered.'),
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the integration.')),
        enabled: v.pipe(
          v.boolean(),
          v.description('Whether this integration should be enabled or not.'),
        ),
        alias: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The alias which should be applied to messages when this integration is processed.',
            ),
          ),
        ),
        avatar: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The logo to apply to the messages that this integration sends. For example, http://res.guggy.com/logo_128.png',
            ),
          ),
        ),
        emoji: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The emoji which should be displayed as the avatar for messages from this integration.',
            ),
            v.metadata({ examples: [':ghost:'] }),
          ),
        ),
        event: v.pipe(
          v.string(),
          v.description(
            '**Required for outgoing integrations.**\n\nThe type of event can be any of the following: \n* `sendMessage`\n* `fileUploaded`\n* `roomArchived`\n* `roomCreated`\n* `roomJoined`\n* `roomLeft`\n* `userCreated`',
          ),
        ),
        urls: v.pipe(
          v.array(v.string()),
          v.description(
            '**Required for outgoing integrations.**\n\nThe urls to call whenever this integration is triggered.',
          ),
        ),
        triggerWords: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is an outgoing integration parameter.\nSpecific words, separated by commas, that should trigger this integration.',
            ),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is an outgoing integration parameter.\nIf your integration requires a special token from the server (API key), use this parameter.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/integrations.get',
    describeRoute({
      tags: ['Integration'],
      summary: 'Get Integration',
      description:
        'Get the information of a specific incoming or outgoing integration.\n\nPermissions required:\n* `manage-incoming-integrations`\n* `manage-own-incoming-integrations`\n* `manage-outgoing-integrations`\n* `manage-own-outgoing-integrations`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.4.0            | Added       |',
      operationId: 'get-api-v1-integrations-get',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    integration: v.partial(
                      v.object({
                        _id: v.string(),
                        type: v.string(),
                        username: v.string(),
                        channel: v.array(v.string()),
                        scriptEnabled: v.boolean(),
                        name: v.string(),
                        enabled: v.boolean(),
                        event: v.string(),
                        urls: v.array(v.string()),
                        scriptEngine: v.string(),
                        userId: v.string(),
                        _createdAt: v.string(),
                        _createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
                        _updatedAt: v.string(),
                      }),
                    ),
                    success: v.boolean(),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    integration: {
                      _id: '659ea5e42dd9f928ada3e451',
                      type: 'webhook-outgoing',
                      username: 'test.cat',
                      channel: ['#general'],
                      scriptEnabled: true,
                      name: 'test.cat',
                      enabled: true,
                      event: 'sendMessage',
                      urls: ['https://text2gif.guggy.com/guggify'],
                      scriptEngine: 'isolated-vm',
                      userId: 'CkCPNcvsvCDfmWLqC',
                      _createdAt: '2024-01-10T14:12:52.201Z',
                      _createdBy: { _id: 'CkCPNcvsvCDfmWLqC', username: 'test.cat' },
                      _updatedAt: '2024-01-10T14:12:52.203Z',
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
                v.partial(
                  v.object({ success: v.boolean(), error: v.string(), errorType: v.string() }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'integrationId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: { success: false, error: 'The integration does not exists.' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator('query', v.object({ integrationId: v.string(), createdBy: v.optional(v.string()) })),
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/integrations.history',
    describeRoute({
      tags: ['Integration'],
      summary: 'Get Integration History',
      description:
        'Any of the following permissions is required:\n * `manage-incoming-integrations`\n * `manage-own-incoming-integrations`\n * `manage-outgoing-integrations`\n * `manage-own-outgoing-integrations`\n \n The endpoint returns the integration history based on the user permissions.\n ### Changelog\n |Version      | Description | \n | ---------------- | ------------|\n |9.0.0            | Removed the `fields` and `query` parameters.       |\n |1.1.0            | Separate permissions in incoming and outgoing.       |\n |0.53.0            | Added       |',
      operationId: 'get-api-v1-integrations-history',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    history: v.array(v.object({})),
                    offset: v.pipe(v.number(), v.integer()),
                    items: v.pipe(v.number(), v.integer()),
                    total: v.pipe(v.number(), v.integer()),
                    success: v.boolean(),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: { history: [], offset: 0, items: 0, total: 0, success: true },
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
                v.partial(
                  v.object({ success: v.boolean(), error: v.string(), errorType: v.string() }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'id' [error-invalid-params]",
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
      v.object({
        id: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
      }),
    ),
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/integrations.clearHistory',
    describeRoute({
      tags: ['Integration'],
      summary: 'Clear Integration History',
      description:
        "Clear the history of an outgoing <a href='https://docs.rocket.chat/docs/integrations' target='_blank'>integration</a>. \n\nAny of the following permissions is required:\n  * `manage-outgoing-integrations`\n  * `manage-own-outgoing-integrations` (clears history only for integrations created by the calling user)\n\n### Changelog\n|Version      | Description |\n| ---------------- | ------------|\n|8.7.0            | Added       |",
      operationId: 'post-api-v1-integrations.clearHistory',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ success: v.boolean() }))),
              examples: { 'Success Example': { value: { success: true } } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({ success: v.boolean(), error: v.string(), errorType: v.string() }),
                ),
              ),
              examples: {
                'Invalid Parameter': {
                  value: {
                    success: false,
                    error: "must have required property 'integrationId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Invalid Integration': {
                  value: {
                    success: false,
                    error: 'Invalid integration [error-invalid-integration]',
                    errorType: 'error-invalid-integration',
                  },
                },
                'Not Authorized for this Integration': {
                  value: {
                    success: false,
                    error: 'Unauthorized [not_authorized]',
                    errorType: 'not_authorized',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    validator(
      'json',
      v.object({
        integrationId: v.pipe(
          v.string(),
          v.description('The ID of the integration whose history you want to clear.'),
          v.metadata({ examples: ['nvdQuJQ6tE9HRFBzd'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/integrations.replayOutgoing',
    describeRoute({
      tags: ['Integration'],
      summary: 'Replay Outgoing Integration',
      description:
        "Replay a history entry of an outgoing <a href='https://docs.rocket.chat/docs/integrations' target='_blank'>integration</a>, triggering the integration again with the recorded data. \n\nAny of the following permissions is required:\n  * `manage-outgoing-integrations`\n  * `manage-own-outgoing-integrations` (replays only integrations created by the calling user)\n\n### Changelog\n|Version      | Description |\n| ---------------- | ------------|\n|8.7.0            | Added       |",
      operationId: 'post-api-v1-integrations.replayOutgoing',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ success: v.boolean() }))),
              examples: { Success: { value: { success: true } } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({ success: v.boolean(), error: v.string(), errorType: v.string() }),
                ),
              ),
              examples: {
                'Invalid Parameter': {
                  value: {
                    success: false,
                    errorType: 'error-invalid-params',
                    error: "must have required property 'historyId'",
                  },
                },
                'Invalid Integration': {
                  value: {
                    success: false,
                    error: 'Invalid integration [error-invalid-integration]',
                    errorType: 'error-invalid-integration',
                    details: { method: 'replayOutgoingIntegration' },
                  },
                },
                'Invalid Integration History': {
                  value: {
                    success: false,
                    error: 'Invalid Integration History [error-invalid-integration-history]',
                    errorType: 'error-invalid-integration-history',
                    details: { method: 'replayOutgoingIntegration' },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    validator(
      'json',
      v.object({
        integrationId: v.pipe(
          v.string(),
          v.description('The ID of the outgoing integration.'),
          v.metadata({ examples: ['nvdQuJQ6tE9HRFBzd'] }),
        ),
        historyId: v.pipe(
          v.string(),
          v.description(
            "The ID of the integration history to replay. Use the <a href='https://developer.rocket.chat/apidocs/get-integration-history' target='_blank'>Get Integration History</a> endpoint to list history entries.",
          ),
          v.metadata({ examples: ['8G2GfBz3prSampleId'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/integrations.list',
    describeRoute({
      tags: ['Integration'],
      summary: 'Get List of Integrations',
      description:
        'Any of the following permissions is required:\n* `manage-incoming-integrations`\n* `manage-own-incoming-integrations`\n* `manage-outgoing-integrations`\n* `manage-own-outgoing-integrations`\n\nThe endpoint returns the integrations based on the user permissions.\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0            | Removed the `fields` and `query` parameters.       |\n|7.0.0            | Added `name` and `type` query parameters for filtering.       |\n|1.1.0            | Separate permissions in incoming and outgoing.       |\n|0.49.0            | Added       |',
      operationId: 'get-api-v1-integrations-list',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    integrations: v.array(
                      v.partial(
                        v.object({
                          _id: v.string(),
                          enabled: v.boolean(),
                          username: v.string(),
                          alias: v.string(),
                          avatar: v.string(),
                          name: v.string(),
                          triggerWords: v.array(v.string()),
                          urls: v.array(v.string()),
                          token: v.string(),
                          script: v.string(),
                          scriptEnabled: v.boolean(),
                          impersonateUser: v.boolean(),
                          scriptCompiled: v.string(),
                          scriptError: v.string(),
                          type: v.string(),
                          userId: v.string(),
                          channel: v.array(v.object({})),
                          _createdAt: v.string(),
                          _createdBy: v.partial(
                            v.object({ username: v.string(), _id: v.string() }),
                          ),
                          _updatedAt: v.string(),
                        }),
                      ),
                    ),
                    offset: v.pipe(v.number(), v.integer()),
                    items: v.pipe(v.number(), v.integer()),
                    total: v.pipe(v.number(), v.integer()),
                    success: v.boolean(),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    integrations: [
                      {
                        _id: 'WMQDChpnYTRmFre9h',
                        enabled: true,
                        username: 'rocket.cat',
                        alias: 'Guggy',
                        avatar:
                          'https://image.crisp.im/avatar/website/17651a90-e082-43f6-b308-957cea6e323c/128',
                        name: 'Guggy',
                        triggerWords: ['!guggy', 'guggy', 'gif+'],
                        urls: ['http://text2gif.guggy.com/guggify'],
                        token: 'aobEdbYhXfu5hkeqG',
                        script: '...',
                        scriptEnabled: true,
                        impersonateUser: false,
                        scriptCompiled: '...',
                        scriptError: null,
                        type: 'webhook-outgoing',
                        userId: 'rocket.cat',
                        channel: [],
                        _createdAt: '2017-01-05T17:06:05.660Z',
                        _createdBy: { username: 'graywolf336', _id: 'R4jgcQaQhvvK6K3iY' },
                        _updatedAt: '2017-01-05T17:06:05.660Z',
                      },
                      {
                        _id: '3aazpZ2WzoBP8msi9',
                        type: 'webhook-outgoing',
                        name: 'Testing via REST API',
                        enabled: false,
                        username: 'rocket.cat',
                        urls: ['http://text2gif.guggy.com/guggify'],
                        scriptEnabled: false,
                        userId: 'rocket.cat',
                        channel: [],
                        _createdAt: '2017-01-06T13:23:46.018Z',
                        _createdBy: { username: 'graywolf336', _id: 'R4jgcQaQhvvK6K3iY' },
                        _updatedAt: '2017-01-06T13:23:46.018Z',
                      },
                    ],
                    offset: 0,
                    items: 2,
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
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          name: v.string(),
          type: v.string(),
          sort: v.any(),
        }),
      ),
    ),
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/integrations.update',
    describeRoute({
      tags: ['Integration'],
      summary: 'Update Integration',
      description:
        "Update an existing integration.\n\nFrom Rocket.Chat 9.0.0, scripts are stored and run as written, without Babel. Existing scripts keep their transpiled version until they're edited and saved on Rocket.Chat 9.0.0 or later. See <a href='https://docs.rocket.chat/docs/integrations#script-compatibility' target='_blank'>Script compatibility</a> for the script patterns that must be updated.\n\nPermissions required:\n* `manage-incoming-integrations`\n* `manage-own-incoming-integrations`\n* `manage-outgoing-integrations`\n* `manage-own-outgoing-integrations`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0            | Removed `skipTranspile`.       |\n|8.4.0   | Added `skipTranspile` field to opt-out of Babel transpilation |\n|3.4.0            | Added       |",
      operationId: 'put-api-v1-integrations.update',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    integration: v.partial(
                      v.object({
                        _id: v.string(),
                        enabled: v.boolean(),
                        channel: v.array(v.string()),
                        username: v.string(),
                        name: v.string(),
                        alias: v.string(),
                        avatarUrl: v.string(),
                        emoji: v.string(),
                        scriptEnabled: v.boolean(),
                        script: v.string(),
                        type: v.string(),
                        token: v.string(),
                        userId: v.string(),
                        _createdAt: v.string(),
                        _createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
                        _updatedAt: v.string(),
                        _updatedBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
                      }),
                    ),
                    success: v.boolean(),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    integration: {
                      _id: 'x3tPXa9XXRqW6Xp2M',
                      enabled: false,
                      channel: ['#test'],
                      username: 'rodriq',
                      name: 'Test',
                      alias: 'Jim',
                      avatarUrl: '',
                      emoji: ':ghost:',
                      scriptEnabled: false,
                      script:
                        'console.log("MANNNNN ---------------------------------------------------------")',
                      type: 'webhook-incoming',
                      token: 'XYsrkngRr5PBkWhCqJWk5ZfKzQoxSv4QhxkK5trSgJENwbRL',
                      userId: 'd26x6zSkaPSe5gCyy',
                      _createdAt: '2021-10-22T14:48:46.025Z',
                      _createdBy: { _id: 'd26x6zSkaPSe5gCyy', username: 'rod' },
                      _updatedAt: '2021-10-22T16:08:39.843Z',
                      _updatedBy: { _id: 'd26x6zSkaPSe5gCyy', username: 'rod' },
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
                v.partial(
                  v.object({ success: v.boolean(), error: v.string(), errorType: v.string() }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'type'\n must have required property 'type'\n must match exactly one schema in oneOf [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'integrationId'\n must have required property 'type'\n must match exactly one schema in oneOf [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 3': { value: { success: false, error: 'No integration found.' } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    validator(
      'json',
      v.object({
        type: v.pipe(
          v.string(),
          v.description(
            'The type of integration. The possible values are:\r\n* `webhook-outgoing`\r\n* `webhook-incoming`',
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the integration.')),
        enabled: v.pipe(
          v.boolean(),
          v.description('Whether this integration should be enabled or not.'),
        ),
        username: v.pipe(v.string(), v.description('The username to post this the messages as.')),
        scriptEnabled: v.pipe(v.boolean(), v.description('Whether the script should be enabled.')),
        channel: v.pipe(
          v.string(),
          v.description(
            'The channel, group, or @username. The values can also be `all_public_channels`, `all_private_groups`, or `all_direct_messages`. Comma separated for more than one.',
          ),
        ),
        integrationId: v.pipe(v.string(), v.description('The integration ID.')),
        urls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The urls to call whenever this integration is triggered.'),
          ),
        ),
        event: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This field is required only for outgoing integrations. \r\nThe type of event can be any of these: `sendMessage`, `fileUploaded`, `roomArchived`, `roomCreated`, `roomJoined`, `roomLeft`, `userCreated`.',
            ),
          ),
        ),
        triggerWords: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specific words, separated by commas, which should trigger this integration.',
            ),
          ),
        ),
        alias: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The alias which should be applied to messages when this integration is processed.',
            ),
          ),
        ),
        avatar: v.optional(
          v.pipe(
            v.string(),
            v.description('The logo to apply to the messages that this integration sends.'),
            v.metadata({ examples: ['http://res.guggy.com/logo_128.png'] }),
          ),
        ),
        emoji: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The emoji which should be displayed as the avatar for messages from this integration.',
            ),
            v.metadata({ examples: [':ghost:'] }),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If your integration requires a special token from the server (API key), use this parameter.',
            ),
          ),
        ),
        script: v.optional(
          v.pipe(v.string(), v.description('Script triggered when this integration is triggered.')),
        ),
        targetChannel: v.optional(
          v.pipe(v.string(), v.description('The channel where messages will be sent to.')),
        ),
        target_url: v.optional(v.pipe(v.string(), v.description('The target url to set.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/integrations.remove',
    describeRoute({
      tags: ['Integration'],
      summary: 'Remove Integration',
      description:
        'Remove an integration from the workspace.\n\nAny of the following permissions is required:\n* `manage-incoming-integrations`\n* `manage-own-incoming-integrations`\n* `manage-outgoing-integrations`\n* `manage-own-outgoing-integrations`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.1.0            | Separate permissions in incoming and outgoing.       |\n|0.49.0            | Added       |',
      operationId: 'post-api-v1-integrations.remove',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    integration: v.partial(
                      v.object({
                        type: v.string(),
                        username: v.string(),
                        channel: v.boolean(),
                        scriptEnabled: v.string(),
                        name: v.string(),
                        enabled: v.string(),
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Incoming integration example': {
                  value: {
                    integration: {
                      type: 'webhook-incoming',
                      username: 'rocket.cat',
                      channel: false,
                      scriptEnabled: 'sendMessage',
                      name: 'sendMessage',
                      enabled: 'sendMessage',
                    },
                  },
                },
                'Outgoing integration example': {
                  value: {
                    integration: {
                      _id: 'oNLthAt9RwMw39N2B',
                      type: 'webhook-outgoing',
                      name: 'Testing via REST API',
                      enabled: false,
                      username: 'rocket.cat',
                      urls: ['http://text2gif.guggy.com/guggify'],
                      scriptEnabled: false,
                      userId: 'rocket.cat',
                      channel: [],
                      _createdAt: '2017-01-06T13:42:14.143Z',
                      _createdBy: { username: 'graywolf336', _id: 'R4jgcQaQhvvK6K3iY' },
                      _updatedAt: '2017-01-06T13:42:14.144Z',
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
                v.partial(
                  v.object({ success: v.boolean(), error: v.string(), errorType: v.string() }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'type'\n must have required property 'type'\n must have required property 'type'\n must match exactly one schema in oneOf [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error:
                      "must have required property 'integrationId'\n must have required property 'target_url'\n must have required property 'integrationId'\n must match exactly one schema in oneOf [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 3': { value: { success: false, error: 'No integration found.' } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    validator(
      'json',
      v.object({
        integrationId: v.pipe(v.string(), v.description('The integration ID to remove.')),
        type: v.pipe(
          v.string(),
          v.description(
            'The type of integration. The possible values are:\r\n* `webhook-outgoing`\r\n* `webhook-incoming`',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/oauth-apps.create',
    describeRoute({
      tags: ['OAuth Apps'],
      summary: 'Create OAuth App',
      description:
        "Create an app to log in to third-party applications. For details, you can refer to the <a href='https://docs.rocket.chat/docs/third-party-login' target='_blank'> Third-party login user guide</a>. Permission required: `manage-oauth-apps`'",
      operationId: 'post-api-v1-oauth-apps.create',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    application: v.partial(
                      v.object({
                        name: v.string(),
                        redirectUri: v.string(),
                        active: v.boolean(),
                        clientId: v.string(),
                        clientSecret: v.string(),
                        _createdAt: v.string(),
                        _updatedAt: v.string(),
                        _createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
                        _id: v.string(),
                      }),
                    ),
                    success: v.boolean(),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    application: {
                      name: 'test-oauth-app',
                      redirectUri: 'https://testuri.com',
                      active: true,
                      clientId: 'bN9D5TjY8Cv8GqWfE',
                      clientSecret: 'l3HAl0lSr2VaTYZVED6EabyhNzovS8Je2JYmbjNT-V1',
                      _createdAt: '2024-01-17T13:30:41.521Z',
                      _updatedAt: '2024-01-17T13:30:41.521Z',
                      _createdBy: { _id: 'JFTcMhEAFbNPfnp49', username: 'math.bar' },
                      _id: '65a7d68142a7e12453052d56',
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
                v.partial(
                  v.object({ success: v.boolean(), error: v.string(), errorType: v.string() }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'name' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: "must have required property 'active' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 3': {
                  value: {
                    success: false,
                    error: "must have required property 'redirectUri' [error-invalid-params]",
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
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    validator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('Name of the app that you want to create.')),
        redirectUri: v.pipe(v.string(), v.description('The URL to redirect the OAuth app.')),
        active: v.pipe(
          v.boolean(),
          v.description(
            'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/oauth-apps.update',
    describeRoute({
      tags: ['OAuth Apps'],
      summary: 'Update OAuth App',
      description: 'Update an existing app. Permission required: `manage-oauth-apps`',
      operationId: 'post-api-v1-oauth-apps.update',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    _id: v.string(),
                    name: v.string(),
                    redirectUri: v.string(),
                    active: v.boolean(),
                    clientId: v.string(),
                    clientSecret: v.string(),
                    _createdAt: v.string(),
                    _updatedAt: v.string(),
                    _createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
                    _updatedBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
                    success: v.boolean(),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    _id: '65a7d77142a7e12453052d59',
                    name: 'test-oauth-app2',
                    redirectUri: 'https://testuri2.com',
                    active: false,
                    clientId: 'fxHAgLRjP3RswMe67',
                    clientSecret: 'QwIAYE1_8M02p-Js8SHZyTPg7HpJm-1ZtbjuSp8bXpP',
                    _createdAt: '2024-01-17T13:34:41.445Z',
                    _updatedAt: '2024-01-17T13:37:16.966Z',
                    _createdBy: { _id: 'JFTcMhEAFbNPfnp49', username: 'math.bar' },
                    _updatedBy: { _id: 'JFTcMhEAFbNPfnp49', username: 'math.bar' },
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
                v.partial(
                  v.object({ success: v.boolean(), error: v.string(), errorType: v.string() }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'name' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: "must have required property 'active' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 3': {
                  value: {
                    success: false,
                    error: "must have required property 'redirectUri' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 4': {
                  value: {
                    success: false,
                    error: "must have required property 'appId' [error-invalid-params]",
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
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    validator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('Name of the app that you want to update.')),
        redirectUri: v.pipe(v.string(), v.description('The URL to redirect the OAuth app.')),
        active: v.pipe(
          v.boolean(),
          v.description(
            'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
          ),
        ),
        appId: v.pipe(
          v.string(),
          v.description(
            "The app ID. The app ID. This is created when you create an app. You can use the <a href='https://developer.rocket.chat/apidocs/get-list-of-oauth-apps' target='_blank'>Get List of OAuth Apps</a> endpoint to get the app ID.",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/oauth-apps.list',
    describeRoute({
      tags: ['OAuth Apps'],
      summary: 'Get List of OAuth Apps',
      description:
        'Use this endpoint to get the list of apps. Permission required: `manage-oauth-apps`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.4.0            | Added       |',
      operationId: 'get-api-v1-oauth-apps.list',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    oauthApps: v.array(
                      v.partial(
                        v.object({
                          _id: v.string(),
                          name: v.string(),
                          active: v.boolean(),
                          clientId: v.string(),
                          clientSecret: v.string(),
                          redirectUri: v.string(),
                          _createdAt: v.string(),
                          _createdBy: v.partial(
                            v.object({ _id: v.string(), username: v.string() }),
                          ),
                          _updatedAt: v.string(),
                        }),
                      ),
                    ),
                    success: v.boolean(),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    oauthApps: [
                      {
                        _id: 'zapier',
                        name: 'Zapier',
                        active: true,
                        clientId: 'zapier',
                        clientSecret: 'RTK6TlndaCIolhQhZ7_KHIGOKj41RnlaOq_o-7JKwLr',
                        redirectUri:
                          'https://zapier.com/dashboard/auth/oauth/return/RocketChatDevAPI/',
                        _createdAt: '2019-10-17T22:55:32.787Z',
                        _createdBy: { _id: 'system', username: 'system' },
                        _updatedAt: '2019-10-17T22:55:32.787Z',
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
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/oauth-apps.get',
    describeRoute({
      tags: ['OAuth Apps'],
      summary: 'Get OAuth App',
      description:
        'Retrieves an OAuth app by ID or client ID.\n\nPermission required: `manage-oauth-apps`. The endpoint can be accessed even without this permission, but sensitive information (such as client secrets) will be filtered out.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.4.0            | Added       |',
      operationId: 'get-api-v1-oauth-apps.get',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    oauthApp: v.partial(
                      v.object({
                        _id: v.string(),
                        name: v.string(),
                        active: v.boolean(),
                        clientId: v.string(),
                        clientSecret: v.string(),
                        redirectUri: v.string(),
                        _createdAt: v.string(),
                        _createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
                        _updatedAt: v.string(),
                      }),
                    ),
                    success: v.boolean(),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    oauthApp: {
                      _id: 'zapier',
                      name: 'Zapier',
                      active: true,
                      clientId: 'zapier',
                      clientSecret: 'RTK6TlndaCIolhQhZ7_KHIGOKj41RnlaOq_o-7JKwLr',
                      redirectUri:
                        'https://zapier.com/dashboard/auth/oauth/return/RocketChatDevAPI/',
                      _createdAt: '2019-10-17T22:55:32.787Z',
                      _createdBy: { _id: 'system', username: 'system' },
                      _updatedAt: '2019-10-17T22:55:32.787Z',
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
                v.partial(
                  v.object({ success: v.boolean(), error: v.string(), errorType: v.string() }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error:
                      "must have required property '_id'\n must have required property 'clientId'\n must have required property 'appId'\n must match exactly one schema in oneOf [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': { value: { success: false, error: 'OAuth app not found.' } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator('query', v.partial(v.object({ clientId: v.string(), _id: v.string() }))),
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/oauth-apps.delete',
    describeRoute({
      tags: ['OAuth Apps'],
      summary: 'Delete OAuth App',
      description: 'Permission required: `manage-oauth-apps`',
      operationId: 'post-api-v1-oauth-apps.delete',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ success: v.boolean() }))),
              examples: { Success: { value: { success: true } } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({ success: v.boolean(), error: v.string(), errorType: v.string() }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'appId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: 'Application not found [error-application-not-found]',
                    errorType: 'error-application-not-found',
                    details: { method: 'deleteOAuthApp' },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    validator(
      'json',
      v.object({
        appId: v.pipe(
          v.string(),
          v.description('The OAuth app ID that you want to delete.'),
          v.metadata({ examples: ['F7cWZ6mtSyxbCe3RJ'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
