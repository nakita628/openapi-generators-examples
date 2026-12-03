import { Elysia, t } from 'elysia'
import { ActionDeletelocalgatewayroutetableModel } from './model'

export const actionDeletelocalgatewayroutetable = new Elysia()
  .get('/#Action=DeleteLocalGatewayRouteTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletelocalgatewayroutetableModel.GET_DeleteLocalGatewayRouteTableQuery,
    headers: ActionDeletelocalgatewayroutetableModel.GET_DeleteLocalGatewayRouteTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: ' Deletes a local gateway route table. ',
      operationId: 'GET_DeleteLocalGatewayRouteTable',
    },
  })
  .post('/#Action=DeleteLocalGatewayRouteTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletelocalgatewayroutetableModel.POST_DeleteLocalGatewayRouteTableQuery,
    headers: ActionDeletelocalgatewayroutetableModel.POST_DeleteLocalGatewayRouteTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: ' Deletes a local gateway route table. ',
      operationId: 'POST_DeleteLocalGatewayRouteTable',
    },
  })
