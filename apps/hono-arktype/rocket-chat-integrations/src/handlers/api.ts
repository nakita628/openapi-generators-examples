import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .post(
    '/api/v1/integrations.create',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/integrations.get',
    sValidator('query', type({ integrationId: 'string', 'createdBy?': 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/integrations.history',
    sValidator(
      'query',
      type({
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
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/integrations.clearHistory',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        integrationId: type('string').describe(
          'The ID of the integration whose history you want to clear.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/integrations.replayOutgoing',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        integrationId: type('string').describe('The ID of the outgoing integration.'),
        historyId: type('string').describe(
          "The ID of the integration history to replay. Use the <a href='https://developer.rocket.chat/apidocs/get-integration-history' target='_blank'>Get Integration History</a> endpoint to list history entries.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/integrations.list',
    sValidator(
      'query',
      type({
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
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/integrations.update',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/integrations.remove',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        integrationId: type('string').describe('The integration ID to remove.'),
        type: type('string').describe(
          'The type of integration. The possible values are:\r\n* `webhook-outgoing`\r\n* `webhook-incoming`',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/oauth-apps.create',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of the app that you want to create.'),
        redirectUri: type('string').describe('The URL to redirect the OAuth app.'),
        active: type('boolean').describe(
          'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/oauth-apps.update',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of the app that you want to update.'),
        redirectUri: type('string').describe('The URL to redirect the OAuth app.'),
        active: type('boolean').describe(
          'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
        ),
        appId: type('string').describe(
          "The app ID. The app ID. This is created when you create an app. You can use the <a href='https://developer.rocket.chat/apidocs/get-list-of-oauth-apps' target='_blank'>Get List of OAuth Apps</a> endpoint to get the app ID.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/oauth-apps.list',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/oauth-apps.get',
    sValidator('query', type({ 'clientId?': 'string', '_id?': 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/oauth-apps.delete',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({ appId: type('string').describe('The OAuth app ID that you want to delete.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
