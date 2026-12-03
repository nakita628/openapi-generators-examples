import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { AsyncModel } from './model'

export const async = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/async/download', ({ query }) => { throw new Error('Not implemented') }, {
    query: AsyncModel.downloadAsyncQuery,
    response: { 200: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Async'],
      summary: 'Download result of an async operation',
      description:
        'Download the result of an async operation that you have requested in other endpoints.',
      operationId: 'downloadAsync',
    },
  })
