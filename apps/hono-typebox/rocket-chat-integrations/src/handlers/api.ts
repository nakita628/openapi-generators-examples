import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiHandler = new Hono()
  .post(
    '/api/v1/integrations.create',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        type: Type.String({
          description:
            'The type of integration to create. The possible values are:\r\n* `webhook-incoming`\r\n* `webhook-outgoing`',
        }),
        username: Type.String({ description: 'The username to post this the messages as.' }),
        channel: Type.String({
          description:
            'The channel, group, or @username. The value can also be `all_public_channels`, `all_private_groups`, or `all_direct_messages`. Comma separated for more than one.',
          examples: ['#general'],
        }),
        scriptEnabled: Type.Boolean({ description: 'Whether the script should be enabled.' }),
        script: Type.Optional(
          Type.String({
            description: 'The script that is triggered when this integration is triggered.',
          }),
        ),
        name: Type.String({ description: 'The name of the integration.' }),
        enabled: Type.Boolean({
          description: 'Whether this integration should be enabled or not.',
        }),
        alias: Type.Optional(
          Type.String({
            description:
              'The alias which should be applied to messages when this integration is processed.',
          }),
        ),
        avatar: Type.Optional(
          Type.String({
            description:
              'The logo to apply to the messages that this integration sends. For example, http://res.guggy.com/logo_128.png',
          }),
        ),
        emoji: Type.Optional(
          Type.String({
            description:
              'The emoji which should be displayed as the avatar for messages from this integration.',
            examples: [':ghost:'],
          }),
        ),
        event: Type.String({
          description:
            '**Required for outgoing integrations.**\n\nThe type of event can be any of the following: \n* `sendMessage`\n* `fileUploaded`\n* `roomArchived`\n* `roomCreated`\n* `roomJoined`\n* `roomLeft`\n* `userCreated`',
        }),
        urls: Type.Array(Type.String(), {
          description:
            '**Required for outgoing integrations.**\n\nThe urls to call whenever this integration is triggered.',
        }),
        triggerWords: Type.Optional(
          Type.String({
            description:
              'This is an outgoing integration parameter.\nSpecific words, separated by commas, that should trigger this integration.',
          }),
        ),
        token: Type.Optional(
          Type.String({
            description:
              'This is an outgoing integration parameter.\nIf your integration requires a special token from the server (API key), use this parameter.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/integrations.get',
    tbValidator(
      'query',
      Type.Object({ integrationId: Type.String(), createdBy: Type.Optional(Type.String()) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/integrations.history',
    tbValidator(
      'query',
      Type.Object({
        id: Type.String(),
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
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/integrations.clearHistory',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        integrationId: Type.String({
          description: 'The ID of the integration whose history you want to clear.',
          examples: ['nvdQuJQ6tE9HRFBzd'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/integrations.replayOutgoing',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        integrationId: Type.String({
          description: 'The ID of the outgoing integration.',
          examples: ['nvdQuJQ6tE9HRFBzd'],
        }),
        historyId: Type.String({
          description:
            "The ID of the integration history to replay. Use the <a href='https://developer.rocket.chat/apidocs/get-integration-history' target='_blank'>Get Integration History</a> endpoint to list history entries.",
          examples: ['8G2GfBz3prSampleId'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/integrations.list',
    tbValidator(
      'query',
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
        name: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/integrations.update',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        type: Type.String({
          description:
            'The type of integration. The possible values are:\r\n* `webhook-outgoing`\r\n* `webhook-incoming`',
        }),
        name: Type.String({ description: 'The name of the integration.' }),
        enabled: Type.Boolean({
          description: 'Whether this integration should be enabled or not.',
        }),
        username: Type.String({ description: 'The username to post this the messages as.' }),
        scriptEnabled: Type.Boolean({ description: 'Whether the script should be enabled.' }),
        channel: Type.String({
          description:
            'The channel, group, or @username. The values can also be `all_public_channels`, `all_private_groups`, or `all_direct_messages`. Comma separated for more than one.',
        }),
        integrationId: Type.String({ description: 'The integration ID.' }),
        urls: Type.Optional(
          Type.Array(Type.String(), {
            description: 'The urls to call whenever this integration is triggered.',
          }),
        ),
        event: Type.Optional(
          Type.String({
            description:
              'This field is required only for outgoing integrations. \r\nThe type of event can be any of these: `sendMessage`, `fileUploaded`, `roomArchived`, `roomCreated`, `roomJoined`, `roomLeft`, `userCreated`.',
          }),
        ),
        triggerWords: Type.Optional(
          Type.String({
            description:
              'Specific words, separated by commas, which should trigger this integration.',
          }),
        ),
        alias: Type.Optional(
          Type.String({
            description:
              'The alias which should be applied to messages when this integration is processed.',
          }),
        ),
        avatar: Type.Optional(
          Type.String({
            description: 'The logo to apply to the messages that this integration sends.',
            examples: ['http://res.guggy.com/logo_128.png'],
          }),
        ),
        emoji: Type.Optional(
          Type.String({
            description:
              'The emoji which should be displayed as the avatar for messages from this integration.',
            examples: [':ghost:'],
          }),
        ),
        token: Type.Optional(
          Type.String({
            description:
              'If your integration requires a special token from the server (API key), use this parameter.',
          }),
        ),
        script: Type.Optional(
          Type.String({ description: 'Script triggered when this integration is triggered.' }),
        ),
        targetChannel: Type.Optional(
          Type.String({ description: 'The channel where messages will be sent to.' }),
        ),
        target_url: Type.Optional(Type.String({ description: 'The target url to set.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/integrations.remove',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        integrationId: Type.String({ description: 'The integration ID to remove.' }),
        type: Type.String({
          description:
            'The type of integration. The possible values are:\r\n* `webhook-outgoing`\r\n* `webhook-incoming`',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/oauth-apps.create',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'Name of the app that you want to create.' }),
        redirectUri: Type.String({ description: 'The URL to redirect the OAuth app.' }),
        active: Type.Boolean({
          description:
            'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/oauth-apps.update',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'Name of the app that you want to update.' }),
        redirectUri: Type.String({ description: 'The URL to redirect the OAuth app.' }),
        active: Type.Boolean({
          description:
            'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
        }),
        appId: Type.String({
          description:
            "The app ID. The app ID. This is created when you create an app. You can use the <a href='https://developer.rocket.chat/apidocs/get-list-of-oauth-apps' target='_blank'>Get List of OAuth Apps</a> endpoint to get the app ID.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/oauth-apps.list',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/oauth-apps.get',
    tbValidator(
      'query',
      Type.Object({ clientId: Type.Optional(Type.String()), _id: Type.Optional(Type.String()) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/oauth-apps.delete',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        appId: Type.String({
          description: 'The OAuth app ID that you want to delete.',
          examples: ['F7cWZ6mtSyxbCe3RJ'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
