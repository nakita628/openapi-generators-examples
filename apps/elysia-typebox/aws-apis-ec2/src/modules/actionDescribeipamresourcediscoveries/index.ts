import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeipamresourcediscoveriesModel } from './model'

export const actionDescribeipamresourcediscoveries = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeIpamResourceDiscoveries', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeipamresourcediscoveriesModel.GET_DescribeIpamResourceDiscoveriesQuery,
    headers: ActionDescribeipamresourcediscoveriesModel.GET_DescribeIpamResourceDiscoveriesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes IPAM resource discoveries. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
      operationId: 'GET_DescribeIpamResourceDiscoveries',
    },
  })
  .post('/#Action=DescribeIpamResourceDiscoveries', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeipamresourcediscoveriesModel.POST_DescribeIpamResourceDiscoveriesQuery,
    headers: ActionDescribeipamresourcediscoveriesModel.POST_DescribeIpamResourceDiscoveriesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes IPAM resource discoveries. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
      operationId: 'POST_DescribeIpamResourceDiscoveries',
    },
  })
