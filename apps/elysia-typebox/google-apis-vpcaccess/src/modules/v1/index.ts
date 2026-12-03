import { Elysia } from 'elysia'
import {
  ConnectorSchema,
  ListConnectorsResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  LocationSchema,
  OperationSchema,
  StatusSchema,
  SubnetSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Connector: ConnectorSchema,
    ListConnectorsResponse: ListConnectorsResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    Location: LocationSchema,
    Operation: OperationSchema,
    Status: StatusSchema,
    Subnet: SubnetSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.vpcaccessProjectsLocationsOperationsGetParams,
    query: V1Model.vpcaccessProjectsLocationsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'vpcaccess.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.vpcaccessProjectsLocationsConnectorsDeleteParams,
    query: V1Model.vpcaccessProjectsLocationsConnectorsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes a Serverless VPC Access connector. Returns NOT_FOUND if the resource does not exist.',
      operationId: 'vpcaccess.projects.locations.connectors.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.vpcaccessProjectsLocationsConnectorsPatchParams,
    query: V1Model.vpcaccessProjectsLocationsConnectorsPatchQuery,
    body: 'Connector',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Updates a Serverless VPC Access connector, returns an operation.',
      operationId: 'vpcaccess.projects.locations.connectors.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.vpcaccessProjectsLocationsListParams,
    query: V1Model.vpcaccessProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'vpcaccess.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.vpcaccessProjectsLocationsOperationsListParams,
    query: V1Model.vpcaccessProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'vpcaccess.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/connectors', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.vpcaccessProjectsLocationsConnectorsListParams,
    query: V1Model.vpcaccessProjectsLocationsConnectorsListQuery,
    response: { 200: 'ListConnectorsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Serverless VPC Access connectors.',
      operationId: 'vpcaccess.projects.locations.connectors.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/connectors', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.vpcaccessProjectsLocationsConnectorsCreateParams,
    query: V1Model.vpcaccessProjectsLocationsConnectorsCreateQuery,
    body: 'Connector',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a Serverless VPC Access connector, returns an operation.',
      operationId: 'vpcaccess.projects.locations.connectors.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
