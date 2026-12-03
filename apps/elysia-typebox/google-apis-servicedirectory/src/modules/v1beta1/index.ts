import { Elysia } from 'elysia'
import {
  EmptySchema,
  EndpointSchema,
  ListEndpointsResponseSchema,
  ListLocationsResponseSchema,
  ListNamespacesResponseSchema,
  ListServicesResponseSchema,
  LocationSchema,
  NamespaceSchema,
  ServiceSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    Empty: EmptySchema,
    Endpoint: EndpointSchema,
    ListEndpointsResponse: ListEndpointsResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListNamespacesResponse: ListNamespacesResponseSchema,
    ListServicesResponse: ListServicesResponseSchema,
    Location: LocationSchema,
    Namespace: NamespaceSchema,
    Service: ServiceSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.servicedirectoryProjectsLocationsNamespacesServicesEndpointsGetParams,
    query: V1beta1Model.servicedirectoryProjectsLocationsNamespacesServicesEndpointsGetQuery,
    response: { 200: 'Endpoint' },
    detail: {
      tags: ['projects'],
      description: 'Gets an endpoint.',
      operationId: 'servicedirectory.projects.locations.namespaces.services.endpoints.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.servicedirectoryProjectsLocationsNamespacesServicesEndpointsDeleteParams,
    query: V1beta1Model.servicedirectoryProjectsLocationsNamespacesServicesEndpointsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes an endpoint.',
      operationId: 'servicedirectory.projects.locations.namespaces.services.endpoints.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.servicedirectoryProjectsLocationsNamespacesServicesEndpointsPatchParams,
    query: V1beta1Model.servicedirectoryProjectsLocationsNamespacesServicesEndpointsPatchQuery,
    body: 'Endpoint',
    response: { 200: 'Endpoint' },
    detail: {
      tags: ['projects'],
      description: 'Updates an endpoint.',
      operationId: 'servicedirectory.projects.locations.namespaces.services.endpoints.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.servicedirectoryProjectsLocationsListParams,
    query: V1beta1Model.servicedirectoryProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'servicedirectory.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/endpoints', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.servicedirectoryProjectsLocationsNamespacesServicesEndpointsListParams,
    query: V1beta1Model.servicedirectoryProjectsLocationsNamespacesServicesEndpointsListQuery,
    response: { 200: 'ListEndpointsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all endpoints.',
      operationId: 'servicedirectory.projects.locations.namespaces.services.endpoints.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/endpoints', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.servicedirectoryProjectsLocationsNamespacesServicesEndpointsCreateParams,
    query: V1beta1Model.servicedirectoryProjectsLocationsNamespacesServicesEndpointsCreateQuery,
    body: 'Endpoint',
    response: { 200: 'Endpoint' },
    detail: {
      tags: ['projects'],
      description: 'Creates an endpoint, and returns the new endpoint.',
      operationId: 'servicedirectory.projects.locations.namespaces.services.endpoints.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/namespaces', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.servicedirectoryProjectsLocationsNamespacesListParams,
    query: V1beta1Model.servicedirectoryProjectsLocationsNamespacesListQuery,
    response: { 200: 'ListNamespacesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all namespaces.',
      operationId: 'servicedirectory.projects.locations.namespaces.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/namespaces', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.servicedirectoryProjectsLocationsNamespacesCreateParams,
    query: V1beta1Model.servicedirectoryProjectsLocationsNamespacesCreateQuery,
    body: 'Namespace',
    response: { 200: 'Namespace' },
    detail: {
      tags: ['projects'],
      description: 'Creates a namespace, and returns the new namespace.',
      operationId: 'servicedirectory.projects.locations.namespaces.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/services', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.servicedirectoryProjectsLocationsNamespacesServicesListParams,
    query: V1beta1Model.servicedirectoryProjectsLocationsNamespacesServicesListQuery,
    response: { 200: 'ListServicesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all services belonging to a namespace.',
      operationId: 'servicedirectory.projects.locations.namespaces.services.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/services', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.servicedirectoryProjectsLocationsNamespacesServicesCreateParams,
    query: V1beta1Model.servicedirectoryProjectsLocationsNamespacesServicesCreateQuery,
    body: 'Service',
    response: { 200: 'Service' },
    detail: {
      tags: ['projects'],
      description: 'Creates a service, and returns the new service.',
      operationId: 'servicedirectory.projects.locations.namespaces.services.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
