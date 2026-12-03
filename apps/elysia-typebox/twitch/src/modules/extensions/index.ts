import { Elysia, t } from 'elysia'
import {
  CreateExtensionSecretResponseSchema,
  ExtensionSchema,
  ExtensionConfigurationSegmentSchema,
  ExtensionIconUrlsSchema,
  ExtensionLiveChannelSchema,
  ExtensionSecretSchema,
  ExtensionTransactionSchema,
  GetExtensionConfigurationSegmentResponseSchema,
  GetExtensionLiveChannelsResponseSchema,
  GetExtensionSecretsResponseSchema,
  GetExtensionTransactionsResponseSchema,
  GetExtensionsResponseSchema,
  GetReleasedExtensionsResponseSchema,
  SendExtensionChatMessageBodySchema,
  SendExtensionPubSubMessageBodySchema,
  SetExtensionConfigurationSegmentBodySchema,
  SetExtensionRequiredConfigurationBodySchema,
} from '../../components/schemas'
import { ExtensionsModel } from './model'

export const extensions = new Elysia()
  .model({
    CreateExtensionSecretResponse: CreateExtensionSecretResponseSchema,
    Extension: ExtensionSchema,
    ExtensionConfigurationSegment: ExtensionConfigurationSegmentSchema,
    ExtensionIconUrls: ExtensionIconUrlsSchema,
    ExtensionLiveChannel: ExtensionLiveChannelSchema,
    ExtensionSecret: ExtensionSecretSchema,
    ExtensionTransaction: ExtensionTransactionSchema,
    GetExtensionConfigurationSegmentResponse: GetExtensionConfigurationSegmentResponseSchema,
    GetExtensionLiveChannelsResponse: GetExtensionLiveChannelsResponseSchema,
    GetExtensionSecretsResponse: GetExtensionSecretsResponseSchema,
    GetExtensionTransactionsResponse: GetExtensionTransactionsResponseSchema,
    GetExtensionsResponse: GetExtensionsResponseSchema,
    GetReleasedExtensionsResponse: GetReleasedExtensionsResponseSchema,
    SendExtensionChatMessageBody: SendExtensionChatMessageBodySchema,
    SendExtensionPubSubMessageBody: SendExtensionPubSubMessageBodySchema,
    SetExtensionConfigurationSegmentBody: SetExtensionConfigurationSegmentBodySchema,
    SetExtensionRequiredConfigurationBody: SetExtensionRequiredConfigurationBodySchema,
  })
  .get('/extensions/transactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExtensionsModel.getExtensionTransactionsQuery,
    response: {
      200: 'GetExtensionTransactionsResponse',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Bits'],
      summary: 'Gets an extension’s list of transactions.',
      description:
        'Gets an extension’s list of transactions. A transaction records the exchange of a currency (for example, Bits) for a digital product.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      operationId: 'get-extension-transactions',
      security: [{ twitch_auth: [] }],
    },
  })
  .get('/extensions/configurations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExtensionsModel.getExtensionConfigurationSegmentQuery,
    response: {
      200: 'GetExtensionConfigurationSegmentResponse',
      400: t.Void(),
      401: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Extensions'],
      summary: 'Gets the specified configuration segment from the specified extension.',
      description:
        'Gets the specified configuration segment from the specified extension.\n\n**Rate Limits**: You may retrieve each segment a maximum of 20 times per minute.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). The `role` field must be set to _external_.',
      operationId: 'get-extension-configuration-segment',
      security: [{ twitch_auth: [] }],
    },
  })
  .put('/extensions/configurations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetExtensionConfigurationSegmentBody',
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Extensions'],
      summary: 'Updates a configuration segment.',
      description:
        'Updates a configuration segment. The segment is limited to 5 KB. Extensions that are active on a channel do not receive the updated configuration.\n\n**Rate Limits**: You may update the configuration a maximum of 20 times per minute.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). The `role` field must be set to _external_.',
      operationId: 'set-extension-configuration-segment',
      security: [{ twitch_auth: [] }],
    },
  })
  .put('/extensions/required_configuration', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ExtensionsModel.setExtensionRequiredConfigurationQuery,
    body: 'SetExtensionRequiredConfigurationBody',
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Extensions'],
      summary: 'Updates the extension’s required_configuration string.',
      description:
        'Updates the extension’s required\\_configuration string. Use this endpoint if your extension requires the broadcaster to configure the extension before activating it (to require configuration, you must select **Custom/My Own Service** in Extension [Capabilities](https://dev.twitch.tv/docs/extensions/life-cycle/#capabilities)). For more information, see [Required Configurations](https://dev.twitch.tv/docs/extensions/building#required-configurations) and [Setting Required Configuration](https://dev.twitch.tv/docs/extensions/building#setting-required-configuration-with-the-configuration-service-optional).\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an EBS. For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). Set the `role` field to _external_ and the `user_id` field to the ID of the user that owns the extension.',
      operationId: 'set-extension-required-configuration',
      security: [{ twitch_auth: [] }],
    },
  })
  .post('/extensions/pubsub', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendExtensionPubSubMessageBody',
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Extensions'],
      summary: 'Sends a message to one or more viewers.',
      description:
        'Sends a message to one or more viewers. You can send messages to a specific channel or to all channels where your extension is active. This endpoint uses the same mechanism as the [send](https://dev.twitch.tv/docs/extensions/reference#send) JavaScript helper function used to send messages.\n\n**Rate Limits**: You may send a maximum of 100 messages per minute per combination of extension client ID and broadcaster ID.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)) along with the `channel_id` and `pubsub_perms` fields. The `role` field must be set to _external_.\n\nTo send the message to a specific channel, set the `channel_id` field in the JWT to the channel’s ID and set the `pubsub_perms.send` array to _broadcast_.\n\n```\n{\n  "exp": 1503343947,\n  "user_id": "27419011",\n  "role": "external",\n  "channel_id": "27419011",\n  "pubsub_perms": {\n    "send":[\n      "broadcast"\n    ]\n  }\n}\n\n```\n\nTo send the message to all channels on which your extension is active, set the `channel_id` field to _all_ and set the `pubsub_perms.send` array to _global_.\n\n```\n{\n  "exp": 1503343947,\n  "user_id": "27419011",\n  "role": "external",\n  "channel_id": "all",\n  "pubsub_perms": {\n    "send":[\n      "global"\n    ]\n  }\n}\n\n```',
      operationId: 'send-extension-pubsub-message',
      security: [{ twitch_auth: [] }],
    },
  })
  .get('/extensions/live', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExtensionsModel.getExtensionLiveChannelsQuery,
    response: {
      200: 'GetExtensionLiveChannelsResponse',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Extensions'],
      summary:
        'Gets a list of broadcasters that are streaming live and have installed or activated the extension.',
      description:
        'Gets a list of broadcasters that are streaming live and have installed or activated the extension.\n\nIt may take a few minutes for the list to include or remove broadcasters that have recently gone live or stopped broadcasting.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'get-extension-live-channels',
      security: [{ twitch_auth: [] }],
    },
  })
  .get('/extensions/jwt/secrets', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetExtensionSecretsResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Extensions'],
      summary: 'Gets an extension’s list of shared secrets.',
      description:
        'Gets an extension’s list of shared secrets.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). The `role` field must be set to _external_.',
      operationId: 'get-extension-secrets',
      security: [{ twitch_auth: [] }],
    },
  })
  .post('/extensions/jwt/secrets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExtensionsModel.createExtensionSecretQuery,
    response: { 200: 'CreateExtensionSecretResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Extensions'],
      summary: 'Creates a shared secret used to sign and verify JWT tokens.',
      description:
        'Creates a shared secret used to sign and verify JWT tokens. Creating a new secret removes the current secrets from service. Use this function only when you are ready to use the new secret it returns.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). The `role` field must be set to _external_.',
      operationId: 'create-extension-secret',
      security: [{ twitch_auth: [] }],
    },
  })
  .post('/extensions/chat', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ExtensionsModel.sendExtensionChatMessageQuery,
    body: 'SendExtensionChatMessageBody',
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Extensions'],
      summary: 'Sends a message to the specified broadcaster’s chat room.',
      description:
        'Sends a message to the specified broadcaster’s chat room. The extension’s name is used as the username for the message in the chat room. To send a chat message, your extension must enable **Chat Capabilities** (under your extension’s **Capabilities** tab).\n\n**Rate Limits**: You may send a maximum of 12 messages per minute per channel.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role` and `user_id` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). The `role` field must be set to _external_.',
      operationId: 'send-extension-chat-message',
      security: [{ twitch_auth: [] }],
    },
  })
  .get('/extensions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExtensionsModel.getExtensionsQuery,
    response: { 200: 'GetExtensionsResponse', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Extensions'],
      summary: 'Gets information about an extension.',
      description:
        'Gets information about an extension.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role` field (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)), and the `role` field must be set to _external_.',
      operationId: 'get-extensions',
      security: [{ twitch_auth: [] }],
    },
  })
  .get('/extensions/released', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExtensionsModel.getReleasedExtensionsQuery,
    response: { 200: 'GetReleasedExtensionsResponse', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Extensions'],
      summary: 'Gets information about a released extension.',
      description:
        'Gets information about a released extension. Returns the extension if its `state` is Released.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'get-released-extensions',
      security: [{ twitch_auth: [] }],
    },
  })
