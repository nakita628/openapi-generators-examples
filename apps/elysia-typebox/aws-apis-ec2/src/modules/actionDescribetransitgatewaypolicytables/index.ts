import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribetransitgatewaypolicytablesModel } from './model'

export const actionDescribetransitgatewaypolicytables = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeTransitGatewayPolicyTables', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribetransitgatewaypolicytablesModel.GET_DescribeTransitGatewayPolicyTablesQuery,
    headers:
      ActionDescribetransitgatewaypolicytablesModel.GET_DescribeTransitGatewayPolicyTablesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more transit gateway route policy tables. ',
      operationId: 'GET_DescribeTransitGatewayPolicyTables',
    },
  })
  .post('/#Action=DescribeTransitGatewayPolicyTables', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribetransitgatewaypolicytablesModel.POST_DescribeTransitGatewayPolicyTablesQuery,
    headers:
      ActionDescribetransitgatewaypolicytablesModel.POST_DescribeTransitGatewayPolicyTablesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more transit gateway route policy tables. ',
      operationId: 'POST_DescribeTransitGatewayPolicyTables',
    },
  })
