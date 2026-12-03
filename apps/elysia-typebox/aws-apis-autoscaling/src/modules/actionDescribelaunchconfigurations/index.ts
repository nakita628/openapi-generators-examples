import { Elysia, t } from 'elysia'
import { ActionDescribelaunchconfigurationsModel } from './model'

export const actionDescribelaunchconfigurations = new Elysia()
  .get('/#Action=DescribeLaunchConfigurations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribelaunchconfigurationsModel.GET_DescribeLaunchConfigurationsQuery,
    headers: ActionDescribelaunchconfigurationsModel.GET_DescribeLaunchConfigurationsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Gets information about the launch configurations in the account and Region.',
      operationId: 'GET_DescribeLaunchConfigurations',
    },
  })
  .post('/#Action=DescribeLaunchConfigurations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribelaunchconfigurationsModel.POST_DescribeLaunchConfigurationsQuery,
    headers: ActionDescribelaunchconfigurationsModel.POST_DescribeLaunchConfigurationsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Gets information about the launch configurations in the account and Region.',
      operationId: 'POST_DescribeLaunchConfigurations',
    },
  })
