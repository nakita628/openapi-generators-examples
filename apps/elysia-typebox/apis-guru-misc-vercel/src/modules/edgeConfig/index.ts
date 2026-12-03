import { Elysia, t } from 'elysia'
import {
  EdgeConfigItemSchema,
  EdgeConfigItemValueSchema,
  EdgeConfigTokenSchema,
} from '../../components/schemas'
import { EdgeConfigModel } from './model'

export const edgeConfig = new Elysia()
  .model({
    EdgeConfigItem: EdgeConfigItemSchema,
    EdgeConfigItemValue: EdgeConfigItemValueSchema,
    EdgeConfigToken: EdgeConfigTokenSchema,
  })
  .get('/edge-config', ({ query }) => { throw new Error('Not implemented') }, {
    query: EdgeConfigModel.getEdgeConfigsQuery,
    response: { 200: EdgeConfigModel.getEdgeConfigsResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['edge-config'],
      summary: 'Get Edge Configs',
      description: 'Returns all Edge Configs.',
      operationId: 'getEdgeConfigs',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/edge-config', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: EdgeConfigModel.createEdgeConfigQuery,
    body: EdgeConfigModel.createEdgeConfigBody,
    response: {
      201: EdgeConfigModel.createEdgeConfigResponse201,
      400: t.Void(),
      402: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['edge-config'],
      summary: 'Create an Edge Config',
      description: 'Creates an Edge Config.',
      operationId: 'createEdgeConfig',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/edge-config/:edgeConfigId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EdgeConfigModel.getEdgeConfigParams,
    query: EdgeConfigModel.getEdgeConfigQuery,
    response: {
      200: EdgeConfigModel.getEdgeConfigResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['edge-config'],
      summary: 'Get an Edge Config',
      description: 'Returns an Edge Config.',
      operationId: 'getEdgeConfig',
      security: [{ bearerToken: [] }],
    },
  })
  .put('/edge-config/:edgeConfigId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: EdgeConfigModel.updateEdgeConfigParams,
    query: EdgeConfigModel.updateEdgeConfigQuery,
    body: EdgeConfigModel.updateEdgeConfigBody,
    response: {
      200: EdgeConfigModel.updateEdgeConfigResponse200,
      400: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['edge-config'],
      summary: 'Update an Edge Config',
      description: 'Updates an Edge Config.',
      operationId: 'updateEdgeConfig',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/edge-config/:edgeConfigId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EdgeConfigModel.deleteEdgeConfigParams,
    query: EdgeConfigModel.deleteEdgeConfigQuery,
    response: { 204: t.Void(), 400: t.Void(), 402: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['edge-config'],
      summary: 'Delete an Edge Config',
      description: 'Delete an Edge Config by id.',
      operationId: 'deleteEdgeConfig',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/edge-config/:edgeConfigId/item/:edgeConfigItemKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EdgeConfigModel.getEdgeConfigItemParams,
    query: EdgeConfigModel.getEdgeConfigItemQuery,
    response: { 200: 'EdgeConfigItem', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['edge-config'],
      summary: 'Get an Edge Config item',
      description: 'Returns a specific Edge Config Item.',
      operationId: 'getEdgeConfigItem',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/edge-config/:edgeConfigId/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EdgeConfigModel.getEdgeConfigItemsParams,
    query: EdgeConfigModel.getEdgeConfigItemsQuery,
    response: { 200: 'EdgeConfigItem', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['edge-config'],
      summary: 'Get Edge Config items',
      description: 'Returns all items of an Edge Config.',
      operationId: 'getEdgeConfigItems',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/edge-config/:edgeConfigId/items', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: EdgeConfigModel.patchtEdgeConfigItemsParams,
    query: EdgeConfigModel.patchtEdgeConfigItemsQuery,
    body: EdgeConfigModel.patchtEdgeConfigItemsBody,
    response: {
      200: EdgeConfigModel.patchtEdgeConfigItemsResponse200,
      400: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['edge-config'],
      summary: 'Update Edge Config items in batch',
      description: 'Update multiple Edge Config Items in batch.',
      operationId: 'patchtEdgeConfigItems',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/edge-config/:edgeConfigId/token', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: EdgeConfigModel.createEdgeConfigTokenParams,
    query: EdgeConfigModel.createEdgeConfigTokenQuery,
    body: EdgeConfigModel.createEdgeConfigTokenBody,
    response: {
      201: EdgeConfigModel.createEdgeConfigTokenResponse201,
      400: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['edge-config'],
      summary: 'Create an Edge Config token',
      description: 'Adds a token to an existing Edge Config.',
      operationId: 'createEdgeConfigToken',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/edge-config/:edgeConfigId/token/:token', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EdgeConfigModel.getEdgeConfigTokenParams,
    query: EdgeConfigModel.getEdgeConfigTokenQuery,
    response: { 200: 'EdgeConfigToken', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['edge-config'],
      summary: 'Get Edge Config token meta data',
      description: 'Return meta data about an Edge Config token.',
      operationId: 'getEdgeConfigToken',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/edge-config/:edgeConfigId/tokens', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EdgeConfigModel.getEdgeConfigTokensParams,
    query: EdgeConfigModel.getEdgeConfigTokensQuery,
    response: { 200: 'EdgeConfigToken', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['edge-config'],
      summary: 'Get all tokens of an Edge Config',
      description: 'Returns all tokens of an Edge Config.',
      operationId: 'getEdgeConfigTokens',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/edge-config/:edgeConfigId/tokens', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: EdgeConfigModel.deleteEdgeConfigTokensParams,
    query: EdgeConfigModel.deleteEdgeConfigTokensQuery,
    body: EdgeConfigModel.deleteEdgeConfigTokensBody,
    response: { 204: t.Void(), 400: t.Void(), 402: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['edge-config'],
      summary: 'Delete one or more Edge Config tokens',
      description: 'Deletes one or more tokens of an existing Edge Config.',
      operationId: 'deleteEdgeConfigTokens',
      security: [{ bearerToken: [] }],
    },
  })
