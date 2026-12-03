import { Elysia, t } from 'elysia'
import {
  AddIpamOperatingRegionSchema,
  RemoveIpamOperatingRegionSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionModifyipamresourcediscoveryModel } from './model'

export const actionModifyipamresourcediscovery = new Elysia()
  .model({
    AddIpamOperatingRegion: AddIpamOperatingRegionSchema,
    RemoveIpamOperatingRegion: RemoveIpamOperatingRegionSchema,
    String: StringSchema,
  })
  .get('/#Action=ModifyIpamResourceDiscovery', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyipamresourcediscoveryModel.GET_ModifyIpamResourceDiscoveryQuery,
    headers: ActionModifyipamresourcediscoveryModel.GET_ModifyIpamResourceDiscoveryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies a resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
      operationId: 'GET_ModifyIpamResourceDiscovery',
    },
  })
  .post('/#Action=ModifyIpamResourceDiscovery', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyipamresourcediscoveryModel.POST_ModifyIpamResourceDiscoveryQuery,
    headers: ActionModifyipamresourcediscoveryModel.POST_ModifyIpamResourceDiscoveryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies a resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
      operationId: 'POST_ModifyIpamResourceDiscovery',
    },
  })
