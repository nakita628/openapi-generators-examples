import { Elysia } from 'elysia'
import { SecretsSchema } from '../../components/schemas'
import { SecretModel } from './model'

export const secret = new Elysia()
  .model({ Secrets: SecretsSchema })
  .get('/secret', () => { throw new Error('Not implemented') }, {
    response: { 200: SecretModel.getAllSecretsResponse200 },
    detail: {
      tags: ['🧩 Secret Management'],
      summary: 'List all secrets',
      description: 'Get the list of all secrets without their value',
      operationId: 'getAllSecrets',
    },
  })
  .put('/secret', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Secrets',
    response: { 200: SecretModel.addSecretResponse200 },
    detail: {
      tags: ['🧩 Secret Management'],
      summary: 'Create a secret',
      description: 'Add a secret',
      operationId: 'addSecret',
    },
  })
  .post('/secret', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Secrets',
    response: { 200: SecretModel.updateSecretResponse200 },
    detail: {
      tags: ['🧩 Secret Management'],
      summary: 'Update a secret',
      description: 'Update a secret and override the value, the name cannot be overridden',
      operationId: 'updateSecret',
    },
  })
  .get('/secret/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: SecretModel.getSecretParams,
    response: { 200: SecretModel.getSecretResponse200 },
    detail: {
      tags: ['🧩 Secret Management'],
      summary: 'Get one secret',
      description: 'Get one secret by his unique name',
      operationId: 'getSecret',
    },
  })
  .delete('/secret/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: SecretModel.deleteSecretParams,
    response: { 200: SecretModel.deleteSecretResponse200 },
    detail: {
      tags: ['🧩 Secret Management'],
      summary: 'Delete a secret',
      description: 'Remove the secret by his unique name',
      operationId: 'deleteSecret',
    },
  })
