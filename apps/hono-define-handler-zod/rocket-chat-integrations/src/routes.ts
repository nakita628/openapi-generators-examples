import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const OffsetParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const CountParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const SortParamsSchema = z.any()
export const XAuthTokenParamsSchema = z.string()
export const XUserIdParamsSchema = z.string()

export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: z.object({ success: z.boolean().exactOptional(), error: z.string().exactOptional() }),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}

export const postApiV1IntegrationsCreateHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    type: z
      .string()
      .meta({
        description:
          'The type of integration to create. The possible values are:\r\n* `webhook-incoming`\r\n* `webhook-outgoing`',
      }),
    username: z.string().meta({ description: 'The username to post this the messages as.' }),
    channel: z
      .string()
      .meta({
        description:
          'The channel, group, or @username. The value can also be `all_public_channels`, `all_private_groups`, or `all_direct_messages`. Comma separated for more than one.',
        examples: ['#general'],
      }),
    scriptEnabled: z.boolean().meta({ description: 'Whether the script should be enabled.' }),
    script: z
      .string()
      .meta({ description: 'The script that is triggered when this integration is triggered.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the integration.' }),
    enabled: z
      .boolean()
      .meta({ description: 'Whether this integration should be enabled or not.' }),
    alias: z
      .string()
      .meta({
        description:
          'The alias which should be applied to messages when this integration is processed.',
      })
      .exactOptional(),
    avatar: z
      .string()
      .meta({
        description:
          'The logo to apply to the messages that this integration sends. For example, http://res.guggy.com/logo_128.png',
      })
      .exactOptional(),
    emoji: z
      .string()
      .meta({
        description:
          'The emoji which should be displayed as the avatar for messages from this integration.',
        examples: [':ghost:'],
      })
      .exactOptional(),
    event: z
      .string()
      .meta({
        description:
          '**Required for outgoing integrations.**\n\nThe type of event can be any of the following: \n* `sendMessage`\n* `fileUploaded`\n* `roomArchived`\n* `roomCreated`\n* `roomJoined`\n* `roomLeft`\n* `userCreated`',
      }),
    urls: z
      .array(z.string())
      .meta({
        description:
          '**Required for outgoing integrations.**\n\nThe urls to call whenever this integration is triggered.',
      }),
    triggerWords: z
      .string()
      .meta({
        description:
          'This is an outgoing integration parameter.\nSpecific words, separated by commas, that should trigger this integration.',
      })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description:
          'This is an outgoing integration parameter.\nIf your integration requires a special token from the server (API key), use this parameter.',
      })
      .exactOptional(),
  }),
  response: z.object({
    integration: z
      .object({
        type: z.string().exactOptional(),
        username: z.string().exactOptional(),
        channel: z.array(z.string()).exactOptional(),
        scriptEnabled: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        scriptEngine: z.string().exactOptional(),
        overrideDestinationChannelEnabled: z.boolean().exactOptional(),
        token: z.string().exactOptional(),
        userId: z.string().exactOptional(),
        _createdAt: z.string().exactOptional(),
        _createdBy: z
          .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
          .exactOptional(),
        _id: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1IntegrationsGetHandler = defineHandler({
  query: z.object({ integrationId: z.string(), createdBy: z.string().exactOptional() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    integration: z
      .object({
        _id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        username: z.string().exactOptional(),
        channel: z.array(z.string()).exactOptional(),
        scriptEnabled: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        event: z.string().exactOptional(),
        urls: z.array(z.string()).exactOptional(),
        scriptEngine: z.string().exactOptional(),
        userId: z.string().exactOptional(),
        _createdAt: z.string().exactOptional(),
        _createdBy: z
          .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
          .exactOptional(),
        _updatedAt: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1IntegrationsHistoryHandler = defineHandler({
  query: z.object({
    id: z.string(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    history: z.array(z.object({})).exactOptional(),
    offset: z.int().exactOptional(),
    items: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1IntegrationsClearHistoryHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    integrationId: z
      .string()
      .meta({
        description: 'The ID of the integration whose history you want to clear.',
        examples: ['nvdQuJQ6tE9HRFBzd'],
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1IntegrationsReplayOutgoingHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    integrationId: z
      .string()
      .meta({
        description: 'The ID of the outgoing integration.',
        examples: ['nvdQuJQ6tE9HRFBzd'],
      }),
    historyId: z
      .string()
      .meta({
        description:
          "The ID of the integration history to replay. Use the <a href='https://developer.rocket.chat/apidocs/get-integration-history' target='_blank'>Get Integration History</a> endpoint to list history entries.",
        examples: ['8G2GfBz3prSampleId'],
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1IntegrationsListHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
    type: z.string().exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    integrations: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          enabled: z.boolean().exactOptional(),
          username: z.string().exactOptional(),
          alias: z.string().exactOptional(),
          avatar: z.string().exactOptional(),
          name: z.string().exactOptional(),
          triggerWords: z.array(z.string()).exactOptional(),
          urls: z.array(z.string()).exactOptional(),
          token: z.string().exactOptional(),
          script: z.string().exactOptional(),
          scriptEnabled: z.boolean().exactOptional(),
          impersonateUser: z.boolean().exactOptional(),
          scriptCompiled: z.string().exactOptional(),
          scriptError: z.string().exactOptional(),
          type: z.string().exactOptional(),
          userId: z.string().exactOptional(),
          channel: z.array(z.object({})).exactOptional(),
          _createdAt: z.string().exactOptional(),
          _createdBy: z
            .object({ username: z.string().exactOptional(), _id: z.string().exactOptional() })
            .exactOptional(),
          _updatedAt: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    offset: z.int().exactOptional(),
    items: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const putApiV1IntegrationsUpdateHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    type: z
      .string()
      .meta({
        description:
          'The type of integration. The possible values are:\r\n* `webhook-outgoing`\r\n* `webhook-incoming`',
      }),
    name: z.string().meta({ description: 'The name of the integration.' }),
    enabled: z
      .boolean()
      .meta({ description: 'Whether this integration should be enabled or not.' }),
    username: z.string().meta({ description: 'The username to post this the messages as.' }),
    scriptEnabled: z.boolean().meta({ description: 'Whether the script should be enabled.' }),
    channel: z
      .string()
      .meta({
        description:
          'The channel, group, or @username. The values can also be `all_public_channels`, `all_private_groups`, or `all_direct_messages`. Comma separated for more than one.',
      }),
    integrationId: z.string().meta({ description: 'The integration ID.' }),
    urls: z
      .array(z.string())
      .meta({ description: 'The urls to call whenever this integration is triggered.' })
      .exactOptional(),
    event: z
      .string()
      .meta({
        description:
          'This field is required only for outgoing integrations. \r\nThe type of event can be any of these: `sendMessage`, `fileUploaded`, `roomArchived`, `roomCreated`, `roomJoined`, `roomLeft`, `userCreated`.',
      })
      .exactOptional(),
    triggerWords: z
      .string()
      .meta({
        description: 'Specific words, separated by commas, which should trigger this integration.',
      })
      .exactOptional(),
    alias: z
      .string()
      .meta({
        description:
          'The alias which should be applied to messages when this integration is processed.',
      })
      .exactOptional(),
    avatar: z
      .string()
      .meta({
        description: 'The logo to apply to the messages that this integration sends.',
        examples: ['http://res.guggy.com/logo_128.png'],
      })
      .exactOptional(),
    emoji: z
      .string()
      .meta({
        description:
          'The emoji which should be displayed as the avatar for messages from this integration.',
        examples: [':ghost:'],
      })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description:
          'If your integration requires a special token from the server (API key), use this parameter.',
      })
      .exactOptional(),
    script: z
      .string()
      .meta({ description: 'Script triggered when this integration is triggered.' })
      .exactOptional(),
    targetChannel: z
      .string()
      .meta({ description: 'The channel where messages will be sent to.' })
      .exactOptional(),
    target_url: z.string().meta({ description: 'The target url to set.' }).exactOptional(),
  }),
  response: z.object({
    integration: z
      .object({
        _id: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        channel: z.array(z.string()).exactOptional(),
        username: z.string().exactOptional(),
        name: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        avatarUrl: z.string().exactOptional(),
        emoji: z.string().exactOptional(),
        scriptEnabled: z.boolean().exactOptional(),
        script: z.string().exactOptional(),
        type: z.string().exactOptional(),
        token: z.string().exactOptional(),
        userId: z.string().exactOptional(),
        _createdAt: z.string().exactOptional(),
        _createdBy: z
          .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
          .exactOptional(),
        _updatedAt: z.string().exactOptional(),
        _updatedBy: z
          .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1IntegrationsRemoveHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    integrationId: z.string().meta({ description: 'The integration ID to remove.' }),
    type: z
      .string()
      .meta({
        description:
          'The type of integration. The possible values are:\r\n* `webhook-outgoing`\r\n* `webhook-incoming`',
      }),
  }),
  response: z.object({
    integration: z
      .object({
        type: z.string().exactOptional(),
        username: z.string().exactOptional(),
        channel: z.boolean().exactOptional(),
        scriptEnabled: z.string().exactOptional(),
        name: z.string().exactOptional(),
        enabled: z.string().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postApiV1OauthAppsCreateHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'Name of the app that you want to create.' }),
    redirectUri: z.string().meta({ description: 'The URL to redirect the OAuth app.' }),
    active: z
      .boolean()
      .meta({
        description:
          'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
      }),
  }),
  response: z.object({
    application: z
      .object({
        name: z.string().exactOptional(),
        redirectUri: z.string().exactOptional(),
        active: z.boolean().exactOptional(),
        clientId: z.string().exactOptional(),
        clientSecret: z.string().exactOptional(),
        _createdAt: z.string().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        _createdBy: z
          .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
          .exactOptional(),
        _id: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1OauthAppsUpdateHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'Name of the app that you want to update.' }),
    redirectUri: z.string().meta({ description: 'The URL to redirect the OAuth app.' }),
    active: z
      .boolean()
      .meta({
        description:
          'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
      }),
    appId: z
      .string()
      .meta({
        description:
          "The app ID. The app ID. This is created when you create an app. You can use the <a href='https://developer.rocket.chat/apidocs/get-list-of-oauth-apps' target='_blank'>Get List of OAuth Apps</a> endpoint to get the app ID.",
      }),
  }),
  response: z.object({
    _id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    redirectUri: z.string().exactOptional(),
    active: z.boolean().exactOptional(),
    clientId: z.string().exactOptional(),
    clientSecret: z.string().exactOptional(),
    _createdAt: z.string().exactOptional(),
    _updatedAt: z.string().exactOptional(),
    _createdBy: z
      .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
      .exactOptional(),
    _updatedBy: z
      .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1OauthAppsListHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    oauthApps: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          name: z.string().exactOptional(),
          active: z.boolean().exactOptional(),
          clientId: z.string().exactOptional(),
          clientSecret: z.string().exactOptional(),
          redirectUri: z.string().exactOptional(),
          _createdAt: z.string().exactOptional(),
          _createdBy: z
            .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
            .exactOptional(),
          _updatedAt: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1OauthAppsGetHandler = defineHandler({
  query: z.object({ clientId: z.string().exactOptional(), _id: z.string().exactOptional() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    oauthApp: z
      .object({
        _id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        active: z.boolean().exactOptional(),
        clientId: z.string().exactOptional(),
        clientSecret: z.string().exactOptional(),
        redirectUri: z.string().exactOptional(),
        _createdAt: z.string().exactOptional(),
        _createdBy: z
          .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
          .exactOptional(),
        _updatedAt: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1OauthAppsDeleteHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    appId: z
      .string()
      .meta({
        description: 'The OAuth app ID that you want to delete.',
        examples: ['F7cWZ6mtSyxbCe3RJ'],
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getHooksIntegrationIdTokenHandler = defineHandler({
  param: z.object({ integrationId: z.string(), token: z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postHooksIntegrationIdTokenHandler = defineHandler({
  param: z.object({ integrationId: z.string(), token: z.string() }),
  json: z.object({ text: z.string().meta({ description: 'The message text to post.' }) }),
  response: z.object({ success: z.boolean().exactOptional() }),
})
