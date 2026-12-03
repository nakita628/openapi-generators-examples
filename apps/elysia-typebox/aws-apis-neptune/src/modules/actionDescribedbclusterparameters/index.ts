import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribedbclusterparametersModel } from './model'

export const actionDescribedbclusterparameters = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeDBClusterParameters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbclusterparametersModel.GET_DescribeDBClusterParametersQuery,
    headers: ActionDescribedbclusterparametersModel.GET_DescribeDBClusterParametersHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns the detailed parameter list for a particular DB cluster parameter group.',
      operationId: 'GET_DescribeDBClusterParameters',
    },
  })
  .post('/#Action=DescribeDBClusterParameters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbclusterparametersModel.POST_DescribeDBClusterParametersQuery,
    headers: ActionDescribedbclusterparametersModel.POST_DescribeDBClusterParametersHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns the detailed parameter list for a particular DB cluster parameter group.',
      operationId: 'POST_DescribeDBClusterParameters',
    },
  })
