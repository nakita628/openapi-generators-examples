import { Elysia } from 'elysia'
import { ListsFormatModel } from './model'

export const listsFormat = new Elysia().get('/lists.:format', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: ListsFormatModel.GETListsFormatParams,
  query: ListsFormatModel.GETListsFormatQuery,
  response: { 200: ListsFormatModel.GETListsFormatResponse200 },
  detail: {
    tags: [],
    summary: 'Best Seller List',
    operationId: 'GET_lists-format',
    security: [{ 'api-key': [] }],
  },
})
