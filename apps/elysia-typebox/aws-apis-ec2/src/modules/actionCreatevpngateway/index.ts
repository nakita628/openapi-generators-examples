import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatevpngatewayModel } from './model'

export const actionCreatevpngateway = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateVpnGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatevpngatewayModel.GET_CreateVpnGatewayQuery,
    headers: ActionCreatevpngatewayModel.GET_CreateVpnGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a virtual private gateway. A virtual private gateway is the endpoint on the VPC side of your VPN connection. You can create a virtual private gateway before creating the VPC itself.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html">Amazon Web Services Site-to-Site VPN</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.</p>',
      operationId: 'GET_CreateVpnGateway',
    },
  })
  .post('/#Action=CreateVpnGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatevpngatewayModel.POST_CreateVpnGatewayQuery,
    headers: ActionCreatevpngatewayModel.POST_CreateVpnGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a virtual private gateway. A virtual private gateway is the endpoint on the VPC side of your VPN connection. You can create a virtual private gateway before creating the VPC itself.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html">Amazon Web Services Site-to-Site VPN</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.</p>',
      operationId: 'POST_CreateVpnGateway',
    },
  })
