import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribetransitgatewayroutetablesModel } from './model'

export const actionDescribetransitgatewayroutetables = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeTransitGatewayRouteTables', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetransitgatewayroutetablesModel.GET_DescribeTransitGatewayRouteTablesQuery,
    headers:
      ActionDescribetransitgatewayroutetablesModel.GET_DescribeTransitGatewayRouteTablesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes one or more transit gateway route tables. By default, all transit gateway route tables are described. Alternatively, you can filter the results.',
      operationId: 'GET_DescribeTransitGatewayRouteTables',
    },
  })
  .post('/#Action=DescribeTransitGatewayRouteTables', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetransitgatewayroutetablesModel.POST_DescribeTransitGatewayRouteTablesQuery,
    headers:
      ActionDescribetransitgatewayroutetablesModel.POST_DescribeTransitGatewayRouteTablesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes one or more transit gateway route tables. By default, all transit gateway route tables are described. Alternatively, you can filter the results.',
      operationId: 'POST_DescribeTransitGatewayRouteTables',
    },
  })
