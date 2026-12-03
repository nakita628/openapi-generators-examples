import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  ClientTokenSchema,
  ClientTokenCreateSchema,
  ClientTokenDescriptionSchema,
  ClientTokenIdSchema,
  ClientTokenNameSchema,
  ClientTokenStatusSchema,
  ClientTokenTokenSchema,
  ClientTokenUpdateSchema,
  CreatedAtSchema,
  ErrorItemSchema,
  ErrorResponseSchema,
  ErrorResponseTypeSchema,
  MetaSchema,
  PaginatedMetaSchema,
  PaginationSchema,
  TimestampSchema,
  UpdatedAtSchema,
} from '../../components/schemas'
import { ClientTokensModel } from './model'

export const clientTokens = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    ClientToken: ClientTokenSchema,
    ClientTokenCreate: ClientTokenCreateSchema,
    ClientTokenDescription: ClientTokenDescriptionSchema,
    ClientTokenId: ClientTokenIdSchema,
    ClientTokenName: ClientTokenNameSchema,
    ClientTokenStatus: ClientTokenStatusSchema,
    ClientTokenToken: ClientTokenTokenSchema,
    ClientTokenUpdate: ClientTokenUpdateSchema,
    CreatedAt: CreatedAtSchema,
    ErrorItem: ErrorItemSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseType: ErrorResponseTypeSchema,
    Meta: MetaSchema,
    PaginatedMeta: PaginatedMetaSchema,
    Pagination: PaginationSchema,
    Timestamp: TimestampSchema,
    UpdatedAt: UpdatedAtSchema,
  })
  .get('/client-tokens', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ClientTokensModel.listClientTokensQuery,
    headers: ClientTokensModel.listClientTokensHeaders,
    response: { 200: ClientTokensModel.listClientTokensResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Client tokens'],
      summary: 'List client-side tokens',
      description:
        'Returns a paginated list of client-side tokens. Use the query parameters to [page through results](https://developer.paddle.com/api-reference/about/pagination).',
      operationId: 'list-client-tokens',
    },
  })
  .post('/client-tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ClientTokenCreate',
    response: { 201: ClientTokensModel.createClientTokenResponse201, default: 'ErrorResponse' },
    detail: {
      tags: ['Client tokens'],
      summary: 'Create a client-side token',
      description:
        'Creates a new client-side token.\n\nIf successful, your response includes a copy of the new client-side token entity.',
      operationId: 'create-client-token',
    },
  })
  .get('/client-tokens/:client_token_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientTokensModel.getClientTokenParams,
    response: { 200: ClientTokensModel.getClientTokenResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Client tokens'],
      summary: 'Get a client-side token',
      description: 'Returns a client-side token using its ID.',
      operationId: 'get-client-token',
    },
  })
  .patch('/client-tokens/:client_token_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientTokensModel.updateClientTokenParams,
    body: 'ClientTokenUpdate',
    response: { 200: ClientTokensModel.updateClientTokenResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Client tokens'],
      summary: 'Update a client-side token',
      description:
        "Updates a client-side token using its ID.\n\nYou can revoke a client-side token by changing its `status` to `revoked`. Client-side tokens that are revoked can't be updated to `active`.\n\nIf successful, your response includes a copy of the updated client-side token entity.",
      operationId: 'update-client-token',
    },
  })
