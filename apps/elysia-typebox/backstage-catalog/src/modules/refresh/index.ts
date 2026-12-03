import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { RefreshModel } from './model'

export const refresh = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/refresh', ({ body }) => { throw new Error('Not implemented') }, {
    body: RefreshModel.RefreshEntityBody,
    response: { 200: t.Void(), 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Entity'],
      description: 'Refresh the entity related to entityRef.',
      operationId: 'RefreshEntity',
      security: [{}, { JWT: [] }],
    },
  })
