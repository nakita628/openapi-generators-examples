import { Elysia, t } from 'elysia'
import { SecretsModel } from './model'

export const secrets = new Elysia()
  .get('/secrets/:account/:kind/:identifier', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.getSecretParams,
    query: SecretsModel.getSecretQuery,
    headers: SecretsModel.getSecretHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['secrets'],
      summary: 'Fetches the value of a secret from the specified Secret.',
      description:
        'Fetches the value of a secret from the specified Secret. The latest version\nwill be retrieved unless the version parameter is specified. The twenty most recent secret versions are retained.\n\nThe secret data is returned in the response body.\n\nNote: Conjur will allow you to add a secret to any resource, but the best practice is to store\nand retrieve secret data only using Secret resources.\n',
      operationId: 'getSecret',
      security: [{ conjurAuth: [] }],
    },
  })
  .post('/secrets/:account/:kind/:identifier', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: SecretsModel.createSecretParams,
    query: SecretsModel.createSecretQuery,
    headers: SecretsModel.createSecretHeaders,
    body: SecretsModel.createSecretBody,
    response: {
      201: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['secrets'],
      summary: 'Creates a secret value within the specified variable.',
      description:
        'Creates a secret value within the specified Secret.\n\n\nNote: Conjur will allow you to add a secret to any resource, but the\nbest practice is to store and retrieve secret data only using Secret resources.\n',
      operationId: 'createSecret',
      security: [{ conjurAuth: [] }],
    },
  })
  .get('/secrets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SecretsModel.getSecretsQuery,
    headers: SecretsModel.getSecretsHeaders,
    response: {
      200: SecretsModel.getSecretsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: SecretsModel.getSecretsResponse406,
      422: t.Void(),
    },
    detail: {
      tags: ['secrets'],
      summary: 'Fetch multiple secrets',
      description:
        'Fetches multiple secret values in one invocation. It’s faster to fetch secrets in batches than to fetch them one at a time.',
      operationId: 'getSecrets',
      security: [{ conjurAuth: [] }],
    },
  })
