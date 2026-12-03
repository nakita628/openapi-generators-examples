import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  postApiV1IntegrationsCreateHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1IntegrationsCreateBody: t.Object({
    type: t.String({
      description:
        'The type of integration to create. The possible values are:\r\n* `webhook-incoming`\r\n* `webhook-outgoing`',
    }),
    username: t.String({ description: 'The username to post this the messages as.' }),
    channel: t.String({
      example: '#general',
      description:
        'The channel, group, or @username. The value can also be `all_public_channels`, `all_private_groups`, or `all_direct_messages`. Comma separated for more than one.',
    }),
    scriptEnabled: t.Boolean({ description: 'Whether the script should be enabled.' }),
    script: t.Optional(
      t.String({ description: 'The script that is triggered when this integration is triggered.' }),
    ),
    name: t.String({ description: 'The name of the integration.' }),
    enabled: t.Boolean({ description: 'Whether this integration should be enabled or not.' }),
    alias: t.Optional(
      t.String({
        description:
          'The alias which should be applied to messages when this integration is processed.',
      }),
    ),
    avatar: t.Optional(
      t.String({
        description:
          'The logo to apply to the messages that this integration sends. For example, http://res.guggy.com/logo_128.png',
      }),
    ),
    emoji: t.Optional(
      t.String({
        example: ':ghost:',
        description:
          'The emoji which should be displayed as the avatar for messages from this integration.',
      }),
    ),
    event: t.String({
      description:
        '**Required for outgoing integrations.**\n\nThe type of event can be any of the following: \n* `sendMessage`\n* `fileUploaded`\n* `roomArchived`\n* `roomCreated`\n* `roomJoined`\n* `roomLeft`\n* `userCreated`',
    }),
    urls: t.Array(t.String(), {
      description:
        '**Required for outgoing integrations.**\n\nThe urls to call whenever this integration is triggered.',
    }),
    triggerWords: t.Optional(
      t.String({
        description:
          'This is an outgoing integration parameter.\nSpecific words, separated by commas, that should trigger this integration.',
      }),
    ),
    token: t.Optional(
      t.String({
        description:
          'This is an outgoing integration parameter.\nIf your integration requires a special token from the server (API key), use this parameter.',
      }),
    ),
  }),
  postApiV1IntegrationsCreateResponse200: t.Object({
    integration: t.Optional(
      t.Object({
        type: t.Optional(t.String()),
        username: t.Optional(t.String()),
        channel: t.Optional(t.Array(t.String())),
        scriptEnabled: t.Optional(t.Boolean()),
        name: t.Optional(t.String()),
        enabled: t.Optional(t.Boolean()),
        scriptEngine: t.Optional(t.String()),
        overrideDestinationChannelEnabled: t.Optional(t.Boolean()),
        token: t.Optional(t.String()),
        userId: t.Optional(t.String()),
        _createdAt: t.Optional(t.String()),
        _createdBy: t.Optional(
          t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
        ),
        _id: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1IntegrationsCreateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1IntegrationsCreateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1IntegrationsGetQuery: t.Object({
    integrationId: t.String(),
    createdBy: t.Optional(t.String()),
  }),
  getApiV1IntegrationsGetHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1IntegrationsGetResponse200: t.Object({
    integration: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        type: t.Optional(t.String()),
        username: t.Optional(t.String()),
        channel: t.Optional(t.Array(t.String())),
        scriptEnabled: t.Optional(t.Boolean()),
        name: t.Optional(t.String()),
        enabled: t.Optional(t.Boolean()),
        event: t.Optional(t.String()),
        urls: t.Optional(t.Array(t.String())),
        scriptEngine: t.Optional(t.String()),
        userId: t.Optional(t.String()),
        _createdAt: t.Optional(t.String()),
        _createdBy: t.Optional(
          t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
        ),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1IntegrationsGetResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1IntegrationsGetResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1IntegrationsHistoryQuery: t.Object({
    id: t.String(),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1IntegrationsHistoryHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1IntegrationsHistoryResponse200: t.Object({
    history: t.Optional(t.Array(t.Object({}))),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    items: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1IntegrationsHistoryResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1IntegrationsHistoryResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1IntegrationsClearHistoryHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1IntegrationsClearHistoryBody: t.Object({
    integrationId: t.String({
      example: 'nvdQuJQ6tE9HRFBzd',
      description: 'The ID of the integration whose history you want to clear.',
    }),
  }),
  postApiV1IntegrationsClearHistoryResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1IntegrationsClearHistoryResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1IntegrationsClearHistoryResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1IntegrationsReplayOutgoingHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1IntegrationsReplayOutgoingBody: t.Object({
    integrationId: t.String({
      example: 'nvdQuJQ6tE9HRFBzd',
      description: 'The ID of the outgoing integration.',
    }),
    historyId: t.String({
      example: '8G2GfBz3prSampleId',
      description:
        "The ID of the integration history to replay. Use the <a href='https://developer.rocket.chat/apidocs/get-integration-history' target='_blank'>Get Integration History</a> endpoint to list history entries.",
    }),
  }),
  postApiV1IntegrationsReplayOutgoingResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1IntegrationsReplayOutgoingResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1IntegrationsReplayOutgoingResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1IntegrationsListQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
    type: t.Optional(t.String()),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1IntegrationsListHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1IntegrationsListResponse200: t.Object({
    integrations: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          enabled: t.Optional(t.Boolean()),
          username: t.Optional(t.String()),
          alias: t.Optional(t.String()),
          avatar: t.Optional(t.String()),
          name: t.Optional(t.String()),
          triggerWords: t.Optional(t.Array(t.String())),
          urls: t.Optional(t.Array(t.String())),
          token: t.Optional(t.String()),
          script: t.Optional(t.String()),
          scriptEnabled: t.Optional(t.Boolean()),
          impersonateUser: t.Optional(t.Boolean()),
          scriptCompiled: t.Optional(t.String()),
          scriptError: t.Optional(t.String()),
          type: t.Optional(t.String()),
          userId: t.Optional(t.String()),
          channel: t.Optional(t.Array(t.Object({}))),
          _createdAt: t.Optional(t.String()),
          _createdBy: t.Optional(
            t.Object({ username: t.Optional(t.String()), _id: t.Optional(t.String()) }),
          ),
          _updatedAt: t.Optional(t.String()),
        }),
      ),
    ),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    items: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1IntegrationsListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  putApiV1IntegrationsUpdateHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  putApiV1IntegrationsUpdateBody: t.Object({
    type: t.String({
      description:
        'The type of integration. The possible values are:\r\n* `webhook-outgoing`\r\n* `webhook-incoming`',
    }),
    name: t.String({ description: 'The name of the integration.' }),
    enabled: t.Boolean({ description: 'Whether this integration should be enabled or not.' }),
    username: t.String({ description: 'The username to post this the messages as.' }),
    scriptEnabled: t.Boolean({ description: 'Whether the script should be enabled.' }),
    channel: t.String({
      description:
        'The channel, group, or @username. The values can also be `all_public_channels`, `all_private_groups`, or `all_direct_messages`. Comma separated for more than one.',
    }),
    integrationId: t.String({ description: 'The integration ID.' }),
    urls: t.Optional(
      t.Array(t.String(), {
        description: 'The urls to call whenever this integration is triggered.',
      }),
    ),
    event: t.Optional(
      t.String({
        description:
          'This field is required only for outgoing integrations. \r\nThe type of event can be any of these: `sendMessage`, `fileUploaded`, `roomArchived`, `roomCreated`, `roomJoined`, `roomLeft`, `userCreated`.',
      }),
    ),
    triggerWords: t.Optional(
      t.String({
        description: 'Specific words, separated by commas, which should trigger this integration.',
      }),
    ),
    alias: t.Optional(
      t.String({
        description:
          'The alias which should be applied to messages when this integration is processed.',
      }),
    ),
    avatar: t.Optional(
      t.String({
        example: 'http://res.guggy.com/logo_128.png',
        description: 'The logo to apply to the messages that this integration sends.',
      }),
    ),
    emoji: t.Optional(
      t.String({
        example: ':ghost:',
        description:
          'The emoji which should be displayed as the avatar for messages from this integration.',
      }),
    ),
    token: t.Optional(
      t.String({
        description:
          'If your integration requires a special token from the server (API key), use this parameter.',
      }),
    ),
    script: t.Optional(
      t.String({ description: 'Script triggered when this integration is triggered.' }),
    ),
    targetChannel: t.Optional(
      t.String({ description: 'The channel where messages will be sent to.' }),
    ),
    target_url: t.Optional(t.String({ description: 'The target url to set.' })),
  }),
  putApiV1IntegrationsUpdateResponse200: t.Object({
    integration: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        enabled: t.Optional(t.Boolean()),
        channel: t.Optional(t.Array(t.String())),
        username: t.Optional(t.String()),
        name: t.Optional(t.String()),
        alias: t.Optional(t.String()),
        avatarUrl: t.Optional(t.String()),
        emoji: t.Optional(t.String()),
        scriptEnabled: t.Optional(t.Boolean()),
        script: t.Optional(t.String()),
        type: t.Optional(t.String()),
        token: t.Optional(t.String()),
        userId: t.Optional(t.String()),
        _createdAt: t.Optional(t.String()),
        _createdBy: t.Optional(
          t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
        ),
        _updatedAt: t.Optional(t.String()),
        _updatedBy: t.Optional(
          t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
        ),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  putApiV1IntegrationsUpdateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  putApiV1IntegrationsUpdateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1IntegrationsRemoveHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1IntegrationsRemoveBody: t.Object({
    integrationId: t.String({ description: 'The integration ID to remove.' }),
    type: t.String({
      description:
        'The type of integration. The possible values are:\r\n* `webhook-outgoing`\r\n* `webhook-incoming`',
    }),
  }),
  postApiV1IntegrationsRemoveResponse200: t.Object({
    integration: t.Optional(
      t.Object({
        type: t.Optional(t.String()),
        username: t.Optional(t.String()),
        channel: t.Optional(t.Boolean()),
        scriptEnabled: t.Optional(t.String()),
        name: t.Optional(t.String()),
        enabled: t.Optional(t.String()),
      }),
    ),
  }),
  postApiV1IntegrationsRemoveResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1IntegrationsRemoveResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1OauthAppsCreateHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1OauthAppsCreateBody: t.Object({
    name: t.String({ description: 'Name of the app that you want to create.' }),
    redirectUri: t.String({ description: 'The URL to redirect the OAuth app.' }),
    active: t.Boolean({
      description:
        'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
    }),
  }),
  postApiV1OauthAppsCreateResponse200: t.Object({
    application: t.Optional(
      t.Object({
        name: t.Optional(t.String()),
        redirectUri: t.Optional(t.String()),
        active: t.Optional(t.Boolean()),
        clientId: t.Optional(t.String()),
        clientSecret: t.Optional(t.String()),
        _createdAt: t.Optional(t.String()),
        _updatedAt: t.Optional(t.String()),
        _createdBy: t.Optional(
          t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
        ),
        _id: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1OauthAppsCreateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1OauthAppsCreateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1OauthAppsUpdateHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1OauthAppsUpdateBody: t.Object({
    name: t.String({ description: 'Name of the app that you want to update.' }),
    redirectUri: t.String({ description: 'The URL to redirect the OAuth app.' }),
    active: t.Boolean({
      description:
        'Whether the app will be active or not. Enter a boolean value, `true` or `false`.',
    }),
    appId: t.String({
      description:
        "The app ID. The app ID. This is created when you create an app. You can use the <a href='https://developer.rocket.chat/apidocs/get-list-of-oauth-apps' target='_blank'>Get List of OAuth Apps</a> endpoint to get the app ID.",
    }),
  }),
  postApiV1OauthAppsUpdateResponse200: t.Object({
    _id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    redirectUri: t.Optional(t.String()),
    active: t.Optional(t.Boolean()),
    clientId: t.Optional(t.String()),
    clientSecret: t.Optional(t.String()),
    _createdAt: t.Optional(t.String()),
    _updatedAt: t.Optional(t.String()),
    _createdBy: t.Optional(
      t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
    ),
    _updatedBy: t.Optional(
      t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1OauthAppsUpdateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1OauthAppsUpdateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1OauthAppsListHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1OauthAppsListResponse200: t.Object({
    oauthApps: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          active: t.Optional(t.Boolean()),
          clientId: t.Optional(t.String()),
          clientSecret: t.Optional(t.String()),
          redirectUri: t.Optional(t.String()),
          _createdAt: t.Optional(t.String()),
          _createdBy: t.Optional(
            t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
          ),
          _updatedAt: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1OauthAppsListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1OauthAppsGetQuery: t.Object({
    clientId: t.Optional(t.String()),
    _id: t.Optional(t.String()),
  }),
  getApiV1OauthAppsGetHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1OauthAppsGetResponse200: t.Object({
    oauthApp: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        active: t.Optional(t.Boolean()),
        clientId: t.Optional(t.String()),
        clientSecret: t.Optional(t.String()),
        redirectUri: t.Optional(t.String()),
        _createdAt: t.Optional(t.String()),
        _createdBy: t.Optional(
          t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
        ),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1OauthAppsGetResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1OauthAppsGetResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1OauthAppsDeleteHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1OauthAppsDeleteBody: t.Object({
    appId: t.String({
      example: 'F7cWZ6mtSyxbCe3RJ',
      description: 'The OAuth app ID that you want to delete.',
    }),
  }),
  postApiV1OauthAppsDeleteResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1OauthAppsDeleteResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1OauthAppsDeleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
