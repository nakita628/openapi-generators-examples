import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeinternetgatewaysModel } from './model'

export const actionDescribeinternetgateways = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeInternetGateways', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeinternetgatewaysModel.GET_DescribeInternetGatewaysQuery,
    headers: ActionDescribeinternetgatewaysModel.GET_DescribeInternetGatewaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more of your internet gateways.',
      operationId: 'GET_DescribeInternetGateways',
    },
  })
  .post('/#Action=DescribeInternetGateways', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeinternetgatewaysModel.POST_DescribeInternetGatewaysQuery,
    headers: ActionDescribeinternetgatewaysModel.POST_DescribeInternetGatewaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more of your internet gateways.',
      operationId: 'POST_DescribeInternetGateways',
    },
  })
