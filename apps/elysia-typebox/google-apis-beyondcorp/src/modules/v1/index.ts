import { Elysia } from 'elysia'
import {
  AllocatedConnectionSchema,
  AppGatewaySchema,
  EmptySchema,
  GoogleCloudBeyondcorpAppconnectionsV1AppConnectionSchema,
  GoogleCloudBeyondcorpAppconnectionsV1AppConnectionApplicationEndpointSchema,
  GoogleCloudBeyondcorpAppconnectionsV1AppConnectionGatewaySchema,
  GoogleCloudBeyondcorpAppconnectionsV1ListAppConnectionsResponseSchema,
  GoogleCloudBeyondcorpAppconnectionsV1ResolveAppConnectionsResponseSchema,
  GoogleCloudBeyondcorpAppconnectionsV1ResolveAppConnectionsResponseAppConnectionDetailsSchema,
  GoogleCloudBeyondcorpAppconnectorsV1AppConnectorSchema,
  GoogleCloudBeyondcorpAppconnectorsV1AppConnectorPrincipalInfoSchema,
  GoogleCloudBeyondcorpAppconnectorsV1AppConnectorPrincipalInfoServiceAccountSchema,
  GoogleCloudBeyondcorpAppconnectorsV1ListAppConnectorsResponseSchema,
  GoogleCloudBeyondcorpAppconnectorsV1ResourceInfoSchema,
  GoogleCloudLocationListLocationsResponseSchema,
  GoogleCloudLocationLocationSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleRpcStatusSchema,
  ListAppGatewaysResponseSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AllocatedConnection: AllocatedConnectionSchema,
    AppGateway: AppGatewaySchema,
    Empty: EmptySchema,
    GoogleCloudBeyondcorpAppconnectionsV1AppConnection:
      GoogleCloudBeyondcorpAppconnectionsV1AppConnectionSchema,
    GoogleCloudBeyondcorpAppconnectionsV1AppConnectionApplicationEndpoint:
      GoogleCloudBeyondcorpAppconnectionsV1AppConnectionApplicationEndpointSchema,
    GoogleCloudBeyondcorpAppconnectionsV1AppConnectionGateway:
      GoogleCloudBeyondcorpAppconnectionsV1AppConnectionGatewaySchema,
    GoogleCloudBeyondcorpAppconnectionsV1ListAppConnectionsResponse:
      GoogleCloudBeyondcorpAppconnectionsV1ListAppConnectionsResponseSchema,
    GoogleCloudBeyondcorpAppconnectionsV1ResolveAppConnectionsResponse:
      GoogleCloudBeyondcorpAppconnectionsV1ResolveAppConnectionsResponseSchema,
    GoogleCloudBeyondcorpAppconnectionsV1ResolveAppConnectionsResponseAppConnectionDetails:
      GoogleCloudBeyondcorpAppconnectionsV1ResolveAppConnectionsResponseAppConnectionDetailsSchema,
    GoogleCloudBeyondcorpAppconnectorsV1AppConnector:
      GoogleCloudBeyondcorpAppconnectorsV1AppConnectorSchema,
    GoogleCloudBeyondcorpAppconnectorsV1AppConnectorPrincipalInfo:
      GoogleCloudBeyondcorpAppconnectorsV1AppConnectorPrincipalInfoSchema,
    GoogleCloudBeyondcorpAppconnectorsV1AppConnectorPrincipalInfoServiceAccount:
      GoogleCloudBeyondcorpAppconnectorsV1AppConnectorPrincipalInfoServiceAccountSchema,
    GoogleCloudBeyondcorpAppconnectorsV1ListAppConnectorsResponse:
      GoogleCloudBeyondcorpAppconnectorsV1ListAppConnectorsResponseSchema,
    GoogleCloudBeyondcorpAppconnectorsV1ResourceInfo:
      GoogleCloudBeyondcorpAppconnectorsV1ResourceInfoSchema,
    GoogleCloudLocationListLocationsResponse: GoogleCloudLocationListLocationsResponseSchema,
    GoogleCloudLocationLocation: GoogleCloudLocationLocationSchema,
    GoogleLongrunningListOperationsResponse: GoogleLongrunningListOperationsResponseSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
    ListAppGatewaysResponse: ListAppGatewaysResponseSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.beyondcorpProjectsLocationsOperationsGetParams,
    query: V1Model.beyondcorpProjectsLocationsOperationsGetQuery,
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'beyondcorp.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.beyondcorpProjectsLocationsOperationsDeleteParams,
    query: V1Model.beyondcorpProjectsLocationsOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'beyondcorp.projects.locations.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.beyondcorpProjectsLocationsAppConnectorsPatchParams,
    query: V1Model.beyondcorpProjectsLocationsAppConnectorsPatchQuery,
    body: 'GoogleCloudBeyondcorpAppconnectorsV1AppConnector',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Updates the parameters of a single AppConnector.',
      operationId: 'beyondcorp.projects.locations.appConnectors.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.beyondcorpProjectsLocationsListParams,
    query: V1Model.beyondcorpProjectsLocationsListQuery,
    response: { 200: 'GoogleCloudLocationListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'beyondcorp.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.beyondcorpProjectsLocationsOperationsListParams,
    query: V1Model.beyondcorpProjectsLocationsOperationsListQuery,
    response: { 200: 'GoogleLongrunningListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'beyondcorp.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/appConnections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.beyondcorpProjectsLocationsAppConnectionsListParams,
    query: V1Model.beyondcorpProjectsLocationsAppConnectionsListQuery,
    response: { 200: 'GoogleCloudBeyondcorpAppconnectionsV1ListAppConnectionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists AppConnections in a given project and location.',
      operationId: 'beyondcorp.projects.locations.appConnections.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/appConnections', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.beyondcorpProjectsLocationsAppConnectionsCreateParams,
    query: V1Model.beyondcorpProjectsLocationsAppConnectionsCreateQuery,
    body: 'GoogleCloudBeyondcorpAppconnectionsV1AppConnection',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new AppConnection in a given project and location.',
      operationId: 'beyondcorp.projects.locations.appConnections.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/appConnections:resolve', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.beyondcorpProjectsLocationsAppConnectionsResolveParams,
    query: V1Model.beyondcorpProjectsLocationsAppConnectionsResolveQuery,
    response: { 200: 'GoogleCloudBeyondcorpAppconnectionsV1ResolveAppConnectionsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Resolves AppConnections details for a given AppConnector. An internal method called by a connector to find AppConnections to connect to.',
      operationId: 'beyondcorp.projects.locations.appConnections.resolve',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/appConnectors', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.beyondcorpProjectsLocationsAppConnectorsListParams,
    query: V1Model.beyondcorpProjectsLocationsAppConnectorsListQuery,
    response: { 200: 'GoogleCloudBeyondcorpAppconnectorsV1ListAppConnectorsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists AppConnectors in a given project and location.',
      operationId: 'beyondcorp.projects.locations.appConnectors.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/appConnectors', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.beyondcorpProjectsLocationsAppConnectorsCreateParams,
    query: V1Model.beyondcorpProjectsLocationsAppConnectorsCreateQuery,
    body: 'GoogleCloudBeyondcorpAppconnectorsV1AppConnector',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new AppConnector in a given project and location.',
      operationId: 'beyondcorp.projects.locations.appConnectors.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/appGateways', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.beyondcorpProjectsLocationsAppGatewaysListParams,
    query: V1Model.beyondcorpProjectsLocationsAppGatewaysListQuery,
    response: { 200: 'ListAppGatewaysResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists AppGateways in a given project and location.',
      operationId: 'beyondcorp.projects.locations.appGateways.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/appGateways', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.beyondcorpProjectsLocationsAppGatewaysCreateParams,
    query: V1Model.beyondcorpProjectsLocationsAppGatewaysCreateQuery,
    body: 'AppGateway',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new AppGateway in a given project and location.',
      operationId: 'beyondcorp.projects.locations.appGateways.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
