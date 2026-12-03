import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const OffsetParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const CountParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const SortParamsSchema = v.any()
export const XAuthTokenParamsSchema = v.string()
export const XUserIdParamsSchema = v.string()

export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: v.partial(v.object({ success: v.boolean(), error: v.string() })),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}

export const postApiV1IntegrationsCreateHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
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
  response: v.partial(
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
})

export const getApiV1IntegrationsGetHandler = defineHandler({
  query: v.object({ integrationId: v.string(), createdBy: v.optional(v.string()) }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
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
})

export const getApiV1IntegrationsHistoryHandler = defineHandler({
  query: v.object({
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
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      history: v.array(v.object({})),
      offset: v.pipe(v.number(), v.integer()),
      items: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1IntegrationsClearHistoryHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    integrationId: v.pipe(
      v.string(),
      v.description('The ID of the integration whose history you want to clear.'),
      v.metadata({ examples: ['nvdQuJQ6tE9HRFBzd'] }),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1IntegrationsReplayOutgoingHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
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
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1IntegrationsListHandler = defineHandler({
  query: v.partial(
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
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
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
            _createdBy: v.partial(v.object({ username: v.string(), _id: v.string() })),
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
})

export const putApiV1IntegrationsUpdateHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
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
  response: v.partial(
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
})

export const postApiV1IntegrationsRemoveHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    integrationId: v.pipe(v.string(), v.description('The integration ID to remove.')),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of integration. The possible values are:\r\n* `webhook-outgoing`\r\n* `webhook-incoming`',
      ),
    ),
  }),
  response: v.partial(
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
})

export const postApiV1OauthAppsCreateHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    name: v.pipe(v.string(), v.description('Name of the app that you want to create.')),
    redirectUri: v.pipe(v.string(), v.description('The URL to redirect the OAuth app.')),
    active: v.pipe(
      v.boolean(),
      v.description(
        'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
      ),
    ),
  }),
  response: v.partial(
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
})

export const postApiV1OauthAppsUpdateHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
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
  response: v.partial(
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
})

export const getApiV1OauthAppsListHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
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
            _createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
            _updatedAt: v.string(),
          }),
        ),
      ),
      success: v.boolean(),
    }),
  ),
})

export const getApiV1OauthAppsGetHandler = defineHandler({
  query: v.partial(v.object({ clientId: v.string(), _id: v.string() })),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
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
})

export const postApiV1OauthAppsDeleteHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    appId: v.pipe(
      v.string(),
      v.description('The OAuth app ID that you want to delete.'),
      v.metadata({ examples: ['F7cWZ6mtSyxbCe3RJ'] }),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getHooksIntegrationIdTokenHandler = defineHandler({
  param: v.object({ integrationId: v.string(), token: v.string() }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postHooksIntegrationIdTokenHandler = defineHandler({
  param: v.object({ integrationId: v.string(), token: v.string() }),
  json: v.object({ text: v.pipe(v.string(), v.description('The message text to post.')) }),
  response: v.partial(v.object({ success: v.boolean() })),
})
