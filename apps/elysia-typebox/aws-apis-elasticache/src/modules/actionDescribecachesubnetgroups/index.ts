import { Elysia, t } from 'elysia'
import { ActionDescribecachesubnetgroupsModel } from './model'

export const actionDescribecachesubnetgroups = new Elysia()
  .get('/#Action=DescribeCacheSubnetGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribecachesubnetgroupsModel.GET_DescribeCacheSubnetGroupsQuery,
    headers: ActionDescribecachesubnetgroupsModel.GET_DescribeCacheSubnetGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of cache subnet group descriptions. If a subnet group name is specified, the list contains only the description of that group. This is applicable only when you have ElastiCache in VPC setup. All ElastiCache clusters now launch in VPC by default. ',
      operationId: 'GET_DescribeCacheSubnetGroups',
    },
  })
  .post('/#Action=DescribeCacheSubnetGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribecachesubnetgroupsModel.POST_DescribeCacheSubnetGroupsQuery,
    headers: ActionDescribecachesubnetgroupsModel.POST_DescribeCacheSubnetGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of cache subnet group descriptions. If a subnet group name is specified, the list contains only the description of that group. This is applicable only when you have ElastiCache in VPC setup. All ElastiCache clusters now launch in VPC by default. ',
      operationId: 'POST_DescribeCacheSubnetGroups',
    },
  })
