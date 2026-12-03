import { Elysia } from 'elysia'
import {
  AlertSchema,
  BadBinariesSchema,
  BadBinaryInfoSchema,
  ClusterReplicationConfigSchema,
  CreateNexusEndpointRequestSchema,
  CreateNexusEndpointResponseSchema,
  DeleteNexusEndpointResponseSchema,
  DescribeNamespaceResponseSchema,
  EndpointSchema,
  EndpointSpecSchema,
  EndpointTargetSchema,
  EndpointTargetExternalSchema,
  EndpointTargetWorkerSchema,
  FailoverStatusSchema,
  GetClusterInfoResponseSchema,
  GetNexusEndpointResponseSchema,
  GoogleProtobufAnySchema,
  ListNamespacesResponseSchema,
  ListNexusEndpointsResponseSchema,
  ListSearchAttributesResponseSchema,
  NamespaceConfigSchema,
  NamespaceInfoSchema,
  NamespaceInfoCapabilitiesSchema,
  NamespaceInfoLimitsSchema,
  NamespaceReplicationConfigSchema,
  PayloadSchema,
  RegisterNamespaceRequestSchema,
  RegisterNamespaceResponseSchema,
  ReleaseInfoSchema,
  StatusSchema,
  UpdateNamespaceInfoSchema,
  UpdateNamespaceRequestSchema,
  UpdateNamespaceResponseSchema,
  UpdateNexusEndpointRequestSchema,
  UpdateNexusEndpointResponseSchema,
  VersionInfoSchema,
} from '../../components/schemas'
import { ClusterModel } from './model'

