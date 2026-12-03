import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribevpnconnectionsModel } from './model'

export const actionDescribevpnconnections = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeVpnConnections', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribevpnconnectionsModel.GET_DescribeVpnConnectionsQuery,
    headers: ActionDescribevpnconnectionsModel.GET_DescribeVpnConnectionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes one or more of your VPN connections.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html">Amazon Web Services Site-to-Site VPN</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.</p>',
      operationId: 'GET_DescribeVpnConnections',
    },
  })
  .post('/#Action=DescribeVpnConnections', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribevpnconnectionsModel.POST_DescribeVpnConnectionsQuery,
    headers: ActionDescribevpnconnectionsModel.POST_DescribeVpnConnectionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes one or more of your VPN connections.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html">Amazon Web Services Site-to-Site VPN</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.</p>',
      operationId: 'POST_DescribeVpnConnections',
    },
  })
