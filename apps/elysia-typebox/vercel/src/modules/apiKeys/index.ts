import { Elysia, t } from 'elysia'
import { APIKeySchema, APIKeyQuotaSchema } from '../../components/schemas'
import { ApiKeysModel } from './model'

export const apiKeys = new Elysia()
  .model({ APIKey: APIKeySchema, APIKeyQuota: APIKeyQuotaSchema })
  .post('/api-keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiKeysModel.createApiKeysBody,
    response: {
      200: ApiKeysModel.createApiKeysResponse200,
      400: t.Void(),
      401: ApiKeysModel.createApiKeysResponse401,
      403: ApiKeysModel.createApiKeysResponse403,
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      429: ApiKeysModel.createApiKeysResponse429,
      500: ApiKeysModel.createApiKeysResponse500,
    },
    detail: { tags: [], operationId: 'createApiKeys' },
  })
  .patch('/api-keys/:apiKeyID/quota', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.updateApiKeyQuotaParams,
    body: ApiKeysModel.updateApiKeyQuotaBody,
    response: {
      200: ApiKeysModel.updateApiKeyQuotaResponse200,
      400: t.Void(),
      401: ApiKeysModel.updateApiKeyQuotaResponse401,
      403: ApiKeysModel.updateApiKeyQuotaResponse403,
      404: t.Void(),
      410: t.Void(),
      429: ApiKeysModel.updateApiKeyQuotaResponse429,
      500: ApiKeysModel.updateApiKeyQuotaResponse500,
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'Update an AI Gateway API key budget',
      description:
        'Set, change, or remove the AI Gateway budget on an API key. Creates the budget if the key does not have one.',
      operationId: 'updateApiKeyQuota',
      security: [{ bearerToken: [] }],
    },
  })
