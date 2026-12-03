import { Elysia, t } from 'elysia'
import { ApiErrorSchema } from '../../components/schemas'
import { GoModel } from './model'

export const go = new Elysia()
  .model({ ApiError: ApiErrorSchema })
  .get('/go/:guid', ({ params }) => { throw new Error('Not implemented') }, {
    params: GoModel.goParams,
    response: {
      200: t.Void(),
      202: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      405: 'ApiError',
      406: 'ApiError',
      415: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Public Services'],
      summary: 'Forward',
      description: 'Forwarding to the designated route defined in the routing,',
      operationId: 'go',
    },
  })
