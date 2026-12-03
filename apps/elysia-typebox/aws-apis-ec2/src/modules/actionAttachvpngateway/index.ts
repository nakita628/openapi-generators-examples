import { Elysia, t } from 'elysia'
import { ActionAttachvpngatewayModel } from './model'

export const actionAttachvpngateway = new Elysia()
  .get('/#Action=AttachVpnGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAttachvpngatewayModel.GET_AttachVpnGatewayQuery,
    headers: ActionAttachvpngatewayModel.GET_AttachVpnGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Attaches a virtual private gateway to a VPC. You can attach one virtual private gateway to one VPC at a time.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html">Amazon Web Services Site-to-Site VPN</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.</p>',
      operationId: 'GET_AttachVpnGateway',
    },
  })
  .post('/#Action=AttachVpnGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAttachvpngatewayModel.POST_AttachVpnGatewayQuery,
    headers: ActionAttachvpngatewayModel.POST_AttachVpnGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Attaches a virtual private gateway to a VPC. You can attach one virtual private gateway to one VPC at a time.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html">Amazon Web Services Site-to-Site VPN</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.</p>',
      operationId: 'POST_AttachVpnGateway',
    },
  })
