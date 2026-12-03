import { t, type UnwrapSchema } from 'elysia'
import {
  SourceTypeSchema,
  TypeCreateSchema,
  UsedBySchema,
  UserSettingSchema,
} from '../../components/schemas'

export const SourcesModel = {
  sources_all_listQuery: t.Object({
    managed: t.Optional(t.String()),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pbm_uuid: t.Optional(t.String({ format: 'uuid' })),
    search: t.Optional(t.String()),
    slug: t.Optional(t.String()),
  }),
  sources_all_retrieveParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_all_destroyParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_all_used_by_listParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_all_used_by_listResponse200: t.Array(UsedBySchema),
  sources_all_types_listResponse200: t.Array(TypeCreateSchema),
  sources_all_user_settings_listResponse200: t.Array(UserSettingSchema),
  sources_group_connections_all_listQuery: t.Object({
    group: t.Optional(t.String({ format: 'uuid' })),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    source__slug: t.Optional(t.String()),
  }),
  sources_group_connections_all_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_all_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_all_destroyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_all_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_all_used_by_listParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_all_used_by_listResponse200: t.Array(UsedBySchema),
  sources_group_connections_kerberos_listQuery: t.Object({
    group: t.Optional(t.String({ format: 'uuid' })),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    source__slug: t.Optional(t.String()),
  }),
  sources_group_connections_kerberos_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_kerberos_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_kerberos_destroyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_kerberos_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_kerberos_used_by_listParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_kerberos_used_by_listResponse200: t.Array(UsedBySchema),
  sources_group_connections_ldap_listQuery: t.Object({
    group: t.Optional(t.String({ format: 'uuid' })),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    source__slug: t.Optional(t.String()),
  }),
  sources_group_connections_ldap_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_ldap_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_ldap_destroyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_ldap_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_ldap_used_by_listParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_ldap_used_by_listResponse200: t.Array(UsedBySchema),
  sources_group_connections_oauth_listQuery: t.Object({
    group: t.Optional(t.String({ format: 'uuid' })),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    source__slug: t.Optional(t.String()),
  }),
  sources_group_connections_oauth_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_oauth_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_oauth_destroyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_oauth_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_oauth_used_by_listParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_oauth_used_by_listResponse200: t.Array(UsedBySchema),
  sources_group_connections_plex_listQuery: t.Object({
    group: t.Optional(t.String({ format: 'uuid' })),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    source__slug: t.Optional(t.String()),
  }),
  sources_group_connections_plex_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_plex_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_plex_destroyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_plex_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_plex_used_by_listParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_plex_used_by_listResponse200: t.Array(UsedBySchema),
  sources_group_connections_saml_listQuery: t.Object({
    group: t.Optional(t.String({ format: 'uuid' })),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    source__slug: t.Optional(t.String()),
  }),
  sources_group_connections_saml_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_saml_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_saml_destroyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_saml_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_saml_used_by_listParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_saml_used_by_listResponse200: t.Array(UsedBySchema),
  sources_group_connections_telegram_listQuery: t.Object({
    group: t.Optional(t.String({ format: 'uuid' })),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    source__slug: t.Optional(t.String()),
  }),
  sources_group_connections_telegram_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_telegram_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_telegram_destroyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_telegram_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_telegram_used_by_listParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_group_connections_telegram_used_by_listResponse200: t.Array(UsedBySchema),
  sources_kerberos_listQuery: t.Object({
    enabled: t.Optional(t.Boolean()),
    kadmin_type: t.Optional(t.UnionEnum(['MIT', 'Heimdal'], { default: undefined })),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    password_login_update_internal_password: t.Optional(t.Boolean()),
    pbm_uuid: t.Optional(t.String({ format: 'uuid' })),
    realm: t.Optional(t.String()),
    search: t.Optional(t.String()),
    slug: t.Optional(t.String()),
    spnego_server_name: t.Optional(t.String()),
    sync_principal: t.Optional(t.String()),
    sync_users: t.Optional(t.Boolean()),
    sync_users_password: t.Optional(t.Boolean()),
  }),
  sources_kerberos_retrieveParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_kerberos_updateParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_kerberos_destroyParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_kerberos_partial_updateParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_kerberos_sync_status_retrieveParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_kerberos_used_by_listParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_kerberos_used_by_listResponse200: t.Array(UsedBySchema),
  sources_ldap_listQuery: t.Object({
    additional_group_dn: t.Optional(t.String()),
    additional_user_dn: t.Optional(t.String()),
    base_dn: t.Optional(t.String()),
    bind_cn: t.Optional(t.String()),
    client_certificate: t.Optional(t.String({ format: 'uuid' })),
    delete_not_found_objects: t.Optional(t.Boolean()),
    enabled: t.Optional(t.Boolean()),
    group_membership_field: t.Optional(t.String()),
    group_object_filter: t.Optional(t.String()),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    lookup_groups_from_user: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    object_uniqueness_field: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    password_login_update_internal_password: t.Optional(t.Boolean()),
    pbm_uuid: t.Optional(t.String({ format: 'uuid' })),
    peer_certificate: t.Optional(t.String({ format: 'uuid' })),
    search: t.Optional(t.String()),
    server_uri: t.Optional(t.String()),
    service_bind_method: t.Optional(
      t.UnionEnum(['simple', 'sasl_external'], { default: undefined }),
    ),
    slug: t.Optional(t.String()),
    sni: t.Optional(t.Boolean()),
    start_tls: t.Optional(t.Boolean()),
    sync_group_hierarchy: t.Optional(t.Boolean()),
    sync_groups: t.Optional(t.Boolean()),
    sync_parent_group: t.Optional(t.String({ format: 'uuid' })),
    sync_users: t.Optional(t.Boolean()),
    sync_users_password: t.Optional(t.Boolean()),
    user_membership_attribute: t.Optional(t.String()),
    user_object_filter: t.Optional(t.String()),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  }),
  sources_ldap_retrieveParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_ldap_updateParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_ldap_destroyParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_ldap_partial_updateParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_ldap_debug_retrieveParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_ldap_sync_status_retrieveParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_ldap_used_by_listParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_ldap_used_by_listResponse200: t.Array(UsedBySchema),
  sources_oauth_listQuery: t.Object({
    access_token_url: t.Optional(t.String()),
    additional_scopes: t.Optional(t.String()),
    authentication_flow: t.Optional(t.String({ format: 'uuid' })),
    authorization_url: t.Optional(t.String()),
    consumer_key: t.Optional(t.String()),
    enabled: t.Optional(t.Boolean()),
    enrollment_flow: t.Optional(t.String({ format: 'uuid' })),
    group_matching_mode: t.Optional(
      t.UnionEnum(['identifier', 'name_link', 'name_deny'], { default: undefined }),
    ),
    has_jwks: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pbm_uuid: t.Optional(t.String({ format: 'uuid' })),
    policy_engine_mode: t.Optional(t.UnionEnum(['all', 'any'], { default: undefined })),
    profile_url: t.Optional(t.String()),
    provider_type: t.Optional(t.String()),
    request_token_url: t.Optional(t.String()),
    search: t.Optional(t.String()),
    slug: t.Optional(t.String()),
    user_matching_mode: t.Optional(
      t.UnionEnum(['identifier', 'email_link', 'email_deny', 'username_link', 'username_deny'], {
        default: undefined,
      }),
    ),
  }),
  sources_oauth_retrieveParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_oauth_updateParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_oauth_destroyParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_oauth_partial_updateParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_oauth_used_by_listParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_oauth_used_by_listResponse200: t.Array(UsedBySchema),
  sources_oauth_source_types_listQuery: t.Object({ name: t.Optional(t.String()) }),
  sources_oauth_source_types_listResponse200: t.Array(SourceTypeSchema),
  sources_plex_listQuery: t.Object({
    allow_friends: t.Optional(t.Boolean()),
    authentication_flow: t.Optional(t.String({ format: 'uuid' })),
    client_id: t.Optional(t.String()),
    enabled: t.Optional(t.Boolean()),
    enrollment_flow: t.Optional(t.String({ format: 'uuid' })),
    group_matching_mode: t.Optional(
      t.UnionEnum(['identifier', 'name_link', 'name_deny'], { default: undefined }),
    ),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pbm_uuid: t.Optional(t.String({ format: 'uuid' })),
    policy_engine_mode: t.Optional(t.UnionEnum(['all', 'any'], { default: undefined })),
    search: t.Optional(t.String()),
    slug: t.Optional(t.String()),
    user_matching_mode: t.Optional(
      t.UnionEnum(['identifier', 'email_link', 'email_deny', 'username_link', 'username_deny'], {
        default: undefined,
      }),
    ),
  }),
  sources_plex_retrieveParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_plex_updateParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_plex_destroyParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_plex_partial_updateParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_plex_used_by_listParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_plex_used_by_listResponse200: t.Array(UsedBySchema),
  sources_plex_redeem_token_createQuery: t.Object({ slug: t.Optional(t.String()) }),
  sources_plex_redeem_token_authenticated_createQuery: t.Object({ slug: t.Optional(t.String()) }),
  sources_saml_listQuery: t.Object({
    allow_idp_initiated: t.Optional(t.Boolean()),
    authentication_flow: t.Optional(t.String({ format: 'uuid' })),
    binding_type: t.Optional(
      t.UnionEnum(['REDIRECT', 'POST', 'POST_AUTO'], { default: undefined }),
    ),
    digest_algorithm: t.Optional(
      t.UnionEnum(
        [
          'http://www.w3.org/2000/09/xmldsig#sha1',
          'http://www.w3.org/2001/04/xmlenc#sha256',
          'http://www.w3.org/2001/04/xmldsig-more#sha384',
          'http://www.w3.org/2001/04/xmlenc#sha512',
        ],
        { default: undefined },
      ),
    ),
    enabled: t.Optional(t.Boolean()),
    enrollment_flow: t.Optional(t.String({ format: 'uuid' })),
    force_authn: t.Optional(t.Boolean()),
    issuer_override: t.Optional(t.String()),
    managed: t.Optional(t.String()),
    name: t.Optional(t.String()),
    name_id_policy: t.Optional(
      t.UnionEnum(
        [
          'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
          'urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:WindowsDomainQualifiedName',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
          'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
        ],
        { default: undefined },
      ),
    ),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pbm_uuid: t.Optional(t.String({ format: 'uuid' })),
    policy_engine_mode: t.Optional(t.UnionEnum(['all', 'any'], { default: undefined })),
    pre_authentication_flow: t.Optional(t.String({ format: 'uuid' })),
    search: t.Optional(t.String()),
    signature_algorithm: t.Optional(
      t.UnionEnum(
        [
          'http://www.w3.org/2000/09/xmldsig#rsa-sha1',
          'http://www.w3.org/2001/04/xmldsig-more#rsa-sha256',
          'http://www.w3.org/2001/04/xmldsig-more#rsa-sha384',
          'http://www.w3.org/2001/04/xmldsig-more#rsa-sha512',
          'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha1',
          'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha256',
          'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha384',
          'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha512',
          'http://www.w3.org/2000/09/xmldsig#dsa-sha1',
        ],
        { default: undefined },
      ),
    ),
    signed_assertion: t.Optional(t.Boolean()),
    signed_response: t.Optional(t.Boolean()),
    signing_kp: t.Optional(t.String({ format: 'uuid' })),
    slo_url: t.Optional(t.String()),
    slug: t.Optional(t.String()),
    sso_url: t.Optional(t.String()),
    temporary_user_delete_after: t.Optional(t.String()),
    user_matching_mode: t.Optional(
      t.UnionEnum(['identifier', 'email_link', 'email_deny', 'username_link', 'username_deny'], {
        default: undefined,
      }),
    ),
    verification_kp: t.Optional(t.String({ format: 'uuid' })),
  }),
  sources_saml_retrieveParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_saml_updateParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_saml_destroyParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_saml_partial_updateParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_saml_metadata_retrieveParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_saml_used_by_listParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_saml_used_by_listResponse200: t.Array(UsedBySchema),
  sources_scim_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pbm_uuid: t.Optional(t.String({ format: 'uuid' })),
    search: t.Optional(t.String()),
    slug: t.Optional(t.String()),
  }),
  sources_scim_retrieveParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_scim_updateParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_scim_destroyParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_scim_partial_updateParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_scim_used_by_listParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_scim_used_by_listResponse200: t.Array(UsedBySchema),
  sources_scim_groups_listQuery: t.Object({
    group__group_uuid: t.Optional(t.String({ format: 'uuid' })),
    group__name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    source__slug: t.Optional(t.String()),
  }),
  sources_scim_groups_retrieveParams: t.Object({ id: t.String() }),
  sources_scim_groups_updateParams: t.Object({ id: t.String() }),
  sources_scim_groups_destroyParams: t.Object({ id: t.String() }),
  sources_scim_groups_partial_updateParams: t.Object({ id: t.String() }),
  sources_scim_groups_used_by_listParams: t.Object({ id: t.String() }),
  sources_scim_groups_used_by_listResponse200: t.Array(UsedBySchema),
  sources_scim_users_listQuery: t.Object({
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    source__slug: t.Optional(t.String()),
    user__id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    user__username: t.Optional(t.String()),
  }),
  sources_scim_users_retrieveParams: t.Object({ id: t.String() }),
  sources_scim_users_updateParams: t.Object({ id: t.String() }),
  sources_scim_users_destroyParams: t.Object({ id: t.String() }),
  sources_scim_users_partial_updateParams: t.Object({ id: t.String() }),
  sources_scim_users_used_by_listParams: t.Object({ id: t.String() }),
  sources_scim_users_used_by_listResponse200: t.Array(UsedBySchema),
  sources_telegram_listQuery: t.Object({
    authentication_flow: t.Optional(t.String({ format: 'uuid' })),
    bot_username: t.Optional(t.String()),
    enabled: t.Optional(t.Boolean()),
    enrollment_flow: t.Optional(t.String({ format: 'uuid' })),
    group_matching_mode: t.Optional(
      t.UnionEnum(['identifier', 'name_link', 'name_deny'], { default: undefined }),
    ),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pbm_uuid: t.Optional(t.String({ format: 'uuid' })),
    policy_engine_mode: t.Optional(t.UnionEnum(['all', 'any'], { default: undefined })),
    request_message_access: t.Optional(t.Boolean()),
    search: t.Optional(t.String()),
    slug: t.Optional(t.String()),
    user_matching_mode: t.Optional(
      t.UnionEnum(['identifier', 'email_link', 'email_deny', 'username_link', 'username_deny'], {
        default: undefined,
      }),
    ),
  }),
  sources_telegram_retrieveParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_telegram_updateParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_telegram_destroyParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_telegram_partial_updateParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_telegram_connect_user_createParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_telegram_used_by_listParams: t.Object({
    slug: t.String({ description: 'Internal source name, used in URLs.' }),
  }),
  sources_telegram_used_by_listResponse200: t.Array(UsedBySchema),
  sources_user_connections_all_listQuery: t.Object({
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    source__slug: t.Optional(t.String()),
    user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  sources_user_connections_all_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_all_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_all_destroyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_all_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_all_used_by_listParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_all_used_by_listResponse200: t.Array(UsedBySchema),
  sources_user_connections_kerberos_listQuery: t.Object({
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    source__slug: t.Optional(t.String()),
    user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  sources_user_connections_kerberos_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_kerberos_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_kerberos_destroyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_kerberos_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_kerberos_used_by_listParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_kerberos_used_by_listResponse200: t.Array(UsedBySchema),
  sources_user_connections_ldap_listQuery: t.Object({
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    source__slug: t.Optional(t.String()),
    user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  sources_user_connections_ldap_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_ldap_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_ldap_destroyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_ldap_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_ldap_used_by_listParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_ldap_used_by_listResponse200: t.Array(UsedBySchema),
  sources_user_connections_oauth_listQuery: t.Object({
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    source__slug: t.Optional(t.String()),
    user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  sources_user_connections_oauth_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_oauth_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_oauth_destroyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_oauth_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_oauth_used_by_listParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_oauth_used_by_listResponse200: t.Array(UsedBySchema),
  sources_user_connections_plex_listQuery: t.Object({
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    source__slug: t.Optional(t.String()),
    user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  sources_user_connections_plex_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_plex_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_plex_destroyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_plex_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_plex_used_by_listParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_plex_used_by_listResponse200: t.Array(UsedBySchema),
  sources_user_connections_saml_listQuery: t.Object({
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    source__slug: t.Optional(t.String()),
    user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  sources_user_connections_saml_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_saml_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_saml_destroyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_saml_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_saml_used_by_listParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_saml_used_by_listResponse200: t.Array(UsedBySchema),
  sources_user_connections_telegram_listQuery: t.Object({
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    source__slug: t.Optional(t.String()),
    user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  sources_user_connections_telegram_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_telegram_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_telegram_destroyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_telegram_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_telegram_used_by_listParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  sources_user_connections_telegram_used_by_listResponse200: t.Array(UsedBySchema),
} as const

export type SourcesModel = {
  [k in keyof typeof SourcesModel]: UnwrapSchema<(typeof SourcesModel)[k]>
}
