import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  InstanceIpv6AddressSchema,
  Ipv4PrefixSpecificationRequestSchema,
  Ipv6PrefixSpecificationRequestSchema,
  PrivateIpAddressSpecificationSchema,
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatenetworkinterfaceModel } from './model'

export const actionCreatenetworkinterface = new Elysia()
  .model({
    Boolean: BooleanSchema,
    InstanceIpv6Address: InstanceIpv6AddressSchema,
    Ipv4PrefixSpecificationRequest: Ipv4PrefixSpecificationRequestSchema,
    Ipv6PrefixSpecificationRequest: Ipv6PrefixSpecificationRequestSchema,
    PrivateIpAddressSpecification: PrivateIpAddressSpecificationSchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateNetworkInterface', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatenetworkinterfaceModel.GET_CreateNetworkInterfaceQuery,
    headers: ActionCreatenetworkinterfaceModel.GET_CreateNetworkInterfaceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a network interface in the specified subnet.</p> <p>The number of IP addresses you can assign to a network interface varies by instance type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html#AvailableIpPerENI">IP Addresses Per ENI Per Instance Type</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p> <p>For more information about network interfaces, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html">Elastic network interfaces</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_CreateNetworkInterface',
    },
  })
  .post('/#Action=CreateNetworkInterface', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatenetworkinterfaceModel.POST_CreateNetworkInterfaceQuery,
    headers: ActionCreatenetworkinterfaceModel.POST_CreateNetworkInterfaceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a network interface in the specified subnet.</p> <p>The number of IP addresses you can assign to a network interface varies by instance type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html#AvailableIpPerENI">IP Addresses Per ENI Per Instance Type</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p> <p>For more information about network interfaces, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html">Elastic network interfaces</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_CreateNetworkInterface',
    },
  })
