import { Elysia } from 'elysia'
import {
  GoogleCloudServicenetworkingV1betaConnectionSchema,
  ListConnectionsResponseSchema,
  OperationSchema,
  StatusSchema,
} from '../../components/schemas'
import { V1betaModel } from './model'

export const v1beta = new Elysia()
  .model({
    GoogleCloudServicenetworkingV1betaConnection:
      GoogleCloudServicenetworkingV1betaConnectionSchema,
    ListConnectionsResponse: ListConnectionsResponseSchema,
    Operation: OperationSchema,
    Status: StatusSchema,
  })
  .get('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.servicenetworkingOperationsGetParams,
    query: V1betaModel.servicenetworkingOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['operations'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'servicenetworking.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management'],
        },
      ],
    },
  })
  .patch('/v1beta/:parent/connections', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.servicenetworkingServicesUpdateConnectionsParams,
    query: V1betaModel.servicenetworkingServicesUpdateConnectionsQuery,
    body: 'GoogleCloudServicenetworkingV1betaConnection',
    response: { 200: 'Operation' },
    detail: {
      tags: ['services'],
      description:
        'Updates the allocated ranges that are assigned to a connection. The response from the `get` operation will be of type `Connection` if the operation successfully completes.',
      operationId: 'servicenetworking.services.updateConnections',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/connections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.servicenetworkingServicesConnectionsListParams,
    query: V1betaModel.servicenetworkingServicesConnectionsListQuery,
    response: { 200: 'ListConnectionsResponse' },
    detail: {
      tags: ['services'],
      description:
        "List the private connections that are configured in a service consumer's VPC network.",
      operationId: 'servicenetworking.services.connections.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/connections', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.servicenetworkingServicesConnectionsCreateParams,
    query: V1betaModel.servicenetworkingServicesConnectionsCreateQuery,
    body: 'GoogleCloudServicenetworkingV1betaConnection',
    response: { 200: 'Operation' },
    detail: {
      tags: ['services'],
      description:
        "Creates a private connection that establishes a VPC Network Peering connection to a VPC network in the service producer's organization. The administrator of the service consumer's VPC network invokes this method. The administrator must assign one or more allocated IP ranges for provisioning subnetworks in the service producer's VPC network. This connection is used for all supported services in the service producer's organization, so it only needs to be invoked once. The response from the `get` operation will be of type `Connection` if the operation successfully completes.",
      operationId: 'servicenetworking.services.connections.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/service.management'],
          Oauth2c: ['https://www.googleapis.com/auth/service.management'],
        },
      ],
    },
  })
