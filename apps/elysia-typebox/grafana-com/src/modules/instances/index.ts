import { Elysia, t } from 'elysia'
import {
  BasicPrivateConnectivityInfoSchema,
  CreateServiceAccountBodySchema,
  CreateServiceAccountBodyIsDisabledSchema,
  CreateServiceAccountTokenBodySchema,
  ErrorConflictSchema,
  ErrorForbiddenSchema,
  ErrorInvalidCredentialsSchema,
  ErrorNotFoundSchema,
  ErrorPayloadSchema,
  ErrorServiceUnavailableSchema,
  FormattedApiInstanceSchema,
  FormattedApiInstanceConnectionsSchema,
  FormattedApiInstancePluginSchema,
  FormattedApiInstancePrivateConnectivityInfoSchema,
  FormattedApiInstanceReadinessSchema,
  InstanceConnectionTenantSchema,
  InstanceUserSchema,
  InstanceUsersResponseSchema,
  NewApiKeyResultSchema,
  ServiceAccountDTOSchema,
  ServiceAccountProfileDTOSchema,
  ServiceAccountSearchResponseSchema,
  StackConnectionAppPlatformV1Schema,
  StackConnectionPdcV1Schema,
  TokenDTOSchema,
  GetInstancePlugins200ResponseSchema,
  GetInstances200ResponseSchema,
  LinksInnerSchema,
  LinksInner1Schema,
  PostInstancePluginRequestSchema,
  PostInstancePluginsRequestSchema,
  PostInstanceRequestSchema,
  PostInstancesRequestSchema,
} from '../../components/schemas'
import { InstancesModel } from './model'

