import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionGetipamdiscoveredresourcecidrsModel } from './model'

export const actionGetipamdiscoveredresourcecidrs = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=GetIpamDiscoveredResourceCidrs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetipamdiscoveredresourcecidrsModel.GET_GetIpamDiscoveredResourceCidrsQuery,
    headers: ActionGetipamdiscoveredresourcecidrsModel.GET_GetIpamDiscoveredResourceCidrsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns the resource CIDRs that are monitored as part of a resource discovery. A discovered resource is a resource CIDR monitored under a resource discovery. The following resources can be discovered: VPCs, Public IPv4 pools, VPC subnets, and Elastic IP addresses. ',
      operationId: 'GET_GetIpamDiscoveredResourceCidrs',
    },
  })
  .post('/#Action=GetIpamDiscoveredResourceCidrs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetipamdiscoveredresourcecidrsModel.POST_GetIpamDiscoveredResourceCidrsQuery,
    headers: ActionGetipamdiscoveredresourcecidrsModel.POST_GetIpamDiscoveredResourceCidrsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns the resource CIDRs that are monitored as part of a resource discovery. A discovered resource is a resource CIDR monitored under a resource discovery. The following resources can be discovered: VPCs, Public IPv4 pools, VPC subnets, and Elastic IP addresses. ',
      operationId: 'POST_GetIpamDiscoveredResourceCidrs',
    },
  })
