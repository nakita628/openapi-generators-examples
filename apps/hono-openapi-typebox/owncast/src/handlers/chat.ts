import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': { schema: resolver(toStandardSchemaV1(ChatMessagesSchema)) },
          },
        },
        '401': _401Response,
        '501': _501Response,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ accessToken: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(AnonymousUserSchema)) },
          },
        },
        '400': _400Response,
        '403': {
          description: 'The verified gate session has no resolvable user or its user is disabled',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseAPIResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-forwarded-user': Type.Optional(Type.String()) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ displayName: Type.Optional(Type.String()) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(BaseAPIResponseSchema)) },
          },
        },
        '400': _400Response,
        '401': _401Response,
        default: DefaultResponse,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ accessToken: Type.String() }))),
    validator('json', toStandardSchemaV1(MessageVisibilityUpdateSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(BaseAPIResponseSchema)) },
          },
        },
        '400': _400Response,
        '401': _401Response,
        default: DefaultResponse,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ accessToken: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.Optional(Type.String()),
          enabled: Type.Optional(Type.Boolean()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
