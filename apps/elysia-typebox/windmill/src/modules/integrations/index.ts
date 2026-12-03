import { Elysia } from 'elysia'
import { IntegrationsModel } from './model'

export const integrations = new Elysia()
  .get('/integrations/hub/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: IntegrationsModel.listHubIntegrationsQuery,
    response: { 200: IntegrationsModel.listHubIntegrationsResponse200 },
    detail: {
      tags: ['integration'],
      summary: 'list hub integrations',
      operationId: 'listHubIntegrations',
    },
  })
  .get('/integrations/hub/:app/meta', ({ params }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.getHubIntegrationMetaParams,
    response: { 200: IntegrationsModel.getHubIntegrationMetaResponse200 },
    detail: {
      tags: ['integration'],
      summary: 'get hub integration metadata',
      operationId: 'getHubIntegrationMeta',
    },
  })
