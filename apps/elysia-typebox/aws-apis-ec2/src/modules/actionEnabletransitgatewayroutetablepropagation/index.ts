import { Elysia, t } from 'elysia'
import { ActionEnabletransitgatewayroutetablepropagationModel } from './model'

export const actionEnabletransitgatewayroutetablepropagation = new Elysia()
  .get('/#Action=EnableTransitGatewayRouteTablePropagation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionEnabletransitgatewayroutetablepropagationModel.GET_EnableTransitGatewayRouteTablePropagationQuery,
    headers:
      ActionEnabletransitgatewayroutetablepropagationModel.GET_EnableTransitGatewayRouteTablePropagationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Enables the specified attachment to propagate routes to the specified propagation route table.',
      operationId: 'GET_EnableTransitGatewayRouteTablePropagation',
    },
  })
  .post('/#Action=EnableTransitGatewayRouteTablePropagation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionEnabletransitgatewayroutetablepropagationModel.POST_EnableTransitGatewayRouteTablePropagationQuery,
    headers:
      ActionEnabletransitgatewayroutetablepropagationModel.POST_EnableTransitGatewayRouteTablePropagationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Enables the specified attachment to propagate routes to the specified propagation route table.',
      operationId: 'POST_EnableTransitGatewayRouteTablePropagation',
    },
  })
