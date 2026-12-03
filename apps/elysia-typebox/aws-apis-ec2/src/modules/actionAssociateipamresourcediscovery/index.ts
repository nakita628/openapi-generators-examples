import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionAssociateipamresourcediscoveryModel } from './model'

export const actionAssociateipamresourcediscovery = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=AssociateIpamResourceDiscovery', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociateipamresourcediscoveryModel.GET_AssociateIpamResourceDiscoveryQuery,
    headers: ActionAssociateipamresourcediscoveryModel.GET_AssociateIpamResourceDiscoveryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Associates an IPAM resource discovery with an Amazon VPC IPAM. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
      operationId: 'GET_AssociateIpamResourceDiscovery',
    },
  })
  .post('/#Action=AssociateIpamResourceDiscovery', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociateipamresourcediscoveryModel.POST_AssociateIpamResourceDiscoveryQuery,
    headers: ActionAssociateipamresourcediscoveryModel.POST_AssociateIpamResourceDiscoveryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Associates an IPAM resource discovery with an Amazon VPC IPAM. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
      operationId: 'POST_AssociateIpamResourceDiscovery',
    },
  })
