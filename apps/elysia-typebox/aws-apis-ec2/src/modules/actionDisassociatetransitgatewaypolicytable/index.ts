import { Elysia, t } from 'elysia'
import { ActionDisassociatetransitgatewaypolicytableModel } from './model'

export const actionDisassociatetransitgatewaypolicytable = new Elysia()
  .get('/#Action=DisassociateTransitGatewayPolicyTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDisassociatetransitgatewaypolicytableModel.GET_DisassociateTransitGatewayPolicyTableQuery,
    headers:
      ActionDisassociatetransitgatewaypolicytableModel.GET_DisassociateTransitGatewayPolicyTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Removes the association between an an attachment and a policy table.',
      operationId: 'GET_DisassociateTransitGatewayPolicyTable',
    },
  })
  .post('/#Action=DisassociateTransitGatewayPolicyTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDisassociatetransitgatewaypolicytableModel.POST_DisassociateTransitGatewayPolicyTableQuery,
    headers:
      ActionDisassociatetransitgatewaypolicytableModel.POST_DisassociateTransitGatewayPolicyTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Removes the association between an an attachment and a policy table.',
      operationId: 'POST_DisassociateTransitGatewayPolicyTable',
    },
  })
