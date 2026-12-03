import { Elysia, t } from 'elysia'
import { ActionDeletetransitgatewaypolicytableModel } from './model'

export const actionDeletetransitgatewaypolicytable = new Elysia()
  .get('/#Action=DeleteTransitGatewayPolicyTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetransitgatewaypolicytableModel.GET_DeleteTransitGatewayPolicyTableQuery,
    headers: ActionDeletetransitgatewaypolicytableModel.GET_DeleteTransitGatewayPolicyTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified transit gateway policy table.',
      operationId: 'GET_DeleteTransitGatewayPolicyTable',
    },
  })
  .post('/#Action=DeleteTransitGatewayPolicyTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetransitgatewaypolicytableModel.POST_DeleteTransitGatewayPolicyTableQuery,
    headers: ActionDeletetransitgatewaypolicytableModel.POST_DeleteTransitGatewayPolicyTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified transit gateway policy table.',
      operationId: 'POST_DeleteTransitGatewayPolicyTable',
    },
  })
