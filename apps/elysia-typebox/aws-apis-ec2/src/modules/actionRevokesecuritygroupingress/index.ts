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
import { ActionRevokesecuritygroupingressModel } from './model'

export const actionRevokesecuritygroupingress = new Elysia()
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
  .get('/#Action=RevokeSecurityGroupIngress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRevokesecuritygroupingressModel.GET_RevokeSecurityGroupIngressQuery,
    headers: ActionRevokesecuritygroupingressModel.GET_RevokeSecurityGroupIngressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Removes the specified inbound (ingress) rules from a security group.</p> <p>You can specify rules using either rule IDs or security group rule properties. If you use rule properties, the values that you specify (for example, ports) must match the existing rule\'s values exactly. Each rule has a protocol, from and to ports, and source (CIDR range, security group, or prefix list). For the TCP and UDP protocols, you must also specify the destination port or range of ports. For the ICMP protocol, you must also specify the ICMP type and code. If the security group rule has a description, you do not need to specify the description to revoke the rule.</p> <p>[EC2-Classic, default VPC] If the values you specify do not match the existing rule\'s values, no error is returned, and the output describes the security group rules that were not revoked.</p> <p>Amazon Web Services recommends that you describe the security group to verify that the rules were removed.</p> <p>Rule changes are propagated to instances within the security group as quickly as possible. However, a small delay might occur.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      operationId: 'GET_RevokeSecurityGroupIngress',
    },
  })
  .post('/#Action=RevokeSecurityGroupIngress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRevokesecuritygroupingressModel.POST_RevokeSecurityGroupIngressQuery,
    headers: ActionRevokesecuritygroupingressModel.POST_RevokeSecurityGroupIngressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Removes the specified inbound (ingress) rules from a security group.</p> <p>You can specify rules using either rule IDs or security group rule properties. If you use rule properties, the values that you specify (for example, ports) must match the existing rule\'s values exactly. Each rule has a protocol, from and to ports, and source (CIDR range, security group, or prefix list). For the TCP and UDP protocols, you must also specify the destination port or range of ports. For the ICMP protocol, you must also specify the ICMP type and code. If the security group rule has a description, you do not need to specify the description to revoke the rule.</p> <p>[EC2-Classic, default VPC] If the values you specify do not match the existing rule\'s values, no error is returned, and the output describes the security group rules that were not revoked.</p> <p>Amazon Web Services recommends that you describe the security group to verify that the rules were removed.</p> <p>Rule changes are propagated to instances within the security group as quickly as possible. However, a small delay might occur.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>',
      operationId: 'POST_RevokeSecurityGroupIngress',
    },
  })
