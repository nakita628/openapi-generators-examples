import { Elysia, t } from 'elysia'
import { ActionDeletenatgatewayModel } from './model'

export const actionDeletenatgateway = new Elysia()
  .get('/#Action=DeleteNatGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletenatgatewayModel.GET_DeleteNatGatewayQuery,
    headers: ActionDeletenatgatewayModel.GET_DeleteNatGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified NAT gateway. Deleting a public NAT gateway disassociates its Elastic IP address, but does not release the address from your account. Deleting a NAT gateway does not delete any NAT gateway routes in your route tables.',
      operationId: 'GET_DeleteNatGateway',
    },
  })
  .post('/#Action=DeleteNatGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletenatgatewayModel.POST_DeleteNatGatewayQuery,
    headers: ActionDeletenatgatewayModel.POST_DeleteNatGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified NAT gateway. Deleting a public NAT gateway disassociates its Elastic IP address, but does not release the address from your account. Deleting a NAT gateway does not delete any NAT gateway routes in your route tables.',
      operationId: 'POST_DeleteNatGateway',
    },
  })
