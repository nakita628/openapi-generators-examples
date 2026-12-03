import { Elysia, t } from 'elysia'
import { ActionAssociatenatgatewayaddressModel } from './model'

export const actionAssociatenatgatewayaddress = new Elysia()
  .get('/#Action=AssociateNatGatewayAddress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociatenatgatewayaddressModel.GET_AssociateNatGatewayAddressQuery,
    headers: ActionAssociatenatgatewayaddressModel.GET_AssociateNatGatewayAddressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Associates Elastic IP addresses (EIPs) and private IPv4 addresses with a public NAT gateway. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html#nat-gateway-working-with">Work with NAT gateways</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p> <p>By default, you can associate up to 2 Elastic IP addresses per public NAT gateway. You can increase the limit by requesting a quota adjustment. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html#vpc-limits-eips">Elastic IP address quotas</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'GET_AssociateNatGatewayAddress',
    },
  })
  .post('/#Action=AssociateNatGatewayAddress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociatenatgatewayaddressModel.POST_AssociateNatGatewayAddressQuery,
    headers: ActionAssociatenatgatewayaddressModel.POST_AssociateNatGatewayAddressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Associates Elastic IP addresses (EIPs) and private IPv4 addresses with a public NAT gateway. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html#nat-gateway-working-with">Work with NAT gateways</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p> <p>By default, you can associate up to 2 Elastic IP addresses per public NAT gateway. You can increase the limit by requesting a quota adjustment. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html#vpc-limits-eips">Elastic IP address quotas</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'POST_AssociateNatGatewayAddress',
    },
  })
