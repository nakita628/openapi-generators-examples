import { Elysia, t } from 'elysia'
import { ActionAssociatedhcpoptionsModel } from './model'

export const actionAssociatedhcpoptions = new Elysia()
  .get('/#Action=AssociateDhcpOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociatedhcpoptionsModel.GET_AssociateDhcpOptionsQuery,
    headers: ActionAssociatedhcpoptionsModel.GET_AssociateDhcpOptionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Associates a set of DHCP options (that you\'ve previously created) with the specified VPC, or associates no DHCP options with the VPC.</p> <p>After you associate the options with the VPC, any existing instances and all new instances that you launch in that VPC use the options. You don\'t need to restart or relaunch the instances. They automatically pick up the changes within a few hours, depending on how frequently the instance renews its DHCP lease. You can explicitly renew the lease using the operating system on the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_DHCP_Options.html">DHCP options sets</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'GET_AssociateDhcpOptions',
    },
  })
  .post('/#Action=AssociateDhcpOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociatedhcpoptionsModel.POST_AssociateDhcpOptionsQuery,
    headers: ActionAssociatedhcpoptionsModel.POST_AssociateDhcpOptionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Associates a set of DHCP options (that you\'ve previously created) with the specified VPC, or associates no DHCP options with the VPC.</p> <p>After you associate the options with the VPC, any existing instances and all new instances that you launch in that VPC use the options. You don\'t need to restart or relaunch the instances. They automatically pick up the changes within a few hours, depending on how frequently the instance renews its DHCP lease. You can explicitly renew the lease using the operating system on the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_DHCP_Options.html">DHCP options sets</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'POST_AssociateDhcpOptions',
    },
  })
