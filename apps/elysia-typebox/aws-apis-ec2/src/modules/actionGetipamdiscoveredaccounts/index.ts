import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionGetipamdiscoveredaccountsModel } from './model'

export const actionGetipamdiscoveredaccounts = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=GetIpamDiscoveredAccounts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetipamdiscoveredaccountsModel.GET_GetIpamDiscoveredAccountsQuery,
    headers: ActionGetipamdiscoveredaccountsModel.GET_GetIpamDiscoveredAccountsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets IPAM discovered accounts. A discovered account is an Amazon Web Services account that is monitored under a resource discovery. If you have integrated IPAM with Amazon Web Services Organizations, all accounts in the organization are discovered accounts. Only the IPAM account can get all discovered accounts in the organization.',
      operationId: 'GET_GetIpamDiscoveredAccounts',
    },
  })
  .post('/#Action=GetIpamDiscoveredAccounts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetipamdiscoveredaccountsModel.POST_GetIpamDiscoveredAccountsQuery,
    headers: ActionGetipamdiscoveredaccountsModel.POST_GetIpamDiscoveredAccountsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets IPAM discovered accounts. A discovered account is an Amazon Web Services account that is monitored under a resource discovery. If you have integrated IPAM with Amazon Web Services Organizations, all accounts in the organization are discovered accounts. Only the IPAM account can get all discovered accounts in the organization.',
      operationId: 'POST_GetIpamDiscoveredAccounts',
    },
  })
