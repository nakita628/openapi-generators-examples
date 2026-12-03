import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionGetipamresourcecidrsModel } from './model'

export const actionGetipamresourcecidrs = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=GetIpamResourceCidrs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetipamresourcecidrsModel.GET_GetIpamResourceCidrsQuery,
    headers: ActionGetipamresourcecidrsModel.GET_GetIpamResourceCidrsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns resource CIDRs managed by IPAM in a given scope. If an IPAM is associated with more than one resource discovery, the resource CIDRs across all of the resource discoveries is returned. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
      operationId: 'GET_GetIpamResourceCidrs',
    },
  })
  .post('/#Action=GetIpamResourceCidrs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetipamresourcecidrsModel.POST_GetIpamResourceCidrsQuery,
    headers: ActionGetipamresourcecidrsModel.POST_GetIpamResourceCidrsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns resource CIDRs managed by IPAM in a given scope. If an IPAM is associated with more than one resource discovery, the resource CIDRs across all of the resource discoveries is returned. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
      operationId: 'POST_GetIpamResourceCidrs',
    },
  })
