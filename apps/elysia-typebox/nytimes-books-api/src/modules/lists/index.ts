import { Elysia } from 'elysia'
import { ListsModel } from './model'

export const lists = new Elysia()
  .get('/lists/best-sellers/history.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListsModel.GETListsBestSellersHistoryJsonQuery,
    response: { 200: ListsModel.GETListsBestSellersHistoryJsonResponse200 },
    detail: {
      tags: [],
      summary: 'Best Seller History List',
      operationId: 'GET_lists-best-sellers-history-json',
      security: [{ 'api-key': [] }],
    },
  })
  .get('/lists/names.:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListsModel.GETListsNamesFormatParams,
    query: ListsModel.GETListsNamesFormatQuery,
    response: { 200: ListsModel.GETListsNamesFormatResponse200 },
    detail: {
      tags: [],
      summary: 'Best Seller List Names',
      operationId: 'GET_lists-names-format',
      security: [{ 'api-key': [] }],
    },
  })
  .get('/lists/overview.:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListsModel.GETListsOverviewFormatParams,
    query: ListsModel.GETListsOverviewFormatQuery,
    response: { 200: ListsModel.GETListsOverviewFormatResponse200 },
    detail: {
      tags: [],
      summary: 'Best Seller List Overview',
      operationId: 'GET_lists-overview-format',
      security: [{ 'api-key': [] }],
    },
  })
