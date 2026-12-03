import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DockerServiceConnectionSchema,
  DockerServiceConnectionRequestSchema,
  KubernetesServiceConnectionSchema,
  KubernetesServiceConnectionRequestSchema,
  LDAPCheckAccessSchema,
  OutpostSchema,
  OutpostDefaultConfigSchema,
  OutpostHealthSchema,
  OutpostRequestSchema,
  PaginatedDockerServiceConnectionListSchema,
  PaginatedKubernetesServiceConnectionListSchema,
  PaginatedLDAPOutpostConfigListSchema,
  PaginatedOutpostListSchema,
  PaginatedProxyOutpostConfigListSchema,
  PaginatedRadiusOutpostConfigListSchema,
  PaginatedServiceConnectionListSchema,
  PatchedDockerServiceConnectionRequestSchema,
  PatchedKubernetesServiceConnectionRequestSchema,
  PatchedOutpostRequestSchema,
  RadiusCheckAccessSchema,
  ServiceConnectionSchema,
  ServiceConnectionStateSchema,
  TypeCreateSchema,
  UsedBySchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
} from '../components'

export const outpostsHandler = new Hono()
  .get(
    '/outposts/instances/',
    describeRoute({
      operationId: 'outposts_instances_list',
      description: 'Outpost Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedOutpostListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'managed__icontains?': 'string',
        'managed__iexact?': 'string',
        'name__icontains?': 'string',
        'name__iexact?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'providers__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'providers_by_pk?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'search?': 'string',
        'service_connection__name__icontains?': 'string',
        'service_connection__name__iexact?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/outposts/instances/',
    describeRoute({
      operationId: 'outposts_instances_create',
      description: 'Outpost Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(OutpostSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', OutpostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/instances/:uuid/',
    describeRoute({
      operationId: 'outposts_instances_retrieve',
      description: 'Outpost Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OutpostSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/outposts/instances/:uuid/',
    describeRoute({
      operationId: 'outposts_instances_update',
      description: 'Outpost Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OutpostSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    validator('json', OutpostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/outposts/instances/:uuid/',
    describeRoute({
      operationId: 'outposts_instances_destroy',
      description: 'Outpost Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/outposts/instances/:uuid/',
    describeRoute({
      operationId: 'outposts_instances_partial_update',
      description: 'Outpost Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OutpostSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    validator('json', PatchedOutpostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/instances/:uuid/health/',
    describeRoute({
      operationId: 'outposts_instances_health_list',
      description: 'Get outposts current health',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(OutpostHealthSchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    validator(
      'query',
      type({
        'managed__icontains?': 'string',
        'managed__iexact?': 'string',
        'name__icontains?': 'string',
        'name__iexact?': 'string',
        'ordering?': 'string',
        'providers__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'providers_by_pk?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'search?': 'string',
        'service_connection__name__icontains?': 'string',
        'service_connection__name__iexact?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/outposts/instances/:uuid/rebuild_permissions/',
    describeRoute({
      operationId: 'outposts_instances_rebuild_permissions_create',
      description: "Delete and recreate all permissions of the outpost's service account",
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'Permissions rebuilt' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/instances/:uuid/used_by/',
    describeRoute({
      operationId: 'outposts_instances_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/instances/default_settings/',
    describeRoute({
      operationId: 'outposts_instances_default_settings_retrieve',
      description: 'Global default outpost config',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OutpostDefaultConfigSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/ldap/',
    describeRoute({
      operationId: 'outposts_ldap_list',
      description: 'LDAPProvider Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedLDAPOutpostConfigListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/ldap/:id/check_access/',
    describeRoute({
      operationId: 'outposts_ldap_access_check',
      description: 'Check access to a single application by slug',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LDAPCheckAccessSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'app_slug?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/proxy/',
    describeRoute({
      operationId: 'outposts_proxy_list',
      description: 'ProxyProvider Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedProxyOutpostConfigListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/radius/',
    describeRoute({
      operationId: 'outposts_radius_list',
      description: 'RadiusProvider Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedRadiusOutpostConfigListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/radius/:id/check_access/',
    describeRoute({
      operationId: 'outposts_radius_access_check',
      description: 'Check access to a single application by slug',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RadiusCheckAccessSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'app_slug?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/all/',
    describeRoute({
      operationId: 'outposts_service_connections_all_list',
      description: 'ServiceConnection Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedServiceConnectionListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/all/:uuid/',
    describeRoute({
      operationId: 'outposts_service_connections_all_retrieve',
      description: 'ServiceConnection Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceConnectionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/outposts/service_connections/all/:uuid/',
    describeRoute({
      operationId: 'outposts_service_connections_all_destroy',
      description: 'ServiceConnection Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/all/:uuid/state/',
    describeRoute({
      operationId: 'outposts_service_connections_all_state_retrieve',
      description: "Get the service connection's state",
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceConnectionStateSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/all/:uuid/used_by/',
    describeRoute({
      operationId: 'outposts_service_connections_all_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/all/types/',
    describeRoute({
      operationId: 'outposts_service_connections_all_types_list',
      description: 'Get all creatable types',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TypeCreateSchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/docker/',
    describeRoute({
      operationId: 'outposts_service_connections_docker_list',
      description: 'DockerServiceConnection Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedDockerServiceConnectionListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'tls_authentication?': 'string.uuid',
        'tls_verification?': 'string.uuid',
        'url?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/outposts/service_connections/docker/',
    describeRoute({
      operationId: 'outposts_service_connections_docker_create',
      description: 'DockerServiceConnection Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DockerServiceConnectionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', DockerServiceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/docker/:uuid/',
    describeRoute({
      operationId: 'outposts_service_connections_docker_retrieve',
      description: 'DockerServiceConnection Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DockerServiceConnectionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/outposts/service_connections/docker/:uuid/',
    describeRoute({
      operationId: 'outposts_service_connections_docker_update',
      description: 'DockerServiceConnection Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DockerServiceConnectionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    validator('json', DockerServiceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/outposts/service_connections/docker/:uuid/',
    describeRoute({
      operationId: 'outposts_service_connections_docker_destroy',
      description: 'DockerServiceConnection Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/outposts/service_connections/docker/:uuid/',
    describeRoute({
      operationId: 'outposts_service_connections_docker_partial_update',
      description: 'DockerServiceConnection Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DockerServiceConnectionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    validator('json', PatchedDockerServiceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/docker/:uuid/used_by/',
    describeRoute({
      operationId: 'outposts_service_connections_docker_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/kubernetes/',
    describeRoute({
      operationId: 'outposts_service_connections_kubernetes_list',
      description: 'KubernetesServiceConnection Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(PaginatedKubernetesServiceConnectionListSchema),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/outposts/service_connections/kubernetes/',
    describeRoute({
      operationId: 'outposts_service_connections_kubernetes_create',
      description: 'KubernetesServiceConnection Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(KubernetesServiceConnectionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', KubernetesServiceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/kubernetes/:uuid/',
    describeRoute({
      operationId: 'outposts_service_connections_kubernetes_retrieve',
      description: 'KubernetesServiceConnection Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(KubernetesServiceConnectionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/outposts/service_connections/kubernetes/:uuid/',
    describeRoute({
      operationId: 'outposts_service_connections_kubernetes_update',
      description: 'KubernetesServiceConnection Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(KubernetesServiceConnectionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    validator('json', KubernetesServiceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/outposts/service_connections/kubernetes/:uuid/',
    describeRoute({
      operationId: 'outposts_service_connections_kubernetes_destroy',
      description: 'KubernetesServiceConnection Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/outposts/service_connections/kubernetes/:uuid/',
    describeRoute({
      operationId: 'outposts_service_connections_kubernetes_partial_update',
      description: 'KubernetesServiceConnection Viewset',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(KubernetesServiceConnectionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    validator('json', PatchedKubernetesServiceConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outposts/service_connections/kubernetes/:uuid/used_by/',
    describeRoute({
      operationId: 'outposts_service_connections_kubernetes_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['outposts'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
