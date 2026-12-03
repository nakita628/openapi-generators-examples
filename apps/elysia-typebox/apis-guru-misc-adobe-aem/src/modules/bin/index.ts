import { Elysia } from 'elysia'
import { BinModel } from './model'

export const bin = new Elysia()
  .get('/bin/querybuilder.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: BinModel.getQueryQuery,
    response: { default: BinModel.getQueryResponsedefault },
    detail: { tags: ['sling'], operationId: 'getQuery' },
  })
  .post('/bin/querybuilder.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: BinModel.postQueryQuery,
    response: { default: BinModel.postQueryResponsedefault },
    detail: { tags: ['sling'], operationId: 'postQuery' },
  })
