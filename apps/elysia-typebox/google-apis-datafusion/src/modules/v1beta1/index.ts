import { Elysia } from 'elysia'
import {
  AcceleratorSchema,
  AuditConfigSchema,
  AuditLogConfigSchema,
  BindingSchema,
  CryptoKeyConfigSchema,
  DnsPeeringSchema,
  EmptySchema,
  EventPublishConfigSchema,
  ExprSchema,
  IAMPolicySchema,
  InstanceSchema,
  ListAvailableVersionsResponseSchema,
  ListDnsPeeringsResponseSchema,
  ListInstancesResponseSchema,
  ListLocationsResponseSchema,
  ListNamespacesResponseSchema,
  ListOperationsResponseSchema,
  LocationSchema,
  NamespaceSchema,
  NetworkConfigSchema,
  OperationSchema,
  PolicySchema,
  StatusSchema,
  VersionSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    Accelerator: AcceleratorSchema,
    AuditConfig: AuditConfigSchema,
    AuditLogConfig: AuditLogConfigSchema,
    Binding: BindingSchema,
    CryptoKeyConfig: CryptoKeyConfigSchema,
    DnsPeering: DnsPeeringSchema,
    Empty: EmptySchema,
    EventPublishConfig: EventPublishConfigSchema,
    Expr: ExprSchema,
    IAMPolicy: IAMPolicySchema,
    Instance: InstanceSchema,
    ListAvailableVersionsResponse: ListAvailableVersionsResponseSchema,
    ListDnsPeeringsResponse: ListDnsPeeringsResponseSchema,
    ListInstancesResponse: ListInstancesResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListNamespacesResponse: ListNamespacesResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    Location: LocationSchema,
    Namespace: NamespaceSchema,
    NetworkConfig: NetworkConfigSchema,
    Operation: OperationSchema,
    Policy: PolicySchema,
    Status: StatusSchema,
    Version: VersionSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datafusionProjectsLocationsOperationsGetParams,
    query: V1beta1Model.datafusionProjectsLocationsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'datafusion.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datafusionProjectsLocationsOperationsDeleteParams,
    query: V1beta1Model.datafusionProjectsLocationsOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'datafusion.projects.locations.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datafusionProjectsLocationsInstancesPatchParams,
    query: V1beta1Model.datafusionProjectsLocationsInstancesPatchQuery,
    body: 'Instance',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Updates a single Data Fusion instance.',
      operationId: 'datafusion.projects.locations.instances.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datafusionProjectsLocationsListParams,
    query: V1beta1Model.datafusionProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'datafusion.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datafusionProjectsLocationsOperationsListParams,
    query: V1beta1Model.datafusionProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'datafusion.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/dnsPeerings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datafusionProjectsLocationsInstancesDnsPeeringsListParams,
    query: V1beta1Model.datafusionProjectsLocationsInstancesDnsPeeringsListQuery,
    response: { 200: 'ListDnsPeeringsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists DNS peerings for a given resource.',
      operationId: 'datafusion.projects.locations.instances.dnsPeerings.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/dnsPeerings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datafusionProjectsLocationsInstancesDnsPeeringsCreateParams,
    query: V1beta1Model.datafusionProjectsLocationsInstancesDnsPeeringsCreateQuery,
    body: 'DnsPeering',
    response: { 200: 'DnsPeering' },
    detail: {
      tags: ['projects'],
      description: 'Creates DNS peering on the given resource.',
      operationId: 'datafusion.projects.locations.instances.dnsPeerings.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datafusionProjectsLocationsInstancesListParams,
    query: V1beta1Model.datafusionProjectsLocationsInstancesListQuery,
    response: { 200: 'ListInstancesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Data Fusion instances in the specified project and location.',
      operationId: 'datafusion.projects.locations.instances.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/instances', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datafusionProjectsLocationsInstancesCreateParams,
    query: V1beta1Model.datafusionProjectsLocationsInstancesCreateQuery,
    body: 'Instance',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Data Fusion instance in the specified project and location.',
      operationId: 'datafusion.projects.locations.instances.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/namespaces', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datafusionProjectsLocationsInstancesNamespacesListParams,
    query: V1beta1Model.datafusionProjectsLocationsInstancesNamespacesListQuery,
    response: { 200: 'ListNamespacesResponse' },
    detail: {
      tags: ['projects'],
      description: 'List namespaces in a given instance',
      operationId: 'datafusion.projects.locations.instances.namespaces.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datafusionProjectsLocationsVersionsListParams,
    query: V1beta1Model.datafusionProjectsLocationsVersionsListQuery,
    response: { 200: 'ListAvailableVersionsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists possible versions for Data Fusion instances in the specified project and location.',
      operationId: 'datafusion.projects.locations.versions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
