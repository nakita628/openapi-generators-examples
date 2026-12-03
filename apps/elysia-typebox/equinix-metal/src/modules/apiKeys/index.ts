import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { ApiKeysModel } from './model'

export const apiKeys = new Elysia()
  .model({ Error: ErrorSchema })
  .delete('/api-keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.deleteAPIKeyParams,
    response: { 204: t.Void(), 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Authentication'],
      summary: 'Delete the API key',
      description: 'Deletes the API key.',
      operationId: 'deleteAPIKey',
    },
  })
