import { Elysia, t } from 'elysia'
import { ActionDeleteipamresourcediscoveryModel } from './model'

export const actionDeleteipamresourcediscovery = new Elysia()
  .get('/#Action=DeleteIpamResourceDiscovery', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteipamresourcediscoveryModel.GET_DeleteIpamResourceDiscoveryQuery,
    headers: ActionDeleteipamresourcediscoveryModel.GET_DeleteIpamResourceDiscoveryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes an IPAM resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
      operationId: 'GET_DeleteIpamResourceDiscovery',
    },
  })
  .post('/#Action=DeleteIpamResourceDiscovery', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteipamresourcediscoveryModel.POST_DeleteIpamResourceDiscoveryQuery,
    headers: ActionDeleteipamresourcediscoveryModel.POST_DeleteIpamResourceDiscoveryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes an IPAM resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
      operationId: 'POST_DeleteIpamResourceDiscovery',
    },
  })
