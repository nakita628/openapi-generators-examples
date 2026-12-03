import { Elysia, t } from 'elysia'
import { ActionDescribecacheengineversionsModel } from './model'

export const actionDescribecacheengineversions = new Elysia()
  .get('/#Action=DescribeCacheEngineVersions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribecacheengineversionsModel.GET_DescribeCacheEngineVersionsQuery,
    headers: ActionDescribecacheengineversionsModel.GET_DescribeCacheEngineVersionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of the available cache engines and their versions.',
      operationId: 'GET_DescribeCacheEngineVersions',
    },
  })
  .post('/#Action=DescribeCacheEngineVersions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribecacheengineversionsModel.POST_DescribeCacheEngineVersionsQuery,
    headers: ActionDescribecacheengineversionsModel.POST_DescribeCacheEngineVersionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of the available cache engines and their versions.',
      operationId: 'POST_DescribeCacheEngineVersions',
    },
  })
