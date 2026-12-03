import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribedbengineversionsModel } from './model'

export const actionDescribedbengineversions = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeDBEngineVersions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbengineversionsModel.GET_DescribeDBEngineVersionsQuery,
    headers: ActionDescribedbengineversionsModel.GET_DescribeDBEngineVersionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of the available DB engines.',
      operationId: 'GET_DescribeDBEngineVersions',
    },
  })
  .post('/#Action=DescribeDBEngineVersions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbengineversionsModel.POST_DescribeDBEngineVersionsQuery,
    headers: ActionDescribedbengineversionsModel.POST_DescribeDBEngineVersionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of the available DB engines.',
      operationId: 'POST_DescribeDBEngineVersions',
    },
  })
