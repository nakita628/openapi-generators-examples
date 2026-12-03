import { Elysia, t } from 'elysia'
import {
  APIKeyModelSchema,
  APIKeyRequestSchema,
  AuthModelSchema,
  ResetPasswordModelPostSchema,
  TokenModelBaseSchema,
  TokenReplyModelSchema,
  TokenRoleModelSchema,
} from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({
    APIKeyModel: APIKeyModelSchema,
    APIKeyRequest: APIKeyRequestSchema,
    AuthModel: AuthModelSchema,
    ResetPasswordModelPost: ResetPasswordModelPostSchema,
    TokenModelBase: TokenModelBaseSchema,
    TokenReplyModel: TokenReplyModelSchema,
    TokenRoleModel: TokenRoleModelSchema,
  })
  .post('/auth', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AuthModel.post_authHeaders,
    body: 'AuthModel',
    response: { 200: 'TokenReplyModel', 401: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'Login and retrieve a JWT Token',
      description:
        'Login with the provided credentials (POST data) and return a JWT Token for this user.',
      operationId: 'post_auth',
    },
  })
  .get('/auth/api-key', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AuthModel.get_api_keys_resourceHeaders,
    response: { 200: AuthModel.get_api_keys_resourceResponse200, 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'Get all API-Key',
      description: '**Permission required:** view_api_keys',
      operationId: 'get_api_keys_resource',
    },
  })
  .post('/auth/api-key', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AuthModel.post_api_keys_resourceHeaders,
    body: 'APIKeyRequest',
    response: { 201: 'APIKeyModel', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'Create a new API Key',
      description:
        'API Keys are simple randomly generated strings bound to roles that grant access to resources.\n\nEvery API Key maps to attributes defining its validity and can be revoked at any time.\n\nAPI Key can be passed in the **X-API-Key** HTTP Header and in the querystring **&api_key=**\n\n\n**Permission required:** edit_backend_settings',
      operationId: 'post_api_keys_resource',
    },
  })
  .get('/auth/api-key/inbox/:inbox_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AuthModel.get_api_keys_inbox_resourceParams,
    headers: AuthModel.get_api_keys_inbox_resourceHeaders,
    response: {
      200: AuthModel.get_api_keys_inbox_resourceResponse200,
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['auth'],
      summary: 'Get all API-Keys for this inbox',
      description: '**Permission required:** view_api_keys',
      operationId: 'get_api_keys_inbox_resource',
    },
  })
  .post('/auth/api-key/inbox/:inbox_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AuthModel.post_api_keys_inbox_resourceParams,
    headers: AuthModel.post_api_keys_inbox_resourceHeaders,
    body: 'APIKeyRequest',
    response: { 201: 'APIKeyModel', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'Create a new API Key on inbox level',
      description:
        'The requesting user needs to have inbox level permissions\n\nAPI Keys are simple randomly generated strings bound to roles that grant access to resources.\n\nEvery API Key maps to attributes defining its validity and can be revoked at any time.\n\nAPI Key can be passed in the **X-API-Key** HTTP Header and in the querystring **&api_key=**\n\n\n**Permission required:** edit_backend_settings',
      operationId: 'post_api_keys_inbox_resource',
    },
  })
  .get('/auth/api-key/:key', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AuthModel.get_api_key_resourceParams,
    headers: AuthModel.get_api_key_resourceHeaders,
    response: { 200: 'APIKeyModel', 403: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'Get details of an API-Key',
      description: '**Permission required:** view_api_keys',
      operationId: 'get_api_key_resource',
    },
  })
  .delete('/auth/api-key/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.delete_api_key_resourceParams,
    response: { 204: t.Void(), 403: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'Delete an API Key',
      description:
        "Completely remove an API Key, thus disabling it. The token won't be recoverable\n\n**Permission required:** edit_backend_settings",
      operationId: 'delete_api_key_resource',
    },
  })
  .patch('/auth/api-key/:key', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AuthModel.patch_api_key_resourceParams,
    headers: AuthModel.patch_api_key_resourceHeaders,
    response: { 200: 'APIKeyModel', 403: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'Edit an API-Key',
      description:
        "**roles** can't be modified after creation: you need to create a new token if you want other roles.\n\n**Permission required:** edit_backend_settings",
      operationId: 'patch_api_key_resource',
    },
  })
  .post('/auth/ephemeral', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AuthModel.post_ephemeral_token_resourceHeaders,
    response: { 201: 'TokenReplyModel', 404: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'Create a new ephemeral token',
      description:
        'Ephemeral tokens are short lived tokens that can be used to temporary grant access to resources.',
      operationId: 'post_ephemeral_token_resource',
    },
  })
  .post('/auth/get_JWT', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AuthModel.post_get_jwt_resourceHeaders,
    body: 'TokenModelBase',
    response: { 201: 'TokenReplyModel', 403: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'Create a new JWT Token',
      description:
        '## This endpoint is *deprecated* : use /auth/ephemeral and /auth/token instead\n\nThis endpoint requires authentication and requires the user to have the role **edit_users**: you can\nthen request a JWT on behalf of another user, specified in the request **username** attribute.\n\nThis endpoint has 2 modes depending on the presence or absence of the *roles* attribute in the request\ndata:\n\n## Regular token\n\nWhen sending only a **username**: a regular JWT Token bound to the given user is created and returned.\n\n## Temporary token\n\nWhen sending **username** AND a list **roles** of **role** (defined by the UID, optional the inbox to restrict access to):\na temporary token is created that will behave like a regular user with the given roles until the access token expires.\n\n**Permission required:** edit_users',
      operationId: 'post_get_jwt_resource',
    },
  })
  .post('/auth/reset_password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ResetPasswordModelPost',
    response: { 204: t.Void(), 403: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'Reset the user password',
      operationId: 'post_reset_password',
    },
  })
  .post('/auth/token', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AuthModel.post_token_resourceHeaders,
    body: 'TokenModelBase',
    response: { 201: 'TokenReplyModel', 403: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'Create a new token',
      description:
        'Bearer tokens can be used to authenticated without session or without sending credentials.\n\nIf the user making the request has sufficient privileges, he is allowed to create a token on behalf of another user.\nOtherwise only a token for the request current user is allowed.\n\n\n**Permission required:** edit_users',
      operationId: 'post_token_resource',
    },
  })
