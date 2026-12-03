import { Elysia, t } from 'elysia'
import { ActionDescribeenginedefaultparametersModel } from './model'

export const actionDescribeenginedefaultparameters = new Elysia()
  .get('/#Action=DescribeEngineDefaultParameters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeenginedefaultparametersModel.GET_DescribeEngineDefaultParametersQuery,
    headers: ActionDescribeenginedefaultparametersModel.GET_DescribeEngineDefaultParametersHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns the default engine and system parameter information for the specified cache engine.',
      operationId: 'GET_DescribeEngineDefaultParameters',
    },
  })
  .post('/#Action=DescribeEngineDefaultParameters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeenginedefaultparametersModel.POST_DescribeEngineDefaultParametersQuery,
    headers: ActionDescribeenginedefaultparametersModel.POST_DescribeEngineDefaultParametersHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns the default engine and system parameter information for the specified cache engine.',
      operationId: 'POST_DescribeEngineDefaultParameters',
    },
  })
