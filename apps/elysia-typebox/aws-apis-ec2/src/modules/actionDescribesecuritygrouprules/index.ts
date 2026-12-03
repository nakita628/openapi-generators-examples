import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribesecuritygrouprulesModel } from './model'

export const actionDescribesecuritygrouprules = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeSecurityGroupRules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribesecuritygrouprulesModel.GET_DescribeSecurityGroupRulesQuery,
    headers: ActionDescribesecuritygrouprulesModel.GET_DescribeSecurityGroupRulesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more of your security group rules.',
      operationId: 'GET_DescribeSecurityGroupRules',
    },
  })
  .post('/#Action=DescribeSecurityGroupRules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribesecuritygrouprulesModel.POST_DescribeSecurityGroupRulesQuery,
    headers: ActionDescribesecuritygrouprulesModel.POST_DescribeSecurityGroupRulesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more of your security group rules.',
      operationId: 'POST_DescribeSecurityGroupRules',
    },
  })
