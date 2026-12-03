import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribevpngatewaysModel } from './model'

export const actionDescribevpngateways = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeVpnGateways', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribevpngatewaysModel.GET_DescribeVpnGatewaysQuery,
    headers: ActionDescribevpngatewaysModel.GET_DescribeVpnGatewaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes one or more of your virtual private gateways.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html">Amazon Web Services Site-to-Site VPN</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.</p>',
      operationId: 'GET_DescribeVpnGateways',
    },
  })
  .post('/#Action=DescribeVpnGateways', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribevpngatewaysModel.POST_DescribeVpnGatewaysQuery,
    headers: ActionDescribevpngatewaysModel.POST_DescribeVpnGatewaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes one or more of your virtual private gateways.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html">Amazon Web Services Site-to-Site VPN</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.</p>',
      operationId: 'POST_DescribeVpnGateways',
    },
  })
