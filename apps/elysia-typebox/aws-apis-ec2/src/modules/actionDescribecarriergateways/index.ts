import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribecarriergatewaysModel } from './model'

export const actionDescribecarriergateways = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeCarrierGateways', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribecarriergatewaysModel.GET_DescribeCarrierGatewaysQuery,
    headers: ActionDescribecarriergatewaysModel.GET_DescribeCarrierGatewaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more of your carrier gateways.',
      operationId: 'GET_DescribeCarrierGateways',
    },
  })
  .post('/#Action=DescribeCarrierGateways', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribecarriergatewaysModel.POST_DescribeCarrierGatewaysQuery,
    headers: ActionDescribecarriergatewaysModel.POST_DescribeCarrierGatewaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more of your carrier gateways.',
      operationId: 'POST_DescribeCarrierGateways',
    },
  })
