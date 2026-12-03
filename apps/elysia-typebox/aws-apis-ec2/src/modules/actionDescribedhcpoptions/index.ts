import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribedhcpoptionsModel } from './model'

export const actionDescribedhcpoptions = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeDhcpOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedhcpoptionsModel.GET_DescribeDhcpOptionsQuery,
    headers: ActionDescribedhcpoptionsModel.GET_DescribeDhcpOptionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes one or more of your DHCP options sets.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_DHCP_Options.html">DHCP options sets</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'GET_DescribeDhcpOptions',
    },
  })
  .post('/#Action=DescribeDhcpOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedhcpoptionsModel.POST_DescribeDhcpOptionsQuery,
    headers: ActionDescribedhcpoptionsModel.POST_DescribeDhcpOptionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes one or more of your DHCP options sets.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_DHCP_Options.html">DHCP options sets</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'POST_DescribeDhcpOptions',
    },
  })
