import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const OffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const CountParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const SortParamsSchema = Schema.Unknown
export const XAuthTokenParamsSchema = Schema.String
export const XUserIdParamsSchema = Schema.String

export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: Schema.Struct({
        success: Schema.optionalKey(Schema.Boolean),
        error: Schema.optionalKey(Schema.String),
      }),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}

export const postApiV1IntegrationsCreateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.String.annotate({
        description:
          'The type of integration to create. The possible values are:\r\n* `webhook-incoming`\r\n* `webhook-outgoing`',
      }),
      username: Schema.String.annotate({
        description: 'The username to post this the messages as.',
      }),
      channel: Schema.String.annotate({
        description:
          'The channel, group, or @username. The value can also be `all_public_channels`, `all_private_groups`, or `all_direct_messages`. Comma separated for more than one.',
        jsonSchemaExamples: ['#general'],
      }),
      scriptEnabled: Schema.Boolean.annotate({
        description: 'Whether the script should be enabled.',
      }),
      script: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The script that is triggered when this integration is triggered.',
        }),
      ),
      name: Schema.String.annotate({ description: 'The name of the integration.' }),
      enabled: Schema.Boolean.annotate({
        description: 'Whether this integration should be enabled or not.',
      }),
      alias: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The alias which should be applied to messages when this integration is processed.',
        }),
      ),
      avatar: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The logo to apply to the messages that this integration sends. For example, http://res.guggy.com/logo_128.png',
        }),
      ),
      emoji: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The emoji which should be displayed as the avatar for messages from this integration.',
          jsonSchemaExamples: [':ghost:'],
        }),
      ),
      event: Schema.String.annotate({
        description:
          '**Required for outgoing integrations.**\n\nThe type of event can be any of the following: \n* `sendMessage`\n* `fileUploaded`\n* `roomArchived`\n* `roomCreated`\n* `roomJoined`\n* `roomLeft`\n* `userCreated`',
      }),
      urls: Schema.Array(Schema.String).annotate({
        description:
          '**Required for outgoing integrations.**\n\nThe urls to call whenever this integration is triggered.',
      }),
      triggerWords: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'This is an outgoing integration parameter.\nSpecific words, separated by commas, that should trigger this integration.',
        }),
      ),
      token: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'This is an outgoing integration parameter.\nIf your integration requires a special token from the server (API key), use this parameter.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      integration: Schema.optionalKey(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          channel: Schema.optionalKey(Schema.Array(Schema.String)),
          scriptEnabled: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          scriptEngine: Schema.optionalKey(Schema.String),
          overrideDestinationChannelEnabled: Schema.optionalKey(Schema.Boolean),
          token: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
          _createdAt: Schema.optionalKey(Schema.String),
          _createdBy: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          _id: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1IntegrationsGetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ integrationId: Schema.String, createdBy: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      integration: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          channel: Schema.optionalKey(Schema.Array(Schema.String)),
          scriptEnabled: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          event: Schema.optionalKey(Schema.String),
          urls: Schema.optionalKey(Schema.Array(Schema.String)),
          scriptEngine: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
          _createdAt: Schema.optionalKey(Schema.String),
          _createdBy: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1IntegrationsHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      history: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      items: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1IntegrationsClearHistoryHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      integrationId: Schema.String.annotate({
        description: 'The ID of the integration whose history you want to clear.',
        jsonSchemaExamples: ['nvdQuJQ6tE9HRFBzd'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1IntegrationsReplayOutgoingHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      integrationId: Schema.String.annotate({
        description: 'The ID of the outgoing integration.',
        jsonSchemaExamples: ['nvdQuJQ6tE9HRFBzd'],
      }),
      historyId: Schema.String.annotate({
        description:
          "The ID of the integration history to replay. Use the <a href='https://developer.rocket.chat/apidocs/get-integration-history' target='_blank'>Get Integration History</a> endpoint to list history entries.",
        jsonSchemaExamples: ['8G2GfBz3prSampleId'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1IntegrationsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
      name: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      integrations: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            enabled: Schema.optionalKey(Schema.Boolean),
            username: Schema.optionalKey(Schema.String),
            alias: Schema.optionalKey(Schema.String),
            avatar: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            triggerWords: Schema.optionalKey(Schema.Array(Schema.String)),
            urls: Schema.optionalKey(Schema.Array(Schema.String)),
            token: Schema.optionalKey(Schema.String),
            script: Schema.optionalKey(Schema.String),
            scriptEnabled: Schema.optionalKey(Schema.Boolean),
            impersonateUser: Schema.optionalKey(Schema.Boolean),
            scriptCompiled: Schema.optionalKey(Schema.String),
            scriptError: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
            userId: Schema.optionalKey(Schema.String),
            channel: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            _createdAt: Schema.optionalKey(Schema.String),
            _createdBy: Schema.optionalKey(
              Schema.Struct({
                username: Schema.optionalKey(Schema.String),
                _id: Schema.optionalKey(Schema.String),
              }),
            ),
            _updatedAt: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      items: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const putApiV1IntegrationsUpdateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.String.annotate({
        description:
          'The type of integration. The possible values are:\r\n* `webhook-outgoing`\r\n* `webhook-incoming`',
      }),
      name: Schema.String.annotate({ description: 'The name of the integration.' }),
      enabled: Schema.Boolean.annotate({
        description: 'Whether this integration should be enabled or not.',
      }),
      username: Schema.String.annotate({
        description: 'The username to post this the messages as.',
      }),
      scriptEnabled: Schema.Boolean.annotate({
        description: 'Whether the script should be enabled.',
      }),
      channel: Schema.String.annotate({
        description:
          'The channel, group, or @username. The values can also be `all_public_channels`, `all_private_groups`, or `all_direct_messages`. Comma separated for more than one.',
      }),
      integrationId: Schema.String.annotate({ description: 'The integration ID.' }),
      urls: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The urls to call whenever this integration is triggered.',
        }),
      ),
      event: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'This field is required only for outgoing integrations. \r\nThe type of event can be any of these: `sendMessage`, `fileUploaded`, `roomArchived`, `roomCreated`, `roomJoined`, `roomLeft`, `userCreated`.',
        }),
      ),
      triggerWords: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Specific words, separated by commas, which should trigger this integration.',
        }),
      ),
      alias: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The alias which should be applied to messages when this integration is processed.',
        }),
      ),
      avatar: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The logo to apply to the messages that this integration sends.',
          jsonSchemaExamples: ['http://res.guggy.com/logo_128.png'],
        }),
      ),
      emoji: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The emoji which should be displayed as the avatar for messages from this integration.',
          jsonSchemaExamples: [':ghost:'],
        }),
      ),
      token: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If your integration requires a special token from the server (API key), use this parameter.',
        }),
      ),
      script: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Script triggered when this integration is triggered.',
        }),
      ),
      targetChannel: Schema.optionalKey(
        Schema.String.annotate({ description: 'The channel where messages will be sent to.' }),
      ),
      target_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The target url to set.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      integration: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          channel: Schema.optionalKey(Schema.Array(Schema.String)),
          username: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          alias: Schema.optionalKey(Schema.String),
          avatarUrl: Schema.optionalKey(Schema.String),
          emoji: Schema.optionalKey(Schema.String),
          scriptEnabled: Schema.optionalKey(Schema.Boolean),
          script: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          token: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
          _createdAt: Schema.optionalKey(Schema.String),
          _createdBy: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          _updatedAt: Schema.optionalKey(Schema.String),
          _updatedBy: Schema.optionalKey(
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
})

