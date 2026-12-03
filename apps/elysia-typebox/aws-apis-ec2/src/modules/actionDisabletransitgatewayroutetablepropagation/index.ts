import { Elysia, t } from 'elysia'
import { ActionDisabletransitgatewayroutetablepropagationModel } from './model'

export const actionDisabletransitgatewayroutetablepropagation = new Elysia()
  .get('/#Action=DisableTransitGatewayRouteTablePropagation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDisabletransitgatewayroutetablepropagationModel.GET_DisableTransitGatewayRouteTablePropagationQuery,
    headers:
      ActionDisabletransitgatewayroutetablepropagationModel.GET_DisableTransitGatewayRouteTablePropagationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Disables the specified resource attachment from propagating routes to the specified propagation route table.',
      operationId: 'GET_DisableTransitGatewayRouteTablePropagation',
    },
  })
  .post('/#Action=DisableTransitGatewayRouteTablePropagation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDisabletransitgatewayroutetablepropagationModel.POST_DisableTransitGatewayRouteTablePropagationQuery,
    headers:
      ActionDisabletransitgatewayroutetablepropagationModel.POST_DisableTransitGatewayRouteTablePropagationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Disables the specified resource attachment from propagating routes to the specified propagation route table.',
      operationId: 'POST_DisableTransitGatewayRouteTablePropagation',
    },
  })
