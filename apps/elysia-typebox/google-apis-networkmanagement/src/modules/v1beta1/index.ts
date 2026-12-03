import { Elysia } from 'elysia'
import {
  AbortInfoSchema,
  AppEngineVersionEndpointSchema,
  AppEngineVersionInfoSchema,
  CloudFunctionEndpointSchema,
  CloudFunctionInfoSchema,
  CloudRunRevisionEndpointSchema,
  CloudRunRevisionInfoSchema,
  CloudSQLInstanceInfoSchema,
  ConnectivityTestSchema,
  DeliverInfoSchema,
  DropInfoSchema,
  EdgeLocationSchema,
  EmptySchema,
  EndpointSchema,
  EndpointInfoSchema,
  FirewallInfoSchema,
  ForwardInfoSchema,
  ForwardingRuleInfoSchema,
  GKEMasterInfoSchema,
  InstanceInfoSchema,
  LatencyDistributionSchema,
  LatencyPercentileSchema,
  ListConnectivityTestsResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  LoadBalancerBackendSchema,
  LoadBalancerInfoSchema,
  LocationSchema,
  NetworkInfoSchema,
  OperationSchema,
  ProbingDetailsSchema,
  ReachabilityDetailsSchema,
  RouteInfoSchema,
  StatusSchema,
  StepSchema,
  TraceSchema,
  VpcConnectorInfoSchema,
  VpnGatewayInfoSchema,
  VpnTunnelInfoSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    AbortInfo: AbortInfoSchema,
    AppEngineVersionEndpoint: AppEngineVersionEndpointSchema,
    AppEngineVersionInfo: AppEngineVersionInfoSchema,
    CloudFunctionEndpoint: CloudFunctionEndpointSchema,
    CloudFunctionInfo: CloudFunctionInfoSchema,
    CloudRunRevisionEndpoint: CloudRunRevisionEndpointSchema,
    CloudRunRevisionInfo: CloudRunRevisionInfoSchema,
    CloudSQLInstanceInfo: CloudSQLInstanceInfoSchema,
    ConnectivityTest: ConnectivityTestSchema,
    DeliverInfo: DeliverInfoSchema,
    DropInfo: DropInfoSchema,
    EdgeLocation: EdgeLocationSchema,
    Empty: EmptySchema,
    Endpoint: EndpointSchema,
    EndpointInfo: EndpointInfoSchema,
    FirewallInfo: FirewallInfoSchema,
    ForwardInfo: ForwardInfoSchema,
    ForwardingRuleInfo: ForwardingRuleInfoSchema,
    GKEMasterInfo: GKEMasterInfoSchema,
    InstanceInfo: InstanceInfoSchema,
    LatencyDistribution: LatencyDistributionSchema,
    LatencyPercentile: LatencyPercentileSchema,
    ListConnectivityTestsResponse: ListConnectivityTestsResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    LoadBalancerBackend: LoadBalancerBackendSchema,
    LoadBalancerInfo: LoadBalancerInfoSchema,
    Location: LocationSchema,
    NetworkInfo: NetworkInfoSchema,
    Operation: OperationSchema,
    ProbingDetails: ProbingDetailsSchema,
    ReachabilityDetails: ReachabilityDetailsSchema,
    RouteInfo: RouteInfoSchema,
    Status: StatusSchema,
    Step: StepSchema,
    Trace: TraceSchema,
    VpcConnectorInfo: VpcConnectorInfoSchema,
    VpnGatewayInfo: VpnGatewayInfoSchema,
    VpnTunnelInfo: VpnTunnelInfoSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkmanagementProjectsLocationsGlobalOperationsGetParams,
    query: V1beta1Model.networkmanagementProjectsLocationsGlobalOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'networkmanagement.projects.locations.global.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkmanagementProjectsLocationsGlobalOperationsDeleteParams,
    query: V1beta1Model.networkmanagementProjectsLocationsGlobalOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'networkmanagement.projects.locations.global.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkmanagementProjectsLocationsGlobalConnectivityTestsPatchParams,
    query: V1beta1Model.networkmanagementProjectsLocationsGlobalConnectivityTestsPatchQuery,
    body: 'ConnectivityTest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Updates the configuration of an existing `ConnectivityTest`. After you update a test, the reachability analysis is performed as part of the long running operation, which completes when the analysis completes. The Reachability state in the test resource is updated with the new result. If the endpoint specifications in `ConnectivityTest` are invalid (for example, they contain non-existent resources in the network, or the user does not have read permissions to the network configurations of listed projects), then the reachability result returns a value of UNKNOWN. If the endpoint specifications in `ConnectivityTest` are incomplete, the reachability result returns a value of `AMBIGUOUS`. See the documentation in `ConnectivityTest` for for more details.',
      operationId: 'networkmanagement.projects.locations.global.connectivityTests.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkmanagementProjectsLocationsListParams,
    query: V1beta1Model.networkmanagementProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'networkmanagement.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkmanagementProjectsLocationsGlobalOperationsListParams,
    query: V1beta1Model.networkmanagementProjectsLocationsGlobalOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'networkmanagement.projects.locations.global.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/connectivityTests', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkmanagementProjectsLocationsGlobalConnectivityTestsListParams,
    query: V1beta1Model.networkmanagementProjectsLocationsGlobalConnectivityTestsListQuery,
    response: { 200: 'ListConnectivityTestsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all Connectivity Tests owned by a project.',
      operationId: 'networkmanagement.projects.locations.global.connectivityTests.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/connectivityTests', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkmanagementProjectsLocationsGlobalConnectivityTestsCreateParams,
    query: V1beta1Model.networkmanagementProjectsLocationsGlobalConnectivityTestsCreateQuery,
    body: 'ConnectivityTest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        "Creates a new Connectivity Test. After you create a test, the reachability analysis is performed as part of the long running operation, which completes when the analysis completes. If the endpoint specifications in `ConnectivityTest` are invalid (for example, containing non-existent resources in the network, or you don't have read permissions to the network configurations of listed projects), then the reachability result returns a value of `UNKNOWN`. If the endpoint specifications in `ConnectivityTest` are incomplete, the reachability result returns a value of AMBIGUOUS. For more information, see the Connectivity Test documentation.",
      operationId: 'networkmanagement.projects.locations.global.connectivityTests.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
