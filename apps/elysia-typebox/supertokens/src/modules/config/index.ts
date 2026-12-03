import { Elysia, t } from 'elysia'
import { StatusOKSchema } from '../../components/schemas'
import { ConfigModel } from './model'

export const config = new Elysia()
  .model({ StatusOK: StatusOKSchema })
  .get('/config', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ConfigModel.getConfigQuery,
    headers: ConfigModel.getConfigHeaders,
    response: {
      200: ConfigModel.getConfigResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Core'],
      description: 'Get path to the loaded config file\n',
      operationId: 'getConfig',
    },
  })
