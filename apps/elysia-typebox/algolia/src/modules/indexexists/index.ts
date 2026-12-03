import { Elysia } from 'elysia'
import { IndexexistsModel } from './model'

export const indexexists = new Elysia().get('/indexExists', ({ query }) => { throw new Error('Not implemented') }, {
  query: IndexexistsModel.indexExistsQuery,
  response: { 200: IndexexistsModel.indexExistsResponse200 },
  detail: {
    tags: ['search'],
    summary: 'Check if an index exists or not',
    description:
      "You can initialize an index with any name. The index is created on Algolia's servers when you add objects or set settings. To prevent accidentally creating new indices, or changing existing indices, you can use the exists method. The exists method returns a boolean that indicates whether an initialized index has been created.\n",
    operationId: 'indexExists',
  },
})
