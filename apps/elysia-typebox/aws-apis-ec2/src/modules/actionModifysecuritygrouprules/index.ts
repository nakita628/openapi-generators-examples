import { Elysia, t } from 'elysia'
import {
  IntegerSchema,
  PrefixListResourceIdSchema,
  SecurityGroupIdSchema,
  SecurityGroupRuleIdSchema,
  SecurityGroupRuleRequestSchema,
  SecurityGroupRuleUpdateSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionModifysecuritygrouprulesModel } from './model'

export const actionModifysecuritygrouprules = new Elysia()
  .model({
    Integer: IntegerSchema,
    PrefixListResourceId: PrefixListResourceIdSchema,
    SecurityGroupId: SecurityGroupIdSchema,
    SecurityGroupRuleId: SecurityGroupRuleIdSchema,
    SecurityGroupRuleRequest: SecurityGroupRuleRequestSchema,
    SecurityGroupRuleUpdate: SecurityGroupRuleUpdateSchema,
    String: StringSchema,
  })
  .get('/#Action=ModifySecurityGroupRules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifysecuritygrouprulesModel.GET_ModifySecurityGroupRulesQuery,
    headers: ActionModifysecuritygrouprulesModel.GET_ModifySecurityGroupRulesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the rules of a security group.',
      operationId: 'GET_ModifySecurityGroupRules',
    },
  })
  .post('/#Action=ModifySecurityGroupRules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifysecuritygrouprulesModel.POST_ModifySecurityGroupRulesQuery,
    headers: ActionModifysecuritygrouprulesModel.POST_ModifySecurityGroupRulesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the rules of a security group.',
      operationId: 'POST_ModifySecurityGroupRules',
    },
  })
