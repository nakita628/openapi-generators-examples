import { Elysia, t } from 'elysia'
import { IntegrationRequestSchema } from '../../components/schemas'
import { IntegrationsModel } from './model'

export const integrations = new Elysia()
  .model({ IntegrationRequest: IntegrationRequestSchema })
  .post('/integrations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: IntegrationsModel.integrations_createQuery,
    body: 'IntegrationRequest',
    response: { 201: t.Void() },
    detail: {
      tags: ['integrations'],
      operationId: 'integrations_create',
      security: [{ tokenAuth: [] }],
    },
  })
