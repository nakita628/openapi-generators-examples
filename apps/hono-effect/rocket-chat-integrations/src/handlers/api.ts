import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const apiHandler = new Hono()
  .post(
    '/api/v1/integrations.create',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/integrations.get',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationId: Schema.String,
          createdBy: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/integrations.history',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/integrations.clearHistory',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationId: Schema.String.annotate({
            description: 'The ID of the integration whose history you want to clear.',
            jsonSchemaExamples: ['nvdQuJQ6tE9HRFBzd'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/integrations.replayOutgoing',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/integrations.list',
    sValidator(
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
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/integrations.update',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/integrations.remove',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationId: Schema.String.annotate({ description: 'The integration ID to remove.' }),
          type: Schema.String.annotate({
            description:
              'The type of integration. The possible values are:\r\n* `webhook-outgoing`\r\n* `webhook-incoming`',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/oauth-apps.create',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Name of the app that you want to create.' }),
          redirectUri: Schema.String.annotate({
            description: 'The URL to redirect the OAuth app.',
          }),
          active: Schema.Boolean.annotate({
            description:
              'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/oauth-apps.update',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Name of the app that you want to update.' }),
          redirectUri: Schema.String.annotate({
            description: 'The URL to redirect the OAuth app.',
          }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/oauth-apps.list',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/oauth-apps.get',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.optionalKey(Schema.String),
          _id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/oauth-apps.delete',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.annotate({
            description: 'The OAuth app ID that you want to delete.',
            jsonSchemaExamples: ['F7cWZ6mtSyxbCe3RJ'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
