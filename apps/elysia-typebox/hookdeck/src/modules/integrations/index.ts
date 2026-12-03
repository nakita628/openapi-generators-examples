import { Elysia } from 'elysia'
import {
  APIErrorResponseSchema,
  APIKeyIntegrationConfigsSchema,
  AttachedIntegrationToSourceSchema,
  BasicAuthIntegrationConfigsSchema,
  DeletedIntegrationSchema,
  DetachedIntegrationFromSourceSchema,
  HMACAlgorithmsSchema,
  HMACIntegrationConfigsSchema,
  HandledAPIKeyIntegrationConfigsSchema,
  HandledHMACConfigsSchema,
  IntegrationSchema,
  IntegrationFeatureSchema,
  IntegrationPaginatedResultSchema,
  IntegrationProviderSchema,
  OrderByDirectionSchema,
  SeekPaginationSchema,
  ShopifyIntegrationConfigsSchema,
  VercelLogDrainsIntegrationConfigsSchema,
} from '../../components/schemas'
import { IntegrationsModel } from './model'

export const integrations = new Elysia()
  .model({
    APIErrorResponse: APIErrorResponseSchema,
    APIKeyIntegrationConfigs: APIKeyIntegrationConfigsSchema,
    AttachedIntegrationToSource: AttachedIntegrationToSourceSchema,
    BasicAuthIntegrationConfigs: BasicAuthIntegrationConfigsSchema,
    DeletedIntegration: DeletedIntegrationSchema,
    DetachedIntegrationFromSource: DetachedIntegrationFromSourceSchema,
    HMACAlgorithms: HMACAlgorithmsSchema,
    HMACIntegrationConfigs: HMACIntegrationConfigsSchema,
    HandledAPIKeyIntegrationConfigs: HandledAPIKeyIntegrationConfigsSchema,
    HandledHMACConfigs: HandledHMACConfigsSchema,
    Integration: IntegrationSchema,
    IntegrationFeature: IntegrationFeatureSchema,
    IntegrationPaginatedResult: IntegrationPaginatedResultSchema,
    IntegrationProvider: IntegrationProviderSchema,
    OrderByDirection: OrderByDirectionSchema,
    SeekPagination: SeekPaginationSchema,
    ShopifyIntegrationConfigs: ShopifyIntegrationConfigsSchema,
    VercelLogDrainsIntegrationConfigs: VercelLogDrainsIntegrationConfigsSchema,
  })
  .get('/integrations', ({ query }) => { throw new Error('Not implemented') }, {
    query: IntegrationsModel.getIntegrationsQuery,
    response: {
      200: 'IntegrationPaginatedResult',
      400: 'APIErrorResponse',
      422: 'APIErrorResponse',
    },
    detail: { tags: ['Integrations'], summary: 'Get integrations', operationId: 'getIntegrations' },
  })
  .post('/integrations', ({ body }) => { throw new Error('Not implemented') }, {
    body: IntegrationsModel.createIntegrationBody,
    response: { 200: 'Integration', 400: 'APIErrorResponse', 422: 'APIErrorResponse' },
    detail: {
      tags: ['Integrations'],
      summary: 'Create an integration',
      operationId: 'createIntegration',
    },
  })
  .get('/integrations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.getIntegrationParams,
    response: { 200: 'Integration', 404: 'APIErrorResponse' },
    detail: {
      tags: ['Integrations'],
      summary: 'Get an integration',
      operationId: 'getIntegration',
    },
  })
  .put('/integrations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.updateIntegrationParams,
    body: IntegrationsModel.updateIntegrationBody,
    response: {
      200: 'Integration',
      400: 'APIErrorResponse',
      404: 'APIErrorResponse',
      422: 'APIErrorResponse',
    },
    detail: {
      tags: ['Integrations'],
      summary: 'Update an integration',
      operationId: 'updateIntegration',
    },
  })
  .delete('/integrations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.deleteIntegrationParams,
    response: { 200: 'DeletedIntegration', 404: 'APIErrorResponse' },
    detail: {
      tags: ['Integrations'],
      summary: 'Delete an integration',
      operationId: 'deleteIntegration',
    },
  })
  .put('/integrations/:id/attach/:source_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.attachIntegrationToSourceParams,
    response: {
      200: 'AttachedIntegrationToSource',
      400: 'APIErrorResponse',
      404: 'APIErrorResponse',
    },
    detail: {
      tags: ['Integrations'],
      summary: 'Attach an integration to a source',
      operationId: 'attachIntegrationToSource',
    },
  })
  .put('/integrations/:id/detach/:source_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.detachIntegrationToSourceParams,
    response: {
      200: 'DetachedIntegrationFromSource',
      400: 'APIErrorResponse',
      404: 'APIErrorResponse',
    },
    detail: {
      tags: ['Integrations'],
      summary: 'Detach an integration from a source',
      operationId: 'detachIntegrationToSource',
    },
  })
