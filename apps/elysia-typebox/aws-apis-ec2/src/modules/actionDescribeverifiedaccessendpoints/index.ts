import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeverifiedaccessendpointsModel } from './model'

export const actionDescribeverifiedaccessendpoints = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeVerifiedAccessEndpoints', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeverifiedaccessendpointsModel.GET_DescribeVerifiedAccessEndpointsQuery,
    headers: ActionDescribeverifiedaccessendpointsModel.GET_DescribeVerifiedAccessEndpointsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describe Amazon Web Services Verified Access endpoints.',
      operationId: 'GET_DescribeVerifiedAccessEndpoints',
    },
  })
  .post('/#Action=DescribeVerifiedAccessEndpoints', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeverifiedaccessendpointsModel.POST_DescribeVerifiedAccessEndpointsQuery,
    headers: ActionDescribeverifiedaccessendpointsModel.POST_DescribeVerifiedAccessEndpointsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describe Amazon Web Services Verified Access endpoints.',
      operationId: 'POST_DescribeVerifiedAccessEndpoints',
    },
  })