export const cluster = new Elysia()
  .model({
    Alert: AlertSchema,
    BadBinaries: BadBinariesSchema,
    BadBinaryInfo: BadBinaryInfoSchema,
    ClusterReplicationConfig: ClusterReplicationConfigSchema,
    CreateNexusEndpointRequest: CreateNexusEndpointRequestSchema,
    CreateNexusEndpointResponse: CreateNexusEndpointResponseSchema,
    DeleteNexusEndpointResponse: DeleteNexusEndpointResponseSchema,
    DescribeNamespaceResponse: DescribeNamespaceResponseSchema,
    Endpoint: EndpointSchema,
    EndpointSpec: EndpointSpecSchema,
    EndpointTarget: EndpointTargetSchema,
    EndpointTargetExternal: EndpointTargetExternalSchema,
    EndpointTargetWorker: EndpointTargetWorkerSchema,
    FailoverStatus: FailoverStatusSchema,
    GetClusterInfoResponse: GetClusterInfoResponseSchema,
    GetNexusEndpointResponse: GetNexusEndpointResponseSchema,
    GoogleProtobufAny: GoogleProtobufAnySchema,
    ListNamespacesResponse: ListNamespacesResponseSchema,
    ListNexusEndpointsResponse: ListNexusEndpointsResponseSchema,
    ListSearchAttributesResponse: ListSearchAttributesResponseSchema,
    NamespaceConfig: NamespaceConfigSchema,
    NamespaceInfo: NamespaceInfoSchema,
    NamespaceInfoCapabilities: NamespaceInfoCapabilitiesSchema,
    NamespaceInfoLimits: NamespaceInfoLimitsSchema,
    NamespaceReplicationConfig: NamespaceReplicationConfigSchema,
    Payload: PayloadSchema,
    RegisterNamespaceRequest: RegisterNamespaceRequestSchema,
    RegisterNamespaceResponse: RegisterNamespaceResponseSchema,
    ReleaseInfo: ReleaseInfoSchema,
    Status: StatusSchema,
    UpdateNamespaceInfo: UpdateNamespaceInfoSchema,
    UpdateNamespaceRequest: UpdateNamespaceRequestSchema,
    UpdateNamespaceResponse: UpdateNamespaceResponseSchema,
    UpdateNexusEndpointRequest: UpdateNexusEndpointRequestSchema,
    UpdateNexusEndpointResponse: UpdateNexusEndpointResponseSchema,
    VersionInfo: VersionInfoSchema,
  })
  .get('/cluster', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetClusterInfoResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description: 'GetClusterInfo returns information about temporal cluster',
      operationId: 'GetClusterInfo',
    },
  })
  .get('/cluster/namespaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClusterModel.ListNamespacesQuery,
    response: { 200: 'ListNamespacesResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description: 'ListNamespaces returns the information and configuration for all namespaces.',
      operationId: 'ListNamespaces',
    },
  })
  .post('/cluster/namespaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RegisterNamespaceRequest',
    response: { 200: 'RegisterNamespaceResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'RegisterNamespace creates a new namespace which can be used as a container for all resources.\n\n A Namespace is a top level entity within Temporal, and is used as a container for resources\n like workflow executions, task queues, etc. A Namespace acts as a sandbox and provides\n isolation for all resources within the namespace. All resources belongs to exactly one\n namespace.',
      operationId: 'RegisterNamespace',
    },
  })
  .get('/cluster/namespaces/:namespace', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClusterModel.DescribeNamespaceParams,
    query: ClusterModel.DescribeNamespaceQuery,
    response: { 200: 'DescribeNamespaceResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'DescribeNamespace returns the information and configuration for a registered namespace.',
      operationId: 'DescribeNamespace',
    },
  })
  .get('/cluster/namespaces/:namespace/search-attributes', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClusterModel.ListSearchAttributesParams,
    response: { 200: 'ListSearchAttributesResponse', default: 'Status' },
    detail: {
      tags: ['OperatorService'],
      description:
        'ListSearchAttributes returns comprehensive information about search attributes.',
      operationId: 'ListSearchAttributes',
    },
  })
  .post('/cluster/namespaces/:namespace/update', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClusterModel.UpdateNamespaceParams,
    body: 'UpdateNamespaceRequest',
    response: { 200: 'UpdateNamespaceResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description:
        'UpdateNamespace is used to update the information and configuration of a registered\n namespace.',
      operationId: 'UpdateNamespace',
    },
  })
  .get('/cluster/nexus/endpoints', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClusterModel.ListNexusEndpointsQuery,
    response: { 200: 'ListNexusEndpointsResponse', default: 'Status' },
    detail: {
      tags: ['OperatorService'],
      description:
        "List all Nexus endpoints for the cluster, sorted by ID in ascending order. Set page_token in the request to the\n next_page_token field of the previous response to get the next page of results. An empty next_page_token\n indicates that there are no more results. During pagination, a newly added service with an ID lexicographically\n earlier than the previous page's last endpoint's ID may be missed.",
      operationId: 'ListNexusEndpoints',
    },
  })
  .post('/cluster/nexus/endpoints', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateNexusEndpointRequest',
    response: { 200: 'CreateNexusEndpointResponse', default: 'Status' },
    detail: {
      tags: ['OperatorService'],
      description:
        'Create a Nexus endpoint. This will fail if an endpoint with the same name is already registered with a status of\n ALREADY_EXISTS.\n Returns the created endpoint with its initial version. You may use this version for subsequent updates.',
      operationId: 'CreateNexusEndpoint',
    },
  })
  .get('/cluster/nexus/endpoints/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClusterModel.GetNexusEndpointParams,
    response: { 200: 'GetNexusEndpointResponse', default: 'Status' },
    detail: {
      tags: ['OperatorService'],
      description:
        'Get a registered Nexus endpoint by ID. The returned version can be used for optimistic updates.',
      operationId: 'GetNexusEndpoint',
    },
  })
  .delete('/cluster/nexus/endpoints/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClusterModel.DeleteNexusEndpointParams,
    query: ClusterModel.DeleteNexusEndpointQuery,
    response: { 200: 'DeleteNexusEndpointResponse', default: 'Status' },
    detail: {
      tags: ['OperatorService'],
      description: 'Delete an incoming Nexus service by ID.',
      operationId: 'DeleteNexusEndpoint',
    },
  })
  .post('/cluster/nexus/endpoints/:id/update', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClusterModel.UpdateNexusEndpointParams,
    body: 'UpdateNexusEndpointRequest',
    response: { 200: 'UpdateNexusEndpointResponse', default: 'Status' },
    detail: {
      tags: ['OperatorService'],
      description:
        "Optimistically update a Nexus endpoint based on provided version as obtained via the `GetNexusEndpoint` or\n `ListNexusEndpointResponse` APIs. This will fail with a status of FAILED_PRECONDITION if the version does not\n match.\n Returns the updated endpoint with its updated version. You may use this version for subsequent updates. You don't\n need to increment the version yourself. The server will increment the version for you after each update.",
      operationId: 'UpdateNexusEndpoint',
    },
  })
