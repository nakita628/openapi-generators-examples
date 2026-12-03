import { Elysia, t } from 'elysia'
import {
  AttributeSchema,
  DNSConfigSchema,
  DrainMetadataSchema,
  DriverInfoSchema,
  NetworkResourceSchema,
  NodeCpuResourcesSchema,
  NodeDeviceSchema,
  NodeDeviceLocalitySchema,
  NodeDeviceResourceSchema,
  NodeDiskResourcesSchema,
  NodeListStubSchema,
  NodeMemoryResourcesSchema,
  NodeReservedCpuResourcesSchema,
  NodeReservedDiskResourcesSchema,
  NodeReservedMemoryResourcesSchema,
  NodeReservedNetworkResourcesSchema,
  NodeReservedResourcesSchema,
  NodeResourcesSchema,
  PortSchema,
} from '../../components/schemas'
import { NodesModel } from './model'

export const nodes = new Elysia()
  .model({
    Attribute: AttributeSchema,
    DNSConfig: DNSConfigSchema,
    DrainMetadata: DrainMetadataSchema,
    DriverInfo: DriverInfoSchema,
    NetworkResource: NetworkResourceSchema,
    NodeCpuResources: NodeCpuResourcesSchema,
    NodeDevice: NodeDeviceSchema,
    NodeDeviceLocality: NodeDeviceLocalitySchema,
    NodeDeviceResource: NodeDeviceResourceSchema,
    NodeDiskResources: NodeDiskResourcesSchema,
    NodeListStub: NodeListStubSchema,
    NodeMemoryResources: NodeMemoryResourcesSchema,
    NodeReservedCpuResources: NodeReservedCpuResourcesSchema,
    NodeReservedDiskResources: NodeReservedDiskResourcesSchema,
    NodeReservedMemoryResources: NodeReservedMemoryResourcesSchema,
    NodeReservedNetworkResources: NodeReservedNetworkResourcesSchema,
    NodeReservedResources: NodeReservedResourcesSchema,
    NodeResources: NodeResourcesSchema,
    Port: PortSchema,
  })
  .get('/nodes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NodesModel.GetNodesQuery,
    headers: NodesModel.GetNodesHeaders,
    response: {
      200: NodesModel.GetNodesResponse200,
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Nodes'], operationId: 'GetNodes', security: [{ 'X-Nomad-Token': [] }] },
  })
