import { Elysia, t } from 'elysia'
import { QueryExtensionModel } from './model'

export const queryExtension = new Elysia().get('/query.:extension', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: QueryExtensionModel.getQueryByExtensionParams,
  query: QueryExtensionModel.getQueryByExtensionQuery,
  response: { 200: t.Void() },
  detail: { tags: ['Query'], summary: 'Search results', operationId: 'getQuery.ByExtension' },
})
