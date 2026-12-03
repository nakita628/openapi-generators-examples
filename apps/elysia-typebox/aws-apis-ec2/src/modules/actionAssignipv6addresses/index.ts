import { Elysia, t } from 'elysia'
import { ActionAssignipv6addressesModel } from './model'

export const actionAssignipv6addresses = new Elysia()
  .get('/#Action=AssignIpv6Addresses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssignipv6addressesModel.GET_AssignIpv6AddressesQuery,
    headers: ActionAssignipv6addressesModel.GET_AssignIpv6AddressesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Assigns one or more IPv6 addresses to the specified network interface. You can specify one or more specific IPv6 addresses, or you can specify the number of IPv6 addresses to be automatically assigned from within the subnet\'s IPv6 CIDR block range. You can assign as many IPv6 addresses to a network interface as you can assign private IPv4 addresses, and the limit varies per instance type. For information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html#AvailableIpPerENI">IP Addresses Per Network Interface Per Instance Type</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You must specify either the IPv6 addresses or the IPv6 address count in the request. </p> <p>You can optionally use Prefix Delegation on the network interface. You must specify either the IPV6 Prefix Delegation prefixes, or the IPv6 Prefix Delegation count. For information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-prefix-eni.html"> Assigning prefixes to Amazon EC2 network interfaces</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_AssignIpv6Addresses',
    },
  })
  .post('/#Action=AssignIpv6Addresses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssignipv6addressesModel.POST_AssignIpv6AddressesQuery,
    headers: ActionAssignipv6addressesModel.POST_AssignIpv6AddressesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Assigns one or more IPv6 addresses to the specified network interface. You can specify one or more specific IPv6 addresses, or you can specify the number of IPv6 addresses to be automatically assigned from within the subnet\'s IPv6 CIDR block range. You can assign as many IPv6 addresses to a network interface as you can assign private IPv4 addresses, and the limit varies per instance type. For information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html#AvailableIpPerENI">IP Addresses Per Network Interface Per Instance Type</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You must specify either the IPv6 addresses or the IPv6 address count in the request. </p> <p>You can optionally use Prefix Delegation on the network interface. You must specify either the IPV6 Prefix Delegation prefixes, or the IPv6 Prefix Delegation count. For information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-prefix-eni.html"> Assigning prefixes to Amazon EC2 network interfaces</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_AssignIpv6Addresses',
    },
  })
