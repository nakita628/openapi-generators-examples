import { Elysia, t } from 'elysia'
import {
  ApiKeyNameIdSchema,
  ApiKeyNameIdScopesSchema,
  GlobalErrorResponseSchemaSchema,
} from '../../components/schemas'
import { ApiKeysModel } from './model'

export const apiKeys = new Elysia()
  .model({
    ApiKeyNameId: ApiKeyNameIdSchema,
    ApiKeyNameIdScopes: ApiKeyNameIdScopesSchema,
    GlobalErrorResponseSchema: GlobalErrorResponseSchemaSchema,
  })
  .get('/api_keys', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiKeysModel.GET_api_keysQuery,
    headers: ApiKeysModel.GET_api_keysHeaders,
    response: {
      200: ApiKeysModel.GET_api_keysResponse200,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: ApiKeysModel.GET_api_keysResponse500,
    },
    detail: {
      tags: ['API Keys'],
      summary: 'Retrieve all API Keys belonging to the authenticated user',
      description:
        "**This endpoint allows you to retrieve all API Keys that belong to the authenticated user.**\n\nA successful response from this API will include all available API keys' names and IDs.\n\nFor security reasons, there is not a way to retrieve the key itself after it's created. If you lose your API key, you must create a new one. Only the \"Create API keys\" endpoint will return a key to you and only at the time of creation.\n\nAn `api_key_id` can be used to update or delete the key, as well as retrieve the key's details, such as its scopes.",
      operationId: 'GET_api_keys',
      security: [{ Authorization: [] }],
    },
  })
  .post('/api_keys', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiKeysModel.createApiKeysHeaders,
    body: ApiKeysModel.createApiKeysBody,
    response: {
      201: ApiKeysModel.createApiKeysResponse201,
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: ApiKeysModel.createApiKeysResponse500,
    },
    detail: {
      tags: ['API Keys'],
      summary: 'Create API keys',
      description:
        '**This endpoint allows you to create a new API Key for the user.**\n\nTo create your initial SendGrid API Key, you should [use the SendGrid App](https://app.sendgrid.com/settings/api_keys). Once you have created a first key with scopes to manage additional API keys, you can use this API for all other key management.\n\n> There is a limit of 100 API Keys on your account.\n\nA JSON request body containing a `name` property is required when making requests to this endpoint. If the number of maximum keys, 100, is reached, a `403` status will be returned.\n\nThough the `name` field is required, it does not need to be unique. A unique API key ID will be generated for each key you create and returned in the response body.\n\nIt is not necessary to pass a `scopes` field to the API when creating a key, but you should be aware that omitting the `scopes` field from your request will create a key with "Full Access" permissions by default.\n\nSee the [API Key Permissions List](https://sendgrid.api-docs.io/v3.0/how-to-use-the-sendgrid-v3-api/api-authorization) for all available scopes. An API key\'s scopes can be updated after creation using the "Update API keys" endpoint.',
      operationId: 'create-api-keys',
      security: [{ Authorization: [] }],
    },
  })
  .get('/api_keys/:api_key_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.GETApiKeysApiKeyIdParams,
    headers: ApiKeysModel.GETApiKeysApiKeyIdHeaders,
    response: {
      200: ApiKeysModel.GETApiKeysApiKeyIdResponse200,
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: ApiKeysModel.GETApiKeysApiKeyIdResponse500,
    },
    detail: {
      tags: ['API Keys'],
      summary: 'Retrieve an existing API Key',
      description:
        '**This endpoint allows you to retrieve a single API key using an `api_key_id`.**\n\nThe endpoint will return a key\'s name, ID, and scopes. If the API Key ID does not, exist a `404` status will be returned.\n\nSee the [API Key Permissions List](https://sendgrid.api-docs.io/v3.0/how-to-use-the-sendgrid-v3-api/api-authorization) for all available scopes. An API key\'s scopes can be updated after creation using the "Update API keys" endpoint.',
      operationId: 'GET_api_keys-api_key_id',
      security: [{ Authorization: [] }],
    },
  })
  .put('/api_keys/:api_key_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.PUTApiKeysApiKeyIdParams,
    headers: ApiKeysModel.PUTApiKeysApiKeyIdHeaders,
    body: ApiKeysModel.PUTApiKeysApiKeyIdBody,
    response: {
      200: 'ApiKeyNameIdScopes',
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: ApiKeysModel.PUTApiKeysApiKeyIdResponse500,
    },
    detail: {
      tags: ['API Keys'],
      summary: 'Update API key name and scopes',
      description:
        "**This endpoint allows you to update the name and scopes of a given API key.**\n\nYou must pass this endpoint a JSON request body with a `name` field and a `scopes` array containing at least one scope. The `name` and `scopes` fields will be used to update the key associated with the `api_key_id` in the request URL.\n\nIf you need to update a key's scopes only, pass the `name` field with the key's existing name; the `name` will not be modified. If you need to update a key's name only, use the \"Update API key name\" endpoint.\n\nSee the [API Key Permissions List](https://sendgrid.api-docs.io/v3.0/how-to-use-the-sendgrid-v3-api/api-authorization) for all available scopes.",
      operationId: 'PUT_api_keys-api_key_id',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/api_keys/:api_key_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.DELETEApiKeysApiKeyIdParams,
    headers: ApiKeysModel.DELETEApiKeysApiKeyIdHeaders,
    response: {
      204: t.Void(),
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: ApiKeysModel.DELETEApiKeysApiKeyIdResponse500,
    },
    detail: {
      tags: ['API Keys'],
      summary: 'Delete API keys',
      description:
        '**This endpoint allows you to revoke an existing API Key using an `api_key_id`**\n\nAuthentications using a revoked API Key will fail after after some small propogation delay. If the API Key ID does not exist, a `404` status will be returned.',
      operationId: 'DELETE_api_keys-api_key_id',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/api_keys/:api_key_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.PATCHApiKeysApiKeyIdParams,
    headers: ApiKeysModel.PATCHApiKeysApiKeyIdHeaders,
    body: ApiKeysModel.PATCHApiKeysApiKeyIdBody,
    response: {
      200: 'ApiKeyNameId',
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: ApiKeysModel.PATCHApiKeysApiKeyIdResponse500,
    },
    detail: {
      tags: ['API Keys'],
      summary: 'Update API key name',
      description:
        '**This endpoint allows you to update the name of an existing API Key.**\n\nYou must pass this endpoint a JSON request body with a `name` property, which will be used to rename the key associated with the `api_key_id` passed in the URL.',
      operationId: 'PATCH_api_keys-api_key_id',
      security: [{ Authorization: [] }],
    },
  })
