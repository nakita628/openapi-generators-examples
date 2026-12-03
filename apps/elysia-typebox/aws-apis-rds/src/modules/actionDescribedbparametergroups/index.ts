import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribedbparametergroupsModel } from './model'

export const actionDescribedbparametergroups = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeDBParameterGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbparametergroupsModel.GET_DescribeDBParameterGroupsQuery,
    headers: ActionDescribedbparametergroupsModel.GET_DescribeDBParameterGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of <code>DBParameterGroup</code> descriptions. If a <code>DBParameterGroupName</code> is specified, the list will contain only the description of the specified DB parameter group.',
      operationId: 'GET_DescribeDBParameterGroups',
    },
  })
  .post('/#Action=DescribeDBParameterGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbparametergroupsModel.POST_DescribeDBParameterGroupsQuery,
    headers: ActionDescribedbparametergroupsModel.POST_DescribeDBParameterGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of <code>DBParameterGroup</code> descriptions. If a <code>DBParameterGroupName</code> is specified, the list will contain only the description of the specified DB parameter group.',
      operationId: 'POST_DescribeDBParameterGroups',
    },
  })
