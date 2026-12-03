import { Elysia, t } from 'elysia'
import { ActionDeletetransitgatewayconnectpeerModel } from './model'

export const actionDeletetransitgatewayconnectpeer = new Elysia()
  .get('/#Action=DeleteTransitGatewayConnectPeer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetransitgatewayconnectpeerModel.GET_DeleteTransitGatewayConnectPeerQuery,
    headers: ActionDeletetransitgatewayconnectpeerModel.GET_DeleteTransitGatewayConnectPeerHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified Connect peer.',
      operationId: 'GET_DeleteTransitGatewayConnectPeer',
    },
  })
  .post('/#Action=DeleteTransitGatewayConnectPeer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetransitgatewayconnectpeerModel.POST_DeleteTransitGatewayConnectPeerQuery,
    headers: ActionDeletetransitgatewayconnectpeerModel.POST_DeleteTransitGatewayConnectPeerHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified Connect peer.',
      operationId: 'POST_DeleteTransitGatewayConnectPeer',
    },
  })
