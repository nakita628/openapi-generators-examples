import { t, type UnwrapSchema } from 'elysia'
import { OutpostHealthSchema, TypeCreateSchema, UsedBySchema } from '../../components/schemas'

export const OutpostsModel = {
  outposts_instances_listQuery: t.Object({
    managed__icontains: t.Optional(t.String()),
    managed__iexact: t.Optional(t.String()),
    name__icontains: t.Optional(t.String()),
    name__iexact: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    providers__isnull: t.Optional(t.Boolean()),
    providers_by_pk: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    search: t.Optional(t.String()),
    service_connection__name__icontains: t.Optional(t.String()),
    service_connection__name__iexact: t.Optional(t.String()),
  }),
  outposts_instances_retrieveParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  outposts_instances_updateParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  outposts_instances_destroyParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  outposts_instances_partial_updateParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  outposts_instances_health_listParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  outposts_instances_health_listQuery: t.Object({
    managed__icontains: t.Optional(t.String()),
    managed__iexact: t.Optional(t.String()),
    name__icontains: t.Optional(t.String()),
    name__iexact: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    providers__isnull: t.Optional(t.Boolean()),
    providers_by_pk: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    search: t.Optional(t.String()),
    service_connection__name__icontains: t.Optional(t.String()),
    service_connection__name__iexact: t.Optional(t.String()),
  }),
  outposts_instances_health_listResponse200: t.Array(OutpostHealthSchema),
  outposts_instances_rebuild_permissions_createParams: t.Object({
    uuid: t.String({ format: 'uuid' }),
  }),
  outposts_instances_used_by_listParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  outposts_instances_used_by_listResponse200: t.Array(UsedBySchema),
  outposts_ldap_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  outposts_ldap_access_checkParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  outposts_ldap_access_checkQuery: t.Object({ app_slug: t.Optional(t.String()) }),
  outposts_proxy_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  outposts_radius_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  outposts_radius_access_checkParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  outposts_radius_access_checkQuery: t.Object({ app_slug: t.Optional(t.String()) }),
  outposts_service_connections_all_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  outposts_service_connections_all_retrieveParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  outposts_service_connections_all_destroyParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  outposts_service_connections_all_state_retrieveParams: t.Object({
    uuid: t.String({ format: 'uuid' }),
  }),
  outposts_service_connections_all_used_by_listParams: t.Object({
    uuid: t.String({ format: 'uuid' }),
  }),
  outposts_service_connections_all_used_by_listResponse200: t.Array(UsedBySchema),
  outposts_service_connections_all_types_listResponse200: t.Array(TypeCreateSchema),
  outposts_service_connections_docker_listQuery: t.Object({
    local: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    tls_authentication: t.Optional(t.String({ format: 'uuid' })),
    tls_verification: t.Optional(t.String({ format: 'uuid' })),
    url: t.Optional(t.String()),
  }),
  outposts_service_connections_docker_retrieveParams: t.Object({
    uuid: t.String({ format: 'uuid' }),
  }),
  outposts_service_connections_docker_updateParams: t.Object({
    uuid: t.String({ format: 'uuid' }),
  }),
  outposts_service_connections_docker_destroyParams: t.Object({
    uuid: t.String({ format: 'uuid' }),
  }),
  outposts_service_connections_docker_partial_updateParams: t.Object({
    uuid: t.String({ format: 'uuid' }),
  }),
  outposts_service_connections_docker_used_by_listParams: t.Object({
    uuid: t.String({ format: 'uuid' }),
  }),
  outposts_service_connections_docker_used_by_listResponse200: t.Array(UsedBySchema),
  outposts_service_connections_kubernetes_listQuery: t.Object({
    local: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  outposts_service_connections_kubernetes_retrieveParams: t.Object({
    uuid: t.String({ format: 'uuid' }),
  }),
  outposts_service_connections_kubernetes_updateParams: t.Object({
    uuid: t.String({ format: 'uuid' }),
  }),
  outposts_service_connections_kubernetes_destroyParams: t.Object({
    uuid: t.String({ format: 'uuid' }),
  }),
  outposts_service_connections_kubernetes_partial_updateParams: t.Object({
    uuid: t.String({ format: 'uuid' }),
  }),
  outposts_service_connections_kubernetes_used_by_listParams: t.Object({
    uuid: t.String({ format: 'uuid' }),
  }),
  outposts_service_connections_kubernetes_used_by_listResponse200: t.Array(UsedBySchema),
} as const

export type OutpostsModel = {
  [k in keyof typeof OutpostsModel]: UnwrapSchema<(typeof OutpostsModel)[k]>
}
