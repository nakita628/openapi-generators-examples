import { Elysia, t } from 'elysia'
import {
  APIKeySchema,
  KeySchema,
  IdSchema,
  NameSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
  TokenSchema,
} from '../../components/schemas'
import { KeysModel } from './model'

export const keys = new Elysia()
  .model({
    APIKey: APIKeySchema,
    Key: KeySchema,
    Id: IdSchema,
    Name: NameSchema,
    PaginationCount: PaginationCountSchema,
    PaginationLength: PaginationLengthSchema,
    PaginationPage: PaginationPageSchema,
    PaginationPageTotal: PaginationPageTotalSchema,
    Token: TokenSchema,
  })
  .get('/keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: KeysModel.getKeysQuery,
    response: {
      200: KeysModel.getKeysResponse200,
      401: KeysModel.getKeysResponse401,
      403: KeysModel.getKeysResponse403,
    },
    detail: {
      tags: ['API Keys'],
      summary: 'List API keys allowed to operate on account',
      operationId: 'getKeys',
    },
  })
  .post('/keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'APIKey',
    response: {
      201: 'APIKey',
      401: KeysModel.postKeysResponse401,
      403: KeysModel.postKeysResponse403,
    },
    detail: { tags: ['API Keys'], summary: 'Create account API key', operationId: 'postKeys' },
  })
  .get('/keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeysModel.getKeysByIdParams,
    response: {
      200: 'APIKey',
      401: KeysModel.getKeysByIdResponse401,
      403: KeysModel.getKeysByIdResponse403,
    },
    detail: { tags: ['API Keys'], summary: 'Retrieve account API key', operationId: 'getKeysById' },
  })
  .delete('/keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeysModel.deleteKeysByIdParams,
    response: {
      204: t.Void(),
      401: KeysModel.deleteKeysByIdResponse401,
      403: KeysModel.deleteKeysByIdResponse403,
    },
    detail: {
      tags: ['API Keys'],
      summary: 'Delete account API key',
      operationId: 'deleteKeysById',
    },
  })
