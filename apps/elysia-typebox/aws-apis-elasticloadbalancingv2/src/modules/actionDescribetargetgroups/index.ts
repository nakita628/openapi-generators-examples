import { Elysia, t } from 'elysia'
import { ActionDescribetargetgroupsModel } from './model'

export const actionDescribetargetgroups = new Elysia()
  .get('/#Action=DescribeTargetGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetargetgroupsModel.GET_DescribeTargetGroupsQuery,
    headers: ActionDescribetargetgroupsModel.GET_DescribeTargetGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the specified target groups or all of your target groups. By default, all target groups are described. Alternatively, you can specify one of the following to filter the results: the ARN of the load balancer, the names of one or more target groups, or the ARNs of one or more target groups.',
      operationId: 'GET_DescribeTargetGroups',
    },
  })
  .post('/#Action=DescribeTargetGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetargetgroupsModel.POST_DescribeTargetGroupsQuery,
    headers: ActionDescribetargetgroupsModel.POST_DescribeTargetGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the specified target groups or all of your target groups. By default, all target groups are described. Alternatively, you can specify one of the following to filter the results: the ARN of the load balancer, the names of one or more target groups, or the ARNs of one or more target groups.',
      operationId: 'POST_DescribeTargetGroups',
    },
  })
