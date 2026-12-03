import { Elysia, t } from 'elysia'
import { IntegrationModelGetSchema } from '../../components/schemas'
import { IntegrationsModel } from './model'

export const integrations = new Elysia()
  .model({ IntegrationModelGet: IntegrationModelGetSchema })
  .get('/integrations', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['integrations'],
      summary: 'Get all integrations',
      description:
        'Return the list of set up integrations\n\n**Permission required:** read_integrations',
      operationId: 'get_integration_resources',
    },
  })
  .post('/integrations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IntegrationModelGet',
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['integrations'],
      summary: 'Create integration',
      description:
        'Create a new integration. Each type of integration has its own initialization logic and thus may\nyield suitable error codes depending on the underlying issue, such as credentials or connectivity issue.\n\n**Permission required:** edit_integrations',
      operationId: 'post_integration_resources',
    },
  })
  .get('/integrations/:integration_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.get_integration_resourceParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['integrations'],
      summary: 'Get integration attributes',
      description:
        'Return the given integration attributes\n\n**Permission required:** read_integrations',
      operationId: 'get_integration_resource',
    },
  })
  .delete('/integrations/:integration_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.delete_integration_resourceParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['integrations'],
      summary: 'Delete an integration',
      description:
        'Delete the given integration.\n\n**WARNING** This will completely remove the integration, this is not recoverable\n\n**Permission required:** edit_integrations',
      operationId: 'delete_integration_resource',
    },
  })
  .patch('/integrations/:integration_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.patch_integration_resourceParams,
    body: 'IntegrationModelGet',
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['integrations'],
      summary: 'Update integration',
      description:
        'Update the given integration attributes\n\n**Permission required:** edit_integrations',
      operationId: 'patch_integration_resource',
    },
  })
  .get('/integrations/:integration_id/activate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.get_email_integration_activation_resourceParams,
    query: IntegrationsModel.get_email_integration_activation_resourceQuery,
    response: { 302: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: { tags: ['integrations'], operationId: 'get_email_integration_activation_resource' },
  })
