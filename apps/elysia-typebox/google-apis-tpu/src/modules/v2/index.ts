import { Elysia } from 'elysia'
import {
  AcceleratorConfigSchema,
  AcceleratorTypeSchema,
  AccessConfigSchema,
  AttachedDiskSchema,
  EmptySchema,
  ListAcceleratorTypesResponseSchema,
  ListLocationsResponseSchema,
  ListNodesResponseSchema,
  ListOperationsResponseSchema,
  ListRuntimeVersionsResponseSchema,
  LocationSchema,
  NetworkConfigSchema,
  NetworkEndpointSchema,
  NodeSchema,
  OperationSchema,
  RuntimeVersionSchema,
  SchedulingConfigSchema,
  ServiceAccountSchema,
  ShieldedInstanceConfigSchema,
  StatusSchema,
  SymptomSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    AcceleratorConfig: AcceleratorConfigSchema,
    AcceleratorType: AcceleratorTypeSchema,
    AccessConfig: AccessConfigSchema,
    AttachedDisk: AttachedDiskSchema,
    Empty: EmptySchema,
    ListAcceleratorTypesResponse: ListAcceleratorTypesResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListNodesResponse: ListNodesResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListRuntimeVersionsResponse: ListRuntimeVersionsResponseSchema,
    Location: LocationSchema,
    NetworkConfig: NetworkConfigSchema,
    NetworkEndpoint: NetworkEndpointSchema,
    Node: NodeSchema,
    Operation: OperationSchema,
    RuntimeVersion: RuntimeVersionSchema,
    SchedulingConfig: SchedulingConfigSchema,
    ServiceAccount: ServiceAccountSchema,
    ShieldedInstanceConfig: ShieldedInstanceConfigSchema,
    Status: StatusSchema,
    Symptom: SymptomSchema,
  })
  .get('/v2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.tpuProjectsLocationsRuntimeVersionsGetParams,
    query: V2Model.tpuProjectsLocationsRuntimeVersionsGetQuery,
    response: { 200: 'RuntimeVersion' },
    detail: {
      tags: ['projects'],
      description: 'Gets a runtime version.',
      operationId: 'tpu.projects.locations.runtimeVersions.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.tpuProjectsLocationsOperationsDeleteParams,
    query: V2Model.tpuProjectsLocationsOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'tpu.projects.locations.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v2/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.tpuProjectsLocationsNodesPatchParams,
    query: V2Model.tpuProjectsLocationsNodesPatchQuery,
    body: 'Node',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Updates the configurations of a node.',
      operationId: 'tpu.projects.locations.nodes.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.tpuProjectsLocationsListParams,
    query: V2Model.tpuProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'tpu.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.tpuProjectsLocationsOperationsListParams,
    query: V2Model.tpuProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'tpu.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/acceleratorTypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.tpuProjectsLocationsAcceleratorTypesListParams,
    query: V2Model.tpuProjectsLocationsAcceleratorTypesListQuery,
    response: { 200: 'ListAcceleratorTypesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists accelerator types supported by this API.',
      operationId: 'tpu.projects.locations.acceleratorTypes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/nodes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.tpuProjectsLocationsNodesListParams,
    query: V2Model.tpuProjectsLocationsNodesListQuery,
    response: { 200: 'ListNodesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists nodes.',
      operationId: 'tpu.projects.locations.nodes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/:parent/nodes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.tpuProjectsLocationsNodesCreateParams,
    query: V2Model.tpuProjectsLocationsNodesCreateQuery,
    body: 'Node',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a node.',
      operationId: 'tpu.projects.locations.nodes.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/runtimeVersions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.tpuProjectsLocationsRuntimeVersionsListParams,
    query: V2Model.tpuProjectsLocationsRuntimeVersionsListQuery,
    response: { 200: 'ListRuntimeVersionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists runtime versions supported by this API.',
      operationId: 'tpu.projects.locations.runtimeVersions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
