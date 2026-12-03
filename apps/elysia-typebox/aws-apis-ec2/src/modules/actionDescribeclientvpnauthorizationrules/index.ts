import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeclientvpnauthorizationrulesModel } from './model'

export const actionDescribeclientvpnauthorizationrules = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeClientVpnAuthorizationRules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeclientvpnauthorizationrulesModel.GET_DescribeClientVpnAuthorizationRulesQuery,
    headers:
      ActionDescribeclientvpnauthorizationrulesModel.GET_DescribeClientVpnAuthorizationRulesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the authorization rules for a specified Client VPN endpoint.',
      operationId: 'GET_DescribeClientVpnAuthorizationRules',
    },
  })
  .post('/#Action=DescribeClientVpnAuthorizationRules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeclientvpnauthorizationrulesModel.POST_DescribeClientVpnAuthorizationRulesQuery,
    headers:
      ActionDescribeclientvpnauthorizationrulesModel.POST_DescribeClientVpnAuthorizationRulesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the authorization rules for a specified Client VPN endpoint.',
      operationId: 'POST_DescribeClientVpnAuthorizationRules',
    },
  })
