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
  SecurityGroupRuleDescriptionSchema,
  StringSchema,
  UserIdGroupPairSchema,
  UserIdGroupPairListSchema,
} from '../../components/schemas'
import { ActionUpdatesecuritygroupruledescriptionsegressModel } from './model'

export const actionUpdatesecuritygroupruledescriptionsegress = new Elysia()
  .model({
    Integer: IntegerSchema,
    IpPermission: IpPermissionSchema,
    IpRange: IpRangeSchema,
    IpRangeList: IpRangeListSchema,
    Ipv6Range: Ipv6RangeSchema,
    Ipv6RangeList: Ipv6RangeListSchema,
    PrefixListId: PrefixListIdSchema,
    PrefixListIdList: PrefixListIdListSchema,
    SecurityGroupRuleDescription: SecurityGroupRuleDescriptionSchema,
    String: StringSchema,
    UserIdGroupPair: UserIdGroupPairSchema,
    UserIdGroupPairList: UserIdGroupPairListSchema,
  })
  .get('/#Action=UpdateSecurityGroupRuleDescriptionsEgress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionUpdatesecuritygroupruledescriptionsegressModel.GET_UpdateSecurityGroupRuleDescriptionsEgressQuery,
    headers:
      ActionUpdatesecuritygroupruledescriptionsegressModel.GET_UpdateSecurityGroupRuleDescriptionsEgressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '[VPC only] Updates the description of an egress (outbound) security group rule. You can replace an existing description, or add a description to a rule that did not have one previously. You can remove a description for a security group rule by omitting the description parameter in the request.',
      operationId: 'GET_UpdateSecurityGroupRuleDescriptionsEgress',
    },
  })
  .post('/#Action=UpdateSecurityGroupRuleDescriptionsEgress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionUpdatesecuritygroupruledescriptionsegressModel.POST_UpdateSecurityGroupRuleDescriptionsEgressQuery,
    headers:
      ActionUpdatesecuritygroupruledescriptionsegressModel.POST_UpdateSecurityGroupRuleDescriptionsEgressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '[VPC only] Updates the description of an egress (outbound) security group rule. You can replace an existing description, or add a description to a rule that did not have one previously. You can remove a description for a security group rule by omitting the description parameter in the request.',
      operationId: 'POST_UpdateSecurityGroupRuleDescriptionsEgress',
    },
  })
