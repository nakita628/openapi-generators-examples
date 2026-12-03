import { Elysia, t } from 'elysia'
import {
  ErrorResponseSchema,
  GetAllIntegrationsResponseSchema,
  IntegrationSchema,
} from '../../components/schemas'
import { IntegrationsModel } from './model'

export const integrations = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    GetAllIntegrationsResponse: GetAllIntegrationsResponseSchema,
    Integration: IntegrationSchema,
  })
  .get('/integrations', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetAllIntegrationsResponse', 403: 'ErrorResponse' },
    detail: {
      tags: ['integrations'],
      summary: 'Get all integrations for the user',
      operationId: 'getAllIntegrations',
    },
  })
  .delete('/integrations/:integration', ({ params }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.deleteIntegrationParams,
    response: { 204: t.Void(), 400: 'ErrorResponse', 403: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: {
      tags: ['integrations'],
      summary: 'Delete an integration',
      operationId: 'deleteIntegration',
    },
  })
