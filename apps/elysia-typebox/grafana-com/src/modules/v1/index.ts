import { Elysia, t } from 'elysia'
import {
  AccessPoliciesConfigSchema,
  AccessPolicyListResponseSchema,
  AuthAccessPolicySchema,
  AuthAccessPolicyAttributesSchema,
  AuthAccessPolicyAttributesLokiQueryPolicySchema,
  AuthAccessPolicyAttributesPdcConfigurationSchema,
  AuthAccessPolicyConditionsSchema,
  AuthAccessPolicyConditionsAllowedSubnetsInnerSchema,
  AuthAccessPolicyRealmsInnerSchema,
  AuthAccessPolicyRealmsInnerLabelPoliciesInnerSchema,
  AuthTokenSchema,
  AuthTokenWithSecretSchema,
  BasicPrivateConnectivityInfoSchema,
  ErrorConflictSchema,
  ErrorForbiddenSchema,
  ErrorInvalidCredentialsSchema,
  ErrorNotFoundSchema,
  ErrorPayloadSchema,
  ErrorServiceUnavailableSchema,
  PaginatedResponseStackV1Schema,
  StackCheckReadinessV1Schema,
  StackCheckRequestV1Schema,
  StackCheckV1Schema,
  StackConnectionAppPlatformV1Schema,
  StackConnectionOtlpV1Schema,
  StackConnectionPdcV1Schema,
  StackConnectionServicesV1Schema,
  StackConnectionTenantV1Schema,
  StackConnectionsV1Schema,
  StackCreateRequestV1Schema,
  StackUpdateRequestV1Schema,
  StackV1Schema,
  GetAccessPolicies200ResponseSchema,
  MetadataSchema,
  PaginationSchema,
  PostAccessPoliciesRequestSchema,
  PostAccessPoliciesRequestAttributesSchema,
  PostAccessPoliciesRequestAttributesLokiQueryPolicySchema,
  PostAccessPoliciesRequestAttributesPdcConfigurationSchema,
  PostAccessPoliciesRequestConditionsSchema,
  PostAccessPoliciesRequestRealmsInnerSchema,
  PostAccessPoliciesRequestRealmsInnerLabelPoliciesInnerSchema,
  PostAccessPolicyRequestSchema,
  PostTokenRequestSchema,
  PostTokensRequestSchema,
  RealmsInnerSchema,
  RealmsInnerAnyOfSchema,
  RealmsInnerAnyOf1Schema,
  ScopesInnerSchema,
  SetsInnerSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AccessPoliciesConfig: AccessPoliciesConfigSchema,
    AccessPolicyListResponse: AccessPolicyListResponseSchema,
    AuthAccessPolicy: AuthAccessPolicySchema,
    AuthAccessPolicyAttributes: AuthAccessPolicyAttributesSchema,
    AuthAccessPolicyAttributesLokiQueryPolicy: AuthAccessPolicyAttributesLokiQueryPolicySchema,
    AuthAccessPolicyAttributesPdcConfiguration: AuthAccessPolicyAttributesPdcConfigurationSchema,
    AuthAccessPolicyConditions: AuthAccessPolicyConditionsSchema,
    AuthAccessPolicyConditionsAllowedSubnetsInner:
      AuthAccessPolicyConditionsAllowedSubnetsInnerSchema,
    AuthAccessPolicyRealmsInner: AuthAccessPolicyRealmsInnerSchema,
    AuthAccessPolicyRealmsInnerLabelPoliciesInner:
      AuthAccessPolicyRealmsInnerLabelPoliciesInnerSchema,
    AuthToken: AuthTokenSchema,
    AuthTokenWithSecret: AuthTokenWithSecretSchema,
    BasicPrivateConnectivityInfo: BasicPrivateConnectivityInfoSchema,
    ErrorConflict: ErrorConflictSchema,
    ErrorForbidden: ErrorForbiddenSchema,
    ErrorInvalidCredentials: ErrorInvalidCredentialsSchema,
    ErrorNotFound: ErrorNotFoundSchema,
    ErrorPayload: ErrorPayloadSchema,
    ErrorServiceUnavailable: ErrorServiceUnavailableSchema,
    PaginatedResponseStackV1: PaginatedResponseStackV1Schema,
    StackCheckReadinessV1: StackCheckReadinessV1Schema,
    StackCheckRequestV1: StackCheckRequestV1Schema,
    StackCheckV1: StackCheckV1Schema,
    StackConnectionAppPlatformV1: StackConnectionAppPlatformV1Schema,
    StackConnectionOtlpV1: StackConnectionOtlpV1Schema,
    StackConnectionPdcV1: StackConnectionPdcV1Schema,
    StackConnectionServicesV1: StackConnectionServicesV1Schema,
    StackConnectionTenantV1: StackConnectionTenantV1Schema,
    StackConnectionsV1: StackConnectionsV1Schema,
    StackCreateRequestV1: StackCreateRequestV1Schema,
    StackUpdateRequestV1: StackUpdateRequestV1Schema,
    StackV1: StackV1Schema,
    GetAccessPolicies200Response: GetAccessPolicies200ResponseSchema,
    Metadata: MetadataSchema,
    Pagination: PaginationSchema,
    PostAccessPoliciesRequest: PostAccessPoliciesRequestSchema,
    PostAccessPoliciesRequestAttributes: PostAccessPoliciesRequestAttributesSchema,
    PostAccessPoliciesRequestAttributesLokiQueryPolicy:
      PostAccessPoliciesRequestAttributesLokiQueryPolicySchema,
    PostAccessPoliciesRequestAttributesPdcConfiguration:
      PostAccessPoliciesRequestAttributesPdcConfigurationSchema,
    PostAccessPoliciesRequestConditions: PostAccessPoliciesRequestConditionsSchema,
    PostAccessPoliciesRequestRealmsInner: PostAccessPoliciesRequestRealmsInnerSchema,
    PostAccessPoliciesRequestRealmsInnerLabelPoliciesInner:
      PostAccessPoliciesRequestRealmsInnerLabelPoliciesInnerSchema,
    PostAccessPolicyRequest: PostAccessPolicyRequestSchema,
    PostTokenRequest: PostTokenRequestSchema,
    PostTokensRequest: PostTokensRequestSchema,
    RealmsInner: RealmsInnerSchema,
    RealmsInnerAnyOf: RealmsInnerAnyOfSchema,
    RealmsInnerAnyOf1: RealmsInnerAnyOf1Schema,
    ScopesInner: ScopesInnerSchema,
    SetsInner: SetsInnerSchema,
  })
  .get('/v1/accesspolicies', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getAccessPoliciesQuery,
    response: {
      200: 'GetAccessPolicies200Response',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      409: 'ErrorConflict',
    },
    detail: {
      tags: ['accesspolicies'],
      summary: 'Get a list of access policies',
      operationId: 'getAccessPolicies',
    },
  })
  .post('/v1/accesspolicies', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.postAccessPoliciesQuery,
    headers: V1Model.postAccessPoliciesHeaders,
    body: 'PostAccessPoliciesRequest',
    response: {
      200: 'AuthAccessPolicy',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      409: 'ErrorConflict',
      503: 'ErrorServiceUnavailable',
    },
    detail: {
      tags: ['accesspolicies'],
      summary: 'Create a new access policy',
      operationId: 'postAccessPolicies',
    },
  })
  .get('/v1/accesspolicies/config', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getConfigQuery,
    response: { 200: 'AccessPoliciesConfig', 409: 'ErrorConflict' },
    detail: {
      tags: ['accesspolicies'],
      summary: 'Get details about the Cloud Access Policy API',
      operationId: 'getConfig',
    },
  })
  .get('/v1/accesspolicies/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAccessPolicyParams,
    query: V1Model.getAccessPolicyQuery,
    response: {
      200: 'AuthAccessPolicy',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
    },
    detail: {
      tags: ['accesspolicies'],
      summary: 'Get an access policy',
      operationId: 'getAccessPolicy',
    },
  })
  .post('/v1/accesspolicies/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postAccessPolicyParams,
    query: V1Model.postAccessPolicyQuery,
    headers: V1Model.postAccessPolicyHeaders,
    body: 'PostAccessPolicyRequest',
    response: {
      200: 'AuthAccessPolicy',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
      503: 'ErrorServiceUnavailable',
    },
    detail: {
      tags: ['accesspolicies'],
      summary: 'Update an access policy',
      operationId: 'postAccessPolicy',
    },
  })
  .delete('/v1/accesspolicies/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteAccessPolicyParams,
    query: V1Model.deleteAccessPolicyQuery,
    headers: V1Model.deleteAccessPolicyHeaders,
    response: {
      200: t.Void(),
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
      503: 'ErrorServiceUnavailable',
    },
    detail: {
      tags: ['accesspolicies'],
      summary: 'Delete an access policy',
      operationId: 'deleteAccessPolicy',
    },
  })
  .get('/v1/tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getTokensQuery,
    response: {
      200: 'AccessPolicyListResponse',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      409: 'ErrorConflict',
    },
    detail: { tags: ['tokens'], summary: 'Get a list of tokens', operationId: 'getTokens' },
  })
  .post('/v1/tokens', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.postTokensQuery,
    headers: V1Model.postTokensHeaders,
    body: 'PostTokensRequest',
    response: {
      200: 'AuthTokenWithSecret',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      409: 'ErrorConflict',
      503: 'ErrorServiceUnavailable',
    },
    detail: { tags: ['tokens'], summary: 'Create a new token', operationId: 'postTokens' },
  })
  .get('/v1/tokens/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTokenParams,
    query: V1Model.getTokenQuery,
    response: {
      200: 'AuthToken',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
    },
    detail: { tags: ['tokens'], summary: 'Get info for a specific token', operationId: 'getToken' },
  })
  .post('/v1/tokens/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postTokenParams,
    query: V1Model.postTokenQuery,
    headers: V1Model.postTokenHeaders,
    body: 'PostTokenRequest',
    response: {
      200: 'AuthToken',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
      503: 'ErrorServiceUnavailable',
    },
    detail: { tags: ['tokens'], summary: 'Update a token', operationId: 'postToken' },
  })
  .delete('/v1/tokens/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteTokenParams,
    query: V1Model.deleteTokenQuery,
    headers: V1Model.deleteTokenHeaders,
    response: {
      200: V1Model.deleteTokenResponse200,
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
      503: 'ErrorServiceUnavailable',
    },
    detail: { tags: ['tokens'], summary: 'Delete a token', operationId: 'deleteToken' },
  })
  .get('/v1/stacks', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listStacksV1Query,
    response: { 200: 'PaginatedResponseStackV1', default: 'ErrorPayload' },
    detail: { tags: ['stacks'], operationId: 'listStacksV1' },
  })
  .post('/v1/stacks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StackCreateRequestV1',
    response: { 200: 'StackV1', default: 'ErrorPayload' },
    detail: { tags: ['stacks'], operationId: 'createStackV1' },
  })
  .post('/v1/stacks/checkUrl', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StackCheckRequestV1',
    response: { 200: 'StackCheckV1', default: 'ErrorPayload' },
    detail: { tags: ['stacks'], operationId: 'checkStackSlugV1' },
  })
  .get('/v1/stacks/:idOrSlug', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getStackV1Params,
    response: { 200: 'StackV1', default: 'ErrorPayload' },
    detail: { tags: ['stacks'], operationId: 'getStackV1' },
  })
  .post('/v1/stacks/:idOrSlug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateStackV1Params,
    body: 'StackUpdateRequestV1',
    response: { 200: 'StackV1', default: 'ErrorPayload' },
    detail: { tags: ['stacks'], operationId: 'updateStackV1' },
  })
  .delete('/v1/stacks/:idOrSlug', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteStackV1Params,
    response: { 200: 'StackV1', default: 'ErrorPayload' },
    detail: { tags: ['stacks'], operationId: 'deleteStackV1' },
  })
  .get('/v1/stacks/:idOrSlug/connections', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getStackConnectionsV1Params,
    response: { 200: 'StackConnectionsV1', default: 'ErrorPayload' },
    detail: { tags: ['stacks'], operationId: 'getStackConnectionsV1' },
  })
  .get('/v1/stacks/:idOrSlug/readiness', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.checkStackReadinessV1Params,
    response: { 200: 'StackCheckReadinessV1', default: 'ErrorPayload' },
    detail: { tags: ['stacks'], operationId: 'checkStackReadinessV1' },
  })
