import { Elysia, t } from 'elysia'
import { ResourceTokenSchema, ResourceTokenListSchema } from '../../components/schemas'
import { TokensModel } from './model'

export const tokens = new Elysia()
  .model({ ResourceToken: ResourceTokenSchema, ResourceTokenList: ResourceTokenListSchema })
  .get('/tokens/buckets/:bucketId/files/:fileId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TokensModel.tokensListParams,
    query: TokensModel.tokensListQuery,
    response: { 200: 'ResourceTokenList' },
    detail: {
      tags: ['tokens'],
      summary: 'List tokens',
      description:
        'List all the tokens created for a specific file or bucket. You can use the query params to filter your results.',
      operationId: 'tokensList',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/tokens/buckets/:bucketId/files/:fileId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TokensModel.tokensCreateFileTokenParams,
    body: TokensModel.tokensCreateFileTokenBody,
    response: { 201: 'ResourceToken' },
    detail: {
      tags: ['tokens'],
      summary: 'Create file token',
      description:
        'Create a new token. A token is linked to a file. Token can be passed as a request URL search parameter.',
      operationId: 'tokensCreateFileToken',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/tokens/:tokenId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TokensModel.tokensGetParams,
    response: { 200: 'ResourceToken' },
    detail: {
      tags: ['tokens'],
      summary: 'Get token',
      description: 'Get a token by its unique ID.',
      operationId: 'tokensGet',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/tokens/:tokenId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TokensModel.tokensDeleteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['tokens'],
      summary: 'Delete token',
      description: 'Delete a token by its unique ID.',
      operationId: 'tokensDelete',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/tokens/:tokenId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TokensModel.tokensUpdateParams,
    body: TokensModel.tokensUpdateBody,
    response: { 200: 'ResourceToken' },
    detail: {
      tags: ['tokens'],
      summary: 'Update token',
      description:
        "Update a token by its unique ID. Use this endpoint to update a token's expiry date.",
      operationId: 'tokensUpdate',
      security: [{ Project: [], Key: [] }],
    },
  })
