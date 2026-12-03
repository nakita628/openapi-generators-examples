import { Elysia, t } from 'elysia'
import { ActionUnassignprivatenatgatewayaddressModel } from './model'

export const actionUnassignprivatenatgatewayaddress = new Elysia()
  .get('/#Action=UnassignPrivateNatGatewayAddress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUnassignprivatenatgatewayaddressModel.GET_UnassignPrivateNatGatewayAddressQuery,
    headers:
      ActionUnassignprivatenatgatewayaddressModel.GET_UnassignPrivateNatGatewayAddressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Unassigns secondary private IPv4 addresses from a private NAT gateway. You cannot unassign your primary private IP. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html#nat-gateway-edit-secondary">Edit secondary IP address associations</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p> <p>While unassigning is in progress, you cannot assign/unassign additional IP addresses while the connections are being drained. You are, however, allowed to delete the NAT gateway.</p> <p>A private IP address will only be released at the end of MaxDrainDurationSeconds. The private IP addresses stay associated and support the existing connections but do not support any new connections (new connections are distributed across the remaining assigned private IP address). After the existing connections drain out, the private IP addresses get released. </p> <p/> <p/>',
      operationId: 'GET_UnassignPrivateNatGatewayAddress',
    },
  })
  .post('/#Action=UnassignPrivateNatGatewayAddress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUnassignprivatenatgatewayaddressModel.POST_UnassignPrivateNatGatewayAddressQuery,
    headers:
      ActionUnassignprivatenatgatewayaddressModel.POST_UnassignPrivateNatGatewayAddressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Unassigns secondary private IPv4 addresses from a private NAT gateway. You cannot unassign your primary private IP. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html#nat-gateway-edit-secondary">Edit secondary IP address associations</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p> <p>While unassigning is in progress, you cannot assign/unassign additional IP addresses while the connections are being drained. You are, however, allowed to delete the NAT gateway.</p> <p>A private IP address will only be released at the end of MaxDrainDurationSeconds. The private IP addresses stay associated and support the existing connections but do not support any new connections (new connections are distributed across the remaining assigned private IP address). After the existing connections drain out, the private IP addresses get released. </p> <p/> <p/>',
      operationId: 'POST_UnassignPrivateNatGatewayAddress',
    },
  })
