import { Elysia, t } from 'elysia'
import {
  IntegerSchema,
  IpPermissionSchema,
  IpRangeSchema,
  IpRangeListSchema,
  Ipv6RangeSchema,
  Ipv6RangeListSchema,
  PrefixListIdSchema,
  PrefixListIdListSchema,
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
  UserIdGroupPairSchema,
  UserIdGroupPairListSchema,
} from '../../components/schemas'
import { ActionAuthorizesecuritygroupegressModel } from './model'

export const actionAuthorizesecuritygroupegress = new Elysia()
  .model({
    Integer: IntegerSchema,
    IpPermission: IpPermissionSchema,
    IpRange: IpRangeSchema,
    IpRangeList: IpRangeListSchema,
    Ipv6Range: Ipv6RangeSchema,
    Ipv6RangeList: Ipv6RangeListSchema,
    PrefixListId: PrefixListIdSchema,
    PrefixListIdList: PrefixListIdListSchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
    UserIdGroupPair: UserIdGroupPairSchema,
    UserIdGroupPairList: UserIdGroupPairListSchema,
  })
  .get('/#Action=AuthorizeSecurityGroupEgress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAuthorizesecuritygroupegressModel.GET_AuthorizeSecurityGroupEgressQuery,
    headers: ActionAuthorizesecuritygroupegressModel.GET_AuthorizeSecurityGroupEgressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>[VPC only] Adds the specified outbound (egress) rules to a security group for use with a VPC.</p> <p>An outbound rule permits instances to send traffic to the specified IPv4 or IPv6 CIDR address ranges, or to the instances that are associated with the specified source security groups. When specifying an outbound rule for your security group in a VPC, the <code>IpPermissions</code> must include a destination for the traffic.</p> <p>You specify a protocol for each rule (for example, TCP). For the TCP and UDP protocols, you must also specify the destination port or port range. For the ICMP protocol, you must also specify the ICMP type and code. You can use -1 for the type or code to mean all types or all codes.</p> <p>Rule changes are propagated to affected instances as quickly as possible. However, a small delay might occur.</p> <p>For information about VPC security group quotas, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html">Amazon VPC quotas</a>.</p>',
      operationId: 'GET_AuthorizeSecurityGroupEgress',
    },
  })
  .post('/#Action=AuthorizeSecurityGroupEgress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAuthorizesecuritygroupegressModel.POST_AuthorizeSecurityGroupEgressQuery,
    headers: ActionAuthorizesecuritygroupegressModel.POST_AuthorizeSecurityGroupEgressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>[VPC only] Adds the specified outbound (egress) rules to a security group for use with a VPC.</p> <p>An outbound rule permits instances to send traffic to the specified IPv4 or IPv6 CIDR address ranges, or to the instances that are associated with the specified source security groups. When specifying an outbound rule for your security group in a VPC, the <code>IpPermissions</code> must include a destination for the traffic.</p> <p>You specify a protocol for each rule (for example, TCP). For the TCP and UDP protocols, you must also specify the destination port or port range. For the ICMP protocol, you must also specify the ICMP type and code. You can use -1 for the type or code to mean all types or all codes.</p> <p>Rule changes are propagated to affected instances as quickly as possible. However, a small delay might occur.</p> <p>For information about VPC security group quotas, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html">Amazon VPC quotas</a>.</p>',
      operationId: 'POST_AuthorizeSecurityGroupEgress',
    },
  })
