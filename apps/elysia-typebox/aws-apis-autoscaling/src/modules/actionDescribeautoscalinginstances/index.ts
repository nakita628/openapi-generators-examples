import { Elysia, t } from 'elysia'
import { ActionDescribeautoscalinginstancesModel } from './model'

export const actionDescribeautoscalinginstances = new Elysia()
  .get('/#Action=DescribeAutoScalingInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeautoscalinginstancesModel.GET_DescribeAutoScalingInstancesQuery,
    headers: ActionDescribeautoscalinginstancesModel.GET_DescribeAutoScalingInstancesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Gets information about the Auto Scaling instances in the account and Region.',
      operationId: 'GET_DescribeAutoScalingInstances',
    },
  })
  .post('/#Action=DescribeAutoScalingInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeautoscalinginstancesModel.POST_DescribeAutoScalingInstancesQuery,
    headers: ActionDescribeautoscalinginstancesModel.POST_DescribeAutoScalingInstancesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Gets information about the Auto Scaling instances in the account and Region.',
      operationId: 'POST_DescribeAutoScalingInstances',
    },
  })
