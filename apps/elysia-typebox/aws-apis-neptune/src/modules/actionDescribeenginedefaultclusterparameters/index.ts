import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribeenginedefaultclusterparametersModel } from './model'

export const actionDescribeenginedefaultclusterparameters = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeEngineDefaultClusterParameters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeenginedefaultclusterparametersModel.GET_DescribeEngineDefaultClusterParametersQuery,
    headers:
      ActionDescribeenginedefaultclusterparametersModel.GET_DescribeEngineDefaultClusterParametersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns the default engine and system parameter information for the cluster database engine.',
      operationId: 'GET_DescribeEngineDefaultClusterParameters',
    },
  })
  .post('/#Action=DescribeEngineDefaultClusterParameters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeenginedefaultclusterparametersModel.POST_DescribeEngineDefaultClusterParametersQuery,
    headers:
      ActionDescribeenginedefaultclusterparametersModel.POST_DescribeEngineDefaultClusterParametersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns the default engine and system parameter information for the cluster database engine.',
      operationId: 'POST_DescribeEngineDefaultClusterParameters',
    },
  })
