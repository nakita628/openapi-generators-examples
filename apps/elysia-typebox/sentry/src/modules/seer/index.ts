import { Elysia } from 'elysia'
import { SeerModel } from './model'

export const seer = new Elysia().get('/seer/models', () => { throw new Error('Not implemented') }, {
  response: { 200: SeerModel.listSeerModelsResponse200 },
  detail: {
    tags: ['Seer'],
    summary: 'List Seer AI Models',
    description:
      'Get list of actively used LLM model names from Seer.\n\nReturns the list of AI models that are currently used in production in Seer.\nThis endpoint does not require authentication and can be used to discover which models Seer uses.\n\nRequests to this endpoint should use the region-specific domain\neg. `us.sentry.io` or `de.sentry.io`',
    operationId: 'listSeerModels',
    security: [{ auth_token: [] }],
  },
})
