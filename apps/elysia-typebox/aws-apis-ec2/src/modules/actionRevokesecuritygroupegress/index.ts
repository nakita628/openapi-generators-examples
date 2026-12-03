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
  StringSchema,
  UserIdGroupPairSchema,
  UserIdGroupPairListSchema,
} from '../../components/schemas'
import { ActionRevokesecuritygroupegressModel } from './model'

export const actionRevokesecuritygroupegress = new Elysia()
  .model({
    Integer: IntegerSchema,
    IpPermission: IpPermissionSchema,
    IpRange: IpRangeSchema,
    IpRangeList: IpRangeListSchema,
    Ipv6Range: Ipv6RangeSchema,
    Ipv6RangeList: Ipv6RangeListSchema,
    PrefixListId: PrefixListIdSchema,
    PrefixListIdList: PrefixListIdListSchema,
    String: StringSchema,
    UserIdGroupPair: UserIdGroupPairSchema,
    UserIdGroupPairList: UserIdGroupPairListSchema,
  })
  .get('/#Action=RevokeSecurityGroupEgress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRevokesecuritygroupegressModel.GET_RevokeSecurityGroupEgressQuery,
    headers: ActionRevokesecuritygroupegressModel.GET_RevokeSecurityGroupEgressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>[VPC only] Removes the specified outbound (egress) rules from a security group for EC2-VPC. This action does not apply to security groups for use in EC2-Classic.</p> <p>You can specify rules using either rule IDs or security group rule properties. If you use rule properties, the values that you specify (for example, ports) must match the existing rule's values exactly. Each rule has a protocol, from and to ports, and destination (CIDR range, security group, or prefix list). For the TCP and UDP protocols, you must also specify the destination port or range of ports. For the ICMP protocol, you must also specify the ICMP type and code. If the security group rule has a description, you do not need to specify the description to revoke the rule.</p> <p>[Default VPC] If the values you specify do not match the existing rule's values, no error is returned, and the output describes the security group rules that were not revoked.</p> <p>Amazon Web Services recommends that you describe the security group to verify that the rules were removed.</p> <p>Rule changes are propagated to instances within the security group as quickly as possible. However, a small delay might occur.</p>",
      operationId: 'GET_RevokeSecurityGroupEgress',
    },
  })
  .post('/#Action=RevokeSecurityGroupEgress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRevokesecuritygroupegressModel.POST_RevokeSecurityGroupEgressQuery,
    headers: ActionRevokesecuritygroupegressModel.POST_RevokeSecurityGroupEgressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>[VPC only] Removes the specified outbound (egress) rules from a security group for EC2-VPC. This action does not apply to security groups for use in EC2-Classic.</p> <p>You can specify rules using either rule IDs or security group rule properties. If you use rule properties, the values that you specify (for example, ports) must match the existing rule's values exactly. Each rule has a protocol, from and to ports, and destination (CIDR range, security group, or prefix list). For the TCP and UDP protocols, you must also specify the destination port or range of ports. For the ICMP protocol, you must also specify the ICMP type and code. If the security group rule has a description, you do not need to specify the description to revoke the rule.</p> <p>[Default VPC] If the values you specify do not match the existing rule's values, no error is returned, and the output describes the security group rules that were not revoked.</p> <p>Amazon Web Services recommends that you describe the security group to verify that the rules were removed.</p> <p>Rule changes are propagated to instances within the security group as quickly as possible. However, a small delay might occur.</p>",
      operationId: 'POST_RevokeSecurityGroupEgress',
    },
  })
