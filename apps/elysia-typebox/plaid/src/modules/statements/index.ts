import { Elysia, t } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  AccessTokenSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  RequestIDSchema,
  StatementsAccountSchema,
  StatementsDownloadRequestSchema,
  StatementsListRequestSchema,
  StatementsListResponseSchema,
  StatementsRefreshRequestSchema,
  StatementsRefreshResponseSchema,
  StatementsStatementSchema,
} from '../../components/schemas'
import { StatementsModel } from './model'

export const statements = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    AccessToken: AccessTokenSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    RequestID: RequestIDSchema,
    StatementsAccount: StatementsAccountSchema,
    StatementsDownloadRequest: StatementsDownloadRequestSchema,
    StatementsListRequest: StatementsListRequestSchema,
    StatementsListResponse: StatementsListResponseSchema,
    StatementsRefreshRequest: StatementsRefreshRequestSchema,
    StatementsRefreshResponse: StatementsRefreshResponseSchema,
    StatementsStatement: StatementsStatementSchema,
  })
  .post('/statements/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StatementsListRequest',
    response: { 200: 'StatementsListResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve a list of all statements associated with an Item.',
      description:
        'The `/statements/list` endpoint retrieves a list of all statements associated with an Item.',
      operationId: 'statementsList',
    },
  })
  .post('/statements/download', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StatementsDownloadRequest',
    response: { 200: t.Void(), default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve a single statement.',
      description:
        'The `/statements/download` endpoint retrieves a single statement PDF in binary format.  The response will contain a `Plaid-Content-Hash` header containing a SHA 256 checksum of the statement. This can be used to verify that the file being sent by Plaid is the same file that was downloaded to your system.',
      operationId: 'statementsDownload',
    },
  })
  .post('/statements/refresh', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StatementsRefreshRequest',
    response: { 200: 'StatementsRefreshResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Refresh statements data.',
      description:
        '`/statements/refresh` initiates an on-demand extraction to fetch the statements for the provided dates.',
      operationId: 'statementsRefresh',
    },
  })
