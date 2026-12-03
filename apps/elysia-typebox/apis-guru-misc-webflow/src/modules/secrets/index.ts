import { Elysia } from 'elysia'
import {
  EmptySchema,
  ErrorSchema,
  PatchSecretIdSchema,
  PostSecretsSchema,
  SecretSchema,
  SecretsSchema,
} from '../../components/schemas'
import { SecretsModel } from './model'

export const secrets = new Elysia()
  .model({
    Empty: EmptySchema,
    Error: ErrorSchema,
    PatchSecretId: PatchSecretIdSchema,
    PostSecrets: PostSecretsSchema,
    Secret: SecretSchema,
    Secrets: SecretsSchema,
  })
  .get('/secrets', ({ query }) => { throw new Error('Not implemented') }, {
    query: SecretsModel.getSecretsQuery,
    response: {
      200: 'Secrets',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getSecrets',
      security: [{ OAuth2: ['api.lucidtech.ai/secrets:read'] }],
    },
  })
  .post('/secrets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SecretsModel.postSecretsHeaders,
    body: 'PostSecrets',
    response: {
      200: 'Secret',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'postSecrets',
      security: [{ OAuth2: ['api.lucidtech.ai/secrets:write'] }],
    },
  })
  .options('/secrets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsSecrets' },
  })
  .delete('/secrets/:secretId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.deleteSecretsBySecretIdParams,
    response: {
      200: 'Secret',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: { tags: [], operationId: 'deleteSecretsBySecretId' },
  })
  .options('/secrets/:secretId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.optionsSecretsBySecretIdParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsSecretsBySecretId' },
  })
  .patch('/secrets/:secretId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.patchSecretsBySecretIdParams,
    headers: SecretsModel.patchSecretsBySecretIdHeaders,
    body: 'PatchSecretId',
    response: {
      200: 'Secret',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'patchSecretsBySecretId',
      security: [{ OAuth2: ['api.lucidtech.ai/secrets:write'] }],
    },
  })
