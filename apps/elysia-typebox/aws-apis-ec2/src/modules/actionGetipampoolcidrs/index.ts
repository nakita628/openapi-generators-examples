import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionGetipampoolcidrsModel } from './model'

export const actionGetipampoolcidrs = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=GetIpamPoolCidrs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetipampoolcidrsModel.GET_GetIpamPoolCidrsQuery,
    headers: ActionGetipampoolcidrsModel.GET_GetIpamPoolCidrsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Get the CIDRs provisioned to an IPAM pool.',
      operationId: 'GET_GetIpamPoolCidrs',
    },
  })
  .post('/#Action=GetIpamPoolCidrs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetipampoolcidrsModel.POST_GetIpamPoolCidrsQuery,
    headers: ActionGetipampoolcidrsModel.POST_GetIpamPoolCidrsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Get the CIDRs provisioned to an IPAM pool.',
      operationId: 'POST_GetIpamPoolCidrs',
    },
  })
