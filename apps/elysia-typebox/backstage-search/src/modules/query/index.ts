import { Elysia, t } from 'elysia'
import { JsonObjectSchema } from '../../components/schemas'
import { QueryModel } from './model'

export const query = new Elysia()
  .model({ JsonObject: JsonObjectSchema })
  .get('/query', ({ query }) => { throw new Error('Not implemented') }, {
    query: QueryModel.QueryQuery,
    response: { 200: QueryModel.QueryResponse200, default: t.Void() },
    detail: {
      tags: ['Search'],
      description: 'Query documents with a given filter.',
      operationId: 'Query',
      security: [{}, { JWT: [] }],
    },
  })
