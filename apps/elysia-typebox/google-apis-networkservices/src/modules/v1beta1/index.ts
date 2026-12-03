import { Elysia } from 'elysia'
import {
  EndpointMatcherSchema,
  EndpointPolicySchema,
  GatewaySchema,
  GrpcRouteSchema,
  GrpcRouteDestinationSchema,
  GrpcRouteFaultInjectionPolicySchema,
  GrpcRouteFaultInjectionPolicyAbortSchema,
  GrpcRouteFaultInjectionPolicyDelaySchema,
  GrpcRouteHeaderMatchSchema,
  GrpcRouteMethodMatchSchema,
  GrpcRouteRetryPolicySchema,
  GrpcRouteRouteActionSchema,
  GrpcRouteRouteMatchSchema,
  GrpcRouteRouteRuleSchema,
  HttpRouteSchema,
  HttpRouteCorsPolicySchema,
  HttpRouteDestinationSchema,
  HttpRouteFaultInjectionPolicySchema,
  HttpRouteFaultInjectionPolicyAbortSchema,
  HttpRouteFaultInjectionPolicyDelaySchema,
  HttpRouteHeaderMatchSchema,
  HttpRouteHeaderMatchIntegerRangeSchema,
  HttpRouteHeaderModifierSchema,
  HttpRouteQueryParameterMatchSchema,
  HttpRouteRedirectSchema,
  HttpRouteRequestMirrorPolicySchema,
  HttpRouteRetryPolicySchema,
  HttpRouteRouteActionSchema,
  HttpRouteRouteMatchSchema,
  HttpRouteRouteRuleSchema,
  HttpRouteURLRewriteSchema,
  ListEndpointPoliciesResponseSchema,
  ListGatewaysResponseSchema,
  ListGrpcRoutesResponseSchema,
  ListHttpRoutesResponseSchema,
  ListLocationsResponseSchema,
  ListMeshesResponseSchema,
  ListOperationsResponseSchema,
  ListServiceBindingsResponseSchema,
  ListTcpRoutesResponseSchema,
  ListTlsRoutesResponseSchema,
  LocationSchema,
  MeshSchema,
  MetadataLabelMatcherSchema,
  MetadataLabelsSchema,
  OperationSchema,
  ServiceBindingSchema,
  StatusSchema,
  TcpRouteSchema,
  TcpRouteRouteActionSchema,
  TcpRouteRouteDestinationSchema,
  TcpRouteRouteMatchSchema,
  TcpRouteRouteRuleSchema,
  TlsRouteSchema,
  TlsRouteRouteActionSchema,
  TlsRouteRouteDestinationSchema,
  TlsRouteRouteMatchSchema,
  TlsRouteRouteRuleSchema,
  TrafficPortSelectorSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    EndpointMatcher: EndpointMatcherSchema,
    EndpointPolicy: EndpointPolicySchema,
    Gateway: GatewaySchema,
    GrpcRoute: GrpcRouteSchema,
    GrpcRouteDestination: GrpcRouteDestinationSchema,
    GrpcRouteFaultInjectionPolicy: GrpcRouteFaultInjectionPolicySchema,
    GrpcRouteFaultInjectionPolicyAbort: GrpcRouteFaultInjectionPolicyAbortSchema,
    GrpcRouteFaultInjectionPolicyDelay: GrpcRouteFaultInjectionPolicyDelaySchema,
    GrpcRouteHeaderMatch: GrpcRouteHeaderMatchSchema,
    GrpcRouteMethodMatch: GrpcRouteMethodMatchSchema,
    GrpcRouteRetryPolicy: GrpcRouteRetryPolicySchema,
    GrpcRouteRouteAction: GrpcRouteRouteActionSchema,
    GrpcRouteRouteMatch: GrpcRouteRouteMatchSchema,
    GrpcRouteRouteRule: GrpcRouteRouteRuleSchema,
    HttpRoute: HttpRouteSchema,
    HttpRouteCorsPolicy: HttpRouteCorsPolicySchema,
    HttpRouteDestination: HttpRouteDestinationSchema,
    HttpRouteFaultInjectionPolicy: HttpRouteFaultInjectionPolicySchema,
    HttpRouteFaultInjectionPolicyAbort: HttpRouteFaultInjectionPolicyAbortSchema,
    HttpRouteFaultInjectionPolicyDelay: HttpRouteFaultInjectionPolicyDelaySchema,
    HttpRouteHeaderMatch: HttpRouteHeaderMatchSchema,
    HttpRouteHeaderMatchIntegerRange: HttpRouteHeaderMatchIntegerRangeSchema,
    HttpRouteHeaderModifier: HttpRouteHeaderModifierSchema,
    HttpRouteQueryParameterMatch: HttpRouteQueryParameterMatchSchema,
    HttpRouteRedirect: HttpRouteRedirectSchema,
    HttpRouteRequestMirrorPolicy: HttpRouteRequestMirrorPolicySchema,
    HttpRouteRetryPolicy: HttpRouteRetryPolicySchema,
    HttpRouteRouteAction: HttpRouteRouteActionSchema,
    HttpRouteRouteMatch: HttpRouteRouteMatchSchema,
    HttpRouteRouteRule: HttpRouteRouteRuleSchema,
    HttpRouteURLRewrite: HttpRouteURLRewriteSchema,
    ListEndpointPoliciesResponse: ListEndpointPoliciesResponseSchema,
    ListGatewaysResponse: ListGatewaysResponseSchema,
    ListGrpcRoutesResponse: ListGrpcRoutesResponseSchema,
    ListHttpRoutesResponse: ListHttpRoutesResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListMeshesResponse: ListMeshesResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListServiceBindingsResponse: ListServiceBindingsResponseSchema,
    ListTcpRoutesResponse: ListTcpRoutesResponseSchema,
    ListTlsRoutesResponse: ListTlsRoutesResponseSchema,
    Location: LocationSchema,
    Mesh: MeshSchema,
    MetadataLabelMatcher: MetadataLabelMatcherSchema,
    MetadataLabels: MetadataLabelsSchema,
    Operation: OperationSchema,
    ServiceBinding: ServiceBindingSchema,
    Status: StatusSchema,
    TcpRoute: TcpRouteSchema,
    TcpRouteRouteAction: TcpRouteRouteActionSchema,
    TcpRouteRouteDestination: TcpRouteRouteDestinationSchema,
    TcpRouteRouteMatch: TcpRouteRouteMatchSchema,
    TcpRouteRouteRule: TcpRouteRouteRuleSchema,
    TlsRoute: TlsRouteSchema,
    TlsRouteRouteAction: TlsRouteRouteActionSchema,
    TlsRouteRouteDestination: TlsRouteRouteDestinationSchema,
    TlsRouteRouteMatch: TlsRouteRouteMatchSchema,
    TlsRouteRouteRule: TlsRouteRouteRuleSchema,
    TrafficPortSelector: TrafficPortSelectorSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkservicesProjectsLocationsTlsRoutesGetParams,
    query: V1beta1Model.networkservicesProjectsLocationsTlsRoutesGetQuery,
    response: { 200: 'TlsRoute' },
    detail: {
      tags: ['projects'],
      description: 'Gets details of a single TlsRoute.',
      operationId: 'networkservices.projects.locations.tlsRoutes.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkservicesProjectsLocationsTlsRoutesDeleteParams,
    query: V1beta1Model.networkservicesProjectsLocationsTlsRoutesDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a single TlsRoute.',
      operationId: 'networkservices.projects.locations.tlsRoutes.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkservicesProjectsLocationsTlsRoutesPatchParams,
    query: V1beta1Model.networkservicesProjectsLocationsTlsRoutesPatchQuery,
    body: 'TlsRoute',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Updates the parameters of a single TlsRoute.',
      operationId: 'networkservices.projects.locations.tlsRoutes.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkservicesProjectsLocationsListParams,
    query: V1beta1Model.networkservicesProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'networkservices.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkservicesProjectsLocationsOperationsListParams,
    query: V1beta1Model.networkservicesProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'networkservices.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/endpointPolicies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkservicesProjectsLocationsEndpointPoliciesListParams,
    query: V1beta1Model.networkservicesProjectsLocationsEndpointPoliciesListQuery,
    response: { 200: 'ListEndpointPoliciesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists EndpointPolicies in a given project and location.',
      operationId: 'networkservices.projects.locations.endpointPolicies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/endpointPolicies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkservicesProjectsLocationsEndpointPoliciesCreateParams,
    query: V1beta1Model.networkservicesProjectsLocationsEndpointPoliciesCreateQuery,
    body: 'EndpointPolicy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new EndpointPolicy in a given project and location.',
      operationId: 'networkservices.projects.locations.endpointPolicies.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/gateways', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkservicesProjectsLocationsGatewaysListParams,
    query: V1beta1Model.networkservicesProjectsLocationsGatewaysListQuery,
    response: { 200: 'ListGatewaysResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Gateways in a given project and location.',
      operationId: 'networkservices.projects.locations.gateways.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/gateways', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkservicesProjectsLocationsGatewaysCreateParams,
    query: V1beta1Model.networkservicesProjectsLocationsGatewaysCreateQuery,
    body: 'Gateway',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Gateway in a given project and location.',
      operationId: 'networkservices.projects.locations.gateways.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/grpcRoutes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkservicesProjectsLocationsGrpcRoutesListParams,
    query: V1beta1Model.networkservicesProjectsLocationsGrpcRoutesListQuery,
    response: { 200: 'ListGrpcRoutesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists GrpcRoutes in a given project and location.',
      operationId: 'networkservices.projects.locations.grpcRoutes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/grpcRoutes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkservicesProjectsLocationsGrpcRoutesCreateParams,
    query: V1beta1Model.networkservicesProjectsLocationsGrpcRoutesCreateQuery,
    body: 'GrpcRoute',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new GrpcRoute in a given project and location.',
      operationId: 'networkservices.projects.locations.grpcRoutes.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/httpRoutes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkservicesProjectsLocationsHttpRoutesListParams,
    query: V1beta1Model.networkservicesProjectsLocationsHttpRoutesListQuery,
    response: { 200: 'ListHttpRoutesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists HttpRoute in a given project and location.',
      operationId: 'networkservices.projects.locations.httpRoutes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/httpRoutes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkservicesProjectsLocationsHttpRoutesCreateParams,
    query: V1beta1Model.networkservicesProjectsLocationsHttpRoutesCreateQuery,
    body: 'HttpRoute',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new HttpRoute in a given project and location.',
      operationId: 'networkservices.projects.locations.httpRoutes.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/meshes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkservicesProjectsLocationsMeshesListParams,
    query: V1beta1Model.networkservicesProjectsLocationsMeshesListQuery,
    response: { 200: 'ListMeshesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Meshes in a given project and location.',
      operationId: 'networkservices.projects.locations.meshes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/meshes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkservicesProjectsLocationsMeshesCreateParams,
    query: V1beta1Model.networkservicesProjectsLocationsMeshesCreateQuery,
    body: 'Mesh',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Mesh in a given project and location.',
      operationId: 'networkservices.projects.locations.meshes.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/serviceBindings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkservicesProjectsLocationsServiceBindingsListParams,
    query: V1beta1Model.networkservicesProjectsLocationsServiceBindingsListQuery,
    response: { 200: 'ListServiceBindingsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists ServiceBinding in a given project and location.',
      operationId: 'networkservices.projects.locations.serviceBindings.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/serviceBindings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkservicesProjectsLocationsServiceBindingsCreateParams,
    query: V1beta1Model.networkservicesProjectsLocationsServiceBindingsCreateQuery,
    body: 'ServiceBinding',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new ServiceBinding in a given project and location.',
      operationId: 'networkservices.projects.locations.serviceBindings.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/tcpRoutes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkservicesProjectsLocationsTcpRoutesListParams,
    query: V1beta1Model.networkservicesProjectsLocationsTcpRoutesListQuery,
    response: { 200: 'ListTcpRoutesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists TcpRoute in a given project and location.',
      operationId: 'networkservices.projects.locations.tcpRoutes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/tcpRoutes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkservicesProjectsLocationsTcpRoutesCreateParams,
    query: V1beta1Model.networkservicesProjectsLocationsTcpRoutesCreateQuery,
    body: 'TcpRoute',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new TcpRoute in a given project and location.',
      operationId: 'networkservices.projects.locations.tcpRoutes.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/tlsRoutes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkservicesProjectsLocationsTlsRoutesListParams,
    query: V1beta1Model.networkservicesProjectsLocationsTlsRoutesListQuery,
    response: { 200: 'ListTlsRoutesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists TlsRoute in a given project and location.',
      operationId: 'networkservices.projects.locations.tlsRoutes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/tlsRoutes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networkservicesProjectsLocationsTlsRoutesCreateParams,
    query: V1beta1Model.networkservicesProjectsLocationsTlsRoutesCreateQuery,
    body: 'TlsRoute',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new TlsRoute in a given project and location.',
      operationId: 'networkservices.projects.locations.tlsRoutes.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
