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
import { ActionUpdatesecuritygroupruledescriptionsingressModel } from './model'

export const actionUpdatesecuritygroupruledescriptionsingress = new Elysia()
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
  .get('/#Action=UpdateSecurityGroupRuleDescriptionsIngress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionUpdatesecuritygroupruledescriptionsingressModel.GET_UpdateSecurityGroupRuleDescriptionsIngressQuery,
    headers:
      ActionUpdatesecuritygroupruledescriptionsingressModel.GET_UpdateSecurityGroupRuleDescriptionsIngressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Updates the description of an ingress (inbound) security group rule. You can replace an existing description, or add a description to a rule that did not have one previously. You can remove a description for a security group rule by omitting the description parameter in the request.',
      operationId: 'GET_UpdateSecurityGroupRuleDescriptionsIngress',
    },
  })
  .post('/#Action=UpdateSecurityGroupRuleDescriptionsIngress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionUpdatesecuritygroupruledescriptionsingressModel.POST_UpdateSecurityGroupRuleDescriptionsIngressQuery,
    headers:
      ActionUpdatesecuritygroupruledescriptionsingressModel.POST_UpdateSecurityGroupRuleDescriptionsIngressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Updates the description of an ingress (inbound) security group rule. You can replace an existing description, or add a description to a rule that did not have one previously. You can remove a description for a security group rule by omitting the description parameter in the request.',
      operationId: 'POST_UpdateSecurityGroupRuleDescriptionsIngress',
    },
  })
