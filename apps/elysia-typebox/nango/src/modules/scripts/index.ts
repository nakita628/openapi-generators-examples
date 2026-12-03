import { Elysia } from 'elysia'
import { StdErrorSchema } from '../../components/schemas'
import { ScriptsModel } from './model'

export const scripts = new Elysia()
  .model({ StdError: StdErrorSchema })
  .get('/scripts/config', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScriptsModel.getScriptsConfigQuery,
    response: { 200: ScriptsModel.getScriptsConfigResponse200, 400: 'StdError', 401: 'StdError' },
    detail: {
      tags: [],
      summary: 'Get scripts configuration',
      description: 'Return the configuration for all integration functions.',
      operationId: 'getScriptsConfig',
    },
  })
