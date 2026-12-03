import { Elysia, t } from 'elysia'
import { ActionDisassociateipamresourcediscoveryModel } from './model'

export const actionDisassociateipamresourcediscovery = new Elysia()
  .get('/#Action=DisassociateIpamResourceDiscovery', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisassociateipamresourcediscoveryModel.GET_DisassociateIpamResourceDiscoveryQuery,
    headers:
      ActionDisassociateipamresourcediscoveryModel.GET_DisassociateIpamResourceDiscoveryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Disassociates a resource discovery from an Amazon VPC IPAM. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
      operationId: 'GET_DisassociateIpamResourceDiscovery',
    },
  })
  .post('/#Action=DisassociateIpamResourceDiscovery', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisassociateipamresourcediscoveryModel.POST_DisassociateIpamResourceDiscoveryQuery,
    headers:
      ActionDisassociateipamresourcediscoveryModel.POST_DisassociateIpamResourceDiscoveryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Disassociates a resource discovery from an Amazon VPC IPAM. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
      operationId: 'POST_DisassociateIpamResourceDiscovery',
    },
  })
