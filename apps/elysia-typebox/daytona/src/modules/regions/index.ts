import { Elysia, t } from 'elysia'
import {
  CreateRegionSchema,
  CreateRegionResponseSchema,
  RegenerateApiKeyResponseSchema,
  RegionSchema,
  RegionTypeSchema,
  SnapshotManagerCredentialsSchema,
  UpdateRegionSchema,
} from '../../components/schemas'
import { RegionsModel } from './model'

export const regions = new Elysia()
  .model({
    CreateRegion: CreateRegionSchema,
    CreateRegionResponse: CreateRegionResponseSchema,
    RegenerateApiKeyResponse: RegenerateApiKeyResponseSchema,
    Region: RegionSchema,
    RegionType: RegionTypeSchema,
    SnapshotManagerCredentials: SnapshotManagerCredentialsSchema,
    UpdateRegion: UpdateRegionSchema,
  })
  .get('/regions', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: RegionsModel.listAvailableRegionsHeaders,
    response: { 200: RegionsModel.listAvailableRegionsResponse200 },
    detail: {
      tags: ['organizations'],
      summary: 'List all available regions for the organization',
      operationId: 'listAvailableRegions',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/regions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RegionsModel.createRegionHeaders,
    body: 'CreateRegion',
    response: { 201: 'CreateRegionResponse' },
    detail: {
      tags: ['organizations'],
      summary: 'Create a new region',
      operationId: 'createRegion',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/regions/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RegionsModel.getRegionByIdParams,
    headers: RegionsModel.getRegionByIdHeaders,
    response: { 200: 'Region' },
    detail: {
      tags: ['organizations'],
      summary: 'Get region by ID',
      operationId: 'getRegionById',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .delete('/regions/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RegionsModel.deleteRegionParams,
    headers: RegionsModel.deleteRegionHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Delete a region',
      operationId: 'deleteRegion',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .patch('/regions/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RegionsModel.updateRegionParams,
    headers: RegionsModel.updateRegionHeaders,
    body: 'UpdateRegion',
    response: { 200: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Update region configuration',
      operationId: 'updateRegion',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/regions/:id/regenerate-proxy-api-key', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RegionsModel.regenerateProxyApiKeyParams,
    headers: RegionsModel.regenerateProxyApiKeyHeaders,
    response: { 200: 'RegenerateApiKeyResponse' },
    detail: {
      tags: ['organizations'],
      summary: 'Regenerate proxy API key for a region',
      operationId: 'regenerateProxyApiKey',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/regions/:id/regenerate-ssh-gateway-api-key', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RegionsModel.regenerateSshGatewayApiKeyParams,
    headers: RegionsModel.regenerateSshGatewayApiKeyHeaders,
    response: { 200: 'RegenerateApiKeyResponse' },
    detail: {
      tags: ['organizations'],
      summary: 'Regenerate SSH gateway API key for a region',
      operationId: 'regenerateSshGatewayApiKey',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/regions/:id/regenerate-snapshot-manager-credentials', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RegionsModel.regenerateSnapshotManagerCredentialsParams,
    headers: RegionsModel.regenerateSnapshotManagerCredentialsHeaders,
    response: { 200: 'SnapshotManagerCredentials' },
    detail: {
      tags: ['organizations'],
      summary: 'Regenerate snapshot manager credentials for a region',
      operationId: 'regenerateSnapshotManagerCredentials',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
