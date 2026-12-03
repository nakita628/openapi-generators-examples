import { Elysia, t } from 'elysia'
import { ActionUnassignipv6addressesModel } from './model'

export const actionUnassignipv6addresses = new Elysia()
  .get('/#Action=UnassignIpv6Addresses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUnassignipv6addressesModel.GET_UnassignIpv6AddressesQuery,
    headers: ActionUnassignipv6addressesModel.GET_UnassignIpv6AddressesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Unassigns one or more IPv6 addresses IPv4 Prefix Delegation prefixes from a network interface.',
      operationId: 'GET_UnassignIpv6Addresses',
    },
  })
  .post('/#Action=UnassignIpv6Addresses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUnassignipv6addressesModel.POST_UnassignIpv6AddressesQuery,
    headers: ActionUnassignipv6addressesModel.POST_UnassignIpv6AddressesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Unassigns one or more IPv6 addresses IPv4 Prefix Delegation prefixes from a network interface.',
      operationId: 'POST_UnassignIpv6Addresses',
    },
  })