export const instances = new Elysia()
  .model({
    BasicPrivateConnectivityInfo: BasicPrivateConnectivityInfoSchema,
    CreateServiceAccountBody: CreateServiceAccountBodySchema,
    CreateServiceAccountBodyIsDisabled: CreateServiceAccountBodyIsDisabledSchema,
    CreateServiceAccountTokenBody: CreateServiceAccountTokenBodySchema,
    ErrorConflict: ErrorConflictSchema,
    ErrorForbidden: ErrorForbiddenSchema,
    ErrorInvalidCredentials: ErrorInvalidCredentialsSchema,
    ErrorNotFound: ErrorNotFoundSchema,
    ErrorPayload: ErrorPayloadSchema,
    ErrorServiceUnavailable: ErrorServiceUnavailableSchema,
    FormattedApiInstance: FormattedApiInstanceSchema,
    FormattedApiInstanceConnections: FormattedApiInstanceConnectionsSchema,
    FormattedApiInstancePlugin: FormattedApiInstancePluginSchema,
    FormattedApiInstancePrivateConnectivityInfo: FormattedApiInstancePrivateConnectivityInfoSchema,
    FormattedApiInstanceReadiness: FormattedApiInstanceReadinessSchema,
    InstanceConnectionTenant: InstanceConnectionTenantSchema,
    InstanceUser: InstanceUserSchema,
    InstanceUsersResponse: InstanceUsersResponseSchema,
    NewApiKeyResult: NewApiKeyResultSchema,
    ServiceAccountDTO: ServiceAccountDTOSchema,
    ServiceAccountProfileDTO: ServiceAccountProfileDTOSchema,
    ServiceAccountSearchResponse: ServiceAccountSearchResponseSchema,
    StackConnectionAppPlatformV1: StackConnectionAppPlatformV1Schema,
    StackConnectionPdcV1: StackConnectionPdcV1Schema,
    TokenDTO: TokenDTOSchema,
    GetInstancePlugins200Response: GetInstancePlugins200ResponseSchema,
    GetInstances200Response: GetInstances200ResponseSchema,
    LinksInner: LinksInnerSchema,
    LinksInner1: LinksInner1Schema,
    PostInstancePluginRequest: PostInstancePluginRequestSchema,
    PostInstancePluginsRequest: PostInstancePluginsRequestSchema,
    PostInstanceRequest: PostInstanceRequestSchema,
    PostInstancesRequest: PostInstancesRequestSchema,
  })
  .get('/instances', ({ query }) => { throw new Error('Not implemented') }, {
    query: InstancesModel.getInstancesQuery,
    response: {
      200: 'GetInstances200Response',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      409: 'ErrorConflict',
    },
    detail: {
      tags: ['instances'],
      summary: 'Get a list of instances',
      operationId: 'getInstances',
    },
  })
  .post('/instances', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: InstancesModel.postInstancesHeaders,
    body: 'PostInstancesRequest',
    response: {
      200: 'FormattedApiInstance',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      409: 'ErrorConflict',
      503: 'ErrorServiceUnavailable',
    },
    detail: { tags: ['instances'], summary: 'Create a new instance', operationId: 'postInstances' },
  })
  .get('/instances/:instanceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstanceParams,
    query: InstancesModel.getInstanceQuery,
    response: {
      200: 'FormattedApiInstance',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
    },
    detail: { tags: ['instances'], summary: 'Gets an instance', operationId: 'getInstance' },
  })
  .post('/instances/:instanceId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.postInstanceParams,
    headers: InstancesModel.postInstanceHeaders,
    body: 'PostInstanceRequest',
    response: {
      200: 'FormattedApiInstance',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
      503: 'ErrorServiceUnavailable',
    },
    detail: { tags: ['instances'], summary: 'Updates an instance', operationId: 'postInstance' },
  })
  .delete('/instances/:instanceId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.deleteInstanceParams,
    headers: InstancesModel.deleteInstanceHeaders,
    response: {
      200: 'FormattedApiInstance',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
      503: 'ErrorServiceUnavailable',
    },
    detail: { tags: ['instances'], summary: 'Deletes an instance', operationId: 'deleteInstance' },
  })
  .get('/instances/:instanceId/plugins', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancePluginsParams,
    query: InstancesModel.getInstancePluginsQuery,
    response: {
      200: 'GetInstancePlugins200Response',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
    },
    detail: { tags: ['instances'], operationId: 'getInstancePlugins' },
  })
  .post('/instances/:instanceId/plugins', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.postInstancePluginsParams,
    headers: InstancesModel.postInstancePluginsHeaders,
    body: 'PostInstancePluginsRequest',
    response: {
      200: 'FormattedApiInstancePlugin',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
      503: 'ErrorServiceUnavailable',
    },
    detail: { tags: ['instances'], operationId: 'postInstancePlugins' },
  })
  .get('/instances/:instanceId/plugins/:pluginSlugOrId', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancePluginParams,
    response: {
      200: 'FormattedApiInstancePlugin',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
    },
    detail: { tags: ['instances'], operationId: 'getInstancePlugin' },
  })
  .post('/instances/:instanceId/plugins/:pluginSlugOrId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.postInstancePluginParams,
    headers: InstancesModel.postInstancePluginHeaders,
    body: 'PostInstancePluginRequest',
    response: {
      200: 'FormattedApiInstancePlugin',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
      503: 'ErrorServiceUnavailable',
    },
    detail: { tags: ['instances'], operationId: 'postInstancePlugin' },
  })
  .delete('/instances/:instanceId/plugins/:pluginSlugOrId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.deleteInstancePluginParams,
    query: InstancesModel.deleteInstancePluginQuery,
    headers: InstancesModel.deleteInstancePluginHeaders,
    response: {
      200: 'FormattedApiInstancePlugin',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
      503: 'ErrorServiceUnavailable',
    },
    detail: { tags: ['instances'], operationId: 'deleteInstancePlugin' },
  })
  .get('/instances/:instanceId/readiness', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstanceReadinessParams,
    response: {
      200: 'FormattedApiInstanceReadiness',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
    },
    detail: {
      tags: ['instances'],
      summary: "Gets an instance's readiness status",
      operationId: 'getInstanceReadiness',
    },
  })
  .get('/instances/:instanceId/connections', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getConnectionsParams,
    response: { 200: 'FormattedApiInstanceConnections', default: 'ErrorPayload' },
    detail: {
      tags: ['stacks'],
      summary:
        "Gets an instance's connectivity information (InfluxDB, OTEL, AWS private link, etc.)",
      operationId: 'getConnections',
    },
  })
  .post('/instances/:instanceId/api/serviceaccounts', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.postInstanceServiceAccountsParams,
    headers: InstancesModel.postInstanceServiceAccountsHeaders,
    body: 'CreateServiceAccountBody',
    response: { 200: 'ServiceAccountDTO', default: 'ErrorPayload' },
    detail: {
      tags: ['instances'],
      summary: 'Creates a service account on a Grafana instance',
      operationId: 'postInstanceServiceAccounts',
    },
  })
  .get('/instances/:instanceId/api/serviceaccounts/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstanceServiceAccountsSearchParams,
    query: InstancesModel.getInstanceServiceAccountsSearchQuery,
    response: { 200: 'ServiceAccountSearchResponse', default: 'ErrorPayload' },
    detail: {
      tags: ['instances'],
      summary: 'Search service accounts on a Grafana instance with paging',
      operationId: 'getInstanceServiceAccountsSearch',
    },
  })
  .get('/instances/:instanceId/api/serviceaccounts/:serviceAccountId', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstanceServiceAccountParams,
    response: { 200: 'ServiceAccountProfileDTO', default: 'ErrorPayload' },
    detail: {
      tags: ['instances'],
      summary: 'Gets a service account on a Grafana instance',
      operationId: 'getInstanceServiceAccount',
    },
  })
  .delete(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: InstancesModel.deleteInstanceServiceAccountParams,
      headers: InstancesModel.deleteInstanceServiceAccountHeaders,
      response: { 204: t.Void(), default: 'ErrorPayload' },
      detail: {
        tags: ['instances'],
        summary: 'Deletes a service account on a Grafana instance',
        operationId: 'deleteInstanceServiceAccount',
      },
    },
  )
  .get('/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstanceServiceAccountTokensParams,
    response: {
      200: InstancesModel.getInstanceServiceAccountTokensResponse200,
      default: 'ErrorPayload',
    },
    detail: {
      tags: ['instances'],
      summary: "Get a service account's tokens on a Grafana instance",
      operationId: 'getInstanceServiceAccountTokens',
    },
  })
  .post(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: InstancesModel.postInstanceServiceAccountTokensParams,
      headers: InstancesModel.postInstanceServiceAccountTokensHeaders,
      body: 'CreateServiceAccountTokenBody',
      response: { 200: 'NewApiKeyResult', default: 'ErrorPayload' },
      detail: {
        tags: ['instances'],
        summary: 'Creates a service account token on a Grafana instance',
        operationId: 'postInstanceServiceAccountTokens',
      },
    },
  )
  .delete(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens/:tokenId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: InstancesModel.deleteInstanceServiceAccountTokenParams,
      headers: InstancesModel.deleteInstanceServiceAccountTokenHeaders,
      response: { 204: t.Void(), default: 'ErrorPayload' },
      detail: {
        tags: ['instances'],
        summary: 'Delete a service account token on a Grafana instance',
        operationId: 'deleteInstanceServiceAccountToken',
      },
    },
  )
  .get('/instances/:instanceId/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstanceUsersParams,
    query: InstancesModel.getInstanceUsersQuery,
    response: { 200: 'InstanceUsersResponse', default: 'ErrorPayload' },
    detail: {
      tags: ['instances'],
      summary: 'Gets instance active users',
      operationId: 'getInstanceUsers',
    },
  })
