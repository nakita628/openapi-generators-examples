import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  APIKeyModelSchema,
  APIKeyRequestSchema,
  AuthModelSchema,
  ResetPasswordModelPostSchema,
  TokenModelBaseSchema,
  TokenReplyModelSchema,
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

export const authHandler = new Hono()
  .post(
    '/auth',
    describeRoute({
      description:
        'Login with the provided credentials (POST data) and return a JWT Token for this user.',
      operationId: 'post_auth',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TokenReplyModelSchema)) },
          },
          description: 'Success',
        },
        '401': { description: 'Wrong credentials' },
      },
      summary: 'Login and retrieve a JWT Token',
      tags: ['auth'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(AuthModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/api-key',
    describeRoute({
      description: '**Permission required:** view_api_keys',
      operationId: 'get_api_keys_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(APIKeyModelSchema))),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'API-Key not found' },
      },
      summary: 'Get all API-Key',
      tags: ['auth'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/api-key',
    describeRoute({
      description:
        'API Keys are simple randomly generated strings bound to roles that grant access to resources.\n\nEvery API Key maps to attributes defining its validity and can be revoked at any time.\n\nAPI Key can be passed in the **X-API-Key** HTTP Header and in the querystring **&api_key=**\n\n\n**Permission required:** edit_backend_settings',
      operationId: 'post_api_keys_resource',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIKeyModelSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Role not found' },
      },
      summary: 'Create a new API Key',
      tags: ['auth'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(APIKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/api-key/inbox/:inbox_id',
    describeRoute({
      description: '**Permission required:** view_api_keys',
      operationId: 'get_api_keys_inbox_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(APIKeyModelSchema))),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'API-Key not found' },
      },
      summary: 'Get all API-Keys for this inbox',
      tags: ['auth'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inbox_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/api-key/inbox/:inbox_id',
    describeRoute({
      description:
        'The requesting user needs to have inbox level permissions\n\nAPI Keys are simple randomly generated strings bound to roles that grant access to resources.\n\nEvery API Key maps to attributes defining its validity and can be revoked at any time.\n\nAPI Key can be passed in the **X-API-Key** HTTP Header and in the querystring **&api_key=**\n\n\n**Permission required:** edit_backend_settings',
      operationId: 'post_api_keys_inbox_resource',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIKeyModelSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Role not found' },
      },
      summary: 'Create a new API Key on inbox level',
      tags: ['auth'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inbox_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(APIKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/api-key/:key',
    describeRoute({
      description: '**Permission required:** view_api_keys',
      operationId: 'get_api_key_resource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIKeyModelSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get details of an API-Key',
      tags: ['auth'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/api-key/:key',
    describeRoute({
      description:
        "Completely remove an API Key, thus disabling it. The token won't be recoverable\n\n**Permission required:** edit_backend_settings",
      operationId: 'delete_api_key_resource',
      responses: {
        '204': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Delete an API Key',
      tags: ['auth'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/auth/api-key/:key',
    describeRoute({
      description:
        "**roles** can't be modified after creation: you need to create a new token if you want other roles.\n\n**Permission required:** edit_backend_settings",
      operationId: 'patch_api_key_resource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIKeyModelSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Edit an API-Key',
      tags: ['auth'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/ephemeral',
    describeRoute({
      description:
        'Ephemeral tokens are short lived tokens that can be used to temporary grant access to resources.',
      operationId: 'post_ephemeral_token_resource',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TokenReplyModelSchema)) },
          },
          description: 'Success',
        },
        '404': { description: 'User not found' },
      },
      summary: 'Create a new ephemeral token',
      tags: ['auth'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/get_JWT',
    describeRoute({
      deprecated: true,
      description:
        '## This endpoint is *deprecated* : use /auth/ephemeral and /auth/token instead\n\nThis endpoint requires authentication and requires the user to have the role **edit_users**: you can\nthen request a JWT on behalf of another user, specified in the request **username** attribute.\n\nThis endpoint has 2 modes depending on the presence or absence of the *roles* attribute in the request\ndata:\n\n## Regular token\n\nWhen sending only a **username**: a regular JWT Token bound to the given user is created and returned.\n\n## Temporary token\n\nWhen sending **username** AND a list **roles** of **role** (defined by the UID, optional the inbox to restrict access to):\na temporary token is created that will behave like a regular user with the given roles until the access token expires.\n\n**Permission required:** edit_users',
      operationId: 'post_get_jwt_resource',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TokenReplyModelSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Create a new JWT Token',
      tags: ['auth'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(TokenModelBaseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/reset_password',
    describeRoute({
      operationId: 'post_reset_password',
      responses: { '204': { description: 'No Content' }, '403': { description: 'Reset Denied' } },
      summary: 'Reset the user password',
      tags: ['auth'],
    }),
    validator('json', toStandardSchemaV1(ResetPasswordModelPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/token',
    describeRoute({
      description:
        'Bearer tokens can be used to authenticated without session or without sending credentials.\n\nIf the user making the request has sufficient privileges, he is allowed to create a token on behalf of another user.\nOtherwise only a token for the request current user is allowed.\n\n\n**Permission required:** edit_users',
      operationId: 'post_token_resource',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TokenReplyModelSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Create a new token',
      tags: ['auth'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(TokenModelBaseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
