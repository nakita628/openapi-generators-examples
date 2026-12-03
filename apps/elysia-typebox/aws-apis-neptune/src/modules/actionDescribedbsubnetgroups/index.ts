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
        '<p>Returns a list of DBSubnetGroup descriptions. If a DBSubnetGroupName is specified, the list will contain only the descriptions of the specified DBSubnetGroup.</p> <p>For an overview of CIDR ranges, go to the <a href="http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Wikipedia Tutorial</a>.</p>',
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
        '<p>Returns a list of DBSubnetGroup descriptions. If a DBSubnetGroupName is specified, the list will contain only the descriptions of the specified DBSubnetGroup.</p> <p>For an overview of CIDR ranges, go to the <a href="http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Wikipedia Tutorial</a>.</p>',
      operationId: 'POST_DescribeDBSubnetGroups',
    },
  })
