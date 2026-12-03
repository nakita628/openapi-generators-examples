import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribedbclusterparametergroupsModel } from './model'

export const actionDescribedbclusterparametergroups = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeDBClusterParameterGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbclusterparametergroupsModel.GET_DescribeDBClusterParameterGroupsQuery,
    headers:
      ActionDescribedbclusterparametergroupsModel.GET_DescribeDBClusterParameterGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        ' Returns a list of <code>DBClusterParameterGroup</code> descriptions. If a <code>DBClusterParameterGroupName</code> parameter is specified, the list will contain only the description of the specified DB cluster parameter group.',
      operationId: 'GET_DescribeDBClusterParameterGroups',
    },
  })
  .post('/#Action=DescribeDBClusterParameterGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbclusterparametergroupsModel.POST_DescribeDBClusterParameterGroupsQuery,
    headers:
      ActionDescribedbclusterparametergroupsModel.POST_DescribeDBClusterParameterGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        ' Returns a list of <code>DBClusterParameterGroup</code> descriptions. If a <code>DBClusterParameterGroupName</code> parameter is specified, the list will contain only the description of the specified DB cluster parameter group.',
      operationId: 'POST_DescribeDBClusterParameterGroups',
    },
  })
