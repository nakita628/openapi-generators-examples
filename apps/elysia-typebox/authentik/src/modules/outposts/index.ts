import { Elysia, t } from 'elysia'
import {
  AutocompleteSchema,
  DockerServiceConnectionSchema,
  DockerServiceConnectionRequestSchema,
  GenericErrorSchema,
  KubernetesServiceConnectionSchema,
  KubernetesServiceConnectionRequestSchema,
  LDAPAPIAccessModeSchema,
  LDAPCheckAccessSchema,
  LDAPOutpostConfigSchema,
  LogEventSchema,
  LogLevelEnumSchema,
  OpenIDConnectConfigurationSchema,
  OutpostSchema,
  OutpostDefaultConfigSchema,
  OutpostHealthSchema,
  OutpostRequestSchema,
  OutpostTypeEnumSchema,
  PaginatedDockerServiceConnectionListSchema,
  PaginatedKubernetesServiceConnectionListSchema,
  PaginatedLDAPOutpostConfigListSchema,
  PaginatedOutpostListSchema,
  PaginatedProxyOutpostConfigListSchema,
  PaginatedRadiusOutpostConfigListSchema,
  PaginatedServiceConnectionListSchema,
  PaginationSchema,
  PatchedDockerServiceConnectionRequestSchema,
  PatchedKubernetesServiceConnectionRequestSchema,
  PatchedOutpostRequestSchema,
  PolicyTestResultSchema,
  ProviderSchema,
  ProxyModeSchema,
  ProxyOutpostConfigSchema,
  RadiusCheckAccessSchema,
  RadiusOutpostConfigSchema,
  ServiceConnectionSchema,
  ServiceConnectionStateSchema,
  ThemedUrlsSchema,
  TypeCreateSchema,
  UsedBySchema,
  UsedByActionEnumSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { OutpostsModel } from './model'

export const outposts = new Elysia()
  .model({
    Autocomplete: AutocompleteSchema,
    DockerServiceConnection: DockerServiceConnectionSchema,
    DockerServiceConnectionRequest: DockerServiceConnectionRequestSchema,
    GenericError: GenericErrorSchema,
    KubernetesServiceConnection: KubernetesServiceConnectionSchema,
    KubernetesServiceConnectionRequest: KubernetesServiceConnectionRequestSchema,
    LDAPAPIAccessMode: LDAPAPIAccessModeSchema,
    LDAPCheckAccess: LDAPCheckAccessSchema,
    LDAPOutpostConfig: LDAPOutpostConfigSchema,
    LogEvent: LogEventSchema,
    LogLevelEnum: LogLevelEnumSchema,
    OpenIDConnectConfiguration: OpenIDConnectConfigurationSchema,
    Outpost: OutpostSchema,
    OutpostDefaultConfig: OutpostDefaultConfigSchema,
    OutpostHealth: OutpostHealthSchema,
    OutpostRequest: OutpostRequestSchema,
    OutpostTypeEnum: OutpostTypeEnumSchema,
    PaginatedDockerServiceConnectionList: PaginatedDockerServiceConnectionListSchema,
    PaginatedKubernetesServiceConnectionList: PaginatedKubernetesServiceConnectionListSchema,
    PaginatedLDAPOutpostConfigList: PaginatedLDAPOutpostConfigListSchema,
    PaginatedOutpostList: PaginatedOutpostListSchema,
    PaginatedProxyOutpostConfigList: PaginatedProxyOutpostConfigListSchema,
    PaginatedRadiusOutpostConfigList: PaginatedRadiusOutpostConfigListSchema,
    PaginatedServiceConnectionList: PaginatedServiceConnectionListSchema,
    Pagination: PaginationSchema,
    PatchedDockerServiceConnectionRequest: PatchedDockerServiceConnectionRequestSchema,
    PatchedKubernetesServiceConnectionRequest: PatchedKubernetesServiceConnectionRequestSchema,
    PatchedOutpostRequest: PatchedOutpostRequestSchema,
    PolicyTestResult: PolicyTestResultSchema,
    Provider: ProviderSchema,
    ProxyMode: ProxyModeSchema,
    ProxyOutpostConfig: ProxyOutpostConfigSchema,
    RadiusCheckAccess: RadiusCheckAccessSchema,
    RadiusOutpostConfig: RadiusOutpostConfigSchema,
    ServiceConnection: ServiceConnectionSchema,
    ServiceConnectionState: ServiceConnectionStateSchema,
    ThemedUrls: ThemedUrlsSchema,
    TypeCreate: TypeCreateSchema,
    UsedBy: UsedBySchema,
    UsedByActionEnum: UsedByActionEnumSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/outposts/instances', ({ query }) => { throw new Error('Not implemented') }, {
    query: OutpostsModel.outposts_instances_listQuery,
    response: { 200: 'PaginatedOutpostList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: 'Outpost Viewset',
      operationId: 'outposts_instances_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/outposts/instances', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OutpostRequest',
    response: { 201: 'Outpost', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: 'Outpost Viewset',
      operationId: 'outposts_instances_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/outposts/instances/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_instances_retrieveParams,
    response: { 200: 'Outpost', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: 'Outpost Viewset',
      operationId: 'outposts_instances_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/outposts/instances/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_instances_updateParams,
    body: 'OutpostRequest',
    response: { 200: 'Outpost', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: 'Outpost Viewset',
      operationId: 'outposts_instances_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/outposts/instances/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_instances_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: 'Outpost Viewset',
      operationId: 'outposts_instances_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/outposts/instances/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_instances_partial_updateParams,
    body: 'PatchedOutpostRequest',
    response: { 200: 'Outpost', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: 'Outpost Viewset',
      operationId: 'outposts_instances_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/outposts/instances/:uuid/health', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_instances_health_listParams,
    query: OutpostsModel.outposts_instances_health_listQuery,
    response: {
      200: OutpostsModel.outposts_instances_health_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['outposts'],
      description: 'Get outposts current health',
      operationId: 'outposts_instances_health_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/outposts/instances/:uuid/rebuild_permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_instances_rebuild_permissions_createParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: "Delete and recreate all permissions of the outpost's service account",
      operationId: 'outposts_instances_rebuild_permissions_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/outposts/instances/:uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_instances_used_by_listParams,
    response: {
      200: OutpostsModel.outposts_instances_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['outposts'],
      description: 'Get a list of all objects that use this object',
      operationId: 'outposts_instances_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/outposts/instances/default_settings', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OutpostDefaultConfig', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: 'Global default outpost config',
      operationId: 'outposts_instances_default_settings_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/outposts/ldap', ({ query }) => { throw new Error('Not implemented') }, {
    query: OutpostsModel.outposts_ldap_listQuery,
    response: {
      200: 'PaginatedLDAPOutpostConfigList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['outposts'],
      description: 'LDAPProvider Viewset',
      operationId: 'outposts_ldap_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/outposts/ldap/:id/check_access', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_ldap_access_checkParams,
    query: OutpostsModel.outposts_ldap_access_checkQuery,
    response: { 200: 'LDAPCheckAccess', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: 'Check access to a single application by slug',
      operationId: 'outposts_ldap_access_check',
      security: [{ authentik: [] }],
    },
  })
  .get('/outposts/proxy', ({ query }) => { throw new Error('Not implemented') }, {
    query: OutpostsModel.outposts_proxy_listQuery,
    response: {
      200: 'PaginatedProxyOutpostConfigList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['outposts'],
      description: 'ProxyProvider Viewset',
      operationId: 'outposts_proxy_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/outposts/radius', ({ query }) => { throw new Error('Not implemented') }, {
    query: OutpostsModel.outposts_radius_listQuery,
    response: {
      200: 'PaginatedRadiusOutpostConfigList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['outposts'],
      description: 'RadiusProvider Viewset',
      operationId: 'outposts_radius_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/outposts/radius/:id/check_access', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_radius_access_checkParams,
    query: OutpostsModel.outposts_radius_access_checkQuery,
    response: { 200: 'RadiusCheckAccess', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: 'Check access to a single application by slug',
      operationId: 'outposts_radius_access_check',
      security: [{ authentik: [] }],
    },
  })
  .get('/outposts/service_connections/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: OutpostsModel.outposts_service_connections_all_listQuery,
    response: {
      200: 'PaginatedServiceConnectionList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['outposts'],
      description: 'ServiceConnection Viewset',
      operationId: 'outposts_service_connections_all_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/outposts/service_connections/all/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_service_connections_all_retrieveParams,
    response: { 200: 'ServiceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: 'ServiceConnection Viewset',
      operationId: 'outposts_service_connections_all_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/outposts/service_connections/all/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_service_connections_all_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: 'ServiceConnection Viewset',
      operationId: 'outposts_service_connections_all_destroy',
      security: [{ authentik: [] }],
    },
  })
  .get('/outposts/service_connections/all/:uuid/state', ({ params }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_service_connections_all_state_retrieveParams,
    response: { 200: 'ServiceConnectionState', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: "Get the service connection's state",
      operationId: 'outposts_service_connections_all_state_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/outposts/service_connections/all/:uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_service_connections_all_used_by_listParams,
    response: {
      200: OutpostsModel.outposts_service_connections_all_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['outposts'],
      description: 'Get a list of all objects that use this object',
      operationId: 'outposts_service_connections_all_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/outposts/service_connections/all/types', () => { throw new Error('Not implemented') }, {
    response: {
      200: OutpostsModel.outposts_service_connections_all_types_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['outposts'],
      description: 'Get all creatable types',
      operationId: 'outposts_service_connections_all_types_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/outposts/service_connections/docker', ({ query }) => { throw new Error('Not implemented') }, {
    query: OutpostsModel.outposts_service_connections_docker_listQuery,
    response: {
      200: 'PaginatedDockerServiceConnectionList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['outposts'],
      description: 'DockerServiceConnection Viewset',
      operationId: 'outposts_service_connections_docker_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/outposts/service_connections/docker', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DockerServiceConnectionRequest',
    response: { 201: 'DockerServiceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: 'DockerServiceConnection Viewset',
      operationId: 'outposts_service_connections_docker_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/outposts/service_connections/docker/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_service_connections_docker_retrieveParams,
    response: { 200: 'DockerServiceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: 'DockerServiceConnection Viewset',
      operationId: 'outposts_service_connections_docker_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/outposts/service_connections/docker/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_service_connections_docker_updateParams,
    body: 'DockerServiceConnectionRequest',
    response: { 200: 'DockerServiceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: 'DockerServiceConnection Viewset',
      operationId: 'outposts_service_connections_docker_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/outposts/service_connections/docker/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_service_connections_docker_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: 'DockerServiceConnection Viewset',
      operationId: 'outposts_service_connections_docker_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/outposts/service_connections/docker/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_service_connections_docker_partial_updateParams,
    body: 'PatchedDockerServiceConnectionRequest',
    response: { 200: 'DockerServiceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: 'DockerServiceConnection Viewset',
      operationId: 'outposts_service_connections_docker_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/outposts/service_connections/docker/:uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_service_connections_docker_used_by_listParams,
    response: {
      200: OutpostsModel.outposts_service_connections_docker_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['outposts'],
      description: 'Get a list of all objects that use this object',
      operationId: 'outposts_service_connections_docker_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/outposts/service_connections/kubernetes', ({ query }) => { throw new Error('Not implemented') }, {
    query: OutpostsModel.outposts_service_connections_kubernetes_listQuery,
    response: {
      200: 'PaginatedKubernetesServiceConnectionList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['outposts'],
      description: 'KubernetesServiceConnection Viewset',
      operationId: 'outposts_service_connections_kubernetes_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/outposts/service_connections/kubernetes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'KubernetesServiceConnectionRequest',
    response: { 201: 'KubernetesServiceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: 'KubernetesServiceConnection Viewset',
      operationId: 'outposts_service_connections_kubernetes_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/outposts/service_connections/kubernetes/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_service_connections_kubernetes_retrieveParams,
    response: { 200: 'KubernetesServiceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: 'KubernetesServiceConnection Viewset',
      operationId: 'outposts_service_connections_kubernetes_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/outposts/service_connections/kubernetes/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_service_connections_kubernetes_updateParams,
    body: 'KubernetesServiceConnectionRequest',
    response: { 200: 'KubernetesServiceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: 'KubernetesServiceConnection Viewset',
      operationId: 'outposts_service_connections_kubernetes_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/outposts/service_connections/kubernetes/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_service_connections_kubernetes_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: 'KubernetesServiceConnection Viewset',
      operationId: 'outposts_service_connections_kubernetes_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/outposts/service_connections/kubernetes/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_service_connections_kubernetes_partial_updateParams,
    body: 'PatchedKubernetesServiceConnectionRequest',
    response: { 200: 'KubernetesServiceConnection', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['outposts'],
      description: 'KubernetesServiceConnection Viewset',
      operationId: 'outposts_service_connections_kubernetes_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/outposts/service_connections/kubernetes/:uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: OutpostsModel.outposts_service_connections_kubernetes_used_by_listParams,
    response: {
      200: OutpostsModel.outposts_service_connections_kubernetes_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['outposts'],
      description: 'Get a list of all objects that use this object',
      operationId: 'outposts_service_connections_kubernetes_used_by_list',
      security: [{ authentik: [] }],
    },
  })
