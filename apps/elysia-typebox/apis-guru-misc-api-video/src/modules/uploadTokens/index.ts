import { Elysia, t } from 'elysia'
import {
  BadRequestSchema,
  NotFoundSchema,
  PaginationSchema,
  PaginationLinkSchema,
  TokenCreatePayloadSchema,
  TokenListResponseSchema,
  UploadTokenSchema,
} from '../../components/schemas'
import { UploadTokensModel } from './model'

export const uploadTokens = new Elysia()
  .model({
    BadRequest: BadRequestSchema,
    NotFound: NotFoundSchema,
    Pagination: PaginationSchema,
    PaginationLink: PaginationLinkSchema,
    TokenCreatePayload: TokenCreatePayloadSchema,
    TokenListResponse: TokenListResponseSchema,
    UploadToken: UploadTokenSchema,
  })
  .get('/upload-tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: UploadTokensModel.GETUploadTokensQuery,
    response: { 200: 'TokenListResponse' },
    detail: {
      tags: ['Videos - Delegated upload'],
      summary: 'List all active upload tokens.',
      description:
        'A delegated token is used to allow secure uploads without exposing your API key. Use this endpoint to retrieve a list of all currently active delegated tokens.\nTutorials using [delegated upload](https://api.video/blog/endpoints/delegated-upload).',
      operationId: 'GET_upload-tokens',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/upload-tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TokenCreatePayload',
    response: { 200: 'UploadToken', 400: 'BadRequest' },
    detail: {
      tags: ['Videos - Delegated upload'],
      summary: 'Generate an upload token',
      description:
        'Use this endpoint to generate an upload token. You can use this token to authenticate video uploads while keeping your API key safe. Tutorials using [delegated upload](https://api.video/blog/endpoints/delegated-upload).',
      operationId: 'POST_upload-tokens',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/upload-tokens/:uploadToken', ({ params }) => { throw new Error('Not implemented') }, {
    params: UploadTokensModel.GETUploadTokensUploadTokenParams,
    response: { 200: 'UploadToken', 404: 'NotFound' },
    detail: {
      tags: ['Videos - Delegated upload'],
      summary: 'Show upload token',
      description:
        'You can retrieve details about a specific upload token if you have the unique identifier for the upload token. Add it in the path of the endpoint. Details include time-to-live (ttl), when the token was created, and when it will expire.',
      operationId: 'GET_upload-tokens-uploadToken',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/upload-tokens/:uploadToken', ({ params }) => { throw new Error('Not implemented') }, {
    params: UploadTokensModel.DELETEUploadTokensUploadTokenParams,
    response: { 204: t.Void(), 404: 'NotFound' },
    detail: {
      tags: ['Videos - Delegated upload'],
      summary: 'Delete an upload token',
      description:
        'Delete an existing upload token. This is especially useful for tokens you may have created that do not expire.',
      operationId: 'DELETE_upload-tokens-uploadToken',
      security: [{ bearerAuth: [] }],
    },
  })
