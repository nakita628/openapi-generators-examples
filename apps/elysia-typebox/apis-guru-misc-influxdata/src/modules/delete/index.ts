import { Elysia, t } from 'elysia'
import { DeletePredicateRequestSchema, ErrorSchema } from '../../components/schemas'
import { DeleteModel } from './model'

export const deleteModule = new Elysia()
  .model({ DeletePredicateRequest: DeletePredicateRequestSchema, Error: ErrorSchema })
  .post('/delete', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: DeleteModel.PostDeleteQuery,
    headers: DeleteModel.PostDeleteHeaders,
    body: 'DeletePredicateRequest',
    response: { 204: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Delete'],
      summary: 'Delete time series data from InfluxDB',
      operationId: 'PostDelete',
    },
  })
