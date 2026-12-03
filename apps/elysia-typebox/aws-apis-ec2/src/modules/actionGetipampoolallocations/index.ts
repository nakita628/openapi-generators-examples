import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionGetipampoolallocationsModel } from './model'

export const actionGetipampoolallocations = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=GetIpamPoolAllocations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetipampoolallocationsModel.GET_GetIpamPoolAllocationsQuery,
    headers: ActionGetipampoolallocationsModel.GET_GetIpamPoolAllocationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Get a list of all the CIDR allocations in an IPAM pool.</p> <note> <p>If you use this action after <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_AllocateIpamPoolCidr.html">AllocateIpamPoolCidr</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ReleaseIpamPoolAllocation.html">ReleaseIpamPoolAllocation</a>, note that all EC2 API actions follow an <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/query-api-troubleshooting.html#eventual-consistency">eventual consistency</a> model.</p> </note>',
      operationId: 'GET_GetIpamPoolAllocations',
    },
  })
  .post('/#Action=GetIpamPoolAllocations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetipampoolallocationsModel.POST_GetIpamPoolAllocationsQuery,
    headers: ActionGetipampoolallocationsModel.POST_GetIpamPoolAllocationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Get a list of all the CIDR allocations in an IPAM pool.</p> <note> <p>If you use this action after <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_AllocateIpamPoolCidr.html">AllocateIpamPoolCidr</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ReleaseIpamPoolAllocation.html">ReleaseIpamPoolAllocation</a>, note that all EC2 API actions follow an <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/query-api-troubleshooting.html#eventual-consistency">eventual consistency</a> model.</p> </note>',
      operationId: 'POST_GetIpamPoolAllocations',
    },
  })
