import { Elysia, t } from 'elysia'
import { ActionAssociatetransitgatewaypolicytableModel } from './model'

export const actionAssociatetransitgatewaypolicytable = new Elysia()
  .get('/#Action=AssociateTransitGatewayPolicyTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionAssociatetransitgatewaypolicytableModel.GET_AssociateTransitGatewayPolicyTableQuery,
    headers:
      ActionAssociatetransitgatewaypolicytableModel.GET_AssociateTransitGatewayPolicyTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Associates the specified transit gateway attachment with a transit gateway policy table.',
      operationId: 'GET_AssociateTransitGatewayPolicyTable',
    },
  })
  .post('/#Action=AssociateTransitGatewayPolicyTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionAssociatetransitgatewaypolicytableModel.POST_AssociateTransitGatewayPolicyTableQuery,
    headers:
      ActionAssociatetransitgatewaypolicytableModel.POST_AssociateTransitGatewayPolicyTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Associates the specified transit gateway attachment with a transit gateway policy table.',
      operationId: 'POST_AssociateTransitGatewayPolicyTable',
    },
  })
