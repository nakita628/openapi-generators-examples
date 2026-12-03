import { Elysia } from 'elysia'
import { ServerConfigSchema } from '../../components/schemas'
import { ConfigModel } from './model'

export const config = new Elysia()
  .model({ ServerConfig: ServerConfigSchema })
  .get('/config', () => { throw new Error('Not implemented') }, {
    response: { 200: ConfigModel.getServerConfigResponse200 },
    detail: {
      tags: ['Miscellaneous'],
      description: 'returns general server config.',
      operationId: 'getServerConfig',
    },
  })
