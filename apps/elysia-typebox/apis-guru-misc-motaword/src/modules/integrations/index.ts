import { Elysia } from 'elysia'
import { ErrorSchema, IntegrationsTokenSchema } from '../../components/schemas'
import { IntegrationsModel } from './model'

export const integrations = new Elysia()
  .model({ Error: ErrorSchema, IntegrationsToken: IntegrationsTokenSchema })
  .get('/integrations/token', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IntegrationsToken', 403: 'Error' },
    detail: {
      tags: ['Integrations'],
      summary: "Generate a new access token for MotaWord's integrations service",
      description: "Generate a new access token for MotaWord's integrations service",
      operationId: 'getIntegrationsToken',
    },
  })
