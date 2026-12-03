import { Elysia, t } from 'elysia'
import { ActionDeletecarriergatewayModel } from './model'

export const actionDeletecarriergateway = new Elysia()
  .get('/#Action=DeleteCarrierGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletecarriergatewayModel.GET_DeleteCarrierGatewayQuery,
    headers: ActionDeletecarriergatewayModel.GET_DeleteCarrierGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a carrier gateway.</p> <important> <p>If you do not delete the route that contains the carrier gateway as the Target, the route is a blackhole route. For information about how to delete a route, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DeleteRoute.html">DeleteRoute</a>.</p> </important>',
      operationId: 'GET_DeleteCarrierGateway',
    },
  })
  .post('/#Action=DeleteCarrierGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletecarriergatewayModel.POST_DeleteCarrierGatewayQuery,
    headers: ActionDeletecarriergatewayModel.POST_DeleteCarrierGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a carrier gateway.</p> <important> <p>If you do not delete the route that contains the carrier gateway as the Target, the route is a blackhole route. For information about how to delete a route, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DeleteRoute.html">DeleteRoute</a>.</p> </important>',
      operationId: 'POST_DeleteCarrierGateway',
    },
  })
