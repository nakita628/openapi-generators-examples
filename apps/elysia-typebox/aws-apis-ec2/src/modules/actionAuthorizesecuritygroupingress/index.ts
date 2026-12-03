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
import { ActionAuthorizesecuritygroupingressModel } from './model'

export const actionAuthorizesecuritygroupingress = new Elysia()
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
  .get('/#Action=AuthorizeSecurityGroupIngress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAuthorizesecuritygroupingressModel.GET_AuthorizeSecurityGroupIngressQuery,
    headers: ActionAuthorizesecuritygroupingressModel.GET_AuthorizeSecurityGroupIngressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds the specified inbound (ingress) rules to a security group.</p> <p>An inbound rule permits instances to receive traffic from the specified IPv4 or IPv6 CIDR address range, or from the instances that are associated with the specified destination security groups. When specifying an inbound rule for your security group in a VPC, the <code>IpPermissions</code> must include a source for the traffic.</p> <p>You specify a protocol for each rule (for example, TCP). For TCP and UDP, you must also specify the destination port or port range. For ICMP/ICMPv6, you must also specify the ICMP/ICMPv6 type and code. You can use -1 to mean all types or all codes.</p> <p>Rule changes are propagated to instances within the security group as quickly as possible. However, a small delay might occur.</p> <p>For more information about VPC security group quotas, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html">Amazon VPC quotas</a>.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      operationId: 'GET_AuthorizeSecurityGroupIngress',
    },
  })
  .post('/#Action=AuthorizeSecurityGroupIngress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAuthorizesecuritygroupingressModel.POST_AuthorizeSecurityGroupIngressQuery,
    headers: ActionAuthorizesecuritygroupingressModel.POST_AuthorizeSecurityGroupIngressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds the specified inbound (ingress) rules to a security group.</p> <p>An inbound rule permits instances to receive traffic from the specified IPv4 or IPv6 CIDR address range, or from the instances that are associated with the specified destination security groups. When specifying an inbound rule for your security group in a VPC, the <code>IpPermissions</code> must include a source for the traffic.</p> <p>You specify a protocol for each rule (for example, TCP). For TCP and UDP, you must also specify the destination port or port range. For ICMP/ICMPv6, you must also specify the ICMP/ICMPv6 type and code. You can use -1 to mean all types or all codes.</p> <p>Rule changes are propagated to instances within the security group as quickly as possible. However, a small delay might occur.</p> <p>For more information about VPC security group quotas, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html">Amazon VPC quotas</a>.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      operationId: 'POST_AuthorizeSecurityGroupIngress',
    },
  })
