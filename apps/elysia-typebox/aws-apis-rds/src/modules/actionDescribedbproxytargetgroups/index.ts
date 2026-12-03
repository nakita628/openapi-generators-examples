import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribedbproxytargetgroupsModel } from './model'

export const actionDescribedbproxytargetgroups = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeDBProxyTargetGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbproxytargetgroupsModel.GET_DescribeDBProxyTargetGroupsQuery,
    headers: ActionDescribedbproxytargetgroupsModel.GET_DescribeDBProxyTargetGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns information about DB proxy target groups, represented by <code>DBProxyTargetGroup</code> data structures.',
      operationId: 'GET_DescribeDBProxyTargetGroups',
    },
  })
  .post('/#Action=DescribeDBProxyTargetGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbproxytargetgroupsModel.POST_DescribeDBProxyTargetGroupsQuery,
    headers: ActionDescribedbproxytargetgroupsModel.POST_DescribeDBProxyTargetGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns information about DB proxy target groups, represented by <code>DBProxyTargetGroup</code> data structures.',
      operationId: 'POST_DescribeDBProxyTargetGroups',
    },
  })
