import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribetransitgatewayconnectpeersModel } from './model'

export const actionDescribetransitgatewayconnectpeers = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeTransitGatewayConnectPeers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribetransitgatewayconnectpeersModel.GET_DescribeTransitGatewayConnectPeersQuery,
    headers:
      ActionDescribetransitgatewayconnectpeersModel.GET_DescribeTransitGatewayConnectPeersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more Connect peers.',
      operationId: 'GET_DescribeTransitGatewayConnectPeers',
    },
  })
  .post('/#Action=DescribeTransitGatewayConnectPeers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribetransitgatewayconnectpeersModel.POST_DescribeTransitGatewayConnectPeersQuery,
    headers:
      ActionDescribetransitgatewayconnectpeersModel.POST_DescribeTransitGatewayConnectPeersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more Connect peers.',
      operationId: 'POST_DescribeTransitGatewayConnectPeers',
    },
  })
