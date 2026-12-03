import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribenatgatewaysModel } from './model'

export const actionDescribenatgateways = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeNatGateways', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribenatgatewaysModel.GET_DescribeNatGatewaysQuery,
    headers: ActionDescribenatgatewaysModel.GET_DescribeNatGatewaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more of your NAT gateways.',
      operationId: 'GET_DescribeNatGateways',
    },
  })
  .post('/#Action=DescribeNatGateways', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribenatgatewaysModel.POST_DescribeNatGatewaysQuery,
    headers: ActionDescribenatgatewaysModel.POST_DescribeNatGatewaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more of your NAT gateways.',
      operationId: 'POST_DescribeNatGateways',
    },
  })
