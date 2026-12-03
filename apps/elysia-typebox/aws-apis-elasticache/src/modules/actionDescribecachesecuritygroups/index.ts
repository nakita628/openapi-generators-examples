import { Elysia, t } from 'elysia'
import { ActionDescribecachesecuritygroupsModel } from './model'

export const actionDescribecachesecuritygroups = new Elysia()
  .get('/#Action=DescribeCacheSecurityGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribecachesecuritygroupsModel.GET_DescribeCacheSecurityGroupsQuery,
    headers: ActionDescribecachesecuritygroupsModel.GET_DescribeCacheSecurityGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of cache security group descriptions. If a cache security group name is specified, the list contains only the description of that group. This applicable only when you have ElastiCache in Classic setup ',
      operationId: 'GET_DescribeCacheSecurityGroups',
    },
  })
  .post('/#Action=DescribeCacheSecurityGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribecachesecuritygroupsModel.POST_DescribeCacheSecurityGroupsQuery,
    headers: ActionDescribecachesecuritygroupsModel.POST_DescribeCacheSecurityGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of cache security group descriptions. If a cache security group name is specified, the list contains only the description of that group. This applicable only when you have ElastiCache in Classic setup ',
      operationId: 'POST_DescribeCacheSecurityGroups',
    },
  })
