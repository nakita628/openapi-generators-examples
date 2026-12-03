import { t, type UnwrapSchema } from 'elysia'
import { TypeCreateSchema, UsedBySchema } from '../../components/schemas'

export const PropertymappingsModel = {
  propertymappings_all_listQuery: t.Object({
    managed: t.Optional(t.Array(t.String())),
    managed__isnull: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  propertymappings_all_retrieveParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_all_destroyParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_all_test_createParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_all_test_createQuery: t.Object({ format_result: t.Optional(t.Boolean()) }),
  propertymappings_all_used_by_listParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_all_used_by_listResponse200: t.Array(UsedBySchema),
  propertymappings_all_types_listResponse200: t.Array(TypeCreateSchema),
  propertymappings_notification_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  propertymappings_notification_retrieveParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_notification_updateParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_notification_destroyParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_notification_partial_updateParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_notification_used_by_listParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_notification_used_by_listResponse200: t.Array(UsedBySchema),
  propertymappings_provider_google_workspace_listQuery: t.Object({
    expression: t.Optional(t.String()),
    managed: t.Optional(t.Array(t.String())),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pm_uuid: t.Optional(t.String({ format: 'uuid' })),
    search: t.Optional(t.String()),
  }),
  propertymappings_provider_google_workspace_retrieveParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_google_workspace_updateParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_google_workspace_destroyParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_google_workspace_partial_updateParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_google_workspace_used_by_listParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_google_workspace_used_by_listResponse200: t.Array(UsedBySchema),
  propertymappings_provider_microsoft_entra_listQuery: t.Object({
    expression: t.Optional(t.String()),
    managed: t.Optional(t.Array(t.String())),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pm_uuid: t.Optional(t.String({ format: 'uuid' })),
    search: t.Optional(t.String()),
  }),
  propertymappings_provider_microsoft_entra_retrieveParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_microsoft_entra_updateParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_microsoft_entra_destroyParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_microsoft_entra_partial_updateParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_microsoft_entra_used_by_listParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_microsoft_entra_used_by_listResponse200: t.Array(UsedBySchema),
  propertymappings_provider_rac_listQuery: t.Object({
    managed: t.Optional(t.Array(t.String())),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  propertymappings_provider_rac_retrieveParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_provider_rac_updateParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_provider_rac_destroyParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_provider_rac_partial_updateParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_rac_used_by_listParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_rac_used_by_listResponse200: t.Array(UsedBySchema),
  propertymappings_provider_radius_listQuery: t.Object({
    managed: t.Optional(t.Array(t.String())),
    managed__isnull: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  propertymappings_provider_radius_retrieveParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_radius_updateParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_radius_destroyParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_radius_partial_updateParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_radius_used_by_listParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_radius_used_by_listResponse200: t.Array(UsedBySchema),
  propertymappings_provider_saml_listQuery: t.Object({
    friendly_name: t.Optional(t.String()),
    managed: t.Optional(t.Array(t.String())),
    managed__isnull: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    saml_name: t.Optional(t.String()),
    search: t.Optional(t.String()),
  }),
  propertymappings_provider_saml_retrieveParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_saml_updateParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_provider_saml_destroyParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_provider_saml_partial_updateParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_saml_used_by_listParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_saml_used_by_listResponse200: t.Array(UsedBySchema),
  propertymappings_provider_scim_listQuery: t.Object({
    managed: t.Optional(t.Array(t.String())),
    managed__isnull: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  propertymappings_provider_scim_retrieveParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_scim_updateParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_provider_scim_destroyParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_provider_scim_partial_updateParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_scim_used_by_listParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_scim_used_by_listResponse200: t.Array(UsedBySchema),
  propertymappings_provider_scope_listQuery: t.Object({
    managed: t.Optional(t.Array(t.String())),
    managed__isnull: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    scope_name: t.Optional(t.String()),
    search: t.Optional(t.String()),
  }),
  propertymappings_provider_scope_retrieveParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_scope_updateParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_provider_scope_destroyParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_scope_partial_updateParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_scope_used_by_listParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_provider_scope_used_by_listResponse200: t.Array(UsedBySchema),
  propertymappings_source_kerberos_listQuery: t.Object({
    managed: t.Optional(t.Array(t.String())),
    managed__isnull: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  propertymappings_source_kerberos_retrieveParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_source_kerberos_updateParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_source_kerberos_destroyParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_source_kerberos_partial_updateParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_source_kerberos_used_by_listParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_source_kerberos_used_by_listResponse200: t.Array(UsedBySchema),
  propertymappings_source_ldap_listQuery: t.Object({
    managed: t.Optional(t.Array(t.String())),
    managed__isnull: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  propertymappings_source_ldap_retrieveParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_source_ldap_updateParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_source_ldap_destroyParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_source_ldap_partial_updateParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_source_ldap_used_by_listParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_source_ldap_used_by_listResponse200: t.Array(UsedBySchema),
  propertymappings_source_oauth_listQuery: t.Object({
    managed: t.Optional(t.Array(t.String())),
    managed__isnull: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  propertymappings_source_oauth_retrieveParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_source_oauth_updateParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_source_oauth_destroyParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_source_oauth_partial_updateParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_source_oauth_used_by_listParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_source_oauth_used_by_listResponse200: t.Array(UsedBySchema),
  propertymappings_source_plex_listQuery: t.Object({
    managed: t.Optional(t.Array(t.String())),
    managed__isnull: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  propertymappings_source_plex_retrieveParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_source_plex_updateParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_source_plex_destroyParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_source_plex_partial_updateParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_source_plex_used_by_listParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_source_plex_used_by_listResponse200: t.Array(UsedBySchema),
  propertymappings_source_saml_listQuery: t.Object({
    managed: t.Optional(t.Array(t.String())),
    managed__isnull: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  propertymappings_source_saml_retrieveParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_source_saml_updateParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_source_saml_destroyParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_source_saml_partial_updateParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_source_saml_used_by_listParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_source_saml_used_by_listResponse200: t.Array(UsedBySchema),
  propertymappings_source_scim_listQuery: t.Object({
    managed: t.Optional(t.Array(t.String())),
    managed__isnull: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  propertymappings_source_scim_retrieveParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_source_scim_updateParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_source_scim_destroyParams: t.Object({ pm_uuid: t.String({ format: 'uuid' }) }),
  propertymappings_source_scim_partial_updateParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_source_scim_used_by_listParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_source_scim_used_by_listResponse200: t.Array(UsedBySchema),
  propertymappings_source_telegram_listQuery: t.Object({
    managed: t.Optional(t.Array(t.String())),
    managed__isnull: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  propertymappings_source_telegram_retrieveParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_source_telegram_updateParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_source_telegram_destroyParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_source_telegram_partial_updateParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_source_telegram_used_by_listParams: t.Object({
    pm_uuid: t.String({ format: 'uuid' }),
  }),
  propertymappings_source_telegram_used_by_listResponse200: t.Array(UsedBySchema),
} as const

export type PropertymappingsModel = {
  [k in keyof typeof PropertymappingsModel]: UnwrapSchema<(typeof PropertymappingsModel)[k]>
}
