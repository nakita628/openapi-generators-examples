import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BaseAPIResponseSchema,
  AnonymousUserSchema,
  ChatMessagesSchema,
  MessageVisibilityUpdateSchema,
  _400Response,
  _401Response,
  _501Response,
  DefaultResponse,
  _204OptionsResponse,
} from '../components'

export const chatHandler = new Hono()
  .get(
    '/chat',
    describeRoute({
      summary: 'Gets a list of chat messages',
      operationId: 'GetChatMessages',
      tags: ['Internal', 'Chat'],
      responses: {
        '200': {
          description: 'List of chat messages',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChatMessagesSchema)) },
          },
        },
        '401': _401Response,
        '501': _501Response,
      },
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/register',
    describeRoute({
      summary: 'Resolves a gate session or registers an anonymous chat user',
      operationId: 'RegisterAnonymousChatUser',
      description:
        "Returns the existing user's identity and access token when a verified\nauth.gate session is present. Otherwise creates an anonymous chat user.\nA session whose user is missing or disabled is rejected without creating\nan anonymous user. The proposed display name is ignored for gate sessions.\n",
      tags: ['Internal', 'Chat'],
      responses: {
        '200': {
          description:
            'Chat user information (existing gate user or newly registered anonymous user)',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnonymousUserSchema)),
            },
          },
        },
        '400': _400Response,
        '403': {
          description: 'The verified gate session has no resolvable user or its user is disabled',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-forwarded-user': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ displayName: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/chat/register',
    describeRoute({
      operationId: 'RegisterAnonymousChatUserOptions',
      tags: ['Objects', 'Chat'],
      responses: { '204': _204OptionsResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/messagevisibility',
    describeRoute({
      summary: 'Update chat message visibility',
      operationId: 'UpdateMessageVisibility',
      tags: ['Internal', 'Chat'],
      responses: {
        '200': {
          description: 'Message visibility updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        default: DefaultResponse,
      },
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(MessageVisibilityUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/users/setenabled',
    describeRoute({
      summary: 'Enable/disable a user',
      operationId: 'UpdateUserEnabled',
      tags: ['Internal', 'Chat'],
      responses: {
        '200': {
          description: 'User status has been updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        default: DefaultResponse,
      },
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
