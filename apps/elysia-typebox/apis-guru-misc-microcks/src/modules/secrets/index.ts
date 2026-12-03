import { Elysia, t } from 'elysia'
import { CounterSchema, SecretSchema } from '../../components/schemas'
import { SecretsModel } from './model'

export const secrets = new Elysia()
  .model({ Counter: CounterSchema, Secret: SecretSchema })
  .get('/secrets', ({ query }) => { throw new Error('Not implemented') }, {
    query: SecretsModel.GetSecretsQuery,
    response: { 200: SecretsModel.GetSecretsResponse200 },
    detail: {
      tags: ['config'],
      summary: 'Get Secrets',
      operationId: 'GetSecrets',
      security: [{ 'jwt-bearer': ['user'] }],
    },
  })
  .post('/secrets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Secret',
    response: { 201: 'Secret' },
    detail: {
      tags: ['config'],
      summary: 'Create a new Secret',
      operationId: 'CreateSecret',
      security: [{ 'jwt-bearer': ['admin'] }],
    },
  })
  .get('/secrets/count', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Counter' },
    detail: {
      tags: ['config'],
      summary: 'Get the Secrets counter',
      operationId: 'GetSecretsCounter',
      security: [{ 'jwt-bearer': ['user'] }],
    },
  })
  .get('/secrets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.GetSecretParams,
    response: { 200: 'Secret' },
    detail: {
      tags: ['config'],
      summary: 'Get Secret',
      description: 'Retrieve a Secret',
      operationId: 'GetSecret',
      security: [{ 'jwt-bearer': ['admin'] }],
    },
  })
  .put('/secrets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.UpdateSecretParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['config'],
      summary: 'Update Secret',
      description: 'Update a Secret',
      operationId: 'UpdateSecret',
      security: [{ 'jwt-bearer': ['admin'] }],
    },
  })
  .delete('/secrets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.DeleteSecretParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['config'],
      summary: 'Delete Secret',
      description: 'Delete a Secret',
      operationId: 'DeleteSecret',
      security: [{ 'jwt-bearer': ['admin'] }],
    },
  })
