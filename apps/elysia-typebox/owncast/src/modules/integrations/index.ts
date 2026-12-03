import { Elysia, t } from 'elysia'
import {
  ActionMessageSchema,
  AdminConfigValueSchema,
  BaseAPIResponseSchema,
  ChatClientSchema,
  ChatClientsSchema,
  ChatMessagesSchema,
  ErrorSchema,
  EventSchema,
  FederatedActionSchema,
  GeoDetailsSchema,
  MessageEventSchema,
  MessageVisibilityUpdateSchema,
  ModerationConnectedClientSchema,
  ModerationUserDetailsSchema,
  StatusSchema,
  SystemMessageSchema,
  UserSchema,
  UserEventSchema,
  UserMessageSchema,
  UserWithDisabledReasonSchema,
} from '../../components/schemas'
import { IntegrationsModel } from './model'

export const integrations = new Elysia()
  .model({
    ActionMessage: ActionMessageSchema,
    AdminConfigValue: AdminConfigValueSchema,
    BaseAPIResponse: BaseAPIResponseSchema,
    ChatClient: ChatClientSchema,
    ChatClients: ChatClientsSchema,
    ChatMessages: ChatMessagesSchema,
    Error: ErrorSchema,
    Event: EventSchema,
    FederatedAction: FederatedActionSchema,
    GeoDetails: GeoDetailsSchema,
    MessageEvent: MessageEventSchema,
    MessageVisibilityUpdate: MessageVisibilityUpdateSchema,
    ModerationConnectedClient: ModerationConnectedClientSchema,
    ModerationUserDetails: ModerationUserDetailsSchema,
    Status: StatusSchema,
    SystemMessage: SystemMessageSchema,
    User: UserSchema,
    UserEvent: UserEventSchema,
    UserMessage: UserMessageSchema,
    UserWithDisabledReason: UserWithDisabledReasonSchema,
  })
  .post('/integrations/chat/system', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessageEvent',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      500: 'Error',
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['External', 'Chat'],
      summary: 'Send a system message to the chat',
      operationId: 'SendSystemMessage',
      security: [{ BearerAuth: [] }],
    },
  })
  .options('/integrations/chat/system', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      operationId: 'SendSystemMessageOptions',
    },
  })
  .post('/integrations/chat/system/client/:clientId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.SendSystemMessageToConnectedClientParams,
    body: 'SystemMessage',
    response: { 400: 'BaseAPIResponse', 401: t.Void(), 500: 'Error', default: 'BaseAPIResponse' },
    detail: {
      tags: ['External', 'Chat'],
      summary: 'Send a system message to a single client',
      operationId: 'SendSystemMessageToConnectedClient',
      security: [{ BearerAuth: [] }],
    },
  })
  .options('/integrations/chat/system/client/:clientId', ({ params }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.SendSystemMessageToConnectedClientOptionsParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      operationId: 'SendSystemMessageToConnectedClientOptions',
    },
  })
  .post('/integrations/chat/user', () => { throw new Error('Not implemented') }, {
    response: { 400: 'BaseAPIResponse' },
    detail: {
      tags: ['External', 'Chat'],
      summary: 'Send a user message to chat',
      operationId: 'SendUserMessage',
      security: [{ BearerAuth: [] }],
    },
  })
  .options('/integrations/chat/user', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      operationId: 'SendUserMessageOptions',
    },
  })
  .post('/integrations/chat/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessageEvent',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      500: 'Error',
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['External', 'Chat'],
      summary:
        'Send a message to chat as a specific 3rd party bot/integration based on its access token',
      operationId: 'SendIntegrationChatMessage',
      security: [{ BearerAuth: [] }],
    },
  })
  .options('/integrations/chat/send', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'External', 'Admin', 'Chat'],
      operationId: 'SendIntegrationChatMessageOptions',
    },
  })
  .post('/integrations/chat/action', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessageEvent',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      500: 'Error',
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['External', 'Chat'],
      summary: 'Send a user action to chat',
      operationId: 'SendChatAction',
      security: [{ BearerAuth: [] }],
    },
  })
  .options('/integrations/chat/action', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      operationId: 'SendChatActionOptions',
    },
  })
  .post('/integrations/chat/messagevisibility', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessageVisibilityUpdate',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['External', 'Chat'],
      summary: 'Hide chat message',
      operationId: 'ExternalUpdateMessageVisibility',
      security: [{ BearerAuth: [] }],
    },
  })
  .options('/integrations/chat/messagevisibility', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'External', 'Admin', 'Chat'],
      operationId: 'ExternalUpdateMessageVisibilityOptions',
    },
  })
  .get('/integrations/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Status', 401: t.Void(), 404: t.Void(), default: 'BaseAPIResponse' },
    detail: {
      tags: ['External'],
      summary: "Get the server's status",
      operationId: 'ExternalGetStatus',
      security: [{ BearerAuth: [] }],
    },
  })
  .post('/integrations/streamtitle', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['External'],
      summary: 'Stream title',
      operationId: 'ExternalSetStreamTitle',
      security: [{ BearerAuth: [] }],
    },
  })
  .options('/integrations/streamtitle', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'External', 'Admin'],
      operationId: 'ExternalSetStreamTitleOptions',
    },
  })
  .get('/integrations/chat', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ChatMessages', 401: t.Void(), 501: 'Error', default: 'BaseAPIResponse' },
    detail: {
      tags: ['External', 'Chat'],
      summary: 'Get chat history',
      operationId: 'ExternalGetChatMessages',
      security: [{ BearerAuth: [] }],
    },
  })
  .options('/integrations/chat', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'External', 'Admin', 'Chat'],
      operationId: 'ExternalGetChatMessagesOptions',
    },
  })
  .get('/integrations/clients', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'ChatClients',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['External', 'Chat'],
      summary: 'Connected clients',
      operationId: 'ExternalGetConnectedChatClients',
      security: [{ BearerAuth: [] }],
    },
  })
  .options('/integrations/clients', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'External', 'Admin', 'Chat'],
      operationId: 'ExternalGetConnectedChatClientsOptions',
    },
  })
  .get('/integrations/moderation/chat/user/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.ExternalGetUserDetailsParams,
    response: {
      200: 'ModerationUserDetails',
      401: t.Void(),
      404: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['External', 'Chat'],
      summary: "Get a user's details",
      operationId: 'ExternalGetUserDetails',
      security: [{ BearerAuth: [] }],
    },
  })
