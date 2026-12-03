import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .post(
    '/api/v1/integrations.create',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/integrations.get',
    sValidator(
      'query',
      z.object({ integrationId: z.string(), createdBy: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/integrations.history',
    sValidator(
      'query',
      z.object({
        id: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/integrations.clearHistory',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        integrationId: z
          .string()
          .meta({
            description: 'The ID of the integration whose history you want to clear.',
            examples: ['nvdQuJQ6tE9HRFBzd'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/integrations.replayOutgoing',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/integrations.list',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/integrations.update',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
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
            description:
              'Specific words, separated by commas, which should trigger this integration.',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/integrations.remove',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        integrationId: z.string().meta({ description: 'The integration ID to remove.' }),
        type: z
          .string()
          .meta({
            description:
              'The type of integration. The possible values are:\r\n* `webhook-outgoing`\r\n* `webhook-incoming`',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/oauth-apps.create',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Name of the app that you want to create.' }),
        redirectUri: z.string().meta({ description: 'The URL to redirect the OAuth app.' }),
        active: z
          .boolean()
          .meta({
            description:
              'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/oauth-apps.update',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/oauth-apps.list',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/oauth-apps.get',
    sValidator(
      'query',
      z.object({ clientId: z.string().exactOptional(), _id: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/oauth-apps.delete',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        appId: z
          .string()
          .meta({
            description: 'The OAuth app ID that you want to delete.',
            examples: ['F7cWZ6mtSyxbCe3RJ'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
