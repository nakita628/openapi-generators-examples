import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribetransitgatewaysModel } from './model'

export const actionDescribetransitgateways = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeTransitGateways', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetransitgatewaysModel.GET_DescribeTransitGatewaysQuery,
    headers: ActionDescribetransitgatewaysModel.GET_DescribeTransitGatewaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes one or more transit gateways. By default, all transit gateways are described. Alternatively, you can filter the results.',
      operationId: 'GET_DescribeTransitGateways',
    },
  })
  .post('/#Action=DescribeTransitGateways', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetransitgatewaysModel.POST_DescribeTransitGatewaysQuery,
    headers: ActionDescribetransitgatewaysModel.POST_DescribeTransitGatewaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes one or more transit gateways. By default, all transit gateways are described. Alternatively, you can filter the results.',
      operationId: 'POST_DescribeTransitGateways',
    },
  })
