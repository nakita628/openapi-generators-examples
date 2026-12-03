import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribevpcendpointsModel } from './model'

export const actionDescribevpcendpoints = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeVpcEndpoints', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribevpcendpointsModel.GET_DescribeVpcEndpointsQuery,
    headers: ActionDescribevpcendpointsModel.GET_DescribeVpcEndpointsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes your VPC endpoints.',
      operationId: 'GET_DescribeVpcEndpoints',
    },
  })
  .post('/#Action=DescribeVpcEndpoints', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribevpcendpointsModel.POST_DescribeVpcEndpointsQuery,
    headers: ActionDescribevpcendpointsModel.POST_DescribeVpcEndpointsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes your VPC endpoints.',
      operationId: 'POST_DescribeVpcEndpoints',
    },
  })
