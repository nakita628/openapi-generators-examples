import { Elysia, t } from 'elysia'
import { ActionAssignprivatenatgatewayaddressModel } from './model'

export const actionAssignprivatenatgatewayaddress = new Elysia()
  .get('/#Action=AssignPrivateNatGatewayAddress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssignprivatenatgatewayaddressModel.GET_AssignPrivateNatGatewayAddressQuery,
    headers: ActionAssignprivatenatgatewayaddressModel.GET_AssignPrivateNatGatewayAddressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Assigns one or more private IPv4 addresses to a private NAT gateway. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html#nat-gateway-working-with">Work with NAT gateways</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
      operationId: 'GET_AssignPrivateNatGatewayAddress',
    },
  })
  .post('/#Action=AssignPrivateNatGatewayAddress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssignprivatenatgatewayaddressModel.POST_AssignPrivateNatGatewayAddressQuery,
    headers: ActionAssignprivatenatgatewayaddressModel.POST_AssignPrivateNatGatewayAddressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Assigns one or more private IPv4 addresses to a private NAT gateway. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html#nat-gateway-working-with">Work with NAT gateways</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
      operationId: 'POST_AssignPrivateNatGatewayAddress',
    },
  })
