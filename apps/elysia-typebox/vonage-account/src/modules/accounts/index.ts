import { Elysia, t } from 'elysia'
import {
  ErrorAPIKeyNotFoundSchema,
  ErrorSecretIDNotFoundSchema,
  CreateSecretRequestSchema,
  SecretInfoSchema,
  SecretMgmtLinksSchema,
} from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({
    ErrorAPIKeyNotFound: ErrorAPIKeyNotFoundSchema,
    ErrorSecretIDNotFound: ErrorSecretIDNotFoundSchema,
    CreateSecretRequest: CreateSecretRequestSchema,
    SecretInfo: SecretInfoSchema,
    SecretMgmtLinks: SecretMgmtLinksSchema,
  })
  .get('/accounts/:api_key/secrets', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.retrieveAPISecretsParams,
    response: {
      200: AccountsModel.retrieveAPISecretsResponse200,
      401: AccountsModel.retrieveAPISecretsResponse401,
      404: 'ErrorAPIKeyNotFound',
    },
    detail: {
      tags: ['Secret Management'],
      summary: 'Retrieve API Secrets',
      operationId: 'retrieveAPISecrets',
      security: [{ basicAuth: [] }],
    },
  })
  .post('/accounts/:api_key/secrets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.createAPISecretParams,
    body: 'CreateSecretRequest',
    response: {
      201: 'SecretInfo',
      400: AccountsModel.createAPISecretResponse400,
      401: AccountsModel.createAPISecretResponse401,
      404: 'ErrorAPIKeyNotFound',
    },
    detail: {
      tags: ['Secret Management'],
      summary: 'Create API Secret',
      operationId: 'createAPISecret',
      security: [{ basicAuth: [] }],
    },
  })
  .get('/accounts/:api_key/secrets/:secret_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.retrieveAPISecretParams,
    response: {
      200: 'SecretInfo',
      401: AccountsModel.retrieveAPISecretResponse401,
      404: AccountsModel.retrieveAPISecretResponse404,
    },
    detail: {
      tags: ['Secret Management'],
      summary: 'Retrieve one API Secret',
      operationId: 'retrieveAPISecret',
      security: [{ basicAuth: [] }],
    },
  })
  .delete('/accounts/:api_key/secrets/:secret_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.revokeAPISecretParams,
    response: {
      204: t.Void(),
      401: AccountsModel.revokeAPISecretResponse401,
      403: AccountsModel.revokeAPISecretResponse403,
      404: AccountsModel.revokeAPISecretResponse404,
    },
    detail: {
      tags: ['Secret Management'],
      summary: 'Revoke an API Secret',
      operationId: 'revokeAPISecret',
      security: [{ basicAuth: [] }],
    },
  })
