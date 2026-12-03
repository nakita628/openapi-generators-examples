import { Elysia, t } from 'elysia'
import {
  CreatedTeamAPIKeySchema,
  ErrorSchema,
  IdentifierMaskingDetailsSchema,
  NewTeamAPIKeySchema,
  TeamAPIKeySchema,
  TeamUserSchema,
  UpdateTeamAPIKeySchema,
} from '../../components/schemas'
import { ApiKeysModel } from './model'

export const apiKeys = new Elysia()
  .model({
    CreatedTeamAPIKey: CreatedTeamAPIKeySchema,
    Error: ErrorSchema,
    IdentifierMaskingDetails: IdentifierMaskingDetailsSchema,
    NewTeamAPIKey: NewTeamAPIKeySchema,
    TeamAPIKey: TeamAPIKeySchema,
    TeamUser: TeamUserSchema,
    UpdateTeamAPIKey: UpdateTeamAPIKeySchema,
  })
  .get('/api-keys', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiKeysModel.getApiKeysResponse200, 401: 'Error', 429: 'Error', 500: 'Error' },
    detail: {
      tags: ['api-keys'],
      summary: 'List team API keys',
      description: 'List all team API keys',
      operationId: 'getApiKeys',
      security: [
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .post('/api-keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NewTeamAPIKey',
    response: { 201: 'CreatedTeamAPIKey', 401: 'Error', 429: 'Error', 500: 'Error' },
    detail: {
      tags: ['api-keys'],
      summary: 'Create team API key',
      description: 'Create a new team API key',
      operationId: 'postApiKeys',
      security: [{ AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] }],
    },
  })
  .delete('/api-keys/:apiKeyID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.deleteApiKeysByApiKeyIDParams,
    response: { 204: t.Void(), 401: 'Error', 404: 'Error', 429: 'Error', 500: 'Error' },
    detail: {
      tags: ['api-keys'],
      summary: 'Delete team API key',
      description: 'Delete a team API key',
      operationId: 'deleteApiKeysByApiKeyID',
      security: [
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .patch('/api-keys/:apiKeyID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.patchApiKeysByApiKeyIDParams,
    body: 'UpdateTeamAPIKey',
    response: { 200: t.Void(), 401: 'Error', 404: 'Error', 429: 'Error', 500: 'Error' },
    detail: {
      tags: ['api-keys'],
      summary: 'Update team API key',
      description: 'Update a team API key',
      operationId: 'patchApiKeysByApiKeyID',
      security: [
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
