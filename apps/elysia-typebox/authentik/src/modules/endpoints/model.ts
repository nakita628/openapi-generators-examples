import { t, type UnwrapSchema } from 'elysia'
import { TypeCreateSchema, UsedBySchema } from '../../components/schemas'

export const EndpointsModel = {
  endpoints_agents_connectors_listQuery: t.Object({
    enabled: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  endpoints_agents_connectors_retrieveParams: t.Object({
    connector_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_agents_connectors_updateParams: t.Object({
    connector_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_agents_connectors_destroyParams: t.Object({
    connector_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_agents_connectors_partial_updateParams: t.Object({
    connector_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_agents_connectors_mdm_config_createParams: t.Object({
    connector_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_agents_connectors_used_by_listParams: t.Object({
    connector_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_agents_connectors_used_by_listResponse200: t.Array(UsedBySchema),
  endpoints_agents_connectors_auth_fed_createQuery: t.Object({ device: t.String() }),
  endpoints_agents_connectors_auth_ia_createQuery: t.Object({ login_hint: t.Optional(t.String()) }),
  endpoints_agents_enrollment_tokens_listQuery: t.Object({
    connector: t.Optional(t.String({ format: 'uuid' })),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    token_uuid: t.Optional(t.String({ format: 'uuid' })),
  }),
  endpoints_agents_enrollment_tokens_retrieveParams: t.Object({
    token_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_agents_enrollment_tokens_updateParams: t.Object({
    token_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_agents_enrollment_tokens_destroyParams: t.Object({
    token_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_agents_enrollment_tokens_partial_updateParams: t.Object({
    token_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_agents_enrollment_tokens_used_by_listParams: t.Object({
    token_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_agents_enrollment_tokens_used_by_listResponse200: t.Array(UsedBySchema),
  endpoints_agents_enrollment_tokens_view_key_retrieveParams: t.Object({
    token_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_agents_psso_ise_listQuery: t.Object({
    apple_enclave_key_id: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  endpoints_agents_psso_ise_retrieveParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  endpoints_agents_psso_ise_updateParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  endpoints_agents_psso_ise_destroyParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  endpoints_agents_psso_ise_partial_updateParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  endpoints_agents_psso_ise_used_by_listParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  endpoints_agents_psso_ise_used_by_listResponse200: t.Array(UsedBySchema),
  endpoints_connectors_listQuery: t.Object({
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  endpoints_connectors_retrieveParams: t.Object({ connector_uuid: t.String({ format: 'uuid' }) }),
  endpoints_connectors_destroyParams: t.Object({ connector_uuid: t.String({ format: 'uuid' }) }),
  endpoints_connectors_used_by_listParams: t.Object({
    connector_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_connectors_used_by_listResponse200: t.Array(UsedBySchema),
  endpoints_connectors_types_listResponse200: t.Array(TypeCreateSchema),
  endpoints_device_access_groups_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pbm_uuid: t.Optional(t.String({ format: 'uuid' })),
    search: t.Optional(t.String()),
  }),
  endpoints_device_access_groups_retrieveParams: t.Object({
    pbm_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_device_access_groups_updateParams: t.Object({ pbm_uuid: t.String({ format: 'uuid' }) }),
  endpoints_device_access_groups_destroyParams: t.Object({
    pbm_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_device_access_groups_partial_updateParams: t.Object({
    pbm_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_device_access_groups_used_by_listParams: t.Object({
    pbm_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_device_access_groups_used_by_listResponse200: t.Array(UsedBySchema),
  endpoints_device_bindings_listQuery: t.Object({
    enabled: t.Optional(t.Boolean()),
    order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    policy: t.Optional(t.String({ format: 'uuid' })),
    policy__isnull: t.Optional(t.Boolean()),
    search: t.Optional(t.String()),
    target: t.Optional(t.String({ format: 'uuid' })),
    target_in: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  endpoints_device_bindings_retrieveParams: t.Object({
    policy_binding_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_device_bindings_updateParams: t.Object({
    policy_binding_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_device_bindings_destroyParams: t.Object({
    policy_binding_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_device_bindings_partial_updateParams: t.Object({
    policy_binding_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_device_bindings_used_by_listParams: t.Object({
    policy_binding_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_device_bindings_used_by_listResponse200: t.Array(UsedBySchema),
  endpoints_devices_listQuery: t.Object({
    identifier: t.Optional(t.String()),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  endpoints_devices_retrieveParams: t.Object({ device_uuid: t.String({ format: 'uuid' }) }),
  endpoints_devices_updateParams: t.Object({ device_uuid: t.String({ format: 'uuid' }) }),
  endpoints_devices_destroyParams: t.Object({ device_uuid: t.String({ format: 'uuid' }) }),
  endpoints_devices_partial_updateParams: t.Object({ device_uuid: t.String({ format: 'uuid' }) }),
  endpoints_devices_used_by_listParams: t.Object({ device_uuid: t.String({ format: 'uuid' }) }),
  endpoints_devices_used_by_listResponse200: t.Array(UsedBySchema),
  endpoints_fleet_connectors_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  endpoints_fleet_connectors_retrieveParams: t.Object({
    connector_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_fleet_connectors_updateParams: t.Object({
    connector_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_fleet_connectors_destroyParams: t.Object({
    connector_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_fleet_connectors_partial_updateParams: t.Object({
    connector_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_fleet_connectors_used_by_listParams: t.Object({
    connector_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_fleet_connectors_used_by_listResponse200: t.Array(UsedBySchema),
  endpoints_google_chrome_connectors_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  endpoints_google_chrome_connectors_retrieveParams: t.Object({
    connector_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_google_chrome_connectors_updateParams: t.Object({
    connector_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_google_chrome_connectors_destroyParams: t.Object({
    connector_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_google_chrome_connectors_partial_updateParams: t.Object({
    connector_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_google_chrome_connectors_used_by_listParams: t.Object({
    connector_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_google_chrome_connectors_used_by_listResponse200: t.Array(UsedBySchema),
  endpoints_microsoft_intune_connectors_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  endpoints_microsoft_intune_connectors_retrieveParams: t.Object({
    connector_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_microsoft_intune_connectors_updateParams: t.Object({
    connector_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_microsoft_intune_connectors_destroyParams: t.Object({
    connector_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_microsoft_intune_connectors_partial_updateParams: t.Object({
    connector_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_microsoft_intune_connectors_used_by_listParams: t.Object({
    connector_uuid: t.String({ format: 'uuid' }),
  }),
  endpoints_microsoft_intune_connectors_used_by_listResponse200: t.Array(UsedBySchema),
} as const

export type EndpointsModel = {
  [k in keyof typeof EndpointsModel]: UnwrapSchema<(typeof EndpointsModel)[k]>
}
