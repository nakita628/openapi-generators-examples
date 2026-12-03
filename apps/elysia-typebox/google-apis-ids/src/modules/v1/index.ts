import { Elysia } from 'elysia'
import {
  EmptySchema,
  EndpointSchema,
  ListEndpointsResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  LocationSchema,
  OperationSchema,
  StatusSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Empty: EmptySchema,
    Endpoint: EndpointSchema,
    ListEndpointsResponse: ListEndpointsResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    Location: LocationSchema,
    Operation: OperationSchema,
    Status: StatusSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.idsProjectsLocationsOperationsGetParams,
    query: V1Model.idsProjectsLocationsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'ids.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.idsProjectsLocationsOperationsDeleteParams,
    query: V1Model.idsProjectsLocationsOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'ids.projects.locations.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.idsProjectsLocationsEndpointsPatchParams,
    query: V1Model.idsProjectsLocationsEndpointsPatchQuery,
    body: 'Endpoint',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Updates the parameters of a single Endpoint.',
      operationId: 'ids.projects.locations.endpoints.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.idsProjectsLocationsListParams,
    query: V1Model.idsProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'ids.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.idsProjectsLocationsOperationsListParams,
    query: V1Model.idsProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'ids.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/endpoints', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.idsProjectsLocationsEndpointsListParams,
    query: V1Model.idsProjectsLocationsEndpointsListQuery,
    response: { 200: 'ListEndpointsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Endpoints in a given project and location.',
      operationId: 'ids.projects.locations.endpoints.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/endpoints', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.idsProjectsLocationsEndpointsCreateParams,
    query: V1Model.idsProjectsLocationsEndpointsCreateQuery,
    body: 'Endpoint',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Endpoint in a given project and location.',
      operationId: 'ids.projects.locations.endpoints.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
