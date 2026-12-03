import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribecustomergatewaysModel } from './model'

export const actionDescribecustomergateways = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeCustomerGateways', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribecustomergatewaysModel.GET_DescribeCustomerGatewaysQuery,
    headers: ActionDescribecustomergatewaysModel.GET_DescribeCustomerGatewaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes one or more of your VPN customer gateways.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html">Amazon Web Services Site-to-Site VPN</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.</p>',
      operationId: 'GET_DescribeCustomerGateways',
    },
  })
  .post('/#Action=DescribeCustomerGateways', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribecustomergatewaysModel.POST_DescribeCustomerGatewaysQuery,
    headers: ActionDescribecustomergatewaysModel.POST_DescribeCustomerGatewaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes one or more of your VPN customer gateways.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html">Amazon Web Services Site-to-Site VPN</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.</p>',
      operationId: 'POST_DescribeCustomerGateways',
    },
  })
