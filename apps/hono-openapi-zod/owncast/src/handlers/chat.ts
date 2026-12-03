import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(ChatMessagesSchema) } },
        },
        '401': _401Response,
        '501': _501Response,
      },
    }),
    validator('query', z.object({ accessToken: z.string() })),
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
          content: { 'application/json': { schema: resolver(AnonymousUserSchema) } },
        },
        '400': _400Response,
        '403': {
          description: 'The verified gate session has no resolvable user or its user is disabled',
          content: { 'application/json': { schema: resolver(BaseAPIResponseSchema) } },
        },
      },
    }),
    validator('header', z.object({ 'x-forwarded-user': z.string().exactOptional() })),
    validator('json', z.object({ displayName: z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(BaseAPIResponseSchema) } },
        },
        '400': _400Response,
        '401': _401Response,
        default: DefaultResponse,
      },
    }),
    validator('query', z.object({ accessToken: z.string() })),
    validator('json', MessageVisibilityUpdateSchema),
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
          content: { 'application/json': { schema: resolver(BaseAPIResponseSchema) } },
        },
        '400': _400Response,
        '401': _401Response,
        default: DefaultResponse,
      },
    }),
    validator('query', z.object({ accessToken: z.string() })),
    validator(
      'json',
      z.object({ userId: z.string().exactOptional(), enabled: z.boolean().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
