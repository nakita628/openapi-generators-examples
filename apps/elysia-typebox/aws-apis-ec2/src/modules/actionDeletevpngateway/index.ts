import { Elysia, t } from 'elysia'
import { ActionDeletevpngatewayModel } from './model'

export const actionDeletevpngateway = new Elysia()
  .get('/#Action=DeleteVpnGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletevpngatewayModel.GET_DeleteVpnGatewayQuery,
    headers: ActionDeletevpngatewayModel.GET_DeleteVpnGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Deletes the specified virtual private gateway. You must first detach the virtual private gateway from the VPC. Note that you don't need to delete the virtual private gateway if you plan to delete and recreate the VPN connection between your VPC and your network.",
      operationId: 'GET_DeleteVpnGateway',
    },
  })
  .post('/#Action=DeleteVpnGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletevpngatewayModel.POST_DeleteVpnGatewayQuery,
    headers: ActionDeletevpngatewayModel.POST_DeleteVpnGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Deletes the specified virtual private gateway. You must first detach the virtual private gateway from the VPC. Note that you don't need to delete the virtual private gateway if you plan to delete and recreate the VPN connection between your VPC and your network.",
      operationId: 'POST_DeleteVpnGateway',
    },
  })
