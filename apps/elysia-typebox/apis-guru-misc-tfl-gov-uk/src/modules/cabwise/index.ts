import { Elysia } from 'elysia'
import { SystemObjectSchema } from '../../components/schemas'
import { CabwiseModel } from './model'

export const cabwise = new Elysia()
  .model({ SystemObject: SystemObjectSchema })
  .get('/Cabwise/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: CabwiseModel.Cabwise_GetQuery,
    response: { 200: 'SystemObject' },
    detail: {
      tags: ['Cabwise'],
      summary: 'Gets taxis and minicabs contact information',
      operationId: 'Cabwise_Get',
    },
  })
