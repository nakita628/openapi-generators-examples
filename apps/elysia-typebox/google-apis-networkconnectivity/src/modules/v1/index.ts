import { Elysia } from 'elysia'
import {
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleRpcStatusSchema,
  HubSchema,
  InternalRangeSchema,
  LinkedInterconnectAttachmentsSchema,
  LinkedRouterApplianceInstancesSchema,
  LinkedVpnTunnelsSchema,
  ListHubsResponseSchema,
  ListInternalRangesResponseSchema,
  ListLocationsResponseSchema,
  ListSpokesResponseSchema,
  LocationSchema,
  RouterApplianceInstanceSchema,
  RoutingVPCSchema,
  SpokeSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    GoogleLongrunningListOperationsResponse: GoogleLongrunningListOperationsResponseSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
    Hub: HubSchema,
    InternalRange: InternalRangeSchema,
    LinkedInterconnectAttachments: LinkedInterconnectAttachmentsSchema,
    LinkedRouterApplianceInstances: LinkedRouterApplianceInstancesSchema,
    LinkedVpnTunnels: LinkedVpnTunnelsSchema,
    ListHubsResponse: ListHubsResponseSchema,
    ListInternalRangesResponse: ListInternalRangesResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListSpokesResponse: ListSpokesResponseSchema,
    Location: LocationSchema,
    RouterApplianceInstance: RouterApplianceInstanceSchema,
    RoutingVPC: RoutingVPCSchema,
    Spoke: SpokeSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.networkconnectivityProjectsLocationsSpokesGetParams,
    query: V1Model.networkconnectivityProjectsLocationsSpokesGetQuery,
    response: { 200: 'Spoke' },
    detail: {
      tags: ['projects'],
      description: 'Gets details about a Network Connectivity Center spoke.',
      operationId: 'networkconnectivity.projects.locations.spokes.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.networkconnectivityProjectsLocationsSpokesDeleteParams,
    query: V1Model.networkconnectivityProjectsLocationsSpokesDeleteQuery,
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a Network Connectivity Center spoke.',
      operationId: 'networkconnectivity.projects.locations.spokes.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.networkconnectivityProjectsLocationsSpokesPatchParams,
    query: V1Model.networkconnectivityProjectsLocationsSpokesPatchQuery,
    body: 'Spoke',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Updates the parameters of a Network Connectivity Center spoke.',
      operationId: 'networkconnectivity.projects.locations.spokes.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.networkconnectivityProjectsLocationsListParams,
    query: V1Model.networkconnectivityProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'networkconnectivity.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.networkconnectivityProjectsLocationsOperationsListParams,
    query: V1Model.networkconnectivityProjectsLocationsOperationsListQuery,
    response: { 200: 'GoogleLongrunningListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'networkconnectivity.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/hubs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.networkconnectivityProjectsLocationsGlobalHubsListParams,
    query: V1Model.networkconnectivityProjectsLocationsGlobalHubsListQuery,
    response: { 200: 'ListHubsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the Network Connectivity Center hubs associated with a given project.',
      operationId: 'networkconnectivity.projects.locations.global.hubs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/hubs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.networkconnectivityProjectsLocationsGlobalHubsCreateParams,
    query: V1Model.networkconnectivityProjectsLocationsGlobalHubsCreateQuery,
    body: 'Hub',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Network Connectivity Center hub in the specified project.',
      operationId: 'networkconnectivity.projects.locations.global.hubs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/internalRanges', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.networkconnectivityProjectsLocationsInternalRangesListParams,
    query: V1Model.networkconnectivityProjectsLocationsInternalRangesListQuery,
    response: { 200: 'ListInternalRangesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists internal ranges in a given project and location.',
      operationId: 'networkconnectivity.projects.locations.internalRanges.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/internalRanges', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.networkconnectivityProjectsLocationsInternalRangesCreateParams,
    query: V1Model.networkconnectivityProjectsLocationsInternalRangesCreateQuery,
    body: 'InternalRange',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new internal range in a given project and location.',
      operationId: 'networkconnectivity.projects.locations.internalRanges.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/spokes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.networkconnectivityProjectsLocationsSpokesListParams,
    query: V1Model.networkconnectivityProjectsLocationsSpokesListQuery,
    response: { 200: 'ListSpokesResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists the Network Connectivity Center spokes in a specified project and location.',
      operationId: 'networkconnectivity.projects.locations.spokes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/spokes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.networkconnectivityProjectsLocationsSpokesCreateParams,
    query: V1Model.networkconnectivityProjectsLocationsSpokesCreateQuery,
    body: 'Spoke',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a Network Connectivity Center spoke.',
      operationId: 'networkconnectivity.projects.locations.spokes.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
