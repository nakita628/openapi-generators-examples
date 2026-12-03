import { Elysia } from 'elysia'
import {
  AddressGroupSchema,
  AuthorizationPolicySchema,
  CertificateProviderInstanceSchema,
  ClientTlsPolicySchema,
  DestinationSchema,
  GatewaySecurityPolicySchema,
  GatewaySecurityPolicyRuleSchema,
  GoogleCloudNetworksecurityV1beta1CertificateProviderSchema,
  GoogleCloudNetworksecurityV1beta1GrpcEndpointSchema,
  HttpHeaderMatchSchema,
  ListAddressGroupsResponseSchema,
  ListAuthorizationPoliciesResponseSchema,
  ListClientTlsPoliciesResponseSchema,
  ListGatewaySecurityPoliciesResponseSchema,
  ListGatewaySecurityPolicyRulesResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListServerTlsPoliciesResponseSchema,
  ListTlsInspectionPoliciesResponseSchema,
  ListUrlListsResponseSchema,
  LocationSchema,
  MTLSPolicySchema,
  OperationSchema,
  RuleSchema,
  ServerTlsPolicySchema,
  SourceSchema,
  StatusSchema,
  TlsInspectionPolicySchema,
  UrlListSchema,
  ValidationCASchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    AddressGroup: AddressGroupSchema,
    AuthorizationPolicy: AuthorizationPolicySchema,
    CertificateProviderInstance: CertificateProviderInstanceSchema,
    ClientTlsPolicy: ClientTlsPolicySchema,
    Destination: DestinationSchema,
    GatewaySecurityPolicy: GatewaySecurityPolicySchema,
    GatewaySecurityPolicyRule: GatewaySecurityPolicyRuleSchema,
    GoogleCloudNetworksecurityV1beta1CertificateProvider:
      GoogleCloudNetworksecurityV1beta1CertificateProviderSchema,
    GoogleCloudNetworksecurityV1beta1GrpcEndpoint:
      GoogleCloudNetworksecurityV1beta1GrpcEndpointSchema,
    HttpHeaderMatch: HttpHeaderMatchSchema,
    ListAddressGroupsResponse: ListAddressGroupsResponseSchema,
    ListAuthorizationPoliciesResponse: ListAuthorizationPoliciesResponseSchema,
    ListClientTlsPoliciesResponse: ListClientTlsPoliciesResponseSchema,
    ListGatewaySecurityPoliciesResponse: ListGatewaySecurityPoliciesResponseSchema,
    ListGatewaySecurityPolicyRulesResponse: ListGatewaySecurityPolicyRulesResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListServerTlsPoliciesResponse: ListServerTlsPoliciesResponseSchema,
    ListTlsInspectionPoliciesResponse: ListTlsInspectionPoliciesResponseSchema,
    ListUrlListsResponse: ListUrlListsResponseSchema,
    Location: LocationSchema,
    MTLSPolicy: MTLSPolicySchema,
    Operation: OperationSchema,
    Rule: RuleSchema,
    ServerTlsPolicy: ServerTlsPolicySchema,
    Source: SourceSchema,
    Status: StatusSchema,
    TlsInspectionPolicy: TlsInspectionPolicySchema,
    UrlList: UrlListSchema,
    ValidationCA: ValidationCASchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networksecurityProjectsLocationsUrlListsGetParams,
    query: V1beta1Model.networksecurityProjectsLocationsUrlListsGetQuery,
    response: { 200: 'UrlList' },
    detail: {
      tags: ['projects'],
      description: 'Gets details of a single UrlList.',
      operationId: 'networksecurity.projects.locations.urlLists.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networksecurityProjectsLocationsUrlListsDeleteParams,
    query: V1beta1Model.networksecurityProjectsLocationsUrlListsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a single UrlList.',
      operationId: 'networksecurity.projects.locations.urlLists.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networksecurityProjectsLocationsUrlListsPatchParams,
    query: V1beta1Model.networksecurityProjectsLocationsUrlListsPatchQuery,
    body: 'UrlList',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Updates the parameters of a single UrlList.',
      operationId: 'networksecurity.projects.locations.urlLists.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networksecurityProjectsLocationsListParams,
    query: V1beta1Model.networksecurityProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'networksecurity.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networksecurityProjectsLocationsOperationsListParams,
    query: V1beta1Model.networksecurityProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'networksecurity.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/addressGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networksecurityProjectsLocationsAddressGroupsListParams,
    query: V1beta1Model.networksecurityProjectsLocationsAddressGroupsListQuery,
    response: { 200: 'ListAddressGroupsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists address groups in a given project and location.',
      operationId: 'networksecurity.projects.locations.addressGroups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/addressGroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networksecurityProjectsLocationsAddressGroupsCreateParams,
    query: V1beta1Model.networksecurityProjectsLocationsAddressGroupsCreateQuery,
    body: 'AddressGroup',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new address group in a given project and location.',
      operationId: 'networksecurity.projects.locations.addressGroups.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/authorizationPolicies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networksecurityProjectsLocationsAuthorizationPoliciesListParams,
    query: V1beta1Model.networksecurityProjectsLocationsAuthorizationPoliciesListQuery,
    response: { 200: 'ListAuthorizationPoliciesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists AuthorizationPolicies in a given project and location.',
      operationId: 'networksecurity.projects.locations.authorizationPolicies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/authorizationPolicies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networksecurityProjectsLocationsAuthorizationPoliciesCreateParams,
    query: V1beta1Model.networksecurityProjectsLocationsAuthorizationPoliciesCreateQuery,
    body: 'AuthorizationPolicy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new AuthorizationPolicy in a given project and location.',
      operationId: 'networksecurity.projects.locations.authorizationPolicies.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/clientTlsPolicies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networksecurityProjectsLocationsClientTlsPoliciesListParams,
    query: V1beta1Model.networksecurityProjectsLocationsClientTlsPoliciesListQuery,
    response: { 200: 'ListClientTlsPoliciesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists ClientTlsPolicies in a given project and location.',
      operationId: 'networksecurity.projects.locations.clientTlsPolicies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/clientTlsPolicies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networksecurityProjectsLocationsClientTlsPoliciesCreateParams,
    query: V1beta1Model.networksecurityProjectsLocationsClientTlsPoliciesCreateQuery,
    body: 'ClientTlsPolicy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new ClientTlsPolicy in a given project and location.',
      operationId: 'networksecurity.projects.locations.clientTlsPolicies.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/gatewaySecurityPolicies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networksecurityProjectsLocationsGatewaySecurityPoliciesListParams,
    query: V1beta1Model.networksecurityProjectsLocationsGatewaySecurityPoliciesListQuery,
    response: { 200: 'ListGatewaySecurityPoliciesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists GatewaySecurityPolicies in a given project and location.',
      operationId: 'networksecurity.projects.locations.gatewaySecurityPolicies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/gatewaySecurityPolicies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networksecurityProjectsLocationsGatewaySecurityPoliciesCreateParams,
    query: V1beta1Model.networksecurityProjectsLocationsGatewaySecurityPoliciesCreateQuery,
    body: 'GatewaySecurityPolicy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new GatewaySecurityPolicy in a given project and location.',
      operationId: 'networksecurity.projects.locations.gatewaySecurityPolicies.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/rules', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networksecurityProjectsLocationsGatewaySecurityPoliciesRulesListParams,
    query: V1beta1Model.networksecurityProjectsLocationsGatewaySecurityPoliciesRulesListQuery,
    response: { 200: 'ListGatewaySecurityPolicyRulesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists GatewaySecurityPolicyRules in a given project and location.',
      operationId: 'networksecurity.projects.locations.gatewaySecurityPolicies.rules.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/rules', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networksecurityProjectsLocationsGatewaySecurityPoliciesRulesCreateParams,
    query: V1beta1Model.networksecurityProjectsLocationsGatewaySecurityPoliciesRulesCreateQuery,
    body: 'GatewaySecurityPolicyRule',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new GatewaySecurityPolicy in a given project and location.',
      operationId: 'networksecurity.projects.locations.gatewaySecurityPolicies.rules.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/serverTlsPolicies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networksecurityProjectsLocationsServerTlsPoliciesListParams,
    query: V1beta1Model.networksecurityProjectsLocationsServerTlsPoliciesListQuery,
    response: { 200: 'ListServerTlsPoliciesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists ServerTlsPolicies in a given project and location.',
      operationId: 'networksecurity.projects.locations.serverTlsPolicies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/serverTlsPolicies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networksecurityProjectsLocationsServerTlsPoliciesCreateParams,
    query: V1beta1Model.networksecurityProjectsLocationsServerTlsPoliciesCreateQuery,
    body: 'ServerTlsPolicy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new ServerTlsPolicy in a given project and location.',
      operationId: 'networksecurity.projects.locations.serverTlsPolicies.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/tlsInspectionPolicies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networksecurityProjectsLocationsTlsInspectionPoliciesListParams,
    query: V1beta1Model.networksecurityProjectsLocationsTlsInspectionPoliciesListQuery,
    response: { 200: 'ListTlsInspectionPoliciesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists TlsInspectionPolicies in a given project and location.',
      operationId: 'networksecurity.projects.locations.tlsInspectionPolicies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/tlsInspectionPolicies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networksecurityProjectsLocationsTlsInspectionPoliciesCreateParams,
    query: V1beta1Model.networksecurityProjectsLocationsTlsInspectionPoliciesCreateQuery,
    body: 'TlsInspectionPolicy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new TlsInspectionPolicy in a given project and location.',
      operationId: 'networksecurity.projects.locations.tlsInspectionPolicies.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/urlLists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networksecurityProjectsLocationsUrlListsListParams,
    query: V1beta1Model.networksecurityProjectsLocationsUrlListsListQuery,
    response: { 200: 'ListUrlListsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists UrlLists in a given project and location.',
      operationId: 'networksecurity.projects.locations.urlLists.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/urlLists', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.networksecurityProjectsLocationsUrlListsCreateParams,
    query: V1beta1Model.networksecurityProjectsLocationsUrlListsCreateQuery,
    body: 'UrlList',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new UrlList in a given project and location.',
      operationId: 'networksecurity.projects.locations.urlLists.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
