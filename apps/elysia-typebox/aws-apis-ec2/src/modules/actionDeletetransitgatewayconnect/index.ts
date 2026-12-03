import { Elysia, t } from 'elysia'
import { ActionDeletetransitgatewayconnectModel } from './model'

export const actionDeletetransitgatewayconnect = new Elysia()
  .get('/#Action=DeleteTransitGatewayConnect', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetransitgatewayconnectModel.GET_DeleteTransitGatewayConnectQuery,
    headers: ActionDeletetransitgatewayconnectModel.GET_DeleteTransitGatewayConnectHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified Connect attachment. You must first delete any Connect peers for the attachment.',
      operationId: 'GET_DeleteTransitGatewayConnect',
    },
  })
  .post('/#Action=DeleteTransitGatewayConnect', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetransitgatewayconnectModel.POST_DeleteTransitGatewayConnectQuery,
    headers: ActionDeletetransitgatewayconnectModel.POST_DeleteTransitGatewayConnectHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified Connect attachment. You must first delete any Connect peers for the attachment.',
      operationId: 'POST_DeleteTransitGatewayConnect',
    },
  })
