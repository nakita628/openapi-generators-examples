import { Elysia, t } from 'elysia'
import {
  ActionMessageSchema,
  AnonymousUserSchema,
  BaseAPIResponseSchema,
  ChatMessagesSchema,
  ErrorSchema,
  EventSchema,
  FederatedActionSchema,
  MessageEventSchema,
  MessageVisibilityUpdateSchema,
  SystemMessageSchema,
  UserSchema,
  UserEventSchema,
  UserMessageSchema,
} from '../../components/schemas'
import { ChatModel } from './model'

export const chat = new Elysia()
  .model({
    ActionMessage: ActionMessageSchema,
    AnonymousUser: AnonymousUserSchema,
    BaseAPIResponse: BaseAPIResponseSchema,
    ChatMessages: ChatMessagesSchema,
    Error: ErrorSchema,
    Event: EventSchema,
    FederatedAction: FederatedActionSchema,
    MessageEvent: MessageEventSchema,
    MessageVisibilityUpdate: MessageVisibilityUpdateSchema,
    SystemMessage: SystemMessageSchema,
    User: UserSchema,
    UserEvent: UserEventSchema,
    UserMessage: UserMessageSchema,
  })
  .get('/chat', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChatModel.GetChatMessagesQuery,
    response: { 200: 'ChatMessages', 401: t.Void(), 501: 'Error' },
    detail: {
      tags: ['Internal', 'Chat'],
      summary: 'Gets a list of chat messages',
      operationId: 'GetChatMessages',
    },
  })
  .post('/chat/register', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ChatModel.RegisterAnonymousChatUserHeaders,
    body: ChatModel.RegisterAnonymousChatUserBody,
    response: { 200: 'AnonymousUser', 400: 'BaseAPIResponse', 403: 'BaseAPIResponse' },
    detail: {
      tags: ['Internal', 'Chat'],
      summary: 'Resolves a gate session or registers an anonymous chat user',
      description:
        "Returns the existing user's identity and access token when a verified\nauth.gate session is present. Otherwise creates an anonymous chat user.\nA session whose user is missing or disabled is rejected without creating\nan anonymous user. The proposed display name is ignored for gate sessions.\n",
      operationId: 'RegisterAnonymousChatUser',
    },
  })
  .options('/chat/register', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Chat'], operationId: 'RegisterAnonymousChatUserOptions' },
  })
  .post('/chat/messagevisibility', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ChatModel.UpdateMessageVisibilityQuery,
    body: 'MessageVisibilityUpdate',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Chat'],
      summary: 'Update chat message visibility',
      operationId: 'UpdateMessageVisibility',
    },
  })
  .post('/chat/users/setenabled', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ChatModel.UpdateUserEnabledQuery,
    body: ChatModel.UpdateUserEnabledBody,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Chat'],
      summary: 'Enable/disable a user',
      operationId: 'UpdateUserEnabled',
    },
  })
