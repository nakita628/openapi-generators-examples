import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  NewSecretSchema,
  SecretSchema,
  SecretMetadataSchema,
  SecretUpdateSchema,
} from '../../components/schemas'
import { SecretsModel } from './model'

export const secrets = new Elysia()
  .model({
    Error: ErrorSchema,
    NewSecret: NewSecretSchema,
    Secret: SecretSchema,
    SecretMetadata: SecretMetadataSchema,
    SecretUpdate: SecretUpdateSchema,
  })
  .get('/secrets', ({ query }) => { throw new Error('Not implemented') }, {
    query: SecretsModel.getSecretsQuery,
    response: {
      200: SecretsModel.getSecretsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      502: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['secrets'],
      summary: 'List project secrets',
      description: "List the project's secrets. No response carries a secret value.",
      operationId: 'getSecrets',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .post('/secrets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SecretsModel.postSecretsHeaders,
    body: 'NewSecret',
    response: {
      201: 'Secret',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      413: 'Error',
      422: 'Error',
      429: 'Error',
      500: 'Error',
      502: 'Error',
      503: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['secrets'],
      summary: 'Create a secret',
      description:
        'Create a secret by storing a runtime marker as its first version. The response carries metadata only. The value is not part of the Idempotency-Key comparison: reusing a key with a different value replays the first result.',
      operationId: 'postSecrets',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/secrets/:secretID', ({ params }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.getSecretsBySecretIDParams,
    response: {
      200: 'Secret',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      502: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['secrets'],
      summary: 'Get a secret',
      description: "Get one secret's metadata, selected by identifier or name.",
      operationId: 'getSecretsBySecretID',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .post('/secrets/:secretID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.postSecretsBySecretIDParams,
    body: 'SecretUpdate',
    response: {
      200: 'Secret',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      502: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['secrets'],
      summary: 'Update a secret',
      description:
        "Replace the secret's stored marker by appending a new version. The response carries metadata only.",
      operationId: 'postSecretsBySecretID',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .delete('/secrets/:secretID', ({ params }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.deleteSecretsBySecretIDParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      502: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['secrets'],
      summary: 'Delete a secret',
      description: 'Revoke the secret and schedule its versions for cleanup.',
      operationId: 'deleteSecretsBySecretID',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
