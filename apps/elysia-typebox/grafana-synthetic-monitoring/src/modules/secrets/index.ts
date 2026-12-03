import { Elysia, t } from 'elysia'
import {
  ApiResponseSchema,
  CommonSecretPropertiesSchema,
  DecryptedSecretSchema,
  LabelSchema,
  SecretSchema,
  SecretMetadataSchema,
  SecretWithMetadataSchema,
} from '../../components/schemas'
import { SecretsModel } from './model'

export const secrets = new Elysia()
  .model({
    ApiResponse: ApiResponseSchema,
    CommonSecretProperties: CommonSecretPropertiesSchema,
    DecryptedSecret: DecryptedSecretSchema,
    Label: LabelSchema,
    Secret: SecretSchema,
    SecretMetadata: SecretMetadataSchema,
    SecretWithMetadata: SecretWithMetadataSchema,
  })
  .get('/secrets', () => { throw new Error('Not implemented') }, {
    response: { 200: SecretsModel.listSecretsResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['secrets'],
      summary: 'Retrieve all secrets',
      description: 'Returns a list of secrets',
      operationId: 'listSecrets',
      security: [{ secret_auth: [] }],
    },
  })
  .post('/secrets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Secret',
    response: {
      201: 'SecretWithMetadata',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['secrets'],
      summary: 'Add a new secret',
      description: 'Add a new secret',
      operationId: 'addSecret',
      security: [{ secret_auth: [] }],
    },
  })
  .get('/secrets/find_by_labels', () => { throw new Error('Not implemented') }, {
    response: {
      200: SecretsModel.findSecretsByLabelsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['secrets'],
      summary: 'Finds secrets by labels',
      description: 'Multiple labels can be provided with comma separated strings.',
      operationId: 'findSecretsByLabels',
      security: [{ secret_auth: [] }],
    },
  })
  .get('/secrets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.getSecretByIdParams,
    response: {
      200: 'SecretWithMetadata',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['secrets'],
      summary: 'Find secret by ID',
      description: 'Returns a single secret',
      operationId: 'getSecretById',
      security: [{ secret_auth: [] }],
    },
  })
  .put('/secrets/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.updateSecretParams,
    body: 'Secret',
    response: {
      202: 'SecretWithMetadata',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['secrets'],
      summary: 'Update an existing secret',
      description: 'Update an existing secret by Id',
      operationId: 'updateSecret',
      security: [{ secret_auth: [] }],
    },
  })
  .delete('/secrets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.deleteSecretParams,
    response: { 200: 'ApiResponse', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['secrets'],
      summary: 'Deletes a secret',
      description: 'delete a secret',
      operationId: 'deleteSecret',
      security: [{ secret_auth: [] }],
    },
  })
  .get('/secrets/:id/decrypt', ({ params }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.decryptSecretByIdParams,
    response: {
      200: 'DecryptedSecret',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['secrets'],
      summary: 'Decrypt the specified secret',
      description: 'Returns the secret with the plaintext value set',
      operationId: 'decryptSecretById',
      security: [{ secret_auth: [] }],
    },
  })
