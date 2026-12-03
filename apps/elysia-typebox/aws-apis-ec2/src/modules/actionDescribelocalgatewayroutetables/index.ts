import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribelocalgatewayroutetablesModel } from './model'

export const actionDescribelocalgatewayroutetables = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeLocalGatewayRouteTables', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribelocalgatewayroutetablesModel.GET_DescribeLocalGatewayRouteTablesQuery,
    headers: ActionDescribelocalgatewayroutetablesModel.GET_DescribeLocalGatewayRouteTablesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes one or more local gateway route tables. By default, all local gateway route tables are described. Alternatively, you can filter the results.',
      operationId: 'GET_DescribeLocalGatewayRouteTables',
    },
  })
  .post('/#Action=DescribeLocalGatewayRouteTables', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribelocalgatewayroutetablesModel.POST_DescribeLocalGatewayRouteTablesQuery,
    headers: ActionDescribelocalgatewayroutetablesModel.POST_DescribeLocalGatewayRouteTablesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes one or more local gateway route tables. By default, all local gateway route tables are described. Alternatively, you can filter the results.',
      operationId: 'POST_DescribeLocalGatewayRouteTables',
    },
  })
