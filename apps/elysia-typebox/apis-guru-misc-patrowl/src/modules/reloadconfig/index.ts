import { Elysia } from 'elysia'
import { ApiResponseSchema } from '../../components/schemas'
import { ReloadconfigModel } from './model'

export const reloadconfig = new Elysia()
  .model({ ApiResponse: ApiResponseSchema })
  .get('/reloadconfig', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiResponse' },
    detail: {
      tags: ['patrowl-engine'],
      summary: 'Configuration reloading page',
      description: 'Reload the configuration file.',
      operationId: 'reloadConfigurationPage',
    },
  })
