import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeipamresourcediscoveryassociationsModel } from './model'

export const actionDescribeipamresourcediscoveryassociations = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeIpamResourceDiscoveryAssociations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeipamresourcediscoveryassociationsModel.GET_DescribeIpamResourceDiscoveryAssociationsQuery,
    headers:
      ActionDescribeipamresourcediscoveryassociationsModel.GET_DescribeIpamResourceDiscoveryAssociationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes resource discovery association with an Amazon VPC IPAM. An associated resource discovery is a resource discovery that has been associated with an IPAM..',
      operationId: 'GET_DescribeIpamResourceDiscoveryAssociations',
    },
  })
  .post('/#Action=DescribeIpamResourceDiscoveryAssociations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeipamresourcediscoveryassociationsModel.POST_DescribeIpamResourceDiscoveryAssociationsQuery,
    headers:
      ActionDescribeipamresourcediscoveryassociationsModel.POST_DescribeIpamResourceDiscoveryAssociationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes resource discovery association with an Amazon VPC IPAM. An associated resource discovery is a resource discovery that has been associated with an IPAM..',
      operationId: 'POST_DescribeIpamResourceDiscoveryAssociations',
    },
  })
