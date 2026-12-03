import { Elysia, t } from 'elysia'
import {
  AddIpamOperatingRegionSchema,
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreateipamresourcediscoveryModel } from './model'

export const actionCreateipamresourcediscovery = new Elysia()
  .model({
    AddIpamOperatingRegion: AddIpamOperatingRegionSchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateIpamResourceDiscovery', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateipamresourcediscoveryModel.GET_CreateIpamResourceDiscoveryQuery,
    headers: ActionCreateipamresourcediscoveryModel.GET_CreateIpamResourceDiscoveryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates an IPAM resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
      operationId: 'GET_CreateIpamResourceDiscovery',
    },
  })
  .post('/#Action=CreateIpamResourceDiscovery', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateipamresourcediscoveryModel.POST_CreateIpamResourceDiscoveryQuery,
    headers: ActionCreateipamresourcediscoveryModel.POST_CreateIpamResourceDiscoveryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates an IPAM resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
      operationId: 'POST_CreateIpamResourceDiscovery',
    },
  })
