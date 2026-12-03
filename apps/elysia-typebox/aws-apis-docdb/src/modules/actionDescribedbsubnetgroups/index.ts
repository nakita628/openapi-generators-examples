import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribedbsubnetgroupsModel } from './model'

export const actionDescribedbsubnetgroups = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeDBSubnetGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbsubnetgroupsModel.GET_DescribeDBSubnetGroupsQuery,
    headers: ActionDescribedbsubnetgroupsModel.GET_DescribeDBSubnetGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of <code>DBSubnetGroup</code> descriptions. If a <code>DBSubnetGroupName</code> is specified, the list will contain only the descriptions of the specified <code>DBSubnetGroup</code>.',
      operationId: 'GET_DescribeDBSubnetGroups',
    },
  })
  .post('/#Action=DescribeDBSubnetGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbsubnetgroupsModel.POST_DescribeDBSubnetGroupsQuery,
    headers: ActionDescribedbsubnetgroupsModel.POST_DescribeDBSubnetGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of <code>DBSubnetGroup</code> descriptions. If a <code>DBSubnetGroupName</code> is specified, the list will contain only the descriptions of the specified <code>DBSubnetGroup</code>.',
      operationId: 'POST_DescribeDBSubnetGroups',
    },
  })
