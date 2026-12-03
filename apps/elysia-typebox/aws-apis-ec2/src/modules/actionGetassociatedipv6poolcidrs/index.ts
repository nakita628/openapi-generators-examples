import { Elysia, t } from 'elysia'
import { ActionGetassociatedipv6poolcidrsModel } from './model'

export const actionGetassociatedipv6poolcidrs = new Elysia()
  .get('/#Action=GetAssociatedIpv6PoolCidrs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetassociatedipv6poolcidrsModel.GET_GetAssociatedIpv6PoolCidrsQuery,
    headers: ActionGetassociatedipv6poolcidrsModel.GET_GetAssociatedIpv6PoolCidrsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about the IPv6 CIDR block associations for a specified IPv6 address pool.',
      operationId: 'GET_GetAssociatedIpv6PoolCidrs',
    },
  })
  .post('/#Action=GetAssociatedIpv6PoolCidrs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetassociatedipv6poolcidrsModel.POST_GetAssociatedIpv6PoolCidrsQuery,
    headers: ActionGetassociatedipv6poolcidrsModel.POST_GetAssociatedIpv6PoolCidrsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about the IPv6 CIDR block associations for a specified IPv6 address pool.',
      operationId: 'POST_GetAssociatedIpv6PoolCidrs',
    },
  })
