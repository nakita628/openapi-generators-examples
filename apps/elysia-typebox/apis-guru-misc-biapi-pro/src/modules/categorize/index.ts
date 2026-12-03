import { Elysia } from 'elysia'
import { CategorizeModel } from './model'

export const categorize = new Elysia().post('/categorize', ({ body }) => { throw new Error('Not implemented') }, {
  body: CategorizeModel.postCategorizeBody,
  response: { 200: CategorizeModel.postCategorizeResponse200 },
  detail: {
    tags: ['Banks'],
    summary: 'categorize transactions without storing them',
    description:
      'It requires an array of transaction dictionaries. Any fields of transactions that are not required will be kept in the response. The response contains the list of transactions with two more fields: id_category and state (it indicates how the transaction has been categorized)<br><br>',
    operationId: 'postCategorize',
  },
})
