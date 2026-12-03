import { Elysia, t } from 'elysia'
import {
  ActionSchema,
  CodeSchema,
  CreateApiKeySchema,
  ErrorTypeSchema,
  KeyViewSchema,
  PaginationViewKeyViewSchema,
  PatchApiKeySchema,
  ResponseErrorSchema,
} from '../../components/schemas'
import { KeysModel } from './model'

export const keys = new Elysia()
  .model({
    Action: ActionSchema,
    Code: CodeSchema,
    CreateApiKey: CreateApiKeySchema,
    ErrorType: ErrorTypeSchema,
    KeyView: KeyViewSchema,
    PaginationViewKeyView: PaginationViewKeyViewSchema,
    PatchApiKey: PatchApiKeySchema,
    ResponseError: ResponseErrorSchema,
  })
  .get('/keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: KeysModel.list_api_keysQuery,
    response: { 202: 'PaginationViewKeyView', 401: 'ResponseError' },
    detail: {
      tags: ['Keys'],
      summary: 'Get API Keys',
      description: 'List all API Keys',
      operationId: 'list_api_keys',
      security: [{ Bearer: ['keys.get', 'keys.*', '*'] }],
    },
  })
  .post('/keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateApiKey',
    response: { 202: 'KeyView', 401: 'ResponseError' },
    detail: {
      tags: ['Keys'],
      summary: 'Create an API Key',
      description: 'Create an API Key.',
      operationId: 'create_api_key',
      security: [{ Bearer: ['keys.create', 'keys.*', '*'] }],
    },
  })
  .get('/keys/:uidOrKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeysModel.get_api_keyParams,
    response: { 200: 'KeyView', 401: 'ResponseError' },
    detail: {
      tags: ['Keys'],
      summary: 'Get an API Key',
      description: 'Get an API key from its `uid` or its `key` field.',
      operationId: 'get_api_key',
      security: [{ Bearer: ['keys.get', 'keys.*', '*'] }],
    },
  })
  .delete('/keys/:uidOrKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeysModel.delete_api_keyParams,
    response: { 204: t.Void(), 401: 'ResponseError' },
    detail: {
      tags: ['Keys'],
      summary: 'Delete a key',
      description: 'Delete the specified API key.',
      operationId: 'delete_api_key',
      security: [{ Bearer: ['keys.delete', 'keys.*', '*'] }],
    },
  })
  .patch('/keys/:uidOrKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KeysModel.patch_api_keyParams,
    body: 'PatchApiKey',
    response: { 200: 'KeyView', 401: 'ResponseError' },
    detail: {
      tags: ['Keys'],
      summary: 'Update a Key',
      description:
        'Update the name and description of an API key.\nUpdates to keys are partial. This means you should provide only the fields you intend to update, as any fields not present in the payload will remain unchanged.',
      operationId: 'patch_api_key',
      security: [{ Bearer: ['keys.update', 'keys.*', '*'] }],
    },
  })
