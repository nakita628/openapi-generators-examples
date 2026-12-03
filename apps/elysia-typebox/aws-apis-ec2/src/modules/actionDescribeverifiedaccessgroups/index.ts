import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeverifiedaccessgroupsModel } from './model'

export const actionDescribeverifiedaccessgroups = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeVerifiedAccessGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeverifiedaccessgroupsModel.GET_DescribeVerifiedAccessGroupsQuery,
    headers: ActionDescribeverifiedaccessgroupsModel.GET_DescribeVerifiedAccessGroupsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describe details of existing Verified Access groups.',
      operationId: 'GET_DescribeVerifiedAccessGroups',
    },
  })
  .post('/#Action=DescribeVerifiedAccessGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeverifiedaccessgroupsModel.POST_DescribeVerifiedAccessGroupsQuery,
    headers: ActionDescribeverifiedaccessgroupsModel.POST_DescribeVerifiedAccessGroupsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describe details of existing Verified Access groups.',
      operationId: 'POST_DescribeVerifiedAccessGroups',
    },
  })