export const postApiV1IntegrationsRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      integrationId: Schema.String.annotate({ description: 'The integration ID to remove.' }),
      type: Schema.String.annotate({
        description:
          'The type of integration. The possible values are:\r\n* `webhook-outgoing`\r\n* `webhook-incoming`',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      integration: Schema.optionalKey(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          channel: Schema.optionalKey(Schema.Boolean),
          scriptEnabled: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
})

export const postApiV1OauthAppsCreateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'Name of the app that you want to create.' }),
      redirectUri: Schema.String.annotate({ description: 'The URL to redirect the OAuth app.' }),
      active: Schema.Boolean.annotate({
        description:
          'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      application: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          redirectUri: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.Boolean),
          clientId: Schema.optionalKey(Schema.String),
          clientSecret: Schema.optionalKey(Schema.String),
          _createdAt: Schema.optionalKey(Schema.String),
          _updatedAt: Schema.optionalKey(Schema.String),
          _createdBy: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          _id: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1OauthAppsUpdateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'Name of the app that you want to update.' }),
      redirectUri: Schema.String.annotate({ description: 'The URL to redirect the OAuth app.' }),
      active: Schema.Boolean.annotate({
        description:
          'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
      }),
      appId: Schema.String.annotate({
        description:
          "The app ID. The app ID. This is created when you create an app. You can use the <a href='https://developer.rocket.chat/apidocs/get-list-of-oauth-apps' target='_blank'>Get List of OAuth Apps</a> endpoint to get the app ID.",
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      redirectUri: Schema.optionalKey(Schema.String),
      active: Schema.optionalKey(Schema.Boolean),
      clientId: Schema.optionalKey(Schema.String),
      clientSecret: Schema.optionalKey(Schema.String),
      _createdAt: Schema.optionalKey(Schema.String),
      _updatedAt: Schema.optionalKey(Schema.String),
      _createdBy: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
      _updatedBy: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1OauthAppsListHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      oauthApps: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            active: Schema.optionalKey(Schema.Boolean),
            clientId: Schema.optionalKey(Schema.String),
            clientSecret: Schema.optionalKey(Schema.String),
            redirectUri: Schema.optionalKey(Schema.String),
            _createdAt: Schema.optionalKey(Schema.String),
            _createdBy: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
              }),
            ),
            _updatedAt: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1OauthAppsGetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clientId: Schema.optionalKey(Schema.String),
      _id: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      oauthApp: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.Boolean),
          clientId: Schema.optionalKey(Schema.String),
          clientSecret: Schema.optionalKey(Schema.String),
          redirectUri: Schema.optionalKey(Schema.String),
          _createdAt: Schema.optionalKey(Schema.String),
          _createdBy: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1OauthAppsDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.annotate({
        description: 'The OAuth app ID that you want to delete.',
        jsonSchemaExamples: ['F7cWZ6mtSyxbCe3RJ'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getHooksIntegrationIdTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ integrationId: Schema.String, token: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postHooksIntegrationIdTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ integrationId: Schema.String, token: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ text: Schema.String.annotate({ description: 'The message text to post.' }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})
