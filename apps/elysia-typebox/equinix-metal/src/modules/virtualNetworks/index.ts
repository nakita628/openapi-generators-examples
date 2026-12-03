import { Elysia } from 'elysia'
import {
  ErrorSchema,
  HrefSchema,
  MetalGatewayLiteSchema,
  MetalGatewayStateSchema,
  VirtualNetworkSchema,
} from '../../components/schemas'
import { VirtualNetworksModel } from './model'

export const virtualNetworks = new Elysia()
  .model({
    Error: ErrorSchema,
    Href: HrefSchema,
    MetalGatewayLite: MetalGatewayLiteSchema,
    MetalGatewayState: MetalGatewayStateSchema,
    VirtualNetwork: VirtualNetworkSchema,
  })
  .get('/virtual-networks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VirtualNetworksModel.getVirtualNetworkParams,
    query: VirtualNetworksModel.getVirtualNetworkQuery,
    response: { 200: 'VirtualNetwork', 401: 'Error', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['VLANs'],
      summary: 'Get a virtual network',
      description: 'Get a virtual network.',
      operationId: 'getVirtualNetwork',
    },
  })
  .delete('/virtual-networks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VirtualNetworksModel.deleteVirtualNetworkParams,
    query: VirtualNetworksModel.deleteVirtualNetworkQuery,
    response: { 200: 'VirtualNetwork', 401: 'Error', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['VLANs'],
      summary: 'Delete a virtual network',
      description: 'Deletes a virtual network.',
      operationId: 'deleteVirtualNetwork',
    },
  })
