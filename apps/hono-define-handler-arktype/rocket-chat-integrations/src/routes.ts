import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const OffsetParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const CountParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const SortParamsSchema = type('unknown')
export const XAuthTokenParamsSchema = type('string')
export const XUserIdParamsSchema = type('string')

export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: type({ 'success?': 'boolean', 'error?': 'string' }),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}

export const postApiV1IntegrationsCreateHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      type: type('string').describe(
        'The type of integration to create. The possible values are:\r\n* `webhook-incoming`\r\n* `webhook-outgoing`',
      ),
      username: type('string').describe('The username to post this the messages as.'),
      channel: type('string').describe(
        'The channel, group, or @username. The value can also be `all_public_channels`, `all_private_groups`, or `all_direct_messages`. Comma separated for more than one.',
      ),
      scriptEnabled: type('boolean').describe('Whether the script should be enabled.'),
      'script?': type('string').describe(
        'The script that is triggered when this integration is triggered.',
      ),
      name: type('string').describe('The name of the integration.'),
      enabled: type('boolean').describe('Whether this integration should be enabled or not.'),
      'alias?': type('string').describe(
        'The alias which should be applied to messages when this integration is processed.',
      ),
      'avatar?': type('string').describe(
        'The logo to apply to the messages that this integration sends. For example, http://res.guggy.com/logo_128.png',
      ),
      'emoji?': type('string').describe(
        'The emoji which should be displayed as the avatar for messages from this integration.',
      ),
      event: type('string').describe(
        '**Required for outgoing integrations.**\n\nThe type of event can be any of the following: \n* `sendMessage`\n* `fileUploaded`\n* `roomArchived`\n* `roomCreated`\n* `roomJoined`\n* `roomLeft`\n* `userCreated`',
      ),
      urls: type('string[]').describe(
        '**Required for outgoing integrations.**\n\nThe urls to call whenever this integration is triggered.',
      ),
      'triggerWords?': type('string').describe(
        'This is an outgoing integration parameter.\nSpecific words, separated by commas, that should trigger this integration.',
      ),
      'token?': type('string').describe(
        'This is an outgoing integration parameter.\nIf your integration requires a special token from the server (API key), use this parameter.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'integration?': type({
        'type?': 'string',
        'username?': 'string',
        'channel?': 'string[]',
        'scriptEnabled?': 'boolean',
        'name?': 'string',
        'enabled?': 'boolean',
        'scriptEngine?': 'string',
        'overrideDestinationChannelEnabled?': 'boolean',
        'token?': 'string',
        'userId?': 'string',
        '_createdAt?': 'string',
        '_createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
        '_id?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1IntegrationsGetHandler = defineHandler({
  query: { '~standard': type({ integrationId: 'string', 'createdBy?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'integration?': type({
        '_id?': 'string',
        'type?': 'string',
        'username?': 'string',
        'channel?': 'string[]',
        'scriptEnabled?': 'boolean',
        'name?': 'string',
        'enabled?': 'boolean',
        'event?': 'string',
        'urls?': 'string[]',
        'scriptEngine?': 'string',
        'userId?': 'string',
        '_createdAt?': 'string',
        '_createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1IntegrationsHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      id: 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'history?': type(type({})).array(),
      'offset?': 'number.integer',
      'items?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1IntegrationsClearHistoryHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      integrationId: type('string').describe(
        'The ID of the integration whose history you want to clear.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1IntegrationsReplayOutgoingHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      integrationId: type('string').describe('The ID of the outgoing integration.'),
      historyId: type('string').describe(
        "The ID of the integration history to replay. Use the <a href='https://developer.rocket.chat/apidocs/get-integration-history' target='_blank'>Get Integration History</a> endpoint to list history entries.",
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1IntegrationsListHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': 'string',
      'type?': 'string',
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'integrations?': type(
        type({
          '_id?': 'string',
          'enabled?': 'boolean',
          'username?': 'string',
          'alias?': 'string',
          'avatar?': 'string',
          'name?': 'string',
          'triggerWords?': 'string[]',
          'urls?': 'string[]',
          'token?': 'string',
          'script?': 'string',
          'scriptEnabled?': 'boolean',
          'impersonateUser?': 'boolean',
          'scriptCompiled?': 'string',
          'scriptError?': 'string',
          'type?': 'string',
          'userId?': 'string',
          'channel?': type(type({})).array(),
          '_createdAt?': 'string',
          '_createdBy?': type({ 'username?': 'string', '_id?': 'string' }),
          '_updatedAt?': 'string',
        }),
      ).array(),
      'offset?': 'number.integer',
      'items?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const putApiV1IntegrationsUpdateHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      type: type('string').describe(
        'The type of integration. The possible values are:\r\n* `webhook-outgoing`\r\n* `webhook-incoming`',
      ),
      name: type('string').describe('The name of the integration.'),
      enabled: type('boolean').describe('Whether this integration should be enabled or not.'),
      username: type('string').describe('The username to post this the messages as.'),
      scriptEnabled: type('boolean').describe('Whether the script should be enabled.'),
      channel: type('string').describe(
        'The channel, group, or @username. The values can also be `all_public_channels`, `all_private_groups`, or `all_direct_messages`. Comma separated for more than one.',
      ),
      integrationId: type('string').describe('The integration ID.'),
      'urls?': type('string[]').describe(
        'The urls to call whenever this integration is triggered.',
      ),
      'event?': type('string').describe(
        'This field is required only for outgoing integrations. \r\nThe type of event can be any of these: `sendMessage`, `fileUploaded`, `roomArchived`, `roomCreated`, `roomJoined`, `roomLeft`, `userCreated`.',
      ),
      'triggerWords?': type('string').describe(
        'Specific words, separated by commas, which should trigger this integration.',
      ),
      'alias?': type('string').describe(
        'The alias which should be applied to messages when this integration is processed.',
      ),
      'avatar?': type('string').describe(
        'The logo to apply to the messages that this integration sends.',
      ),
      'emoji?': type('string').describe(
        'The emoji which should be displayed as the avatar for messages from this integration.',
      ),
      'token?': type('string').describe(
        'If your integration requires a special token from the server (API key), use this parameter.',
      ),
      'script?': type('string').describe('Script triggered when this integration is triggered.'),
      'targetChannel?': type('string').describe('The channel where messages will be sent to.'),
      'target_url?': type('string').describe('The target url to set.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'integration?': type({
        '_id?': 'string',
        'enabled?': 'boolean',
        'channel?': 'string[]',
        'username?': 'string',
        'name?': 'string',
        'alias?': 'string',
        'avatarUrl?': 'string',
        'emoji?': 'string',
        'scriptEnabled?': 'boolean',
        'script?': 'string',
        'type?': 'string',
        'token?': 'string',
        'userId?': 'string',
        '_createdAt?': 'string',
        '_createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
        '_updatedAt?': 'string',
        '_updatedBy?': type({ '_id?': 'string', 'username?': 'string' }),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1IntegrationsRemoveHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      integrationId: type('string').describe('The integration ID to remove.'),
      type: type('string').describe(
        'The type of integration. The possible values are:\r\n* `webhook-outgoing`\r\n* `webhook-incoming`',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'integration?': type({
        'type?': 'string',
        'username?': 'string',
        'channel?': 'boolean',
        'scriptEnabled?': 'string',
        'name?': 'string',
        'enabled?': 'string',
      }),
    })['~standard'],
  },
})

export const postApiV1OauthAppsCreateHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('Name of the app that you want to create.'),
      redirectUri: type('string').describe('The URL to redirect the OAuth app.'),
      active: type('boolean').describe(
        'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'application?': type({
        'name?': 'string',
        'redirectUri?': 'string',
        'active?': 'boolean',
        'clientId?': 'string',
        'clientSecret?': 'string',
        '_createdAt?': 'string',
        '_updatedAt?': 'string',
        '_createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
        '_id?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1OauthAppsUpdateHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('Name of the app that you want to update.'),
      redirectUri: type('string').describe('The URL to redirect the OAuth app.'),
      active: type('boolean').describe(
        'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
      ),
      appId: type('string').describe(
        "The app ID. The app ID. This is created when you create an app. You can use the <a href='https://developer.rocket.chat/apidocs/get-list-of-oauth-apps' target='_blank'>Get List of OAuth Apps</a> endpoint to get the app ID.",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      '_id?': 'string',
      'name?': 'string',
      'redirectUri?': 'string',
      'active?': 'boolean',
      'clientId?': 'string',
      'clientSecret?': 'string',
      '_createdAt?': 'string',
      '_updatedAt?': 'string',
      '_createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
      '_updatedBy?': type({ '_id?': 'string', 'username?': 'string' }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1OauthAppsListHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'oauthApps?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'active?': 'boolean',
          'clientId?': 'string',
          'clientSecret?': 'string',
          'redirectUri?': 'string',
          '_createdAt?': 'string',
          '_createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
          '_updatedAt?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1OauthAppsGetHandler = defineHandler({
  query: { '~standard': type({ 'clientId?': 'string', '_id?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'oauthApp?': type({
        '_id?': 'string',
        'name?': 'string',
        'active?': 'boolean',
        'clientId?': 'string',
        'clientSecret?': 'string',
        'redirectUri?': 'string',
        '_createdAt?': 'string',
        '_createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1OauthAppsDeleteHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      appId: type('string').describe('The OAuth app ID that you want to delete.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getHooksIntegrationIdTokenHandler = defineHandler({
  param: { '~standard': type({ integrationId: 'string', token: 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postHooksIntegrationIdTokenHandler = defineHandler({
  param: { '~standard': type({ integrationId: 'string', token: 'string' })['~standard'] },
  json: {
    '~standard': type({ text: type('string').describe('The message text to post.') })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})
