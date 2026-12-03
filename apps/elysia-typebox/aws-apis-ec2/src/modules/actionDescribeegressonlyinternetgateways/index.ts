import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeegressonlyinternetgatewaysModel } from './model'

export const actionDescribeegressonlyinternetgateways = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeEgressOnlyInternetGateways', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeegressonlyinternetgatewaysModel.GET_DescribeEgressOnlyInternetGatewaysQuery,
    headers:
      ActionDescribeegressonlyinternetgatewaysModel.GET_DescribeEgressOnlyInternetGatewaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more of your egress-only internet gateways.',
      operationId: 'GET_DescribeEgressOnlyInternetGateways',
    },
  })
  .post('/#Action=DescribeEgressOnlyInternetGateways', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeegressonlyinternetgatewaysModel.POST_DescribeEgressOnlyInternetGatewaysQuery,
    headers:
      ActionDescribeegressonlyinternetgatewaysModel.POST_DescribeEgressOnlyInternetGatewaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more of your egress-only internet gateways.',
      operationId: 'POST_DescribeEgressOnlyInternetGateways',
    },
  })
