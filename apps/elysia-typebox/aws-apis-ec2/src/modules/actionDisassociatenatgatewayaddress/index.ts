import { Elysia, t } from 'elysia'
import { ActionDisassociatenatgatewayaddressModel } from './model'

export const actionDisassociatenatgatewayaddress = new Elysia()
  .get('/#Action=DisassociateNatGatewayAddress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisassociatenatgatewayaddressModel.GET_DisassociateNatGatewayAddressQuery,
    headers: ActionDisassociatenatgatewayaddressModel.GET_DisassociateNatGatewayAddressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Disassociates secondary Elastic IP addresses (EIPs) from a public NAT gateway. You cannot disassociate your primary EIP. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html#nat-gateway-edit-secondary">Edit secondary IP address associations</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p> <p>While disassociating is in progress, you cannot associate/disassociate additional EIPs while the connections are being drained. You are, however, allowed to delete the NAT gateway.</p> <p>An EIP will only be released at the end of MaxDrainDurationSeconds. The EIPs stay associated and support the existing connections but do not support any new connections (new connections are distributed across the remaining associated EIPs). As the existing connections drain out, the EIPs (and the corresponding private IPs mapped to them) get released.</p>',
      operationId: 'GET_DisassociateNatGatewayAddress',
    },
  })
  .post('/#Action=DisassociateNatGatewayAddress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisassociatenatgatewayaddressModel.POST_DisassociateNatGatewayAddressQuery,
    headers: ActionDisassociatenatgatewayaddressModel.POST_DisassociateNatGatewayAddressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Disassociates secondary Elastic IP addresses (EIPs) from a public NAT gateway. You cannot disassociate your primary EIP. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html#nat-gateway-edit-secondary">Edit secondary IP address associations</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p> <p>While disassociating is in progress, you cannot associate/disassociate additional EIPs while the connections are being drained. You are, however, allowed to delete the NAT gateway.</p> <p>An EIP will only be released at the end of MaxDrainDurationSeconds. The EIPs stay associated and support the existing connections but do not support any new connections (new connections are distributed across the remaining associated EIPs). As the existing connections drain out, the EIPs (and the corresponding private IPs mapped to them) get released.</p>',
      operationId: 'POST_DisassociateNatGatewayAddress',
    },
  })
