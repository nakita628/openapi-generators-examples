import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribedbparametersModel } from './model'

export const actionDescribedbparameters = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeDBParameters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbparametersModel.GET_DescribeDBParametersQuery,
    headers: ActionDescribedbparametersModel.GET_DescribeDBParametersHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Returns the detailed parameter list for a particular DB parameter group.',
      operationId: 'GET_DescribeDBParameters',
    },
  })
  .post('/#Action=DescribeDBParameters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbparametersModel.POST_DescribeDBParametersQuery,
    headers: ActionDescribedbparametersModel.POST_DescribeDBParametersHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Returns the detailed parameter list for a particular DB parameter group.',
      operationId: 'POST_DescribeDBParameters',
    },
  })
