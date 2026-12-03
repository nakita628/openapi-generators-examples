import { t } from 'elysia'

export const EntraDirectorySchema = t.Object(
  {
    account_id: t.String({
      format: 'uuid',
      example: '5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f',
      description: 'Account ID',
    }),
    disabled_reason: t.Union([t.String({ description: 'Reason for disabling' }), t.Null()]),
    email_field: t.UnionEnum(['mail', 'userPrincipalName'], {
      example: 'userPrincipalName',
      description: 'Graph API user field to use as email',
      default: undefined,
    }),
    error_message: t.Union([t.String({ description: 'Last error message' }), t.Null()]),
    errored_at: t.Union([t.Date({ description: 'Last error timestamp' }), t.Null()]),
    id: t.String({
      format: 'uuid',
      example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Directory ID',
    }),
    inserted_at: t.Date({ example: '2025-01-01T00:00:00Z', description: 'Creation timestamp' }),
    is_disabled: t.Boolean({ example: false, description: 'Whether directory is disabled' }),
    name: t.String({ example: 'Entra', description: 'Directory name' }),
    sync_all_groups: t.Boolean({ example: false, description: 'Sync all groups' }),
    synced_at: t.Union([
      t.Date({ example: '2025-01-15T10:30:00Z', description: 'Last sync timestamp' }),
      t.Null(),
    ]),
    tenant_id: t.String({
      example: '12345678-1234-1234-1234-123456789012',
      description: 'Microsoft Entra tenant ID',
    }),
    updated_at: t.Date({ example: '2025-01-15T10:30:00Z', description: 'Update timestamp' }),
  },
  { title: 'EntraDirectory', description: 'Entra Directory' },
)

export const EntraDirectoryResponseSchema = t.Object(
  { data: t.Optional(EntraDirectorySchema) },
  { title: 'EntraDirectoryResponse', description: 'Response schema for single Entra Directory' },
)

export const IruDeviceSchema = t.Object(
  {
    host_name: t.Union([t.String(), t.Null()]),
    gatekeeper_trusted_developers: t.Union([t.Boolean(), t.Null()]),
    secure_boot_level: t.Union([t.String(), t.Null()]),
    os_name: t.Union([t.String(), t.Null()]),
    filevault_key_rotation_scheduled_at: t.Union([t.Date(), t.Null()]),
    firewall_enabled: t.Union([t.Boolean(), t.Null()]),
    model_name: t.Union([t.String(), t.Null()]),
    firewall_logging_option: t.Union([t.String(), t.Null()]),
    shared_ipad: t.Union([t.Boolean(), t.Null()]),
    local_hostname: t.Union([t.String(), t.Null()]),
    activation_lock_allowed_while_supervised: t.Union([t.Boolean(), t.Null()]),
    updated_at: t.Union([t.Date(), t.Null()]),
    device_activation_lock_enabled: t.Union([t.Boolean(), t.Null()]),
    gatekeeper_version: t.Union([t.String(), t.Null()]),
    bootstrap_token_escrowed: t.Union([t.Boolean(), t.Null()]),
    iru_id: t.String(),
    synced_at: t.Date(),
    asset_tag: t.Union([t.String(), t.Null()]),
    blueprint_name: t.Union([t.String(), t.Null()]),
    inserted_at: t.Union([t.Date(), t.Null()]),
    data_roaming: t.Union([t.Boolean(), t.Null()]),
    is_removed: t.Union([t.Boolean(), t.Null()]),
    ssv_enabled: t.Union([t.Boolean(), t.Null()]),
    filevault_key_type: t.Union([t.String(), t.Null()]),
    device_capacity_gb: t.Union([t.Number({ format: 'float' }), t.Null()]),
    tags: t.Union([t.Array(t.String()), t.Null()]),
    filevault_key_escrowed: t.Union([t.Boolean(), t.Null()]),
    apple_silicon: t.Union([t.Boolean(), t.Null()]),
    serial_number: t.Union([t.String(), t.Null()]),
    cellular_technology: t.Union([t.String(), t.Null()]),
    blueprint_id: t.Union([t.String(), t.Null()]),
    user_manages_kext: t.Union([t.Boolean(), t.Null()]),
    hotspot: t.Union([t.Boolean(), t.Null()]),
    account_id: t.String({ format: 'uuid' }),
    mdm_enabled: t.Union([t.Boolean(), t.Null()]),
    user_email: t.Union([t.String(), t.Null()]),
    gatekeeper_opaque_version: t.Union([t.String(), t.Null()]),
    external_boot_level: t.Union([t.String(), t.Null()]),
    firewall_collected_at: t.Union([t.Date(), t.Null()]),
    software_update_requires_bootstrap_token: t.Union([t.Boolean(), t.Null()]),
    xprotect_version: t.Union([t.String(), t.Null()]),
    agent_installed: t.Union([t.Boolean(), t.Null()]),
    mdm_manages_kext: t.Union([t.Boolean(), t.Null()]),
    display_os_version: t.Union([t.String(), t.Null()]),
    filevault_regeneration_needed: t.Union([t.Boolean(), t.Null()]),
    is_missing: t.Union([t.Boolean(), t.Null()]),
    last_enrolled_at: t.Union([t.Date(), t.Null()]),
    gatekeeper_enabled: t.Union([t.Boolean(), t.Null()]),
    firewall_version: t.Union([t.String(), t.Null()]),
    first_enrolled_at: t.Union([t.Date(), t.Null()]),
    firewall_logging: t.Union([t.Boolean(), t.Null()]),
    model_identifier: t.Union([t.String(), t.Null()]),
    os_build: t.Union([t.String(), t.Null()]),
    user_activation_lock_enabled: t.Union([t.Boolean(), t.Null()]),
    activation_lock_collected_at: t.Union([t.Date(), t.Null()]),
    lost_mode_status: t.Union([t.String(), t.Null()]),
    startup_settings_collected_at: t.Union([t.Date(), t.Null()]),
    platform: t.Union([t.String(), t.Null()]),
    filevault_enabled: t.Union([t.Boolean(), t.Null()]),
    user_is_archived: t.Union([t.Boolean(), t.Null()]),
    activation_lock_supported: t.Union([t.Boolean(), t.Null()]),
    supplemental_build_version: t.Union([t.String(), t.Null()]),
    sip_enabled: t.Union([t.Boolean(), t.Null()]),
    firewall_allow_signed_applications: t.Union([t.Boolean(), t.Null()]),
    model: t.Union([t.String(), t.Null()]),
    supplemental_os_version_extra: t.Union([t.String(), t.Null()]),
    user_id: t.Union([t.String(), t.Null()]),
    bootstrap_token_auth: t.Union([t.Boolean(), t.Null()]),
    firewall_block_all_incoming: t.Union([t.Boolean(), t.Null()]),
    last_check_in_at: t.Union([t.Date(), t.Null()]),
    firewall_stealth_mode: t.Union([t.Boolean(), t.Null()]),
    kext_requires_bootstrap_token: t.Union([t.Boolean(), t.Null()]),
    agent_version: t.Union([t.String(), t.Null()]),
    activation_lock_bypass_code_failed: t.Union([t.Boolean(), t.Null()]),
    inventory_collected_at: t.Union([t.Date(), t.Null()]),
    any_signed_os: t.Union([t.Boolean(), t.Null()]),
    filevault_collected_at: t.Union([t.Date(), t.Null()]),
    gatekeeper_collected_at: t.Union([t.Date(), t.Null()]),
    firewall_unloading: t.Union([t.Boolean(), t.Null()]),
    os_version: t.Union([t.String(), t.Null()]),
    malware_removal_tool_version: t.Union([t.String(), t.Null()]),
    device_family: t.Union([t.String(), t.Null()]),
    user_name: t.Union([t.String(), t.Null()]),
    device_name: t.Union([t.String(), t.Null()]),
    posture_provider_id: t.String({ format: 'uuid' }),
  },
  { title: 'IruDevice', description: 'Device synced from Iru (formerly Kandji)' },
)

export const PaginationMetadataSchema = t.Object(
  {
    count: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Total number of matching records',
    }),
    limit: t.Integer({ maximum: 9007199254740991, example: 10, description: 'Page size' }),
    next_page: t.Union([t.String({ description: 'Cursor to fetch the next page' }), t.Null()]),
    prev_page: t.Union([t.String({ description: 'Cursor to fetch the previous page' }), t.Null()]),
  },
  { title: 'PaginationMetadata', description: 'Pagination metadata for paginated responses.' },
)

export const IruDeviceListResponseSchema = t.Object(
  { data: t.Optional(t.Array(IruDeviceSchema)), metadata: t.Optional(PaginationMetadataSchema) },
  { title: 'IruDeviceListResponse' },
)

export const ActorSchema = t.Object(
  {
    allow_email_otp_sign_in: t.Boolean({
      example: false,
      description: 'Allow Email OTP Sign In',
      default: false,
    }),
    created_by_directory_id: t.Union([
      t.String({ format: 'uuid', description: 'Directory ID that created this actor' }),
      t.Null(),
    ]),
    disabled_by_directory_id: t.Readonly(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Directory ID that disabled this actor because its user is inactive at the identity provider. The directory re-enables the actor when the user is active again. Null when the actor is enabled or was disabled by an admin.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    email: t.Union([
      t.String({ example: 'john.doe@example.com', description: 'Actor Email' }),
      t.Null(),
    ]),
    id: t.String({
      format: 'uuid',
      example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Actor ID',
    }),
    inserted_at: t.Date({
      example: '2024-01-01T00:00:00Z',
      description: 'When the actor was created',
    }),
    is_disabled: t.Boolean({
      example: false,
      description: 'Whether the actor is disabled',
      default: false,
    }),
    last_seen_at: t.Union([
      t.Date({
        example: '2024-01-15T10:30:00Z',
        description:
          'Latest time the Actor was active: a Client of theirs connected, they signed in to the admin portal, or one of their API or OAuth tokens was used. Null when none of these was recorded, and always null in a delete response.',
      }),
      t.Null(),
    ]),
    name: t.String({ example: 'John Doe', description: 'Actor Name' }),
    type: t.UnionEnum(['account_admin_user', 'account_user', 'api_client', 'service_account'], {
      example: 'account_admin_user',
      description: 'Actor Type',
      default: undefined,
    }),
    updated_at: t.Date({
      example: '2024-01-15T10:30:00Z',
      description: 'When the actor was last updated',
    }),
  },
  { title: 'Actor', description: 'Actor' },
)

export const ActorResponseSchema = t.Object(
  { data: t.Optional(ActorSchema) },
  { title: 'ActorResponse', description: 'Response schema for single Actor' },
)

export const GoogleAuthProviderSchema = t.Object(
  {
    account_id: t.String({
      format: 'uuid',
      example: '5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f',
      description: 'Account ID',
    }),
    client_session_lifetime_secs: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 604800,
        description: 'Client session lifetime in seconds. Null when the account default applies.',
      }),
      t.Null(),
    ]),
    context: t.UnionEnum(['clients_and_portal', 'clients_only', 'portal_only'], {
      example: 'clients_and_portal',
      description: 'Context',
      default: undefined,
    }),
    id: t.String({
      format: 'uuid',
      example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Provider ID',
    }),
    inserted_at: t.Date({ example: '2025-01-01T00:00:00Z', description: 'Creation timestamp' }),
    is_default: t.Boolean({ example: true, description: 'Whether provider is default' }),
    is_disabled: t.Boolean({ example: false, description: 'Whether provider is disabled' }),
    issuer: t.String({ example: 'https://accounts.google.com', description: 'Issuer' }),
    name: t.String({ example: 'Google', description: 'Provider name' }),
    portal_session_lifetime_secs: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 28800,
        description: 'Portal session lifetime in seconds. Null when the account default applies.',
      }),
      t.Null(),
    ]),
    updated_at: t.Date({ example: '2025-01-15T10:30:00Z', description: 'Update timestamp' }),
    workspace_domains: t.Readonly(
      t.Array(t.String(), {
        uniqueItems: true,
        description:
          'Verified Google Workspace domains allowed to sign in. Empty for personal-only providers and existing unrestricted providers.',
        readOnly: true,
      }),
    ),
  },
  { title: 'GoogleAuthProvider', description: 'Google Auth Provider' },
)

export const GoogleAuthProviderListResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(GoogleAuthProviderSchema, { description: 'Google Auth Provider details' }),
    ),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  {
    title: 'GoogleAuthProviderListResponse',
    description: 'Response schema for multiple Google Auth Providers',
  },
)

export const GroupSchema = t.Object(
  {
    directory_id: t.Union([
      t.String({ format: 'uuid', description: 'Directory ID this group belongs to' }),
      t.Null(),
    ]),
    email: t.Union([t.String({ description: 'Group email address for synced groups' }), t.Null()]),
    entity_type: t.UnionEnum(['group', 'org_unit'], {
      example: 'group',
      description: 'Entity type',
      default: undefined,
    }),
    id: t.String({
      format: 'uuid',
      example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Group ID',
    }),
    idp_id: t.Union([
      t.String({ description: 'Identity provider ID for synced groups' }),
      t.Null(),
    ]),
    inserted_at: t.Date({ example: '2024-01-15T10:30:00Z', description: 'Creation timestamp' }),
    name: t.String({ example: 'Engineering', description: 'Group Name' }),
    synced_at: t.Union([
      t.Date({ description: 'Last sync timestamp for synced groups' }),
      t.Null(),
    ]),
    type: t.Readonly(
      t.UnionEnum(['managed', 'static'], {
        example: 'static',
        description:
          '`managed` for the built-in Everyone Group, which includes every user and admin Actor implicitly, has no explicit memberships, and cannot be updated or deleted. `static` for every other Group.',
        readOnly: true,
        default: undefined,
      }),
    ),
    updated_at: t.Date({ example: '2024-01-15T10:30:00Z', description: 'Last update timestamp' }),
  },
  { title: 'Group', description: 'Group' },
)

export const GroupResponseSchema = t.Object(
  { data: t.Optional(GroupSchema) },
  { title: 'GroupResponse', description: 'Response schema for single Group' },
)

export const GoogleDirectorySchema = t.Object(
  {
    account_id: t.String({
      format: 'uuid',
      example: '5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f',
      description: 'Account ID',
    }),
    disabled_reason: t.Union([t.String({ description: 'Reason for disabling' }), t.Null()]),
    domain: t.String({ example: 'example.com', description: 'Google Workspace domain' }),
    error_message: t.Union([t.String({ description: 'Last error message' }), t.Null()]),
    errored_at: t.Union([t.Date({ description: 'Last error timestamp' }), t.Null()]),
    group_sync_mode: t.UnionEnum(['all', 'filtered', 'disabled'], {
      example: 'all',
      description: 'Group sync mode',
      default: undefined,
    }),
    id: t.String({
      format: 'uuid',
      example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Directory ID',
    }),
    impersonation_email: t.String({
      example: 'admin@example.com',
      description: 'Impersonation email',
    }),
    inserted_at: t.Date({ example: '2025-01-01T00:00:00Z', description: 'Creation timestamp' }),
    is_disabled: t.Boolean({ example: false, description: 'Whether directory is disabled' }),
    name: t.String({ example: 'Google', description: 'Directory name' }),
    orgunit_sync_enabled: t.Boolean({
      example: true,
      description: 'Whether org unit sync is enabled',
    }),
    synced_at: t.Union([
      t.Date({ example: '2025-01-15T10:30:00Z', description: 'Last sync timestamp' }),
      t.Null(),
    ]),
    updated_at: t.Date({ example: '2025-01-15T10:30:00Z', description: 'Update timestamp' }),
  },
  { title: 'GoogleDirectory', description: 'Google Directory' },
)

export const GoogleDirectoryResponseSchema = t.Object(
  { data: t.Optional(GoogleDirectorySchema) },
  { title: 'GoogleDirectoryResponse', description: 'Response schema for single Google Directory' },
)

export const MembershipPutRequestSchema = t.Object(
  {
    memberships: t.Array(
      t.Object({ actor_id: t.Optional(t.String({ format: 'uuid', description: 'Actor ID' })) }),
      {
        example: [
          { actor_id: '4ddfa557-7dfc-484f-894c-2024ec3fe9f7' },
          { actor_id: '89d22f71-939d-442d-b148-897b730adfb4' },
        ],
      },
    ),
  },
  { title: 'MembershipPutRequest', description: 'PUT body for updating Memberships' },
)

export const Ipv6NoValueDeviceComparisonSchema = t.Object(
  {
    field: t.Literal('firezone.ipv6', {
      description: 'ipv6 field; see PolicyPostureNode for platform applicability',
    }),
    op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
    value: t.Optional(
      t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
    ),
  },
  { additionalProperties: false, title: 'ipv6 no_value device comparison' },
)

export const IruPostureProviderSchema = t.Object(
  {
    account_id: t.String({ format: 'uuid' }),
    disabled_reason: t.Union([t.String(), t.Null()]),
    error_message: t.Union([t.String(), t.Null()]),
    errored_at: t.Union([t.Date(), t.Null()]),
    id: t.String({ format: 'uuid' }),
    inserted_at: t.Date(),
    is_disabled: t.Boolean(),
    is_verified: t.Boolean(),
    name: t.String(),
    region: t.UnionEnum(['us', 'eu'], { default: undefined }),
    subdomain: t.String(),
    synced_at: t.Union([t.Date(), t.Null()]),
    type: t.Literal('iru'),
    updated_at: t.Date(),
  },
  { title: 'IruPostureProvider', description: 'Iru (formerly Kandji) posture provider' },
)

export const Ipv4NoValueDeviceComparisonSchema = t.Object(
  {
    field: t.Literal('firezone.ipv4', {
      description: 'ipv4 field; see PolicyPostureNode for platform applicability',
    }),
    op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
    value: t.Optional(
      t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
    ),
  },
  { additionalProperties: false, title: 'ipv4 no_value device comparison' },
)

export const IpListProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.last_external_ip_address',
        'defender.last_ip_address',
        'santa.last_preflight_ip',
        'sentinelone.external_ip',
        'sentinelone.last_ip_to_management',
      ],
      {
        description: 'ip field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['is_in_cidr', 'is_not_in_cidr'], { default: undefined }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.Array(t.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
  },
  { additionalProperties: false, title: 'ip list provider comparison' },
)

export const SentinelOneDeviceSchema = t.Object(
  {
    last_logged_in_user_name: t.Union([t.String(), t.Null()]),
    sentinelone_id: t.Union([t.String(), t.Null()]),
    user_actions_needed: t.Union([t.Array(t.String()), t.Null()]),
    operational_state: t.Union([t.String(), t.Null()]),
    os_name: t.Union([t.String(), t.Null()]),
    os_arch: t.Union([t.String(), t.Null()]),
    remote_profiling_state: t.Union([t.String(), t.Null()]),
    has_containerized_workload: t.Union([t.Boolean(), t.Null()]),
    firewall_enabled: t.Union([t.Boolean(), t.Null()]),
    proxy_console: t.Union([t.Boolean(), t.Null()]),
    model_name: t.Union([t.String(), t.Null()]),
    infected: t.Union([t.Boolean(), t.Null()]),
    proxy_deep_visibility: t.Union([t.Boolean(), t.Null()]),
    console_migration_status: t.Union([t.String(), t.Null()]),
    is_hyper_automate: t.Union([t.Boolean(), t.Null()]),
    network_quarantine_enabled: t.Union([t.Boolean(), t.Null()]),
    scan_finished_at: t.Union([t.Date(), t.Null()]),
    is_active: t.Union([t.Boolean(), t.Null()]),
    external_id: t.Union([t.String(), t.Null()]),
    last_successful_scan_at: t.Union([t.Date(), t.Null()]),
    updated_at: t.Union([t.Date(), t.Null()]),
    os_username: t.Union([t.String(), t.Null()]),
    active_protection: t.Union([t.Array(t.String()), t.Null()]),
    threat_reboot_required: t.Union([t.Boolean(), t.Null()]),
    synced_at: t.Date(),
    inserted_at: t.Union([t.Date(), t.Null()]),
    location_enabled: t.Union([t.Boolean(), t.Null()]),
    group_id: t.Union([t.String(), t.Null()]),
    site_id: t.Union([t.String(), t.Null()]),
    storage_name: t.Union([t.String(), t.Null()]),
    machine_sid: t.Union([t.String(), t.Null()]),
    remote_profiling_state_expires_at: t.Union([t.Date(), t.Null()]),
    group_name: t.Union([t.String(), t.Null()]),
    allow_remote_shell: t.Union([t.Boolean(), t.Null()]),
    tags: t.Union([t.Array(t.Object({})), t.Null()]),
    protected_pods_count: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    os_type: t.Union([t.String(), t.Null()]),
    proxy_pac_file_usage: t.Union([t.Boolean(), t.Null()]),
    serial_number: t.Union([t.String(), t.Null()]),
    ad_computer_member_of: t.Union([t.Array(t.String()), t.Null()]),
    locations: t.Union([t.Array(t.Object({})), t.Null()]),
    installer_type: t.Union([t.String(), t.Null()]),
    last_active_at: t.Union([t.Date(), t.Null()]),
    is_ad_connector: t.Union([t.Boolean(), t.Null()]),
    ad_user_principal_name: t.Union([t.String(), t.Null()]),
    core_count: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    detection_state: t.Union([t.String(), t.Null()]),
    active_threats: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    is_decommissioned: t.Union([t.Boolean(), t.Null()]),
    account_id: t.String({ format: 'uuid' }),
    cpu_count: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    group_ip: t.Union([t.String(), t.Null()]),
    protected_tasks_count: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    storage_type: t.Union([t.String(), t.Null()]),
    account_name: t.Union([t.String(), t.Null()]),
    ranger_status: t.Union([t.String(), t.Null()]),
    scan_status: t.Union([t.String(), t.Null()]),
    total_memory: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    encrypted_applications: t.Union([t.Boolean(), t.Null()]),
    ad_last_user_distinguished_name: t.Union([t.String(), t.Null()]),
    missing_permissions: t.Union([t.Array(t.String()), t.Null()]),
    is_uninstalled: t.Union([t.Boolean(), t.Null()]),
    computer_name: t.Union([t.String(), t.Null()]),
    scan_aborted_at: t.Union([t.Date(), t.Null()]),
    in_remote_shell_session: t.Union([t.Boolean(), t.Null()]),
    first_full_mode_at: t.Union([t.Date(), t.Null()]),
    ad_last_user_member_of: t.Union([t.Array(t.String()), t.Null()]),
    ad_mail: t.Union([t.String(), t.Null()]),
    external_ip: t.Union([t.String(), t.Null()]),
    is_pending_uninstall: t.Union([t.Boolean(), t.Null()]),
    sentinelone_account_id: t.Union([t.String(), t.Null()]),
    last_ip_to_management: t.Union([t.String(), t.Null()]),
    proxy_method: t.Union([t.String(), t.Null()]),
    network_status: t.Union([t.String(), t.Null()]),
    os_revision: t.Union([t.String(), t.Null()]),
    agent_version: t.Union([t.String(), t.Null()]),
    registered_at: t.Union([t.Date(), t.Null()]),
    is_up_to_date: t.Union([t.Boolean(), t.Null()]),
    site_name: t.Union([t.String(), t.Null()]),
    apps_vulnerability_status: t.Union([t.String(), t.Null()]),
    domain: t.Union([t.String(), t.Null()]),
    ad_computer_distinguished_name: t.Union([t.String(), t.Null()]),
    os_start_time: t.Union([t.Date(), t.Null()]),
    mitigation_mode_suspicious: t.Union([t.String(), t.Null()]),
    machine_type: t.Union([t.String(), t.Null()]),
    uuid: t.String(),
    ranger_version: t.Union([t.String(), t.Null()]),
    mitigation_mode: t.Union([t.String(), t.Null()]),
    operational_state_expires_at: t.Union([t.Date(), t.Null()]),
    network_interfaces: t.Union([t.Array(t.Object({})), t.Null()]),
    full_disk_scan_updated_at: t.Union([t.Date(), t.Null()]),
    cloud_providers: t.Union([t.Object({}), t.Null()]),
    posture_provider_id: t.String({ format: 'uuid' }),
    scan_started_at: t.Union([t.Date(), t.Null()]),
    protected_containers_count: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    cpu_id: t.Union([t.String(), t.Null()]),
    location_type: t.Union([t.String(), t.Null()]),
  },
  { title: 'SentinelOneDevice', description: 'Endpoint agent synced from SentinelOne' },
)

export const SentinelOneDeviceResponseSchema = t.Object(
  { data: t.Optional(SentinelOneDeviceSchema) },
  { title: 'SentinelOneDeviceResponse' },
)

export const BooleanNoValueProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.enrolled',
        'defender.entra_joined',
        'defender.is_excluded',
        'defender.is_potential_duplication',
        'defender.os_up_to_date',
        'intune.attestation_bit_locker_enabled',
        'intune.attestation_boot_debugging',
        'intune.attestation_code_integrity',
        'intune.attestation_data_execution_policy_enabled',
        'intune.attestation_early_launch_anti_malware_driver_protection',
        'intune.attestation_operating_system_kernel_debugging',
        'intune.attestation_safe_mode',
        'intune.attestation_secure_boot',
        'intune.attestation_supported',
        'intune.attestation_test_signing',
        'intune.attestation_virtual_secure_mode',
        'intune.attestation_windows_pe',
        'intune.config_manager_compliance_policy',
        'intune.config_manager_device_configuration',
        'intune.config_manager_inventory',
        'intune.config_manager_modern_apps',
        'intune.config_manager_resource_access',
        'intune.config_manager_windows_update_for_business',
        'intune.eas_activated',
        'intune.enrolled',
        'intune.entra_registered',
        'intune.is_encrypted',
        'intune.is_supervised',
        'intune.jail_broken',
        'intune.os_up_to_date',
        'intune.require_user_enrollment_approval',
        'iru.activation_lock_allowed_while_supervised',
        'iru.activation_lock_bypass_code_failed',
        'iru.activation_lock_supported',
        'iru.agent_installed',
        'iru.any_signed_os',
        'iru.apple_silicon',
        'iru.bootstrap_token_auth',
        'iru.bootstrap_token_escrowed',
        'iru.data_roaming',
        'iru.device_activation_lock_enabled',
        'iru.enrolled',
        'iru.filevault_enabled',
        'iru.filevault_key_escrowed',
        'iru.filevault_regeneration_needed',
        'iru.firewall_allow_signed_applications',
        'iru.firewall_block_all_incoming',
        'iru.firewall_enabled',
        'iru.firewall_logging',
        'iru.firewall_stealth_mode',
        'iru.firewall_unloading',
        'iru.gatekeeper_enabled',
        'iru.gatekeeper_trusted_developers',
        'iru.hotspot',
        'iru.is_missing',
        'iru.is_removed',
        'iru.kext_requires_bootstrap_token',
        'iru.mdm_enabled',
        'iru.mdm_manages_kext',
        'iru.os_up_to_date',
        'iru.shared_ipad',
        'iru.sip_enabled',
        'iru.software_update_requires_bootstrap_token',
        'iru.ssv_enabled',
        'iru.user_activation_lock_enabled',
        'iru.user_is_archived',
        'iru.user_manages_kext',
        'santa.enrolled',
        'santa.os_up_to_date',
        'sentinelone.allow_remote_shell',
        'sentinelone.encrypted_applications',
        'sentinelone.enrolled',
        'sentinelone.firewall_enabled',
        'sentinelone.has_containerized_workload',
        'sentinelone.in_remote_shell_session',
        'sentinelone.infected',
        'sentinelone.is_active',
        'sentinelone.is_ad_connector',
        'sentinelone.is_decommissioned',
        'sentinelone.is_hyper_automate',
        'sentinelone.is_pending_uninstall',
        'sentinelone.is_uninstalled',
        'sentinelone.is_up_to_date',
        'sentinelone.location_enabled',
        'sentinelone.network_quarantine_enabled',
        'sentinelone.os_up_to_date',
        'sentinelone.proxy_console',
        'sentinelone.proxy_deep_visibility',
        'sentinelone.proxy_pac_file_usage',
        'sentinelone.threat_reboot_required',
        'sophos.cloned',
        'sophos.enrolled',
        'sophos.isolation_admin_isolated',
        'sophos.isolation_self_isolated',
        'sophos.online',
        'sophos.os_is_server',
        'sophos.os_up_to_date',
        'sophos.tamper_protection_enabled',
        'sophos.tamper_protection_supported',
      ],
      {
        description: 'boolean field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.Optional(
      t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
    ),
  },
  { additionalProperties: false, title: 'boolean no_value provider comparison' },
)

export const DeviceMembershipAllDevicesSchema = t.Object(
  {
    device: t.Object(
      {
        field: t.Literal('account_id'),
        op: t.Literal('eq'),
        value: t.Object({ subject: t.Literal('account_id') }, { additionalProperties: false }),
      },
      { additionalProperties: false },
    ),
  },
  {
    additionalProperties: false,
    example: { device: { field: 'account_id', op: 'eq', value: { subject: 'account_id' } } },
    title: 'DeviceMembershipAllDevices',
    description: 'Every Client in the Account',
  },
)

export const IntuneDeviceSchema = t.Object(
  {
    device_registration_state: t.Union([t.String(), t.Null()]),
    attestation_operating_system_rev_list_info: t.Union([t.String(), t.Null()]),
    entra_registered: t.Union([t.Boolean(), t.Null()]),
    attestation_boot_app_security_version: t.Union([t.String(), t.Null()]),
    operating_system: t.Union([t.String(), t.Null()]),
    is_supervised: t.Union([t.Boolean(), t.Null()]),
    notes: t.Union([t.String(), t.Null()]),
    free_storage_space_bytes: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    attestation_issued_at: t.Union([t.Date(), t.Null()]),
    config_manager_compliance_policy: t.Union([t.Boolean(), t.Null()]),
    user_display_name: t.Union([t.String(), t.Null()]),
    config_manager_device_configuration: t.Union([t.Boolean(), t.Null()]),
    config_manager_inventory: t.Union([t.Boolean(), t.Null()]),
    updated_at: t.Union([t.Date(), t.Null()]),
    enrolled_at: t.Union([t.Date(), t.Null()]),
    total_storage_space_bytes: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    attestation_operating_system_kernel_debugging: t.Union([t.Boolean(), t.Null()]),
    attestation_data_execution_policy_enabled: t.Union([t.Boolean(), t.Null()]),
    ethernet_mac_address: t.Union([t.String(), t.Null()]),
    synced_at: t.Date(),
    inserted_at: t.Union([t.Date(), t.Null()]),
    attestation_health_status_mismatch_info: t.Union([t.String(), t.Null()]),
    intune_id: t.String(),
    management_certificate_expires_at: t.Union([t.Date(), t.Null()]),
    compliance_state: t.Union([t.String(), t.Null()]),
    require_user_enrollment_approval: t.Union([t.Boolean(), t.Null()]),
    attestation_code_integrity_check_version: t.Union([t.String(), t.Null()]),
    attestation_pcr0: t.Union([t.String(), t.Null()]),
    attestation_boot_revision_list_info: t.Union([t.String(), t.Null()]),
    attestation_reset_count: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    attestation_safe_mode: t.Union([t.Boolean(), t.Null()]),
    managed_device_owner_type: t.Union([t.String(), t.Null()]),
    serial_number: t.Union([t.String(), t.Null()]),
    attestation_secure_boot: t.Union([t.Boolean(), t.Null()]),
    device_category_display_name: t.Union([t.String(), t.Null()]),
    attestation_code_integrity_policy: t.Union([t.String(), t.Null()]),
    attestation_virtual_secure_mode: t.Union([t.Boolean(), t.Null()]),
    last_sync_at: t.Union([t.Date(), t.Null()]),
    is_encrypted: t.Union([t.Boolean(), t.Null()]),
    eas_activated: t.Union([t.Boolean(), t.Null()]),
    manufacturer: t.Union([t.String(), t.Null()]),
    eas_activated_at: t.Union([t.Date(), t.Null()]),
    account_id: t.String({ format: 'uuid' }),
    attestation_early_launch_anti_malware_driver_protection: t.Union([t.Boolean(), t.Null()]),
    management_agent: t.Union([t.String(), t.Null()]),
    attestation_tpm_version: t.Union([t.String(), t.Null()]),
    management_state: t.Union([t.String(), t.Null()]),
    wifi_mac_address: t.Union([t.String(), t.Null()]),
    attestation_code_integrity: t.Union([t.Boolean(), t.Null()]),
    user_principal_name: t.Union([t.String(), t.Null()]),
    entra_device_id: t.Union([t.String(), t.Null()]),
    android_security_patch_level: t.Union([t.Date(), t.Null()]),
    attestation_pcr_hash_algorithm: t.Union([t.String(), t.Null()]),
    device_enrollment_type: t.Union([t.String(), t.Null()]),
    subscriber_carrier: t.Union([t.String(), t.Null()]),
    enrollment_profile_name: t.Union([t.String(), t.Null()]),
    model: t.Union([t.String(), t.Null()]),
    attestation_boot_manager_version: t.Union([t.String(), t.Null()]),
    partner_reported_threat_state: t.Union([t.String(), t.Null()]),
    config_manager_modern_apps: t.Union([t.Boolean(), t.Null()]),
    user_id: t.Union([t.String(), t.Null()]),
    jail_broken: t.Union([t.Boolean(), t.Null()]),
    eas_device_id: t.Union([t.String(), t.Null()]),
    exchange_last_successful_sync_at: t.Union([t.Date(), t.Null()]),
    attestation_bit_locker_enabled: t.Union([t.Boolean(), t.Null()]),
    attestation_content_version: t.Union([t.String(), t.Null()]),
    exchange_access_state: t.Union([t.String(), t.Null()]),
    managed_device_name: t.Union([t.String(), t.Null()]),
    udid: t.Union([t.String(), t.Null()]),
    attestation_secure_boot_config_policy_fingerprint: t.Union([t.String(), t.Null()]),
    attestation_identity_key: t.Union([t.String(), t.Null()]),
    attestation_boot_manager_security_version: t.Union([t.String(), t.Null()]),
    compliance_grace_period_expiration_at: t.Union([t.Date(), t.Null()]),
    exchange_access_state_reason: t.Union([t.String(), t.Null()]),
    attestation_windows_pe: t.Union([t.Boolean(), t.Null()]),
    attestation_status: t.Union([t.String(), t.Null()]),
    iccid: t.Union([t.String(), t.Null()]),
    meid: t.Union([t.String(), t.Null()]),
    attestation_supported: t.Union([t.Boolean(), t.Null()]),
    attestation_test_signing: t.Union([t.Boolean(), t.Null()]),
    attestation_boot_debugging: t.Union([t.Boolean(), t.Null()]),
    phone_number: t.Union([t.String(), t.Null()]),
    attestation_restart_count: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    imei: t.Union([t.String(), t.Null()]),
    os_version: t.Union([t.String(), t.Null()]),
    physical_memory_bytes: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    config_manager_windows_update_for_business: t.Union([t.Boolean(), t.Null()]),
    email_address: t.Union([t.String(), t.Null()]),
    device_name: t.Union([t.String(), t.Null()]),
    posture_provider_id: t.String({ format: 'uuid' }),
    config_manager_resource_access: t.Union([t.Boolean(), t.Null()]),
  },
  { title: 'IntuneDevice', description: 'Device synced from Microsoft Intune' },
)

export const IntuneDeviceListResponseSchema = t.Object(
  { data: t.Optional(t.Array(IntuneDeviceSchema)), metadata: t.Optional(PaginationMetadataSchema) },
  { title: 'IntuneDeviceListResponse' },
)

export const DeviceMembershipActorGroupSchema = t.Object(
  {
    actor_group: t.Object(
      {
        field: t.Literal('id'),
        op: t.Literal('eq'),
        value: t.String({ format: 'uuid', description: 'Group ID' }),
      },
      { additionalProperties: false },
    ),
  },
  {
    additionalProperties: false,
    example: {
      actor_group: { field: 'id', op: 'eq', value: 'b3a1c6e2-5f4d-4e7a-9c8b-1d2e3f4a5b6c' },
    },
    title: 'DeviceMembershipActorGroup',
    description: 'The Clients of every Actor in one Group',
  },
)

export const PolicyConditionSchema = t.Object(
  {
    operator: t.UnionEnum(
      ['is_in', 'is_not_in', 'is_in_cidr', 'is_not_in_cidr', 'is_in_day_of_week_time_ranges', 'is'],
      {
        example: 'is_in',
        description: 'How the values are compared against the property',
        default: undefined,
      },
    ),
    property: t.UnionEnum(
      [
        'remote_ip_location_region',
        'remote_ip',
        'auth_provider_id',
        'current_utc_datetime',
        'client_verified',
      ],
      {
        example: 'remote_ip_location_region',
        description: 'The attribute of the connection being matched against',
        default: undefined,
      },
    ),
    values: t.Array(t.String(), {
      example: ['US', 'CA'],
      description: 'The values to compare against, interpreted per the property',
    }),
  },
  {
    title: 'PolicyCondition',
    description:
      'A condition that must be satisfied for the Policy to grant access.\n\nAll conditions on a Policy must evaluate to true for access to be\ngranted. A condition is made up of a `property`, an `operator`, and a\nlist of `values`. The valid operators and the meaning of `values`\ndepend on the `property`:\n\n* `remote_ip_location_region` with `is_in` / `is_not_in`: `values` are\n  ISO 3166-1 alpha-2 country codes, e.g. `["US", "CA"]`.\n* `remote_ip` with `is_in_cidr` / `is_not_in_cidr`: `values` are CIDR\n  ranges (IPv4 or IPv6), e.g. `["10.0.0.0/8", "2607:f8b0::/32"]`.\n* `auth_provider_id` with `is_in` / `is_not_in`: `values` are\n  authentication provider IDs (UUIDs).\n* `current_utc_datetime` with `is_in_day_of_week_time_ranges`: each\n  value is a `DAY/TIME_RANGES/TIMEZONE` string where `DAY` is one of\n  `M T W R F S U` (Monday through Sunday), `TIME_RANGES` is a\n  comma-separated list of `HH:MM-HH:MM` ranges, and `TIMEZONE` is an\n  IANA timezone name, e.g. `"M/09:00-17:00/America/New_York"`.\n* `client_verified` with `is`: `values` must be `["true"]`.\n',
  },
)

export const PolicyPostureLeafSchema = t.Union(
  [
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.enrolled',
            'defender.entra_joined',
            'defender.is_excluded',
            'defender.is_potential_duplication',
            'defender.os_up_to_date',
            'intune.attestation_bit_locker_enabled',
            'intune.attestation_boot_debugging',
            'intune.attestation_code_integrity',
            'intune.attestation_data_execution_policy_enabled',
            'intune.attestation_early_launch_anti_malware_driver_protection',
            'intune.attestation_operating_system_kernel_debugging',
            'intune.attestation_safe_mode',
            'intune.attestation_secure_boot',
            'intune.attestation_supported',
            'intune.attestation_test_signing',
            'intune.attestation_virtual_secure_mode',
            'intune.attestation_windows_pe',
            'intune.config_manager_compliance_policy',
            'intune.config_manager_device_configuration',
            'intune.config_manager_inventory',
            'intune.config_manager_modern_apps',
            'intune.config_manager_resource_access',
            'intune.config_manager_windows_update_for_business',
            'intune.eas_activated',
            'intune.enrolled',
            'intune.entra_registered',
            'intune.is_encrypted',
            'intune.is_supervised',
            'intune.jail_broken',
            'intune.os_up_to_date',
            'intune.require_user_enrollment_approval',
            'iru.activation_lock_allowed_while_supervised',
            'iru.activation_lock_bypass_code_failed',
            'iru.activation_lock_supported',
            'iru.agent_installed',
            'iru.any_signed_os',
            'iru.apple_silicon',
            'iru.bootstrap_token_auth',
            'iru.bootstrap_token_escrowed',
            'iru.data_roaming',
            'iru.device_activation_lock_enabled',
            'iru.enrolled',
            'iru.filevault_enabled',
            'iru.filevault_key_escrowed',
            'iru.filevault_regeneration_needed',
            'iru.firewall_allow_signed_applications',
            'iru.firewall_block_all_incoming',
            'iru.firewall_enabled',
            'iru.firewall_logging',
            'iru.firewall_stealth_mode',
            'iru.firewall_unloading',
            'iru.gatekeeper_enabled',
            'iru.gatekeeper_trusted_developers',
            'iru.hotspot',
            'iru.is_missing',
            'iru.is_removed',
            'iru.kext_requires_bootstrap_token',
            'iru.mdm_enabled',
            'iru.mdm_manages_kext',
            'iru.os_up_to_date',
            'iru.shared_ipad',
            'iru.sip_enabled',
            'iru.software_update_requires_bootstrap_token',
            'iru.ssv_enabled',
            'iru.user_activation_lock_enabled',
            'iru.user_is_archived',
            'iru.user_manages_kext',
            'santa.enrolled',
            'santa.os_up_to_date',
            'sentinelone.allow_remote_shell',
            'sentinelone.encrypted_applications',
            'sentinelone.enrolled',
            'sentinelone.firewall_enabled',
            'sentinelone.has_containerized_workload',
            'sentinelone.in_remote_shell_session',
            'sentinelone.infected',
            'sentinelone.is_active',
            'sentinelone.is_ad_connector',
            'sentinelone.is_decommissioned',
            'sentinelone.is_hyper_automate',
            'sentinelone.is_pending_uninstall',
            'sentinelone.is_uninstalled',
            'sentinelone.is_up_to_date',
            'sentinelone.location_enabled',
            'sentinelone.network_quarantine_enabled',
            'sentinelone.os_up_to_date',
            'sentinelone.proxy_console',
            'sentinelone.proxy_deep_visibility',
            'sentinelone.proxy_pac_file_usage',
            'sentinelone.threat_reboot_required',
            'sophos.cloned',
            'sophos.enrolled',
            'sophos.isolation_admin_isolated',
            'sophos.isolation_self_isolated',
            'sophos.online',
            'sophos.os_is_server',
            'sophos.os_up_to_date',
            'sophos.tamper_protection_enabled',
            'sophos.tamper_protection_supported',
          ],
          {
            description: 'boolean field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.Optional(
          t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
        ),
      },
      { additionalProperties: false, title: 'boolean no_value provider comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.enrolled',
            'defender.entra_joined',
            'defender.is_excluded',
            'defender.is_potential_duplication',
            'defender.os_up_to_date',
            'intune.attestation_bit_locker_enabled',
            'intune.attestation_boot_debugging',
            'intune.attestation_code_integrity',
            'intune.attestation_data_execution_policy_enabled',
            'intune.attestation_early_launch_anti_malware_driver_protection',
            'intune.attestation_operating_system_kernel_debugging',
            'intune.attestation_safe_mode',
            'intune.attestation_secure_boot',
            'intune.attestation_supported',
            'intune.attestation_test_signing',
            'intune.attestation_virtual_secure_mode',
            'intune.attestation_windows_pe',
            'intune.config_manager_compliance_policy',
            'intune.config_manager_device_configuration',
            'intune.config_manager_inventory',
            'intune.config_manager_modern_apps',
            'intune.config_manager_resource_access',
            'intune.config_manager_windows_update_for_business',
            'intune.eas_activated',
            'intune.enrolled',
            'intune.entra_registered',
            'intune.is_encrypted',
            'intune.is_supervised',
            'intune.jail_broken',
            'intune.os_up_to_date',
            'intune.require_user_enrollment_approval',
            'iru.activation_lock_allowed_while_supervised',
            'iru.activation_lock_bypass_code_failed',
            'iru.activation_lock_supported',
            'iru.agent_installed',
            'iru.any_signed_os',
            'iru.apple_silicon',
            'iru.bootstrap_token_auth',
            'iru.bootstrap_token_escrowed',
            'iru.data_roaming',
            'iru.device_activation_lock_enabled',
            'iru.enrolled',
            'iru.filevault_enabled',
            'iru.filevault_key_escrowed',
            'iru.filevault_regeneration_needed',
            'iru.firewall_allow_signed_applications',
            'iru.firewall_block_all_incoming',
            'iru.firewall_enabled',
            'iru.firewall_logging',
            'iru.firewall_stealth_mode',
            'iru.firewall_unloading',
            'iru.gatekeeper_enabled',
            'iru.gatekeeper_trusted_developers',
            'iru.hotspot',
            'iru.is_missing',
            'iru.is_removed',
            'iru.kext_requires_bootstrap_token',
            'iru.mdm_enabled',
            'iru.mdm_manages_kext',
            'iru.os_up_to_date',
            'iru.shared_ipad',
            'iru.sip_enabled',
            'iru.software_update_requires_bootstrap_token',
            'iru.ssv_enabled',
            'iru.user_activation_lock_enabled',
            'iru.user_is_archived',
            'iru.user_manages_kext',
            'santa.enrolled',
            'santa.os_up_to_date',
            'sentinelone.allow_remote_shell',
            'sentinelone.encrypted_applications',
            'sentinelone.enrolled',
            'sentinelone.firewall_enabled',
            'sentinelone.has_containerized_workload',
            'sentinelone.in_remote_shell_session',
            'sentinelone.infected',
            'sentinelone.is_active',
            'sentinelone.is_ad_connector',
            'sentinelone.is_decommissioned',
            'sentinelone.is_hyper_automate',
            'sentinelone.is_pending_uninstall',
            'sentinelone.is_uninstalled',
            'sentinelone.is_up_to_date',
            'sentinelone.location_enabled',
            'sentinelone.network_quarantine_enabled',
            'sentinelone.os_up_to_date',
            'sentinelone.proxy_console',
            'sentinelone.proxy_deep_visibility',
            'sentinelone.proxy_pac_file_usage',
            'sentinelone.threat_reboot_required',
            'sophos.cloned',
            'sophos.enrolled',
            'sophos.isolation_admin_isolated',
            'sophos.isolation_self_isolated',
            'sophos.online',
            'sophos.os_is_server',
            'sophos.os_up_to_date',
            'sophos.tamper_protection_enabled',
            'sophos.tamper_protection_supported',
          ],
          {
            description: 'boolean field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.Literal('is'),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.Boolean(),
      },
      { additionalProperties: false, title: 'boolean scalar provider comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.first_seen_at',
            'defender.last_seen_at',
            'intune.android_security_patch_level',
            'intune.attestation_issued_at',
            'intune.compliance_grace_period_expiration_at',
            'intune.eas_activated_at',
            'intune.enrolled_at',
            'intune.exchange_last_successful_sync_at',
            'intune.last_sync_at',
            'intune.management_certificate_expires_at',
            'iru.activation_lock_collected_at',
            'iru.filevault_collected_at',
            'iru.filevault_key_rotation_scheduled_at',
            'iru.firewall_collected_at',
            'iru.first_enrolled_at',
            'iru.gatekeeper_collected_at',
            'iru.inventory_collected_at',
            'iru.last_check_in_at',
            'iru.last_enrolled_at',
            'iru.startup_settings_collected_at',
            'santa.first_seen_at',
            'santa.last_preflight_at',
            'santa.last_sync_at',
            'santa.rule_sync_at',
            'santa.temporary_admin_mode_ends_at',
            'santa.temporary_monitor_mode_ends_at',
            'sentinelone.first_full_mode_at',
            'sentinelone.full_disk_scan_updated_at',
            'sentinelone.last_active_at',
            'sentinelone.last_successful_scan_at',
            'sentinelone.operational_state_expires_at',
            'sentinelone.os_start_time',
            'sentinelone.registered_at',
            'sentinelone.remote_profiling_state_expires_at',
            'sentinelone.scan_aborted_at',
            'sentinelone.scan_finished_at',
            'sentinelone.scan_started_at',
            'sophos.last_agent_update_at',
            'sophos.last_os_update_at',
            'sophos.last_seen_at',
          ],
          {
            description: 'datetime field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['within_last', 'not_within_last'], { default: undefined }),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.String({
          maxLength: 1024,
          description: 'Positive ISO 8601 duration, such as PT24H or P30D',
        }),
      },
      { additionalProperties: false, title: 'datetime duration provider comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.first_seen_at',
            'defender.last_seen_at',
            'intune.android_security_patch_level',
            'intune.attestation_issued_at',
            'intune.compliance_grace_period_expiration_at',
            'intune.eas_activated_at',
            'intune.enrolled_at',
            'intune.exchange_last_successful_sync_at',
            'intune.last_sync_at',
            'intune.management_certificate_expires_at',
            'iru.activation_lock_collected_at',
            'iru.filevault_collected_at',
            'iru.filevault_key_rotation_scheduled_at',
            'iru.firewall_collected_at',
            'iru.first_enrolled_at',
            'iru.gatekeeper_collected_at',
            'iru.inventory_collected_at',
            'iru.last_check_in_at',
            'iru.last_enrolled_at',
            'iru.startup_settings_collected_at',
            'santa.first_seen_at',
            'santa.last_preflight_at',
            'santa.last_sync_at',
            'santa.rule_sync_at',
            'santa.temporary_admin_mode_ends_at',
            'santa.temporary_monitor_mode_ends_at',
            'sentinelone.first_full_mode_at',
            'sentinelone.full_disk_scan_updated_at',
            'sentinelone.last_active_at',
            'sentinelone.last_successful_scan_at',
            'sentinelone.operational_state_expires_at',
            'sentinelone.os_start_time',
            'sentinelone.registered_at',
            'sentinelone.remote_profiling_state_expires_at',
            'sentinelone.scan_aborted_at',
            'sentinelone.scan_finished_at',
            'sentinelone.scan_started_at',
            'sophos.last_agent_update_at',
            'sophos.last_os_update_at',
            'sophos.last_seen_at',
          ],
          {
            description: 'datetime field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.Optional(
          t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
        ),
      },
      { additionalProperties: false, title: 'datetime no_value provider comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.first_seen_at',
            'defender.last_seen_at',
            'intune.android_security_patch_level',
            'intune.attestation_issued_at',
            'intune.compliance_grace_period_expiration_at',
            'intune.eas_activated_at',
            'intune.enrolled_at',
            'intune.exchange_last_successful_sync_at',
            'intune.last_sync_at',
            'intune.management_certificate_expires_at',
            'iru.activation_lock_collected_at',
            'iru.filevault_collected_at',
            'iru.filevault_key_rotation_scheduled_at',
            'iru.firewall_collected_at',
            'iru.first_enrolled_at',
            'iru.gatekeeper_collected_at',
            'iru.inventory_collected_at',
            'iru.last_check_in_at',
            'iru.last_enrolled_at',
            'iru.startup_settings_collected_at',
            'santa.first_seen_at',
            'santa.last_preflight_at',
            'santa.last_sync_at',
            'santa.rule_sync_at',
            'santa.temporary_admin_mode_ends_at',
            'santa.temporary_monitor_mode_ends_at',
            'sentinelone.first_full_mode_at',
            'sentinelone.full_disk_scan_updated_at',
            'sentinelone.last_active_at',
            'sentinelone.last_successful_scan_at',
            'sentinelone.operational_state_expires_at',
            'sentinelone.os_start_time',
            'sentinelone.registered_at',
            'sentinelone.remote_profiling_state_expires_at',
            'sentinelone.scan_aborted_at',
            'sentinelone.scan_finished_at',
            'sentinelone.scan_started_at',
            'sophos.last_agent_update_at',
            'sophos.last_os_update_at',
            'sophos.last_seen_at',
          ],
          {
            description: 'datetime field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['before', 'after'], { default: undefined }),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.Date(),
      },
      { additionalProperties: false, title: 'datetime scalar provider comparison' },
    ),
    t.Object(
      {
        field: t.Literal('firezone.last_attested_at', {
          description: 'datetime field; see PolicyPostureNode for platform applicability',
        }),
        op: t.UnionEnum(['within_last', 'not_within_last'], { default: undefined }),
        value: t.String({
          maxLength: 1024,
          description: 'Positive ISO 8601 duration, such as PT24H or P30D',
        }),
      },
      { additionalProperties: false, title: 'datetime duration device comparison' },
    ),
    t.Object(
      {
        field: t.Literal('firezone.last_attested_at', {
          description: 'datetime field; see PolicyPostureNode for platform applicability',
        }),
        op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
        value: t.Optional(
          t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
        ),
      },
      { additionalProperties: false, title: 'datetime no_value device comparison' },
    ),
    t.Object(
      {
        field: t.Literal('firezone.last_attested_at', {
          description: 'datetime field; see PolicyPostureNode for platform applicability',
        }),
        op: t.UnionEnum(['before', 'after'], { default: undefined }),
        value: t.Date(),
      },
      { additionalProperties: false, title: 'datetime scalar device comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.device_value',
            'defender.exclusion_reason',
            'defender.exposure_level',
            'defender.health_status',
            'defender.managed_by',
            'defender.managed_by_status',
            'defender.onboarding_status',
            'defender.os_architecture',
            'defender.os_platform',
            'defender.risk_score',
            'intune.attestation_status',
            'intune.compliance_state',
            'intune.device_enrollment_type',
            'intune.device_registration_state',
            'intune.exchange_access_state',
            'intune.exchange_access_state_reason',
            'intune.managed_device_owner_type',
            'intune.management_agent',
            'intune.management_state',
            'intune.partner_reported_threat_state',
            'iru.cellular_technology',
            'iru.device_family',
            'iru.external_boot_level',
            'iru.filevault_key_type',
            'iru.firewall_logging_option',
            'iru.lost_mode_status',
            'iru.platform',
            'iru.secure_boot_level',
            'santa.configured_client_mode',
            'santa.last_seen_client_mode',
            'santa.os_type',
            'sentinelone.apps_vulnerability_status',
            'sentinelone.console_migration_status',
            'sentinelone.detection_state',
            'sentinelone.installer_type',
            'sentinelone.location_type',
            'sentinelone.machine_type',
            'sentinelone.mitigation_mode',
            'sentinelone.mitigation_mode_suspicious',
            'sentinelone.network_status',
            'sentinelone.operational_state',
            'sentinelone.os_arch',
            'sentinelone.os_type',
            'sentinelone.proxy_method',
            'sentinelone.ranger_status',
            'sentinelone.remote_profiling_state',
            'sentinelone.scan_status',
            'sophos.cloud_provider',
            'sophos.encryption_overall_status',
            'sophos.health_overall',
            'sophos.health_services_status',
            'sophos.health_threats_status',
            'sophos.isolation_status',
            'sophos.lockdown_status',
            'sophos.os_platform',
            'sophos.type',
          ],
          {
            description: 'enum_string field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['is_in', 'is_not_in'], { default: undefined }),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.Array(t.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
      },
      { additionalProperties: false, title: 'enum_string list provider comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.device_value',
            'defender.exclusion_reason',
            'defender.exposure_level',
            'defender.health_status',
            'defender.managed_by',
            'defender.managed_by_status',
            'defender.onboarding_status',
            'defender.os_architecture',
            'defender.os_platform',
            'defender.risk_score',
            'intune.attestation_status',
            'intune.compliance_state',
            'intune.device_enrollment_type',
            'intune.device_registration_state',
            'intune.exchange_access_state',
            'intune.exchange_access_state_reason',
            'intune.managed_device_owner_type',
            'intune.management_agent',
            'intune.management_state',
            'intune.partner_reported_threat_state',
            'iru.cellular_technology',
            'iru.device_family',
            'iru.external_boot_level',
            'iru.filevault_key_type',
            'iru.firewall_logging_option',
            'iru.lost_mode_status',
            'iru.platform',
            'iru.secure_boot_level',
            'santa.configured_client_mode',
            'santa.last_seen_client_mode',
            'santa.os_type',
            'sentinelone.apps_vulnerability_status',
            'sentinelone.console_migration_status',
            'sentinelone.detection_state',
            'sentinelone.installer_type',
            'sentinelone.location_type',
            'sentinelone.machine_type',
            'sentinelone.mitigation_mode',
            'sentinelone.mitigation_mode_suspicious',
            'sentinelone.network_status',
            'sentinelone.operational_state',
            'sentinelone.os_arch',
            'sentinelone.os_type',
            'sentinelone.proxy_method',
            'sentinelone.ranger_status',
            'sentinelone.remote_profiling_state',
            'sentinelone.scan_status',
            'sophos.cloud_provider',
            'sophos.encryption_overall_status',
            'sophos.health_overall',
            'sophos.health_services_status',
            'sophos.health_threats_status',
            'sophos.isolation_status',
            'sophos.lockdown_status',
            'sophos.os_platform',
            'sophos.type',
          ],
          {
            description: 'enum_string field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.Optional(
          t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
        ),
      },
      { additionalProperties: false, title: 'enum_string no_value provider comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.device_value',
            'defender.exclusion_reason',
            'defender.exposure_level',
            'defender.health_status',
            'defender.managed_by',
            'defender.managed_by_status',
            'defender.onboarding_status',
            'defender.os_architecture',
            'defender.os_platform',
            'defender.risk_score',
            'intune.attestation_status',
            'intune.compliance_state',
            'intune.device_enrollment_type',
            'intune.device_registration_state',
            'intune.exchange_access_state',
            'intune.exchange_access_state_reason',
            'intune.managed_device_owner_type',
            'intune.management_agent',
            'intune.management_state',
            'intune.partner_reported_threat_state',
            'iru.cellular_technology',
            'iru.device_family',
            'iru.external_boot_level',
            'iru.filevault_key_type',
            'iru.firewall_logging_option',
            'iru.lost_mode_status',
            'iru.platform',
            'iru.secure_boot_level',
            'santa.configured_client_mode',
            'santa.last_seen_client_mode',
            'santa.os_type',
            'sentinelone.apps_vulnerability_status',
            'sentinelone.console_migration_status',
            'sentinelone.detection_state',
            'sentinelone.installer_type',
            'sentinelone.location_type',
            'sentinelone.machine_type',
            'sentinelone.mitigation_mode',
            'sentinelone.mitigation_mode_suspicious',
            'sentinelone.network_status',
            'sentinelone.operational_state',
            'sentinelone.os_arch',
            'sentinelone.os_type',
            'sentinelone.proxy_method',
            'sentinelone.ranger_status',
            'sentinelone.remote_profiling_state',
            'sentinelone.scan_status',
            'sophos.cloud_provider',
            'sophos.encryption_overall_status',
            'sophos.health_overall',
            'sophos.health_services_status',
            'sophos.health_threats_status',
            'sophos.isolation_status',
            'sophos.lockdown_status',
            'sophos.os_platform',
            'sophos.type',
          ],
          {
            description: 'enum_string field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['matches', 'does_not_match'], { default: undefined }),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.String({ maxLength: 256, description: 'Regular expression; at most 256 bytes' }),
      },
      { additionalProperties: false, title: 'enum_string regex provider comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.device_value',
            'defender.exclusion_reason',
            'defender.exposure_level',
            'defender.health_status',
            'defender.managed_by',
            'defender.managed_by_status',
            'defender.onboarding_status',
            'defender.os_architecture',
            'defender.os_platform',
            'defender.risk_score',
            'intune.attestation_status',
            'intune.compliance_state',
            'intune.device_enrollment_type',
            'intune.device_registration_state',
            'intune.exchange_access_state',
            'intune.exchange_access_state_reason',
            'intune.managed_device_owner_type',
            'intune.management_agent',
            'intune.management_state',
            'intune.partner_reported_threat_state',
            'iru.cellular_technology',
            'iru.device_family',
            'iru.external_boot_level',
            'iru.filevault_key_type',
            'iru.firewall_logging_option',
            'iru.lost_mode_status',
            'iru.platform',
            'iru.secure_boot_level',
            'santa.configured_client_mode',
            'santa.last_seen_client_mode',
            'santa.os_type',
            'sentinelone.apps_vulnerability_status',
            'sentinelone.console_migration_status',
            'sentinelone.detection_state',
            'sentinelone.installer_type',
            'sentinelone.location_type',
            'sentinelone.machine_type',
            'sentinelone.mitigation_mode',
            'sentinelone.mitigation_mode_suspicious',
            'sentinelone.network_status',
            'sentinelone.operational_state',
            'sentinelone.os_arch',
            'sentinelone.os_type',
            'sentinelone.proxy_method',
            'sentinelone.ranger_status',
            'sentinelone.remote_profiling_state',
            'sentinelone.scan_status',
            'sophos.cloud_provider',
            'sophos.encryption_overall_status',
            'sophos.health_overall',
            'sophos.health_services_status',
            'sophos.health_threats_status',
            'sophos.isolation_status',
            'sophos.lockdown_status',
            'sophos.os_platform',
            'sophos.type',
          ],
          {
            description: 'enum_string field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(
          ['is', 'is_not', 'contains', 'does_not_contain', 'starts_with', 'ends_with'],
          { default: undefined },
        ),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.String({ maxLength: 1024 }),
      },
      { additionalProperties: false, title: 'enum_string scalar provider comparison' },
    ),
    t.Object(
      {
        field: t.Literal('iru.device_capacity_gb', {
          description: 'float field; see PolicyPostureNode for platform applicability',
        }),
        op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.Optional(
          t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
        ),
      },
      { additionalProperties: false, title: 'float no_value provider comparison' },
    ),
    t.Object(
      {
        field: t.Literal('iru.device_capacity_gb', {
          description: 'float field; see PolicyPostureNode for platform applicability',
        }),
        op: t.UnionEnum(['eq', 'ne', 'gt', 'gte', 'lt', 'lte'], { default: undefined }),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.Number(),
      },
      { additionalProperties: false, title: 'float scalar provider comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.os_build',
            'defender.rbac_group_id',
            'intune.attestation_reset_count',
            'intune.attestation_restart_count',
            'intune.free_storage_space_bytes',
            'intune.physical_memory_bytes',
            'intune.total_storage_space_bytes',
            'santa.sip_status',
            'sentinelone.active_threats',
            'sentinelone.core_count',
            'sentinelone.cpu_count',
            'sentinelone.protected_containers_count',
            'sentinelone.protected_pods_count',
            'sentinelone.protected_tasks_count',
            'sentinelone.total_memory',
            'sophos.os_build',
            'sophos.os_major_version',
            'sophos.os_minor_version',
          ],
          {
            description: 'integer field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.Optional(
          t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
        ),
      },
      { additionalProperties: false, title: 'integer no_value provider comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.os_build',
            'defender.rbac_group_id',
            'intune.attestation_reset_count',
            'intune.attestation_restart_count',
            'intune.free_storage_space_bytes',
            'intune.physical_memory_bytes',
            'intune.total_storage_space_bytes',
            'santa.sip_status',
            'sentinelone.active_threats',
            'sentinelone.core_count',
            'sentinelone.cpu_count',
            'sentinelone.protected_containers_count',
            'sentinelone.protected_pods_count',
            'sentinelone.protected_tasks_count',
            'sentinelone.total_memory',
            'sophos.os_build',
            'sophos.os_major_version',
            'sophos.os_minor_version',
          ],
          {
            description: 'integer field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['eq', 'ne', 'gt', 'gte', 'lt', 'lte'], { default: undefined }),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.Integer({ maximum: 9007199254740991 }),
      },
      { additionalProperties: false, title: 'integer scalar provider comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.last_external_ip_address',
            'defender.last_ip_address',
            'santa.last_preflight_ip',
            'sentinelone.external_ip',
            'sentinelone.last_ip_to_management',
          ],
          {
            description: 'ip field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['is_in_cidr', 'is_not_in_cidr'], { default: undefined }),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.Array(t.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
      },
      { additionalProperties: false, title: 'ip list provider comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.last_external_ip_address',
            'defender.last_ip_address',
            'santa.last_preflight_ip',
            'sentinelone.external_ip',
            'sentinelone.last_ip_to_management',
          ],
          {
            description: 'ip field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.Optional(
          t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
        ),
      },
      { additionalProperties: false, title: 'ip no_value provider comparison' },
    ),
    t.Object(
      {
        field: t.Literal('firezone.ipv4', {
          description: 'ipv4 field; see PolicyPostureNode for platform applicability',
        }),
        op: t.UnionEnum(['is_in_cidr', 'is_not_in_cidr'], { default: undefined }),
        value: t.Array(t.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
      },
      { additionalProperties: false, title: 'ipv4 list device comparison' },
    ),
    t.Object(
      {
        field: t.Literal('firezone.ipv4', {
          description: 'ipv4 field; see PolicyPostureNode for platform applicability',
        }),
        op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
        value: t.Optional(
          t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
        ),
      },
      { additionalProperties: false, title: 'ipv4 no_value device comparison' },
    ),
    t.Object(
      {
        field: t.Literal('firezone.ipv6', {
          description: 'ipv6 field; see PolicyPostureNode for platform applicability',
        }),
        op: t.UnionEnum(['is_in_cidr', 'is_not_in_cidr'], { default: undefined }),
        value: t.Array(t.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
      },
      { additionalProperties: false, title: 'ipv6 list device comparison' },
    ),
    t.Object(
      {
        field: t.Literal('firezone.ipv6', {
          description: 'ipv6 field; see PolicyPostureNode for platform applicability',
        }),
        op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
        value: t.Optional(
          t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
        ),
      },
      { additionalProperties: false, title: 'ipv6 no_value device comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.ip_addresses',
            'sentinelone.cloud_providers',
            'sentinelone.locations',
            'sentinelone.network_interfaces',
            'sentinelone.tags',
            'sophos.assigned_products',
            'sophos.device_software',
            'sophos.encryption_volumes',
            'sophos.group_hierarchy',
            'sophos.health_service_details',
            'sophos.packages',
            'sophos.tags',
          ],
          {
            description: 'json field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['is_empty', 'is_not_empty', 'exists', 'does_not_exist'], {
          default: undefined,
        }),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.Optional(
          t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
        ),
      },
      { additionalProperties: false, title: 'json no_value provider comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.computer_dns_name',
            'defender.defender_id',
            'defender.entra_device_id',
            'defender.os_processor',
            'defender.rbac_group_name',
            'defender.version',
            'defender.vm_cloud_provider',
            'defender.vm_id',
            'defender.vm_resource_id',
            'defender.vm_subscription_id',
            'intune.attestation_boot_revision_list_info',
            'intune.attestation_code_integrity_policy',
            'intune.attestation_health_status_mismatch_info',
            'intune.attestation_identity_key',
            'intune.attestation_operating_system_rev_list_info',
            'intune.attestation_pcr0',
            'intune.attestation_pcr_hash_algorithm',
            'intune.attestation_secure_boot_config_policy_fingerprint',
            'intune.device_category_display_name',
            'intune.device_name',
            'intune.eas_device_id',
            'intune.email_address',
            'intune.enrollment_profile_name',
            'intune.entra_device_id',
            'intune.ethernet_mac_address',
            'intune.iccid',
            'intune.imei',
            'intune.intune_id',
            'intune.managed_device_name',
            'intune.manufacturer',
            'intune.meid',
            'intune.model',
            'intune.notes',
            'intune.operating_system',
            'intune.phone_number',
            'intune.serial_number',
            'intune.subscriber_carrier',
            'intune.udid',
            'intune.user_display_name',
            'intune.user_id',
            'intune.user_principal_name',
            'intune.wifi_mac_address',
            'iru.asset_tag',
            'iru.blueprint_id',
            'iru.blueprint_name',
            'iru.device_name',
            'iru.host_name',
            'iru.iru_id',
            'iru.local_hostname',
            'iru.model',
            'iru.model_identifier',
            'iru.model_name',
            'iru.os_build',
            'iru.os_name',
            'iru.serial_number',
            'iru.supplemental_build_version',
            'iru.user_email',
            'iru.user_id',
            'iru.user_name',
            'santa.hostname',
            'santa.machine_model',
            'santa.os_build',
            'santa.primary_user',
            'santa.santa_id',
            'santa.serial_number',
            'santa.temporary_admin_mode_user',
            'sentinelone.account_name',
            'sentinelone.ad_computer_distinguished_name',
            'sentinelone.ad_last_user_distinguished_name',
            'sentinelone.ad_mail',
            'sentinelone.ad_user_principal_name',
            'sentinelone.computer_name',
            'sentinelone.cpu_id',
            'sentinelone.domain',
            'sentinelone.external_id',
            'sentinelone.group_id',
            'sentinelone.group_ip',
            'sentinelone.group_name',
            'sentinelone.last_logged_in_user_name',
            'sentinelone.machine_sid',
            'sentinelone.model_name',
            'sentinelone.os_name',
            'sentinelone.os_username',
            'sentinelone.sentinelone_account_id',
            'sentinelone.sentinelone_id',
            'sentinelone.serial_number',
            'sentinelone.site_id',
            'sentinelone.site_name',
            'sentinelone.storage_name',
            'sentinelone.storage_type',
            'sentinelone.uuid',
            'sophos.associated_person_id',
            'sophos.associated_person_name',
            'sophos.associated_person_via_login',
            'sophos.cloud_instance_id',
            'sophos.group_id',
            'sophos.group_name',
            'sophos.hostname',
            'sophos.os_name',
            'sophos.serial_number',
            'sophos.sophos_id',
          ],
          {
            description: 'string field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['is_in', 'is_not_in'], { default: undefined }),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.Array(t.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
      },
      { additionalProperties: false, title: 'string list provider comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.computer_dns_name',
            'defender.defender_id',
            'defender.entra_device_id',
            'defender.os_processor',
            'defender.rbac_group_name',
            'defender.version',
            'defender.vm_cloud_provider',
            'defender.vm_id',
            'defender.vm_resource_id',
            'defender.vm_subscription_id',
            'intune.attestation_boot_revision_list_info',
            'intune.attestation_code_integrity_policy',
            'intune.attestation_health_status_mismatch_info',
            'intune.attestation_identity_key',
            'intune.attestation_operating_system_rev_list_info',
            'intune.attestation_pcr0',
            'intune.attestation_pcr_hash_algorithm',
            'intune.attestation_secure_boot_config_policy_fingerprint',
            'intune.device_category_display_name',
            'intune.device_name',
            'intune.eas_device_id',
            'intune.email_address',
            'intune.enrollment_profile_name',
            'intune.entra_device_id',
            'intune.ethernet_mac_address',
            'intune.iccid',
            'intune.imei',
            'intune.intune_id',
            'intune.managed_device_name',
            'intune.manufacturer',
            'intune.meid',
            'intune.model',
            'intune.notes',
            'intune.operating_system',
            'intune.phone_number',
            'intune.serial_number',
            'intune.subscriber_carrier',
            'intune.udid',
            'intune.user_display_name',
            'intune.user_id',
            'intune.user_principal_name',
            'intune.wifi_mac_address',
            'iru.asset_tag',
            'iru.blueprint_id',
            'iru.blueprint_name',
            'iru.device_name',
            'iru.host_name',
            'iru.iru_id',
            'iru.local_hostname',
            'iru.model',
            'iru.model_identifier',
            'iru.model_name',
            'iru.os_build',
            'iru.os_name',
            'iru.serial_number',
            'iru.supplemental_build_version',
            'iru.user_email',
            'iru.user_id',
            'iru.user_name',
            'santa.hostname',
            'santa.machine_model',
            'santa.os_build',
            'santa.primary_user',
            'santa.santa_id',
            'santa.serial_number',
            'santa.temporary_admin_mode_user',
            'sentinelone.account_name',
            'sentinelone.ad_computer_distinguished_name',
            'sentinelone.ad_last_user_distinguished_name',
            'sentinelone.ad_mail',
            'sentinelone.ad_user_principal_name',
            'sentinelone.computer_name',
            'sentinelone.cpu_id',
            'sentinelone.domain',
            'sentinelone.external_id',
            'sentinelone.group_id',
            'sentinelone.group_ip',
            'sentinelone.group_name',
            'sentinelone.last_logged_in_user_name',
            'sentinelone.machine_sid',
            'sentinelone.model_name',
            'sentinelone.os_name',
            'sentinelone.os_username',
            'sentinelone.sentinelone_account_id',
            'sentinelone.sentinelone_id',
            'sentinelone.serial_number',
            'sentinelone.site_id',
            'sentinelone.site_name',
            'sentinelone.storage_name',
            'sentinelone.storage_type',
            'sentinelone.uuid',
            'sophos.associated_person_id',
            'sophos.associated_person_name',
            'sophos.associated_person_via_login',
            'sophos.cloud_instance_id',
            'sophos.group_id',
            'sophos.group_name',
            'sophos.hostname',
            'sophos.os_name',
            'sophos.serial_number',
            'sophos.sophos_id',
          ],
          {
            description: 'string field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.Optional(
          t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
        ),
      },
      { additionalProperties: false, title: 'string no_value provider comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.computer_dns_name',
            'defender.defender_id',
            'defender.entra_device_id',
            'defender.os_processor',
            'defender.rbac_group_name',
            'defender.version',
            'defender.vm_cloud_provider',
            'defender.vm_id',
            'defender.vm_resource_id',
            'defender.vm_subscription_id',
            'intune.attestation_boot_revision_list_info',
            'intune.attestation_code_integrity_policy',
            'intune.attestation_health_status_mismatch_info',
            'intune.attestation_identity_key',
            'intune.attestation_operating_system_rev_list_info',
            'intune.attestation_pcr0',
            'intune.attestation_pcr_hash_algorithm',
            'intune.attestation_secure_boot_config_policy_fingerprint',
            'intune.device_category_display_name',
            'intune.device_name',
            'intune.eas_device_id',
            'intune.email_address',
            'intune.enrollment_profile_name',
            'intune.entra_device_id',
            'intune.ethernet_mac_address',
            'intune.iccid',
            'intune.imei',
            'intune.intune_id',
            'intune.managed_device_name',
            'intune.manufacturer',
            'intune.meid',
            'intune.model',
            'intune.notes',
            'intune.operating_system',
            'intune.phone_number',
            'intune.serial_number',
            'intune.subscriber_carrier',
            'intune.udid',
            'intune.user_display_name',
            'intune.user_id',
            'intune.user_principal_name',
            'intune.wifi_mac_address',
            'iru.asset_tag',
            'iru.blueprint_id',
            'iru.blueprint_name',
            'iru.device_name',
            'iru.host_name',
            'iru.iru_id',
            'iru.local_hostname',
            'iru.model',
            'iru.model_identifier',
            'iru.model_name',
            'iru.os_build',
            'iru.os_name',
            'iru.serial_number',
            'iru.supplemental_build_version',
            'iru.user_email',
            'iru.user_id',
            'iru.user_name',
            'santa.hostname',
            'santa.machine_model',
            'santa.os_build',
            'santa.primary_user',
            'santa.santa_id',
            'santa.serial_number',
            'santa.temporary_admin_mode_user',
            'sentinelone.account_name',
            'sentinelone.ad_computer_distinguished_name',
            'sentinelone.ad_last_user_distinguished_name',
            'sentinelone.ad_mail',
            'sentinelone.ad_user_principal_name',
            'sentinelone.computer_name',
            'sentinelone.cpu_id',
            'sentinelone.domain',
            'sentinelone.external_id',
            'sentinelone.group_id',
            'sentinelone.group_ip',
            'sentinelone.group_name',
            'sentinelone.last_logged_in_user_name',
            'sentinelone.machine_sid',
            'sentinelone.model_name',
            'sentinelone.os_name',
            'sentinelone.os_username',
            'sentinelone.sentinelone_account_id',
            'sentinelone.sentinelone_id',
            'sentinelone.serial_number',
            'sentinelone.site_id',
            'sentinelone.site_name',
            'sentinelone.storage_name',
            'sentinelone.storage_type',
            'sentinelone.uuid',
            'sophos.associated_person_id',
            'sophos.associated_person_name',
            'sophos.associated_person_via_login',
            'sophos.cloud_instance_id',
            'sophos.group_id',
            'sophos.group_name',
            'sophos.hostname',
            'sophos.os_name',
            'sophos.serial_number',
            'sophos.sophos_id',
          ],
          {
            description: 'string field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['matches', 'does_not_match'], { default: undefined }),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.String({ maxLength: 256, description: 'Regular expression; at most 256 bytes' }),
      },
      { additionalProperties: false, title: 'string regex provider comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.computer_dns_name',
            'defender.defender_id',
            'defender.entra_device_id',
            'defender.os_processor',
            'defender.rbac_group_name',
            'defender.version',
            'defender.vm_cloud_provider',
            'defender.vm_id',
            'defender.vm_resource_id',
            'defender.vm_subscription_id',
            'intune.attestation_boot_revision_list_info',
            'intune.attestation_code_integrity_policy',
            'intune.attestation_health_status_mismatch_info',
            'intune.attestation_identity_key',
            'intune.attestation_operating_system_rev_list_info',
            'intune.attestation_pcr0',
            'intune.attestation_pcr_hash_algorithm',
            'intune.attestation_secure_boot_config_policy_fingerprint',
            'intune.device_category_display_name',
            'intune.device_name',
            'intune.eas_device_id',
            'intune.email_address',
            'intune.enrollment_profile_name',
            'intune.entra_device_id',
            'intune.ethernet_mac_address',
            'intune.iccid',
            'intune.imei',
            'intune.intune_id',
            'intune.managed_device_name',
            'intune.manufacturer',
            'intune.meid',
            'intune.model',
            'intune.notes',
            'intune.operating_system',
            'intune.phone_number',
            'intune.serial_number',
            'intune.subscriber_carrier',
            'intune.udid',
            'intune.user_display_name',
            'intune.user_id',
            'intune.user_principal_name',
            'intune.wifi_mac_address',
            'iru.asset_tag',
            'iru.blueprint_id',
            'iru.blueprint_name',
            'iru.device_name',
            'iru.host_name',
            'iru.iru_id',
            'iru.local_hostname',
            'iru.model',
            'iru.model_identifier',
            'iru.model_name',
            'iru.os_build',
            'iru.os_name',
            'iru.serial_number',
            'iru.supplemental_build_version',
            'iru.user_email',
            'iru.user_id',
            'iru.user_name',
            'santa.hostname',
            'santa.machine_model',
            'santa.os_build',
            'santa.primary_user',
            'santa.santa_id',
            'santa.serial_number',
            'santa.temporary_admin_mode_user',
            'sentinelone.account_name',
            'sentinelone.ad_computer_distinguished_name',
            'sentinelone.ad_last_user_distinguished_name',
            'sentinelone.ad_mail',
            'sentinelone.ad_user_principal_name',
            'sentinelone.computer_name',
            'sentinelone.cpu_id',
            'sentinelone.domain',
            'sentinelone.external_id',
            'sentinelone.group_id',
            'sentinelone.group_ip',
            'sentinelone.group_name',
            'sentinelone.last_logged_in_user_name',
            'sentinelone.machine_sid',
            'sentinelone.model_name',
            'sentinelone.os_name',
            'sentinelone.os_username',
            'sentinelone.sentinelone_account_id',
            'sentinelone.sentinelone_id',
            'sentinelone.serial_number',
            'sentinelone.site_id',
            'sentinelone.site_name',
            'sentinelone.storage_name',
            'sentinelone.storage_type',
            'sentinelone.uuid',
            'sophos.associated_person_id',
            'sophos.associated_person_name',
            'sophos.associated_person_via_login',
            'sophos.cloud_instance_id',
            'sophos.group_id',
            'sophos.group_name',
            'sophos.hostname',
            'sophos.os_name',
            'sophos.serial_number',
            'sophos.sophos_id',
          ],
          {
            description: 'string field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(
          ['is', 'is_not', 'contains', 'does_not_contain', 'starts_with', 'ends_with'],
          { default: undefined },
        ),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.String({ maxLength: 1024 }),
      },
      { additionalProperties: false, title: 'string scalar provider comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'firezone.device_serial',
            'firezone.device_uuid',
            'firezone.hostname',
            'firezone.identifier_for_vendor',
            'firezone.last_attested_cert_fingerprint',
            'firezone.last_attested_cert_serial',
            'firezone.last_attested_device_serial',
            'firezone.last_attested_device_uuid',
            'firezone.last_attested_mdm_device_id',
            'firezone.last_seen_remote_ip_location_city',
            'firezone.last_seen_user_agent',
            'firezone.name',
          ],
          {
            description: 'string field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['is_in', 'is_not_in'], { default: undefined }),
        value: t.Array(t.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
      },
      { additionalProperties: false, title: 'string list device comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'firezone.device_serial',
            'firezone.device_uuid',
            'firezone.hostname',
            'firezone.identifier_for_vendor',
            'firezone.last_attested_cert_fingerprint',
            'firezone.last_attested_cert_serial',
            'firezone.last_attested_device_serial',
            'firezone.last_attested_device_uuid',
            'firezone.last_attested_mdm_device_id',
            'firezone.last_seen_remote_ip_location_city',
            'firezone.last_seen_user_agent',
            'firezone.name',
          ],
          {
            description: 'string field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
        value: t.Optional(
          t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
        ),
      },
      { additionalProperties: false, title: 'string no_value device comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'firezone.device_serial',
            'firezone.device_uuid',
            'firezone.hostname',
            'firezone.identifier_for_vendor',
            'firezone.last_attested_cert_fingerprint',
            'firezone.last_attested_cert_serial',
            'firezone.last_attested_device_serial',
            'firezone.last_attested_device_uuid',
            'firezone.last_attested_mdm_device_id',
            'firezone.last_seen_remote_ip_location_city',
            'firezone.last_seen_user_agent',
            'firezone.name',
          ],
          {
            description: 'string field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['matches', 'does_not_match'], { default: undefined }),
        value: t.String({ maxLength: 256, description: 'Regular expression; at most 256 bytes' }),
      },
      { additionalProperties: false, title: 'string regex device comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'firezone.device_serial',
            'firezone.device_uuid',
            'firezone.hostname',
            'firezone.identifier_for_vendor',
            'firezone.last_attested_cert_fingerprint',
            'firezone.last_attested_cert_serial',
            'firezone.last_attested_device_serial',
            'firezone.last_attested_device_uuid',
            'firezone.last_attested_mdm_device_id',
            'firezone.last_seen_remote_ip_location_city',
            'firezone.last_seen_user_agent',
            'firezone.name',
          ],
          {
            description: 'string field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(
          ['is', 'is_not', 'contains', 'does_not_contain', 'starts_with', 'ends_with'],
          { default: undefined },
        ),
        value: t.String({ maxLength: 1024 }),
      },
      { additionalProperties: false, title: 'string scalar device comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.machine_tags',
            'iru.tags',
            'santa.primary_user_groups',
            'santa.tags',
            'sentinelone.active_protection',
            'sentinelone.ad_computer_member_of',
            'sentinelone.ad_last_user_member_of',
            'sentinelone.missing_permissions',
            'sentinelone.user_actions_needed',
            'sophos.ipv4_addresses',
            'sophos.ipv6_addresses',
            'sophos.mac_addresses',
          ],
          {
            description: 'string_array field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['contains_any_of', 'contains_all_of'], { default: undefined }),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.Array(t.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
      },
      { additionalProperties: false, title: 'string_array list provider comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.machine_tags',
            'iru.tags',
            'santa.primary_user_groups',
            'santa.tags',
            'sentinelone.active_protection',
            'sentinelone.ad_computer_member_of',
            'sentinelone.ad_last_user_member_of',
            'sentinelone.missing_permissions',
            'sentinelone.user_actions_needed',
            'sophos.ipv4_addresses',
            'sophos.ipv6_addresses',
            'sophos.mac_addresses',
          ],
          {
            description: 'string_array field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['is_empty', 'is_not_empty', 'exists', 'does_not_exist'], {
          default: undefined,
        }),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.Optional(
          t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
        ),
      },
      { additionalProperties: false, title: 'string_array no_value provider comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.machine_tags',
            'iru.tags',
            'santa.primary_user_groups',
            'santa.tags',
            'sentinelone.active_protection',
            'sentinelone.ad_computer_member_of',
            'sentinelone.ad_last_user_member_of',
            'sentinelone.missing_permissions',
            'sentinelone.user_actions_needed',
            'sophos.ipv4_addresses',
            'sophos.ipv6_addresses',
            'sophos.mac_addresses',
          ],
          {
            description: 'string_array field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['contains', 'does_not_contain'], { default: undefined }),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.String({ maxLength: 1024 }),
      },
      { additionalProperties: false, title: 'string_array scalar provider comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.agent_version',
            'intune.attestation_boot_app_security_version',
            'intune.attestation_boot_manager_security_version',
            'intune.attestation_boot_manager_version',
            'intune.attestation_code_integrity_check_version',
            'intune.attestation_content_version',
            'intune.attestation_tpm_version',
            'intune.os_version',
            'iru.agent_version',
            'iru.display_os_version',
            'iru.firewall_version',
            'iru.gatekeeper_opaque_version',
            'iru.gatekeeper_version',
            'iru.malware_removal_tool_version',
            'iru.os_version',
            'iru.supplemental_os_version_extra',
            'iru.xprotect_version',
            'santa.os_version',
            'santa.santa_version',
            'santa.santanetd_version',
            'sentinelone.agent_version',
            'sentinelone.os_revision',
            'sentinelone.ranger_version',
          ],
          {
            description: 'version field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.Optional(
          t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
        ),
      },
      { additionalProperties: false, title: 'version no_value provider comparison' },
    ),
    t.Object(
      {
        field: t.UnionEnum(
          [
            'defender.agent_version',
            'intune.attestation_boot_app_security_version',
            'intune.attestation_boot_manager_security_version',
            'intune.attestation_boot_manager_version',
            'intune.attestation_code_integrity_check_version',
            'intune.attestation_content_version',
            'intune.attestation_tpm_version',
            'intune.os_version',
            'iru.agent_version',
            'iru.display_os_version',
            'iru.firewall_version',
            'iru.gatekeeper_opaque_version',
            'iru.gatekeeper_version',
            'iru.malware_removal_tool_version',
            'iru.os_version',
            'iru.supplemental_os_version_extra',
            'iru.xprotect_version',
            'santa.os_version',
            'santa.santa_version',
            'santa.santanetd_version',
            'sentinelone.agent_version',
            'sentinelone.os_revision',
            'sentinelone.ranger_version',
          ],
          {
            description: 'version field; see PolicyPostureNode for platform applicability',
            default: undefined,
          },
        ),
        op: t.UnionEnum(['is', 'is_not', 'gt', 'gte', 'lt', 'lte'], { default: undefined }),
        rows: t.Optional(
          t.UnionEnum(['any', 'all'], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: t.String({
          maxLength: 1024,
          description: 'Segment-wise version, or @latest for firezone.last_seen_version only',
        }),
      },
      { additionalProperties: false, title: 'version scalar provider comparison' },
    ),
    t.Object(
      {
        field: t.Literal('firezone.last_seen_version', {
          description: 'version field; see PolicyPostureNode for platform applicability',
        }),
        op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
        value: t.Optional(
          t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
        ),
      },
      { additionalProperties: false, title: 'version no_value device comparison' },
    ),
    t.Object(
      {
        field: t.Literal('firezone.last_seen_version', {
          description: 'version field; see PolicyPostureNode for platform applicability',
        }),
        op: t.UnionEnum(['is', 'is_not', 'gt', 'gte', 'lt', 'lte'], { default: undefined }),
        value: t.String({
          maxLength: 1024,
          description: 'Segment-wise version, or @latest for firezone.last_seen_version only',
        }),
      },
      { additionalProperties: false, title: 'version scalar device comparison' },
    ),
  ],
  {
    example: { field: 'intune.compliance_state', op: 'is', rows: 'all', value: 'compliant' },
    title: 'PolicyPostureLeaf',
    description:
      'One typed comparison. Each alternative enumerates valid fields, their\noperators, and the corresponding value type. All keys are explicit;\nunknown keys are rejected. Provider comparisons optionally accept `rows`;\nFirezone device comparisons do not.\n\nValue length limits are enforced in bytes by the policy parser, including\neach string in a list. The parser additionally checks regex syntax,\nversions, CIDR address families, positive durations, and the `@latest`\nmacro. See PolicyPostureNode for platform and missing-data semantics.\n',
  },
)

export const PolicyPostureNodeSchema = t.Recursive((Self) =>
  t.Union(
    [
      t.Object(
        { and: t.Array(Self, { minItems: 1, maxItems: 100 }) },
        {
          additionalProperties: false,
          title: 'PolicyPostureAnd',
          description: 'Every applicable child expression must hold. Contains no other keys.',
        },
      ),
      t.Object(
        { or: t.Array(Self, { minItems: 1, maxItems: 100 }) },
        {
          additionalProperties: false,
          title: 'PolicyPostureOr',
          description:
            'At least one applicable child expression must hold. Contains no other keys.',
        },
      ),
      t.Object(
        { not: Self },
        {
          additionalProperties: false,
          title: 'PolicyPostureNot',
          description: 'Negates one applicable expression. Contains no other keys.',
        },
      ),
      PolicyPostureLeafSchema,
    ],
    {
      example: {
        and: [
          { field: 'intune.enrolled', op: 'is', value: true },
          { field: 'intune.compliance_state', op: 'is', rows: 'all', value: 'compliant' },
          { field: 'intune.last_sync_at', op: 'within_last', value: 'PT24H' },
          {
            or: [
              { field: 'firezone.last_seen_version', op: 'gte', value: '@latest' },
              { not: { field: 'firezone.hostname', op: 'starts_with', value: 'test-' } },
            ],
          },
        ],
      },
      title: 'PolicyPostureNode',
      description:
        "One node of a Policy's device posture expression. A node has exactly one\nof these shapes:\n\n* `and`: a non-empty list of nodes that must all hold.\n* `or`: a non-empty list of nodes of which at least one must hold.\n* `not`: a node that must not hold.\n* a leaf: a `field`, an `op`, and for most operators a `value`.\n\nA leaf's `field` is `<provider>.<attribute>`, such as\n`intune.compliance_state` or `firezone.last_seen_version`. The provider\nis one of `firezone` (the connecting device's own record), `intune`,\n`iru`, `defender`, `santa`, `sentinelone` or `sophos`. The attribute is\none of that provider's synced device attributes. Every synced provider also has a\nboolean `enrolled` that is true when the provider knows the device.\n\nThe attribute's type decides which operators apply and what `value`\nmust be:\n\n* strings: `is`, `is_not`, `is_in`, `is_not_in`, `contains`,\n  `does_not_contain`, `starts_with`, `ends_with`, `matches`,\n  `does_not_match`. Comparisons ignore case. `is_in` and `is_not_in`\n  take a list of strings. `matches` and `does_not_match` take a regular\n  expression.\n* booleans: `is` with `true` or `false`.\n* numbers: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`.\n* versions: `is`, `is_not`, `gt`, `gte`, `lt`, `lte`, compared segment\n  by segment, so `14.4` equals `14.4.0`.\n* timestamps: `before` and `after` with an ISO 8601 datetime such as\n  `2026-01-01T00:00:00Z`; `within_last` and `not_within_last` with an\n  ISO 8601 duration such as `PT24H` or `P30D`. A date-only attribute\n  counts as the start of that day in UTC.\n* IP addresses: `is_in_cidr` and `is_not_in_cidr` with a list of CIDRs.\n  `firezone.ipv4` takes IPv4 CIDRs only and `firezone.ipv6` IPv6 only.\n* lists of strings: `contains`, `does_not_contain`, `contains_any_of`,\n  `contains_all_of`, `is_empty`, `is_not_empty`.\n* JSON attributes: `is_empty`, `is_not_empty`.\n\nThe value `@latest` on `firezone.last_seen_version` stands for the newest\nClient release for the device's platform.\n\n`enum_string` uses the string operators; `integer` and `float` use the\nnumeric operators. `string_array` values use a single string for `contains`\nand `does_not_contain`, or a non-empty string list for `contains_any_of`\nand `contains_all_of`.\n\nEvery attribute also accepts `exists` and `does_not_exist`. These and\n`is_empty` / `is_not_empty` take no value: omit `value` or set it to null.\nMissing attributes fail every operator except `does_not_exist`, including\nnegative operators such as `is_not`. A missing provider is evaluated as\none empty row. Its synthetic `enrolled` field is false, so `enrolled is\nfalse` can explicitly match an unenrolled device. `not` negates the\nresult and can also match missing data; use a positive `enrolled is true`\ncheck when enrollment is required.\n\nThe device's platform comes from its matched provider records, such as\nthe operating system an MDM or EDR reports. Leaves that do not apply to\nthat platform are removed before evaluation, including inside `or` and\n`not`. An expression with no applicable leaves passes. A provider with a\nmatched record keeps its leaves, except leaves on fields narrower than\nthe provider. If no record names a platform, no leaves are removed. Each\nfield lists the platforms it applies to.\nProvider `os_up_to_date` fields are computed from known OS releases;\nthey are not raw provider attributes.\n\nWhen a device matches more than one record of a provider, a leaf holds\nwhen any record satisfies it. Set `rows` to `all` to require every\nrecord. Different leaves may match different provider rows; `and` does\nnot require one row to satisfy all leaves. `rows` is not allowed for\n`firezone`, which always describes exactly one connecting device.\n\nExpressions allow at most 10 nested boolean levels and 100 leaves.\nList values contain 1–100 items; strings are at most 1024 bytes and\nregular expressions at most 256 bytes. Unknown fields, incompatible\noperators, invalid values, and exceeded limits return HTTP 422 with\na path in `validation_errors.postures`.\n\n`GET /posture_fields` lists the same fields as structured data.\n\nSupported fields (generated from the same registry used for validation):\n\n### defender fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `defender.agent_version` | version | windows, macos, linux |\n| `defender.computer_dns_name` | string | windows, macos, linux |\n| `defender.defender_id` | string | windows, macos, linux |\n| `defender.device_value` | enum_string | windows, macos, linux |\n| `defender.enrolled` | boolean | windows, macos, linux |\n| `defender.entra_device_id` | string | windows, macos, linux |\n| `defender.entra_joined` | boolean | windows, macos, linux |\n| `defender.exclusion_reason` | enum_string | windows, macos, linux |\n| `defender.exposure_level` | enum_string | windows, macos, linux |\n| `defender.first_seen_at` | datetime | windows, macos, linux |\n| `defender.health_status` | enum_string | windows, macos, linux |\n| `defender.ip_addresses` | json | windows, macos, linux |\n| `defender.is_excluded` | boolean | windows, macos, linux |\n| `defender.is_potential_duplication` | boolean | windows, macos, linux |\n| `defender.last_external_ip_address` | ip | windows, macos, linux |\n| `defender.last_ip_address` | ip | windows, macos, linux |\n| `defender.last_seen_at` | datetime | windows, macos, linux |\n| `defender.machine_tags` | string_array | windows, macos, linux |\n| `defender.managed_by` | enum_string | windows, macos, linux |\n| `defender.managed_by_status` | enum_string | windows, macos, linux |\n| `defender.onboarding_status` | enum_string | windows, macos, linux |\n| `defender.os_architecture` | enum_string | windows, macos, linux |\n| `defender.os_build` | integer | windows, macos, linux |\n| `defender.os_platform` | enum_string | windows, macos, linux |\n| `defender.os_processor` | string | windows, macos, linux |\n| `defender.os_up_to_date` | boolean | macos |\n| `defender.rbac_group_id` | integer | windows, macos, linux |\n| `defender.rbac_group_name` | string | windows, macos, linux |\n| `defender.risk_score` | enum_string | windows, macos, linux |\n| `defender.version` | string | windows, macos, linux |\n| `defender.vm_cloud_provider` | string | windows, macos, linux |\n| `defender.vm_id` | string | windows, macos, linux |\n| `defender.vm_resource_id` | string | windows, macos, linux |\n| `defender.vm_subscription_id` | string | windows, macos, linux |\n\n### firezone fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `firezone.device_serial` | string | windows, macos, linux, ios, android |\n| `firezone.device_uuid` | string | windows, macos, linux, ios, android |\n| `firezone.hostname` | string | windows, macos, linux, ios, android |\n| `firezone.identifier_for_vendor` | string | windows, macos, linux, ios, android |\n| `firezone.ipv4` | ipv4 | windows, macos, linux, ios, android |\n| `firezone.ipv6` | ipv6 | windows, macos, linux, ios, android |\n| `firezone.last_attested_at` | datetime | windows, macos, linux, ios, android |\n| `firezone.last_attested_cert_fingerprint` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_cert_serial` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_device_serial` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_device_uuid` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_mdm_device_id` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_remote_ip_location_city` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_user_agent` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_version` | version | windows, macos, linux, ios, android |\n| `firezone.name` | string | windows, macos, linux, ios, android |\n\n### intune fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `intune.android_security_patch_level` | datetime | windows, macos, ios, android |\n| `intune.attestation_bit_locker_enabled` | boolean | windows |\n| `intune.attestation_boot_app_security_version` | version | windows |\n| `intune.attestation_boot_debugging` | boolean | windows |\n| `intune.attestation_boot_manager_security_version` | version | windows |\n| `intune.attestation_boot_manager_version` | version | windows |\n| `intune.attestation_boot_revision_list_info` | string | windows |\n| `intune.attestation_code_integrity` | boolean | windows |\n| `intune.attestation_code_integrity_check_version` | version | windows |\n| `intune.attestation_code_integrity_policy` | string | windows |\n| `intune.attestation_content_version` | version | windows |\n| `intune.attestation_data_execution_policy_enabled` | boolean | windows |\n| `intune.attestation_early_launch_anti_malware_driver_protection` | boolean | windows |\n| `intune.attestation_health_status_mismatch_info` | string | windows |\n| `intune.attestation_identity_key` | string | windows |\n| `intune.attestation_issued_at` | datetime | windows |\n| `intune.attestation_operating_system_kernel_debugging` | boolean | windows |\n| `intune.attestation_operating_system_rev_list_info` | string | windows |\n| `intune.attestation_pcr0` | string | windows |\n| `intune.attestation_pcr_hash_algorithm` | string | windows |\n| `intune.attestation_reset_count` | integer | windows |\n| `intune.attestation_restart_count` | integer | windows |\n| `intune.attestation_safe_mode` | boolean | windows |\n| `intune.attestation_secure_boot` | boolean | windows |\n| `intune.attestation_secure_boot_config_policy_fingerprint` | string | windows |\n| `intune.attestation_status` | enum_string | windows |\n| `intune.attestation_supported` | boolean | windows |\n| `intune.attestation_test_signing` | boolean | windows |\n| `intune.attestation_tpm_version` | version | windows |\n| `intune.attestation_virtual_secure_mode` | boolean | windows |\n| `intune.attestation_windows_pe` | boolean | windows |\n| `intune.compliance_grace_period_expiration_at` | datetime | windows, macos, ios, android |\n| `intune.compliance_state` | enum_string | windows, macos, ios, android |\n| `intune.config_manager_compliance_policy` | boolean | windows, macos, ios, android |\n| `intune.config_manager_device_configuration` | boolean | windows, macos, ios, android |\n| `intune.config_manager_inventory` | boolean | windows, macos, ios, android |\n| `intune.config_manager_modern_apps` | boolean | windows, macos, ios, android |\n| `intune.config_manager_resource_access` | boolean | windows, macos, ios, android |\n| `intune.config_manager_windows_update_for_business` | boolean | windows, macos, ios, android |\n| `intune.device_category_display_name` | string | windows, macos, ios, android |\n| `intune.device_enrollment_type` | enum_string | windows, macos, ios, android |\n| `intune.device_name` | string | windows, macos, ios, android |\n| `intune.device_registration_state` | enum_string | windows, macos, ios, android |\n| `intune.eas_activated` | boolean | windows, macos, ios, android |\n| `intune.eas_activated_at` | datetime | windows, macos, ios, android |\n| `intune.eas_device_id` | string | windows, macos, ios, android |\n| `intune.email_address` | string | windows, macos, ios, android |\n| `intune.enrolled` | boolean | windows, macos, ios, android |\n| `intune.enrolled_at` | datetime | windows, macos, ios, android |\n| `intune.enrollment_profile_name` | string | windows, macos, ios, android |\n| `intune.entra_device_id` | string | windows, macos, ios, android |\n| `intune.entra_registered` | boolean | windows, macos, ios, android |\n| `intune.ethernet_mac_address` | string | windows, macos, ios, android |\n| `intune.exchange_access_state` | enum_string | windows, macos, ios, android |\n| `intune.exchange_access_state_reason` | enum_string | windows, macos, ios, android |\n| `intune.exchange_last_successful_sync_at` | datetime | windows, macos, ios, android |\n| `intune.free_storage_space_bytes` | integer | windows, macos, ios, android |\n| `intune.iccid` | string | windows, macos, ios, android |\n| `intune.imei` | string | windows, macos, ios, android |\n| `intune.intune_id` | string | windows, macos, ios, android |\n| `intune.is_encrypted` | boolean | windows, macos, ios, android |\n| `intune.is_supervised` | boolean | macos, ios |\n| `intune.jail_broken` | boolean | ios, android |\n| `intune.last_sync_at` | datetime | windows, macos, ios, android |\n| `intune.managed_device_name` | string | windows, macos, ios, android |\n| `intune.managed_device_owner_type` | enum_string | windows, macos, ios, android |\n| `intune.management_agent` | enum_string | windows, macos, ios, android |\n| `intune.management_certificate_expires_at` | datetime | windows, macos, ios, android |\n| `intune.management_state` | enum_string | windows, macos, ios, android |\n| `intune.manufacturer` | string | windows, macos, ios, android |\n| `intune.meid` | string | windows, macos, ios, android |\n| `intune.model` | string | windows, macos, ios, android |\n| `intune.notes` | string | windows, macos, ios, android |\n| `intune.operating_system` | string | windows, macos, ios, android |\n| `intune.os_up_to_date` | boolean | windows, macos, ios, android |\n| `intune.os_version` | version | windows, macos, ios, android |\n| `intune.partner_reported_threat_state` | enum_string | windows, macos, ios, android |\n| `intune.phone_number` | string | windows, macos, ios, android |\n| `intune.physical_memory_bytes` | integer | windows, macos, ios, android |\n| `intune.require_user_enrollment_approval` | boolean | windows, macos, ios, android |\n| `intune.serial_number` | string | windows, macos, ios, android |\n| `intune.subscriber_carrier` | string | windows, macos, ios, android |\n| `intune.total_storage_space_bytes` | integer | windows, macos, ios, android |\n| `intune.udid` | string | windows, macos, ios, android |\n| `intune.user_display_name` | string | windows, macos, ios, android |\n| `intune.user_id` | string | windows, macos, ios, android |\n| `intune.user_principal_name` | string | windows, macos, ios, android |\n| `intune.wifi_mac_address` | string | windows, macos, ios, android |\n\n### iru fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `iru.activation_lock_allowed_while_supervised` | boolean | macos, ios |\n| `iru.activation_lock_bypass_code_failed` | boolean | macos, ios |\n| `iru.activation_lock_collected_at` | datetime | macos, ios |\n| `iru.activation_lock_supported` | boolean | macos, ios |\n| `iru.agent_installed` | boolean | macos, ios |\n| `iru.agent_version` | version | macos, ios |\n| `iru.any_signed_os` | boolean | macos, ios |\n| `iru.apple_silicon` | boolean | macos, ios |\n| `iru.asset_tag` | string | macos, ios |\n| `iru.blueprint_id` | string | macos, ios |\n| `iru.blueprint_name` | string | macos, ios |\n| `iru.bootstrap_token_auth` | boolean | macos, ios |\n| `iru.bootstrap_token_escrowed` | boolean | macos, ios |\n| `iru.cellular_technology` | enum_string | macos, ios |\n| `iru.data_roaming` | boolean | macos, ios |\n| `iru.device_activation_lock_enabled` | boolean | macos, ios |\n| `iru.device_capacity_gb` | float | macos, ios |\n| `iru.device_family` | enum_string | macos, ios |\n| `iru.device_name` | string | macos, ios |\n| `iru.display_os_version` | version | macos, ios |\n| `iru.enrolled` | boolean | macos, ios |\n| `iru.external_boot_level` | enum_string | macos |\n| `iru.filevault_collected_at` | datetime | macos, ios |\n| `iru.filevault_enabled` | boolean | macos |\n| `iru.filevault_key_escrowed` | boolean | macos, ios |\n| `iru.filevault_key_rotation_scheduled_at` | datetime | macos, ios |\n| `iru.filevault_key_type` | enum_string | macos |\n| `iru.filevault_regeneration_needed` | boolean | macos, ios |\n| `iru.firewall_allow_signed_applications` | boolean | macos, ios |\n| `iru.firewall_block_all_incoming` | boolean | macos, ios |\n| `iru.firewall_collected_at` | datetime | macos, ios |\n| `iru.firewall_enabled` | boolean | macos |\n| `iru.firewall_logging` | boolean | macos, ios |\n| `iru.firewall_logging_option` | enum_string | macos |\n| `iru.firewall_stealth_mode` | boolean | macos, ios |\n| `iru.firewall_unloading` | boolean | macos, ios |\n| `iru.firewall_version` | version | macos |\n| `iru.first_enrolled_at` | datetime | macos, ios |\n| `iru.gatekeeper_collected_at` | datetime | macos, ios |\n| `iru.gatekeeper_enabled` | boolean | macos |\n| `iru.gatekeeper_opaque_version` | version | macos |\n| `iru.gatekeeper_trusted_developers` | boolean | macos, ios |\n| `iru.gatekeeper_version` | version | macos |\n| `iru.host_name` | string | macos, ios |\n| `iru.hotspot` | boolean | macos, ios |\n| `iru.inventory_collected_at` | datetime | macos, ios |\n| `iru.iru_id` | string | macos, ios |\n| `iru.is_missing` | boolean | macos, ios |\n| `iru.is_removed` | boolean | macos, ios |\n| `iru.kext_requires_bootstrap_token` | boolean | macos, ios |\n| `iru.last_check_in_at` | datetime | macos, ios |\n| `iru.last_enrolled_at` | datetime | macos, ios |\n| `iru.local_hostname` | string | macos, ios |\n| `iru.lost_mode_status` | enum_string | macos, ios |\n| `iru.malware_removal_tool_version` | version | macos |\n| `iru.mdm_enabled` | boolean | macos, ios |\n| `iru.mdm_manages_kext` | boolean | macos, ios |\n| `iru.model` | string | macos, ios |\n| `iru.model_identifier` | string | macos, ios |\n| `iru.model_name` | string | macos, ios |\n| `iru.os_build` | string | macos, ios |\n| `iru.os_name` | string | macos, ios |\n| `iru.os_up_to_date` | boolean | macos, ios |\n| `iru.os_version` | version | macos, ios |\n| `iru.platform` | enum_string | macos, ios |\n| `iru.secure_boot_level` | enum_string | macos |\n| `iru.serial_number` | string | macos, ios |\n| `iru.shared_ipad` | boolean | macos, ios |\n| `iru.sip_enabled` | boolean | macos |\n| `iru.software_update_requires_bootstrap_token` | boolean | macos, ios |\n| `iru.ssv_enabled` | boolean | macos |\n| `iru.startup_settings_collected_at` | datetime | macos, ios |\n| `iru.supplemental_build_version` | string | macos, ios |\n| `iru.supplemental_os_version_extra` | version | macos, ios |\n| `iru.tags` | string_array | macos, ios |\n| `iru.user_activation_lock_enabled` | boolean | macos, ios |\n| `iru.user_email` | string | macos, ios |\n| `iru.user_id` | string | macos, ios |\n| `iru.user_is_archived` | boolean | macos, ios |\n| `iru.user_manages_kext` | boolean | macos, ios |\n| `iru.user_name` | string | macos, ios |\n| `iru.xprotect_version` | version | macos |\n\n### santa fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `santa.configured_client_mode` | enum_string | macos |\n| `santa.enrolled` | boolean | macos |\n| `santa.first_seen_at` | datetime | macos |\n| `santa.hostname` | string | macos |\n| `santa.last_preflight_at` | datetime | macos |\n| `santa.last_preflight_ip` | ip | macos |\n| `santa.last_seen_client_mode` | enum_string | macos |\n| `santa.last_sync_at` | datetime | macos |\n| `santa.machine_model` | string | macos |\n| `santa.os_build` | string | macos |\n| `santa.os_type` | enum_string | macos |\n| `santa.os_up_to_date` | boolean | macos |\n| `santa.os_version` | version | macos |\n| `santa.primary_user` | string | macos |\n| `santa.primary_user_groups` | string_array | macos |\n| `santa.rule_sync_at` | datetime | macos |\n| `santa.santa_id` | string | macos |\n| `santa.santa_version` | version | macos |\n| `santa.santanetd_version` | version | macos |\n| `santa.serial_number` | string | macos |\n| `santa.sip_status` | integer | macos |\n| `santa.tags` | string_array | macos |\n| `santa.temporary_admin_mode_ends_at` | datetime | macos |\n| `santa.temporary_admin_mode_user` | string | macos |\n| `santa.temporary_monitor_mode_ends_at` | datetime | macos |\n\n### sentinelone fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `sentinelone.account_name` | string | windows, macos, linux |\n| `sentinelone.active_protection` | string_array | windows, macos, linux |\n| `sentinelone.active_threats` | integer | windows, macos, linux |\n| `sentinelone.ad_computer_distinguished_name` | string | windows, macos, linux |\n| `sentinelone.ad_computer_member_of` | string_array | windows, macos, linux |\n| `sentinelone.ad_last_user_distinguished_name` | string | windows, macos, linux |\n| `sentinelone.ad_last_user_member_of` | string_array | windows, macos, linux |\n| `sentinelone.ad_mail` | string | windows, macos, linux |\n| `sentinelone.ad_user_principal_name` | string | windows, macos, linux |\n| `sentinelone.agent_version` | version | windows, macos, linux |\n| `sentinelone.allow_remote_shell` | boolean | windows, macos, linux |\n| `sentinelone.apps_vulnerability_status` | enum_string | windows, macos, linux |\n| `sentinelone.cloud_providers` | json | windows, macos, linux |\n| `sentinelone.computer_name` | string | windows, macos, linux |\n| `sentinelone.console_migration_status` | enum_string | windows, macos, linux |\n| `sentinelone.core_count` | integer | windows, macos, linux |\n| `sentinelone.cpu_count` | integer | windows, macos, linux |\n| `sentinelone.cpu_id` | string | windows, macos, linux |\n| `sentinelone.detection_state` | enum_string | windows, macos, linux |\n| `sentinelone.domain` | string | windows, macos, linux |\n| `sentinelone.encrypted_applications` | boolean | windows, macos, linux |\n| `sentinelone.enrolled` | boolean | windows, macos, linux |\n| `sentinelone.external_id` | string | windows, macos, linux |\n| `sentinelone.external_ip` | ip | windows, macos, linux |\n| `sentinelone.firewall_enabled` | boolean | windows, macos, linux |\n| `sentinelone.first_full_mode_at` | datetime | windows, macos, linux |\n| `sentinelone.full_disk_scan_updated_at` | datetime | windows, macos, linux |\n| `sentinelone.group_id` | string | windows, macos, linux |\n| `sentinelone.group_ip` | string | windows, macos, linux |\n| `sentinelone.group_name` | string | windows, macos, linux |\n| `sentinelone.has_containerized_workload` | boolean | windows, macos, linux |\n| `sentinelone.in_remote_shell_session` | boolean | windows, macos, linux |\n| `sentinelone.infected` | boolean | windows, macos, linux |\n| `sentinelone.installer_type` | enum_string | windows, macos, linux |\n| `sentinelone.is_active` | boolean | windows, macos, linux |\n| `sentinelone.is_ad_connector` | boolean | windows, macos, linux |\n| `sentinelone.is_decommissioned` | boolean | windows, macos, linux |\n| `sentinelone.is_hyper_automate` | boolean | windows, macos, linux |\n| `sentinelone.is_pending_uninstall` | boolean | windows, macos, linux |\n| `sentinelone.is_uninstalled` | boolean | windows, macos, linux |\n| `sentinelone.is_up_to_date` | boolean | windows, macos, linux |\n| `sentinelone.last_active_at` | datetime | windows, macos, linux |\n| `sentinelone.last_ip_to_management` | ip | windows, macos, linux |\n| `sentinelone.last_logged_in_user_name` | string | windows, macos, linux |\n| `sentinelone.last_successful_scan_at` | datetime | windows, macos, linux |\n| `sentinelone.location_enabled` | boolean | windows, macos, linux |\n| `sentinelone.location_type` | enum_string | windows, macos, linux |\n| `sentinelone.locations` | json | windows, macos, linux |\n| `sentinelone.machine_sid` | string | windows, macos, linux |\n| `sentinelone.machine_type` | enum_string | windows, macos, linux |\n| `sentinelone.missing_permissions` | string_array | windows, macos, linux |\n| `sentinelone.mitigation_mode` | enum_string | windows, macos, linux |\n| `sentinelone.mitigation_mode_suspicious` | enum_string | windows, macos, linux |\n| `sentinelone.model_name` | string | windows, macos, linux |\n| `sentinelone.network_interfaces` | json | windows, macos, linux |\n| `sentinelone.network_quarantine_enabled` | boolean | windows, macos, linux |\n| `sentinelone.network_status` | enum_string | windows, macos, linux |\n| `sentinelone.operational_state` | enum_string | windows, macos, linux |\n| `sentinelone.operational_state_expires_at` | datetime | windows, macos, linux |\n| `sentinelone.os_arch` | enum_string | windows, macos, linux |\n| `sentinelone.os_name` | string | windows, macos, linux |\n| `sentinelone.os_revision` | version | windows, macos, linux |\n| `sentinelone.os_start_time` | datetime | windows, macos, linux |\n| `sentinelone.os_type` | enum_string | windows, macos, linux |\n| `sentinelone.os_up_to_date` | boolean | windows, macos |\n| `sentinelone.os_username` | string | windows, macos, linux |\n| `sentinelone.protected_containers_count` | integer | windows, macos, linux |\n| `sentinelone.protected_pods_count` | integer | windows, macos, linux |\n| `sentinelone.protected_tasks_count` | integer | windows, macos, linux |\n| `sentinelone.proxy_console` | boolean | windows, macos, linux |\n| `sentinelone.proxy_deep_visibility` | boolean | windows, macos, linux |\n| `sentinelone.proxy_method` | enum_string | windows, macos, linux |\n| `sentinelone.proxy_pac_file_usage` | boolean | windows, macos, linux |\n| `sentinelone.ranger_status` | enum_string | windows, macos, linux |\n| `sentinelone.ranger_version` | version | windows, macos, linux |\n| `sentinelone.registered_at` | datetime | windows, macos, linux |\n| `sentinelone.remote_profiling_state` | enum_string | windows, macos, linux |\n| `sentinelone.remote_profiling_state_expires_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_aborted_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_finished_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_started_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_status` | enum_string | windows, macos, linux |\n| `sentinelone.sentinelone_account_id` | string | windows, macos, linux |\n| `sentinelone.sentinelone_id` | string | windows, macos, linux |\n| `sentinelone.serial_number` | string | windows, macos, linux |\n| `sentinelone.site_id` | string | windows, macos, linux |\n| `sentinelone.site_name` | string | windows, macos, linux |\n| `sentinelone.storage_name` | string | windows, macos, linux |\n| `sentinelone.storage_type` | string | windows, macos, linux |\n| `sentinelone.tags` | json | windows, macos, linux |\n| `sentinelone.threat_reboot_required` | boolean | windows, macos, linux |\n| `sentinelone.total_memory` | integer | windows, macos, linux |\n| `sentinelone.user_actions_needed` | string_array | windows, macos, linux |\n| `sentinelone.uuid` | string | windows, macos, linux |\n\n### sophos fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `sophos.assigned_products` | json | windows, macos, linux |\n| `sophos.associated_person_id` | string | windows, macos, linux |\n| `sophos.associated_person_name` | string | windows, macos, linux |\n| `sophos.associated_person_via_login` | string | windows, macos, linux |\n| `sophos.cloned` | boolean | windows, macos, linux |\n| `sophos.cloud_instance_id` | string | windows, macos, linux |\n| `sophos.cloud_provider` | enum_string | windows, macos, linux |\n| `sophos.device_software` | json | windows, macos, linux |\n| `sophos.encryption_overall_status` | enum_string | windows, macos, linux |\n| `sophos.encryption_volumes` | json | windows, macos, linux |\n| `sophos.enrolled` | boolean | windows, macos, linux |\n| `sophos.group_hierarchy` | json | windows, macos, linux |\n| `sophos.group_id` | string | windows, macos, linux |\n| `sophos.group_name` | string | windows, macos, linux |\n| `sophos.health_overall` | enum_string | windows, macos, linux |\n| `sophos.health_service_details` | json | windows, macos, linux |\n| `sophos.health_services_status` | enum_string | windows, macos, linux |\n| `sophos.health_threats_status` | enum_string | windows, macos, linux |\n| `sophos.hostname` | string | windows, macos, linux |\n| `sophos.ipv4_addresses` | string_array | windows, macos, linux |\n| `sophos.ipv6_addresses` | string_array | windows, macos, linux |\n| `sophos.isolation_admin_isolated` | boolean | windows, macos, linux |\n| `sophos.isolation_self_isolated` | boolean | windows, macos, linux |\n| `sophos.isolation_status` | enum_string | windows, macos, linux |\n| `sophos.last_agent_update_at` | datetime | windows, macos, linux |\n| `sophos.last_os_update_at` | datetime | windows, macos, linux |\n| `sophos.last_seen_at` | datetime | windows, macos, linux |\n| `sophos.lockdown_status` | enum_string | windows, macos, linux |\n| `sophos.mac_addresses` | string_array | windows, macos, linux |\n| `sophos.online` | boolean | windows, macos, linux |\n| `sophos.os_build` | integer | windows, macos, linux |\n| `sophos.os_is_server` | boolean | windows, macos, linux |\n| `sophos.os_major_version` | integer | windows, macos, linux |\n| `sophos.os_minor_version` | integer | windows, macos, linux |\n| `sophos.os_name` | string | windows, macos, linux |\n| `sophos.os_platform` | enum_string | windows, macos, linux |\n| `sophos.os_up_to_date` | boolean | macos |\n| `sophos.packages` | json | windows, macos, linux |\n| `sophos.serial_number` | string | windows, macos, linux |\n| `sophos.sophos_id` | string | windows, macos, linux |\n| `sophos.tags` | json | windows, macos, linux |\n| `sophos.tamper_protection_enabled` | boolean | windows, macos, linux |\n| `sophos.tamper_protection_supported` | boolean | windows, macos, linux |\n| `sophos.type` | enum_string | windows, macos, linux |",
    },
  ),
)

export const PolicyPostureNotSchema = t.Object(
  { not: PolicyPostureNodeSchema },
  {
    additionalProperties: false,
    title: 'PolicyPostureNot',
    description: 'Negates one applicable expression. Contains no other keys.',
  },
)

export const PolicyPostureOrSchema = t.Object(
  { or: t.Array(PolicyPostureNodeSchema, { minItems: 1, maxItems: 100 }) },
  {
    additionalProperties: false,
    title: 'PolicyPostureOr',
    description: 'At least one applicable child expression must hold. Contains no other keys.',
  },
)

export const PolicyPostureAndSchema = t.Object(
  { and: t.Array(PolicyPostureNodeSchema, { minItems: 1, maxItems: 100 }) },
  {
    additionalProperties: false,
    title: 'PolicyPostureAnd',
    description: 'Every applicable child expression must hold. Contains no other keys.',
  },
)

export const PolicyCreateParamsSchema = t.Object(
  {
    conditions: t.Optional(
      t.Array(PolicyConditionSchema, {
        example: [
          { operator: 'is_in', property: 'remote_ip_location_region', values: ['US', 'CA'] },
        ],
        description: 'Conditions that must be satisfied for the Policy to grant access',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({ example: 'Policy to allow something', description: 'Policy Description' }),
        t.Null(),
      ]),
    ),
    device_trust: t.Optional(
      t.UnionEnum(['none', 'organization'], {
        example: 'none',
        description:
          "The certificate the Client must present on its current connection. `none` asks for none. `organization` asks for one that chains to one of the account's trust anchors, and returns 422 when the account has no trust anchors.",
        default: 'none',
      }),
    ),
    flow_log_uploads_enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether flow logs are reported for connections authorized by this Policy. Defaults to true. Always false for Internet Resource policies.',
        default: true,
      }),
    ),
    group_id: t.String({
      format: 'uuid',
      example: '88eae9ce-9179-48c6-8430-770e38dd4775',
      description: 'Group ID',
    }),
    is_disabled: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the Policy is disabled. A disabled Policy grants no access but is otherwise retained. Defaults to false.',
        default: false,
      }),
    ),
    postures: t.Optional(
      t.Union([
        t.Union([PolicyPostureNodeSchema, t.Union([t.Null(), t.Null()])], {
          example: {
            and: [
              { field: 'intune.enrolled', op: 'is', value: true },
              { field: 'intune.compliance_state', op: 'is', rows: 'all', value: 'compliant' },
              { field: 'intune.last_sync_at', op: 'within_last', value: 'PT24H' },
              {
                or: [
                  { field: 'firezone.last_seen_version', op: 'gte', value: '@latest' },
                  { not: { field: 'firezone.hostname', op: 'starts_with', value: 'test-' } },
                ],
              },
            ],
          },
          description:
            "Device posture expression required in addition to every entry in conditions. Omit or set to null for no posture requirement. A non-null expression requires the account's device_posture entitlement (Enterprise); otherwise returns HTTP 403. See PolicyPostureNode for fields, operators, platform behavior, and limits.",
        }),
        t.Null(),
      ]),
    ),
    require_attestation: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Deprecated: use `device_trust`. `true` is `organization` and `false` is `none`. Ignored when `device_trust` is also given.',
        default: false,
        deprecated: true,
      }),
    ),
    resource_id: t.String({
      format: 'uuid',
      example: 'a9f60587-793c-46ae-8525-597f43ab2fb1',
      description: 'Resource ID',
    }),
  },
  { title: 'PolicyCreateParams', description: 'Policy attributes accepted when creating a Policy' },
)

export const StringListProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.computer_dns_name',
        'defender.defender_id',
        'defender.entra_device_id',
        'defender.os_processor',
        'defender.rbac_group_name',
        'defender.version',
        'defender.vm_cloud_provider',
        'defender.vm_id',
        'defender.vm_resource_id',
        'defender.vm_subscription_id',
        'intune.attestation_boot_revision_list_info',
        'intune.attestation_code_integrity_policy',
        'intune.attestation_health_status_mismatch_info',
        'intune.attestation_identity_key',
        'intune.attestation_operating_system_rev_list_info',
        'intune.attestation_pcr0',
        'intune.attestation_pcr_hash_algorithm',
        'intune.attestation_secure_boot_config_policy_fingerprint',
        'intune.device_category_display_name',
        'intune.device_name',
        'intune.eas_device_id',
        'intune.email_address',
        'intune.enrollment_profile_name',
        'intune.entra_device_id',
        'intune.ethernet_mac_address',
        'intune.iccid',
        'intune.imei',
        'intune.intune_id',
        'intune.managed_device_name',
        'intune.manufacturer',
        'intune.meid',
        'intune.model',
        'intune.notes',
        'intune.operating_system',
        'intune.phone_number',
        'intune.serial_number',
        'intune.subscriber_carrier',
        'intune.udid',
        'intune.user_display_name',
        'intune.user_id',
        'intune.user_principal_name',
        'intune.wifi_mac_address',
        'iru.asset_tag',
        'iru.blueprint_id',
        'iru.blueprint_name',
        'iru.device_name',
        'iru.host_name',
        'iru.iru_id',
        'iru.local_hostname',
        'iru.model',
        'iru.model_identifier',
        'iru.model_name',
        'iru.os_build',
        'iru.os_name',
        'iru.serial_number',
        'iru.supplemental_build_version',
        'iru.user_email',
        'iru.user_id',
        'iru.user_name',
        'santa.hostname',
        'santa.machine_model',
        'santa.os_build',
        'santa.primary_user',
        'santa.santa_id',
        'santa.serial_number',
        'santa.temporary_admin_mode_user',
        'sentinelone.account_name',
        'sentinelone.ad_computer_distinguished_name',
        'sentinelone.ad_last_user_distinguished_name',
        'sentinelone.ad_mail',
        'sentinelone.ad_user_principal_name',
        'sentinelone.computer_name',
        'sentinelone.cpu_id',
        'sentinelone.domain',
        'sentinelone.external_id',
        'sentinelone.group_id',
        'sentinelone.group_ip',
        'sentinelone.group_name',
        'sentinelone.last_logged_in_user_name',
        'sentinelone.machine_sid',
        'sentinelone.model_name',
        'sentinelone.os_name',
        'sentinelone.os_username',
        'sentinelone.sentinelone_account_id',
        'sentinelone.sentinelone_id',
        'sentinelone.serial_number',
        'sentinelone.site_id',
        'sentinelone.site_name',
        'sentinelone.storage_name',
        'sentinelone.storage_type',
        'sentinelone.uuid',
        'sophos.associated_person_id',
        'sophos.associated_person_name',
        'sophos.associated_person_via_login',
        'sophos.cloud_instance_id',
        'sophos.group_id',
        'sophos.group_name',
        'sophos.hostname',
        'sophos.os_name',
        'sophos.serial_number',
        'sophos.sophos_id',
      ],
      {
        description: 'string field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['is_in', 'is_not_in'], { default: undefined }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.Array(t.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
  },
  { additionalProperties: false, title: 'string list provider comparison' },
)

export const SantaDeviceSchema = t.Object(
  {
    account_id: t.String({ format: 'uuid' }),
    configured_client_mode: t.Union([t.String(), t.Null()]),
    first_seen_at: t.Union([t.Date(), t.Null()]),
    hostname: t.Union([t.String(), t.Null()]),
    id: t.String({ format: 'uuid' }),
    inserted_at: t.Union([t.Date(), t.Null()]),
    last_preflight_at: t.Union([t.Date(), t.Null()]),
    last_preflight_ip: t.Union([t.String(), t.Null()]),
    last_seen_client_mode: t.Union([t.String(), t.Null()]),
    last_sync_at: t.Union([t.Date(), t.Null()]),
    machine_model: t.Union([t.String(), t.Null()]),
    os_build: t.Union([t.String(), t.Null()]),
    os_type: t.Union([t.String(), t.Null()]),
    os_version: t.Union([t.String(), t.Null()]),
    posture_provider_id: t.String({ format: 'uuid' }),
    primary_user: t.Union([t.String(), t.Null()]),
    primary_user_groups: t.Union([t.Array(t.String()), t.Null()]),
    rule_sync_at: t.Union([t.Date(), t.Null()]),
    santa_id: t.String(),
    santa_version: t.Union([t.String(), t.Null()]),
    santanetd_version: t.Union([t.String(), t.Null()]),
    serial_number: t.Union([t.String(), t.Null()]),
    sip_status: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    synced_at: t.Date(),
    tags: t.Union([t.Array(t.String()), t.Null()]),
    temporary_admin_mode_ends_at: t.Union([t.Date(), t.Null()]),
    temporary_admin_mode_user: t.Union([t.String(), t.Null()]),
    temporary_monitor_mode_ends_at: t.Union([t.Date(), t.Null()]),
    updated_at: t.Union([t.Date(), t.Null()]),
  },
  { title: 'SantaDevice', description: 'Santa host synced from North Pole Security Workshop' },
)

export const IntunePostureProviderSchema = t.Object(
  {
    account_id: t.String({ format: 'uuid' }),
    disabled_reason: t.Union([t.String(), t.Null()]),
    error_message: t.Union([t.String(), t.Null()]),
    errored_at: t.Union([t.Date(), t.Null()]),
    id: t.String({ format: 'uuid' }),
    inserted_at: t.Date(),
    is_disabled: t.Boolean(),
    is_verified: t.Boolean(),
    name: t.String(),
    synced_at: t.Union([t.Date(), t.Null()]),
    tenant_id: t.String(),
    type: t.Literal('intune'),
    updated_at: t.Date(),
  },
  { title: 'IntunePostureProvider', description: 'Microsoft Intune posture provider' },
)

export const IntunePostureProviderListResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(IntunePostureProviderSchema)),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  { title: 'IntunePostureProviderListResponse' },
)

export const DatetimeScalarProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.first_seen_at',
        'defender.last_seen_at',
        'intune.android_security_patch_level',
        'intune.attestation_issued_at',
        'intune.compliance_grace_period_expiration_at',
        'intune.eas_activated_at',
        'intune.enrolled_at',
        'intune.exchange_last_successful_sync_at',
        'intune.last_sync_at',
        'intune.management_certificate_expires_at',
        'iru.activation_lock_collected_at',
        'iru.filevault_collected_at',
        'iru.filevault_key_rotation_scheduled_at',
        'iru.firewall_collected_at',
        'iru.first_enrolled_at',
        'iru.gatekeeper_collected_at',
        'iru.inventory_collected_at',
        'iru.last_check_in_at',
        'iru.last_enrolled_at',
        'iru.startup_settings_collected_at',
        'santa.first_seen_at',
        'santa.last_preflight_at',
        'santa.last_sync_at',
        'santa.rule_sync_at',
        'santa.temporary_admin_mode_ends_at',
        'santa.temporary_monitor_mode_ends_at',
        'sentinelone.first_full_mode_at',
        'sentinelone.full_disk_scan_updated_at',
        'sentinelone.last_active_at',
        'sentinelone.last_successful_scan_at',
        'sentinelone.operational_state_expires_at',
        'sentinelone.os_start_time',
        'sentinelone.registered_at',
        'sentinelone.remote_profiling_state_expires_at',
        'sentinelone.scan_aborted_at',
        'sentinelone.scan_finished_at',
        'sentinelone.scan_started_at',
        'sophos.last_agent_update_at',
        'sophos.last_os_update_at',
        'sophos.last_seen_at',
      ],
      {
        description: 'datetime field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['before', 'after'], { default: undefined }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.Date(),
  },
  { additionalProperties: false, title: 'datetime scalar provider comparison' },
)

export const SantaPostureProviderSchema = t.Object(
  {
    account_id: t.String({ format: 'uuid' }),
    api_url: t.String({ format: 'uri' }),
    disabled_reason: t.Union([t.String(), t.Null()]),
    error_message: t.Union([t.String(), t.Null()]),
    errored_at: t.Union([t.Date(), t.Null()]),
    id: t.String({ format: 'uuid' }),
    inserted_at: t.Date(),
    is_disabled: t.Boolean(),
    is_verified: t.Boolean(),
    name: t.String(),
    synced_at: t.Union([t.Date(), t.Null()]),
    type: t.Literal('santa'),
    updated_at: t.Date(),
  },
  {
    title: 'SantaPostureProvider',
    description: 'Santa posture provider backed by North Pole Security Workshop',
  },
)

export const VersionScalarProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.agent_version',
        'intune.attestation_boot_app_security_version',
        'intune.attestation_boot_manager_security_version',
        'intune.attestation_boot_manager_version',
        'intune.attestation_code_integrity_check_version',
        'intune.attestation_content_version',
        'intune.attestation_tpm_version',
        'intune.os_version',
        'iru.agent_version',
        'iru.display_os_version',
        'iru.firewall_version',
        'iru.gatekeeper_opaque_version',
        'iru.gatekeeper_version',
        'iru.malware_removal_tool_version',
        'iru.os_version',
        'iru.supplemental_os_version_extra',
        'iru.xprotect_version',
        'santa.os_version',
        'santa.santa_version',
        'santa.santanetd_version',
        'sentinelone.agent_version',
        'sentinelone.os_revision',
        'sentinelone.ranger_version',
      ],
      {
        description: 'version field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['is', 'is_not', 'gt', 'gte', 'lt', 'lte'], { default: undefined }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.String({
      maxLength: 1024,
      description: 'Segment-wise version, or @latest for firezone.last_seen_version only',
    }),
  },
  { additionalProperties: false, title: 'version scalar provider comparison' },
)

export const BooleanScalarProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.enrolled',
        'defender.entra_joined',
        'defender.is_excluded',
        'defender.is_potential_duplication',
        'defender.os_up_to_date',
        'intune.attestation_bit_locker_enabled',
        'intune.attestation_boot_debugging',
        'intune.attestation_code_integrity',
        'intune.attestation_data_execution_policy_enabled',
        'intune.attestation_early_launch_anti_malware_driver_protection',
        'intune.attestation_operating_system_kernel_debugging',
        'intune.attestation_safe_mode',
        'intune.attestation_secure_boot',
        'intune.attestation_supported',
        'intune.attestation_test_signing',
        'intune.attestation_virtual_secure_mode',
        'intune.attestation_windows_pe',
        'intune.config_manager_compliance_policy',
        'intune.config_manager_device_configuration',
        'intune.config_manager_inventory',
        'intune.config_manager_modern_apps',
        'intune.config_manager_resource_access',
        'intune.config_manager_windows_update_for_business',
        'intune.eas_activated',
        'intune.enrolled',
        'intune.entra_registered',
        'intune.is_encrypted',
        'intune.is_supervised',
        'intune.jail_broken',
        'intune.os_up_to_date',
        'intune.require_user_enrollment_approval',
        'iru.activation_lock_allowed_while_supervised',
        'iru.activation_lock_bypass_code_failed',
        'iru.activation_lock_supported',
        'iru.agent_installed',
        'iru.any_signed_os',
        'iru.apple_silicon',
        'iru.bootstrap_token_auth',
        'iru.bootstrap_token_escrowed',
        'iru.data_roaming',
        'iru.device_activation_lock_enabled',
        'iru.enrolled',
        'iru.filevault_enabled',
        'iru.filevault_key_escrowed',
        'iru.filevault_regeneration_needed',
        'iru.firewall_allow_signed_applications',
        'iru.firewall_block_all_incoming',
        'iru.firewall_enabled',
        'iru.firewall_logging',
        'iru.firewall_stealth_mode',
        'iru.firewall_unloading',
        'iru.gatekeeper_enabled',
        'iru.gatekeeper_trusted_developers',
        'iru.hotspot',
        'iru.is_missing',
        'iru.is_removed',
        'iru.kext_requires_bootstrap_token',
        'iru.mdm_enabled',
        'iru.mdm_manages_kext',
        'iru.os_up_to_date',
        'iru.shared_ipad',
        'iru.sip_enabled',
        'iru.software_update_requires_bootstrap_token',
        'iru.ssv_enabled',
        'iru.user_activation_lock_enabled',
        'iru.user_is_archived',
        'iru.user_manages_kext',
        'santa.enrolled',
        'santa.os_up_to_date',
        'sentinelone.allow_remote_shell',
        'sentinelone.encrypted_applications',
        'sentinelone.enrolled',
        'sentinelone.firewall_enabled',
        'sentinelone.has_containerized_workload',
        'sentinelone.in_remote_shell_session',
        'sentinelone.infected',
        'sentinelone.is_active',
        'sentinelone.is_ad_connector',
        'sentinelone.is_decommissioned',
        'sentinelone.is_hyper_automate',
        'sentinelone.is_pending_uninstall',
        'sentinelone.is_uninstalled',
        'sentinelone.is_up_to_date',
        'sentinelone.location_enabled',
        'sentinelone.network_quarantine_enabled',
        'sentinelone.os_up_to_date',
        'sentinelone.proxy_console',
        'sentinelone.proxy_deep_visibility',
        'sentinelone.proxy_pac_file_usage',
        'sentinelone.threat_reboot_required',
        'sophos.cloned',
        'sophos.enrolled',
        'sophos.isolation_admin_isolated',
        'sophos.isolation_self_isolated',
        'sophos.online',
        'sophos.os_is_server',
        'sophos.os_up_to_date',
        'sophos.tamper_protection_enabled',
        'sophos.tamper_protection_supported',
      ],
      {
        description: 'boolean field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.Literal('is'),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.Boolean(),
  },
  { additionalProperties: false, title: 'boolean scalar provider comparison' },
)

export const StringArrayScalarProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.machine_tags',
        'iru.tags',
        'santa.primary_user_groups',
        'santa.tags',
        'sentinelone.active_protection',
        'sentinelone.ad_computer_member_of',
        'sentinelone.ad_last_user_member_of',
        'sentinelone.missing_permissions',
        'sentinelone.user_actions_needed',
        'sophos.ipv4_addresses',
        'sophos.ipv6_addresses',
        'sophos.mac_addresses',
      ],
      {
        description: 'string_array field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['contains', 'does_not_contain'], { default: undefined }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.String({ maxLength: 1024 }),
  },
  { additionalProperties: false, title: 'string_array scalar provider comparison' },
)

export const OktaAuthProviderSchema = t.Object(
  {
    account_id: t.String({
      format: 'uuid',
      example: '5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f',
      description: 'Account ID',
    }),
    client_id: t.String({ example: '0oa1b2c3d4e5EXAMPLE', description: 'Client ID' }),
    client_session_lifetime_secs: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 604800,
        description: 'Client session lifetime in seconds. Null when the account default applies.',
      }),
      t.Null(),
    ]),
    context: t.UnionEnum(['clients_and_portal', 'clients_only', 'portal_only'], {
      example: 'clients_and_portal',
      description: 'Context',
      default: undefined,
    }),
    id: t.String({
      format: 'uuid',
      example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Provider ID',
    }),
    inserted_at: t.Date({ example: '2025-01-01T00:00:00Z', description: 'Creation timestamp' }),
    is_default: t.Boolean({ example: false, description: 'Whether provider is default' }),
    is_disabled: t.Boolean({ example: false, description: 'Whether provider is disabled' }),
    issuer: t.String({ example: 'https://example.okta.com', description: 'Issuer' }),
    name: t.String({ example: 'Okta', description: 'Provider name' }),
    okta_domain: t.String({ example: 'example.okta.com', description: 'Okta domain' }),
    portal_session_lifetime_secs: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 28800,
        description: 'Portal session lifetime in seconds. Null when the account default applies.',
      }),
      t.Null(),
    ]),
    updated_at: t.Date({ example: '2025-01-15T10:30:00Z', description: 'Update timestamp' }),
  },
  { title: 'OktaAuthProvider', description: 'Okta Auth Provider' },
)

export const GatewaySchema = t.Object(
  {
    gateway_token_id: t.Union([
      t.String({
        format: 'uuid',
        example: '0642e09d-b3a2-47e4-9cd1-c2195faeeb67',
        description:
          'ID of the token this Gateway last connected with. Null until the Gateway connects for the first time.',
      }),
      t.Null(),
    ]),
    id: t.String({
      format: 'uuid',
      example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Gateway ID',
    }),
    ipv4: t.String({
      example: '100.64.0.1',
      description: 'Tunnel IPv4 address (see last_seen_remote_ip for the public IP)',
    }),
    ipv6: t.String({
      example: 'fd00:2021:1111::1',
      description: 'Tunnel IPv6 address (see last_seen_remote_ip for the public IP)',
    }),
    last_seen_at: t.Union([
      t.Date({
        example: '2025-01-01T00:00:00Z',
        description: 'Timestamp of the latest connection',
      }),
      t.Null(),
    ]),
    last_seen_remote_ip: t.Union([
      t.String({ example: '198.51.100.10', description: 'Remote IP from the latest session' }),
      t.Null(),
    ]),
    last_seen_remote_ip_location_city: t.Union([
      t.String({ example: 'San Francisco', description: 'Remote IP city from the latest session' }),
      t.Null(),
    ]),
    last_seen_remote_ip_location_lat: t.Union([
      t.Number({ example: 37.7749, description: 'Remote IP latitude from the latest session' }),
      t.Null(),
    ]),
    last_seen_remote_ip_location_lon: t.Union([
      t.Number({ example: -122.4194, description: 'Remote IP longitude from the latest session' }),
      t.Null(),
    ]),
    last_seen_remote_ip_location_region: t.Union([
      t.String({ example: 'US-CA', description: 'Remote IP region from the latest session' }),
      t.Null(),
    ]),
    last_seen_user_agent: t.Union([
      t.String({
        example: 'Linux/6.1.0 connlib/1.5.0',
        description: 'User agent from the latest session',
      }),
      t.Null(),
    ]),
    last_seen_version: t.Union([
      t.String({ example: '1.5.0', description: 'Gateway version from the latest session' }),
      t.Null(),
    ]),
    name: t.String({ example: 'vpc-us-east', description: 'Gateway Name' }),
    online: t.Boolean({ example: true, description: 'Online status of Gateway' }),
    public_key: t.Union([
      t.String({
        example: 'WdKAyoA45xJllRUYnFhI5+Y4EjSTs50MzYYHfrIhVAc=',
        description: 'WireGuard public key from the latest session',
      }),
      t.Null(),
    ]),
    rotated_at: t.Union([
      t.Date({
        description:
          'When the token identified by `gateway_token_id` was rotated out. Null in the normal case. When set, a replacement token has been minted and this one stays valid only until the Gateway connects with the replacement or 4 hours elapse from this timestamp, whichever comes first - so a non-null value means a rotation is pending and the Gateway has not picked it up yet.',
      }),
      t.Null(),
    ]),
  },
  { title: 'Gateway', description: 'Gateway' },
)

export const GatewayResponseSchema = t.Object(
  { data: t.Optional(GatewaySchema) },
  { title: 'GatewayResponse', description: 'Response schema for single Gateway' },
)

export const DeviceMembershipCriteriaSchema = t.Union(
  [
    t.Object(
      {
        device: t.Object(
          {
            field: t.Literal('id'),
            op: t.Literal('in'),
            value: t.Array(t.String({ format: 'uuid' }), { description: 'Client IDs' }),
          },
          { additionalProperties: false },
        ),
      },
      {
        additionalProperties: false,
        example: {
          device: {
            field: 'id',
            op: 'in',
            value: ['7cb89288-1fb3-433e-a522-2d087e45988d', 'cc9f561a-444d-4083-ab38-0abc6cf2314c'],
          },
        },
        title: 'DeviceMembershipListedDevices',
        description: 'Exactly the Clients named',
      },
    ),
    t.Object(
      {
        device: t.Object(
          {
            field: t.Literal('actor_id'),
            op: t.Literal('eq'),
            value: t.Object({ subject: t.Literal('actor_id') }, { additionalProperties: false }),
          },
          { additionalProperties: false },
        ),
      },
      {
        additionalProperties: false,
        example: { device: { field: 'actor_id', op: 'eq', value: { subject: 'actor_id' } } },
        title: 'DeviceMembershipOwnDevices',
        description: 'The Clients of the Actor asking for access',
      },
    ),
    t.Object(
      {
        device: t.Object(
          {
            field: t.Literal('account_id'),
            op: t.Literal('eq'),
            value: t.Object({ subject: t.Literal('account_id') }, { additionalProperties: false }),
          },
          { additionalProperties: false },
        ),
      },
      {
        additionalProperties: false,
        example: { device: { field: 'account_id', op: 'eq', value: { subject: 'account_id' } } },
        title: 'DeviceMembershipAllDevices',
        description: 'Every Client in the Account',
      },
    ),
    t.Object(
      {
        actor_group: t.Object(
          {
            field: t.Literal('id'),
            op: t.Literal('eq'),
            value: t.String({ format: 'uuid', description: 'Group ID' }),
          },
          { additionalProperties: false },
        ),
      },
      {
        additionalProperties: false,
        example: {
          actor_group: { field: 'id', op: 'eq', value: 'b3a1c6e2-5f4d-4e7a-9c8b-1d2e3f4a5b6c' },
        },
        title: 'DeviceMembershipActorGroup',
        description: 'The Clients of every Actor in one Group',
      },
    ),
  ],
  {
    example: { device: { field: 'actor_id', op: 'eq', value: { subject: 'actor_id' } } },
    title: 'DeviceMembershipCriteria',
    description:
      'Who a `device_pool` Resource holds. Required for a device pool, absent for every\nother Resource type.\n\nThe object has exactly one key, naming where the field lives: `device` is the\nClient row itself, and `actor_group` is a group the Client\'s owner belongs to.\nThe value is one rule comparing a field against either a literal or an attribute\nof the Actor asking for access. More sources can be added later without changing\nthe rules already stored.\n\nThe four rules the API accepts, and who each one holds:\n\n    {"device": {"field": "id", "op": "in", "value": ["<client id>", ...]}}\n    {"device": {"field": "actor_id", "op": "eq", "value": {"subject": "actor_id"}}}\n    {"device": {"field": "account_id", "op": "eq", "value": {"subject": "account_id"}}}\n    {"actor_group": {"field": "id", "op": "eq", "value": "<group id>"}}\n\nIn order: exactly the Clients named, the asking Actor\'s own Clients, every Client\nin the Account, and the Clients of every Actor in one Group.\n\nEditing the list of Clients the first rule names drops the connections to the\nClients removed and leaves every other connection through the pool alone.\n\nEvery other change to this field is a breaking update, because any Client can move\nin or out of the pool: every active connection through the pool is dropped, and\nClients reconnect to the members they may still reach.\n\nClients older than the device-pool protocol only understand a pool that names its\nmembers, so they are sent the first rule and never the other three.\n',
  },
)

export const ResourceFilterSchema = t.Object(
  {
    ports: t.Optional(
      t.Array(t.String(), {
        example: ['80', '443', '8000 - 9000'],
        description:
          'Port numbers or ranges (e.g. `80` or `8000 - 9000`) the filter allows. Not applicable to `icmp`.',
      }),
    ),
    protocol: t.UnionEnum(['tcp', 'udp', 'icmp'], {
      example: 'tcp',
      description: 'Transport protocol the filter applies to',
      default: undefined,
    }),
  },
  {
    title: 'ResourceFilter',
    description: 'Traffic filter restricting the protocols and ports the Resource exposes',
  },
)

export const ResourceCreateRequestSchema = t.Object(
  {
    resource: t.Object({
      address: t.Optional(
        t.Union([
          t.String({
            example: '10.0.0.10',
            description:
              'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
          }),
          t.Null(),
        ]),
      ),
      address_description: t.Optional(
        t.Union([
          t.String({ example: 'Production Database', description: 'Resource address description' }),
          t.Null(),
        ]),
      ),
      device_membership_criteria: t.Optional(DeviceMembershipCriteriaSchema),
      filters: t.Optional(
        t.Array(ResourceFilterSchema, {
          example: [{ ports: ['5432'], protocol: 'tcp' }],
          description: 'Traffic filters restricting the protocols and ports the Resource exposes',
        }),
      ),
      ip_stack: t.Optional(
        t.Union([
          t.UnionEnum(['ipv4_only', 'ipv6_only', 'dual'], {
            description: 'IP stack type. Only supported for DNS resources.',
            default: undefined,
          }),
          t.Null(),
        ]),
      ),
      name: t.String({ example: 'Prod DB', description: 'Resource name' }),
      site_id: t.Optional(
        t.Union([
          t.String({
            format: 'uuid',
            example: '0642e09d-b3a2-47e4-9cd1-c2195faeeb67',
            title: 'SiteID',
            description:
              'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
          }),
          t.Null(),
        ]),
      ),
      type: t.UnionEnum(['cidr', 'ip', 'dns', 'internet', 'device_pool'], {
        example: 'ip',
        description:
          'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
        default: undefined,
      }),
    }),
  },
  {
    title: 'ResourceCreateRequest',
    description:
      'POST body for creating a Resource. `site_id` is required for every type except `device_pool`, which needs `device_membership_criteria` instead.',
  },
)

export const ClientTokenWithSecretSchema = t.Object(
  {
    actor_id: t.String({
      format: 'uuid',
      example: '43a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Actor ID',
    }),
    expires_at: t.Date({ example: '2025-01-15T12:34:56.789Z', description: 'Expiration' }),
    id: t.String({
      format: 'uuid',
      example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Client Token ID',
    }),
    inserted_at: t.Date({ example: '2025-01-15T12:34:56.789Z', description: 'Creation timestamp' }),
    token: t.String({ example: 'secret-token-here', description: 'Encoded token secret' }),
    updated_at: t.Date({ example: '2025-01-15T12:34:56.789Z', description: 'Update timestamp' }),
  },
  {
    title: 'ClientTokenWithSecret',
    description:
      'Client Token as returned when it is created, including the encoded secret. The secret is shown once and cannot be retrieved later.',
  },
)

export const ClientTokenCreateResponseSchema = t.Object(
  { data: t.Optional(ClientTokenWithSecretSchema) },
  { title: 'ClientTokenCreateResponse', description: 'Response schema for a new Client Token' },
)

export const PostureFieldSchema = t.Object(
  {
    field: t.String({
      example: 'intune.compliance_state',
      description: "Value for a leaf's `field`, as `<provider>.<attribute>`",
    }),
    operators: t.Array(
      t.UnionEnum(
        [
          'is',
          'is_not',
          'is_in',
          'is_not_in',
          'contains',
          'does_not_contain',
          'starts_with',
          'ends_with',
          'matches',
          'does_not_match',
          'eq',
          'ne',
          'gt',
          'gte',
          'lt',
          'lte',
          'before',
          'after',
          'within_last',
          'not_within_last',
          'is_in_cidr',
          'is_not_in_cidr',
          'contains_any_of',
          'contains_all_of',
          'is_empty',
          'is_not_empty',
          'exists',
          'does_not_exist',
        ],
        { default: undefined },
      ),
      {
        example: ['is', 'is_not', 'exists', 'does_not_exist'],
        description: "Values for a leaf's `op` that this field accepts",
      },
    ),
    platforms: t.Array(
      t.UnionEnum(['windows', 'macos', 'linux', 'ios', 'android'], { default: undefined }),
      {
        example: ['windows', 'macos', 'ios', 'android'],
        description:
          "Platforms the field applies to. A leaf on this field is skipped when the device's provider records place it on any other platform.",
      },
    ),
    provider: t.UnionEnum(
      ['firezone', 'intune', 'iru', 'defender', 'santa', 'sentinelone', 'sophos'],
      { example: 'intune', description: 'Provider the field comes from', default: undefined },
    ),
    rows_supported: t.Boolean({
      example: true,
      description:
        'Whether a leaf on this field accepts `rows`. False for `firezone` fields, which describe exactly one connecting device.',
    }),
    type: t.UnionEnum(
      [
        'string',
        'enum_string',
        'boolean',
        'integer',
        'float',
        'version',
        'datetime',
        'ip',
        'ipv4',
        'ipv6',
        'string_array',
        'json',
      ],
      {
        example: 'enum_string',
        description: 'Type of the field, which decides the operators and the value',
        default: undefined,
      },
    ),
  },
  { title: 'PostureField', description: "A field a Policy's `postures` expression can test" },
)

export const DefenderPostureProviderSchema = t.Object(
  {
    account_id: t.String({ format: 'uuid' }),
    disabled_reason: t.Union([t.String(), t.Null()]),
    error_message: t.Union([t.String(), t.Null()]),
    errored_at: t.Union([t.Date(), t.Null()]),
    id: t.String({ format: 'uuid' }),
    inserted_at: t.Date(),
    is_disabled: t.Boolean(),
    is_verified: t.Boolean(),
    name: t.String(),
    synced_at: t.Union([t.Date(), t.Null()]),
    tenant_id: t.String(),
    type: t.Literal('defender'),
    updated_at: t.Date(),
  },
  {
    title: 'DefenderPostureProvider',
    description: 'Microsoft Defender for Endpoint posture provider',
  },
)

export const GatewayCreateSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        example: 'vpc-us-east',
        description: 'Gateway Name. Randomly generated when omitted.',
      }),
    ),
  },
  { title: 'GatewayCreate', description: 'Create schema for a single Gateway' },
)

export const GatewayCreateRequestSchema = t.Object(
  {
    gateway: t.Optional(GatewayCreateSchema),
    issue_token: t.Optional(
      t.Boolean({
        description:
          "Whether to mint the Gateway's token and return it in the response. Requires the `gateway_tokens:write` scope when true.\n",
        default: true,
      }),
    ),
  },
  { title: 'GatewayCreateRequest', description: 'Request body for provisioning a Gateway' },
)

export const ClientTokenSchema = t.Object(
  {
    actor_id: t.String({
      format: 'uuid',
      example: '43a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Actor ID',
    }),
    expires_at: t.Date({ example: '2025-01-15T12:34:56.789Z', description: 'Expiration' }),
    id: t.String({
      format: 'uuid',
      example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Client Token ID',
    }),
    inserted_at: t.Date({ example: '2025-01-15T12:34:56.789Z', description: 'Creation timestamp' }),
    updated_at: t.Date({ example: '2025-01-15T12:34:56.789Z', description: 'Update timestamp' }),
  },
  { title: 'ClientToken', description: 'Client Token metadata' },
)

export const EntraAuthProviderSchema = t.Object(
  {
    account_id: t.String({
      format: 'uuid',
      example: '5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f',
      description: 'Account ID',
    }),
    client_session_lifetime_secs: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 604800,
        description: 'Client session lifetime in seconds. Null when the account default applies.',
      }),
      t.Null(),
    ]),
    context: t.UnionEnum(['clients_and_portal', 'clients_only', 'portal_only'], {
      example: 'clients_and_portal',
      description: 'Context',
      default: undefined,
    }),
    email_claim: t.UnionEnum(['email', 'upn', 'preferred_username'], {
      example: 'upn',
      description: 'OIDC claim to use as email',
      default: undefined,
    }),
    id: t.String({
      format: 'uuid',
      example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Provider ID',
    }),
    inserted_at: t.Date({ example: '2025-01-01T00:00:00Z', description: 'Creation timestamp' }),
    is_default: t.Boolean({ example: false, description: 'Whether provider is default' }),
    is_disabled: t.Boolean({ example: false, description: 'Whether provider is disabled' }),
    name: t.String({ example: 'Entra', description: 'Provider name' }),
    portal_session_lifetime_secs: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 28800,
        description: 'Portal session lifetime in seconds. Null when the account default applies.',
      }),
      t.Null(),
    ]),
    sign_in_tenant_id: t.Readonly(
      t.Union([
        t.String({
          format: 'uuid',
          example: '12345678-1234-1234-1234-123456789012',
          description:
            'Verified tenant ID whose sign-in endpoint users authenticate through, so that B2B guest users of that tenant can sign in. Null when users authenticate through their home tenant.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    tenant_ids: t.Readonly(
      t.Array(t.String({ format: 'uuid' }), {
        minItems: 1,
        uniqueItems: true,
        example: ['12345678-1234-1234-1234-123456789012'],
        description: 'Verified Entra tenant IDs allowed to authenticate through this provider',
        readOnly: true,
      }),
    ),
    updated_at: t.Date({ example: '2025-01-15T10:30:00Z', description: 'Update timestamp' }),
  },
  { title: 'EntraAuthProvider', description: 'Entra Auth Provider' },
)

export const StringArrayListProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.machine_tags',
        'iru.tags',
        'santa.primary_user_groups',
        'santa.tags',
        'sentinelone.active_protection',
        'sentinelone.ad_computer_member_of',
        'sentinelone.ad_last_user_member_of',
        'sentinelone.missing_permissions',
        'sentinelone.user_actions_needed',
        'sophos.ipv4_addresses',
        'sophos.ipv6_addresses',
        'sophos.mac_addresses',
      ],
      {
        description: 'string_array field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['contains_any_of', 'contains_all_of'], { default: undefined }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.Array(t.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
  },
  { additionalProperties: false, title: 'string_array list provider comparison' },
)

export const StringNoValueProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.computer_dns_name',
        'defender.defender_id',
        'defender.entra_device_id',
        'defender.os_processor',
        'defender.rbac_group_name',
        'defender.version',
        'defender.vm_cloud_provider',
        'defender.vm_id',
        'defender.vm_resource_id',
        'defender.vm_subscription_id',
        'intune.attestation_boot_revision_list_info',
        'intune.attestation_code_integrity_policy',
        'intune.attestation_health_status_mismatch_info',
        'intune.attestation_identity_key',
        'intune.attestation_operating_system_rev_list_info',
        'intune.attestation_pcr0',
        'intune.attestation_pcr_hash_algorithm',
        'intune.attestation_secure_boot_config_policy_fingerprint',
        'intune.device_category_display_name',
        'intune.device_name',
        'intune.eas_device_id',
        'intune.email_address',
        'intune.enrollment_profile_name',
        'intune.entra_device_id',
        'intune.ethernet_mac_address',
        'intune.iccid',
        'intune.imei',
        'intune.intune_id',
        'intune.managed_device_name',
        'intune.manufacturer',
        'intune.meid',
        'intune.model',
        'intune.notes',
        'intune.operating_system',
        'intune.phone_number',
        'intune.serial_number',
        'intune.subscriber_carrier',
        'intune.udid',
        'intune.user_display_name',
        'intune.user_id',
        'intune.user_principal_name',
        'intune.wifi_mac_address',
        'iru.asset_tag',
        'iru.blueprint_id',
        'iru.blueprint_name',
        'iru.device_name',
        'iru.host_name',
        'iru.iru_id',
        'iru.local_hostname',
        'iru.model',
        'iru.model_identifier',
        'iru.model_name',
        'iru.os_build',
        'iru.os_name',
        'iru.serial_number',
        'iru.supplemental_build_version',
        'iru.user_email',
        'iru.user_id',
        'iru.user_name',
        'santa.hostname',
        'santa.machine_model',
        'santa.os_build',
        'santa.primary_user',
        'santa.santa_id',
        'santa.serial_number',
        'santa.temporary_admin_mode_user',
        'sentinelone.account_name',
        'sentinelone.ad_computer_distinguished_name',
        'sentinelone.ad_last_user_distinguished_name',
        'sentinelone.ad_mail',
        'sentinelone.ad_user_principal_name',
        'sentinelone.computer_name',
        'sentinelone.cpu_id',
        'sentinelone.domain',
        'sentinelone.external_id',
        'sentinelone.group_id',
        'sentinelone.group_ip',
        'sentinelone.group_name',
        'sentinelone.last_logged_in_user_name',
        'sentinelone.machine_sid',
        'sentinelone.model_name',
        'sentinelone.os_name',
        'sentinelone.os_username',
        'sentinelone.sentinelone_account_id',
        'sentinelone.sentinelone_id',
        'sentinelone.serial_number',
        'sentinelone.site_id',
        'sentinelone.site_name',
        'sentinelone.storage_name',
        'sentinelone.storage_type',
        'sentinelone.uuid',
        'sophos.associated_person_id',
        'sophos.associated_person_name',
        'sophos.associated_person_via_login',
        'sophos.cloud_instance_id',
        'sophos.group_id',
        'sophos.group_name',
        'sophos.hostname',
        'sophos.os_name',
        'sophos.serial_number',
        'sophos.sophos_id',
      ],
      {
        description: 'string field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.Optional(
      t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
    ),
  },
  { additionalProperties: false, title: 'string no_value provider comparison' },
)

export const EntraAuthProviderResponseSchema = t.Object(
  { data: t.Optional(EntraAuthProviderSchema) },
  {
    title: 'EntraAuthProviderResponse',
    description: 'Response schema for single Entra Auth Provider',
  },
)

export const ClientTokenCreateSchema = t.Object(
  { expires_at: t.Date({ example: '2025-01-15T12:34:56.789Z', description: 'Expiration' }) },
  { title: 'ClientTokenCreate', description: 'Client Token attributes' },
)

export const ClientTokenRequestSchema = t.Object(
  { client_token: ClientTokenCreateSchema },
  { title: 'ClientTokenRequest', description: 'POST body for creating a Client Token' },
)

export const DatetimeNoValueDeviceComparisonSchema = t.Object(
  {
    field: t.Literal('firezone.last_attested_at', {
      description: 'datetime field; see PolicyPostureNode for platform applicability',
    }),
    op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
    value: t.Optional(
      t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
    ),
  },
  { additionalProperties: false, title: 'datetime no_value device comparison' },
)

export const ExternalIdentitySchema = t.Object(
  {
    account_id: t.String({
      format: 'uuid',
      example: '5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f',
      description: 'Account ID',
    }),
    actor_id: t.String({
      format: 'uuid',
      example: 'cdfa97e6-cca1-41db-8fc7-864daedb46df',
      description: 'Actor ID',
    }),
    directory_id: t.Union([
      t.String({
        format: 'uuid',
        example: '9f8e7d6c-5b4a-3c2b-1a0e-9f8e7d6c5b4a',
        description: 'Directory UUID reference',
      }),
      t.Null(),
    ]),
    email: t.String({
      example: 'john.doe@example.com',
      description: 'Email address, falling back to the IdP identifier when unset',
    }),
    family_name: t.Union([t.String({ example: 'Doe', description: 'Family name' }), t.Null()]),
    firezone_avatar_url: t.Union([
      t.String({
        example: 'https://avatars.firezone.dev/u/2551705710219359.png',
        description: 'Firezone-hosted avatar URL',
      }),
      t.Null(),
    ]),
    given_name: t.Union([t.String({ example: 'John', description: 'Given name' }), t.Null()]),
    id: t.String({
      format: 'uuid',
      example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'External Identity ID',
    }),
    idp_id: t.String({
      example: '2551705710219359',
      description: 'IDP-specific identifier for this identity',
    }),
    inserted_at: t.Date({ example: '2025-01-01T00:00:00Z', description: 'Creation timestamp' }),
    issuer: t.String({
      example: 'https://accounts.google.com',
      description:
        "Identity issuer URL (e.g., 'https://accounts.google.com', 'https://company.okta.com')",
    }),
    middle_name: t.Union([t.String({ description: 'Middle name' }), t.Null()]),
    name: t.Union([t.String({ example: 'John Doe', description: 'Full name' }), t.Null()]),
    nickname: t.Union([t.String({ description: 'Nickname' }), t.Null()]),
    picture: t.Union([
      t.String({
        example: 'https://example.com/avatar.jpg',
        description:
          'Profile picture URL, from the identity provider at sign-in or else from directory sync',
      }),
      t.Null(),
    ]),
    preferred_username: t.Union([
      t.String({ example: 'jdoe', description: 'Preferred username' }),
      t.Null(),
    ]),
    profile: t.Union([t.String({ description: 'Profile URL' }), t.Null()]),
    synced_at: t.Union([
      t.Date({ example: '2025-01-15T10:30:00Z', description: 'Last sync timestamp' }),
      t.Null(),
    ]),
  },
  { title: 'ExternalIdentity', description: 'External Identity' },
)

export const IntuneDeviceResponseSchema = t.Object(
  { data: t.Optional(IntuneDeviceSchema) },
  { title: 'IntuneDeviceResponse' },
)

export const ClientPutSchema = t.Object(
  {
    name: t.String({ example: "John's Macbook Air", description: 'Client Name' }),
    slug: t.Optional(
      t.String({
        example: 'johns-macbook-air',
        description:
          'DNS label the Client is reached at under `firezone.network`, unique within the Account. One to 63 lowercase letters, digits or hyphens, starting and ending with a letter or digit. Left as it is when omitted.',
      }),
    ),
  },
  { title: 'ClientPut', description: 'Put schema for updating a single Client' },
)

export const ClientPutRequestSchema = t.Object(
  { client: ClientPutSchema },
  { title: 'ClientPutRequest', description: 'PUT body for updating a Client' },
)

export const OktaDirectorySchema = t.Object(
  {
    account_id: t.String({
      format: 'uuid',
      example: '5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f',
      description: 'Account ID',
    }),
    client_id: t.String({ example: '0oa1b2c3d4e5EXAMPLE', description: 'Client ID' }),
    disabled_reason: t.Union([t.String({ description: 'Reason for disabling' }), t.Null()]),
    error_message: t.Union([t.String({ description: 'Last error message' }), t.Null()]),
    errored_at: t.Union([t.Date({ description: 'Last error timestamp' }), t.Null()]),
    id: t.String({
      format: 'uuid',
      example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Directory ID',
    }),
    inserted_at: t.Date({ example: '2025-01-01T00:00:00Z', description: 'Creation timestamp' }),
    is_disabled: t.Boolean({ example: false, description: 'Whether directory is disabled' }),
    kid: t.String({ example: 'kid-2f8a1c9e', description: 'Key ID' }),
    name: t.String({ example: 'Okta', description: 'Directory name' }),
    okta_domain: t.String({ example: 'example.okta.com', description: 'Okta domain' }),
    synced_at: t.Union([
      t.Date({ example: '2025-01-15T10:30:00Z', description: 'Last sync timestamp' }),
      t.Null(),
    ]),
    updated_at: t.Date({ example: '2025-01-15T10:30:00Z', description: 'Update timestamp' }),
  },
  { title: 'OktaDirectory', description: 'Okta Directory' },
)

export const OktaDirectoryResponseSchema = t.Object(
  { data: t.Optional(OktaDirectorySchema) },
  { title: 'OktaDirectoryResponse', description: 'Response schema for single Okta Directory' },
)

export const GatewaySessionSubjectSchema = t.Object(
  {
    gateway_id: t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier of the Gateway the session was established from.',
      }),
      t.Null(),
    ]),
    ip: t.Union([t.String({ description: 'IP address the session came from.' }), t.Null()]),
    ip_city: t.Union([t.String({ description: 'Geo-located city for `ip`, if known.' }), t.Null()]),
    ip_lat: t.Union([
      t.Number({ description: 'Geo-located latitude for `ip`, if known.' }),
      t.Null(),
    ]),
    ip_lon: t.Union([
      t.Number({ description: 'Geo-located longitude for `ip`, if known.' }),
      t.Null(),
    ]),
    ip_region: t.Union([
      t.String({ description: 'Geo-located region for `ip`, if known.' }),
      t.Null(),
    ]),
    token_id: t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier of the Gateway token the session was established with.',
      }),
      t.Null(),
    ]),
    user_agent: t.Union([
      t.String({ description: 'User agent reported by the Gateway.' }),
      t.Null(),
    ]),
  },
  {
    title: 'GatewaySessionSubject',
    description:
      'Subject of a session created by a Gateway (`context: "gateway"`).\n\nA Gateway authenticates with a token rather than as an actor, so no actor\nfields are recorded.\n',
  },
)

export const GatewayTokenSchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Gateway Token ID',
    }),
    token: t.String({ example: 'secret-token-here', description: 'Gateway Token' }),
  },
  { title: 'GatewayToken', description: 'Gateway Token' },
)

export const GatewayTokenResponseSchema = t.Object(
  { data: t.Optional(GatewayTokenSchema) },
  { title: 'GatewayTokenResponse', description: 'Response schema for a new Gateway Token' },
)

export const GatewayUpdateSchema = t.Object(
  { name: t.String({ example: 'vpc-us-east', description: 'Gateway Name' }) },
  { title: 'GatewayUpdate', description: 'Update schema for a single Gateway' },
)

export const GatewayUpdateRequestSchema = t.Object(
  { gateway: GatewayUpdateSchema },
  { title: 'GatewayUpdateRequest', description: 'Request body for updating a Gateway' },
)

export const SophosPostureProviderSchema = t.Object(
  {
    account_id: t.String({ format: 'uuid' }),
    client_id: t.String(),
    data_region_url: t.String({ format: 'uri' }),
    disabled_reason: t.Union([t.String(), t.Null()]),
    error_message: t.Union([t.String(), t.Null()]),
    errored_at: t.Union([t.Date(), t.Null()]),
    id: t.String({ format: 'uuid' }),
    inserted_at: t.Date(),
    is_disabled: t.Boolean(),
    is_verified: t.Boolean(),
    name: t.String(),
    synced_at: t.Union([t.Date(), t.Null()]),
    tenant_id: t.String(),
    type: t.Literal('sophos'),
    updated_at: t.Date(),
  },
  { title: 'SophosPostureProvider', description: 'Sophos XDR posture provider' },
)

export const GroupCreateRequestSchema = t.Object(
  { group: t.Object({ name: t.String({ example: 'Engineering', description: 'Group Name' }) }) },
  { title: 'GroupCreateRequest', description: 'POST body for creating a Group' },
)

export const SubjectSchema = t.Union([
  t.Object(
    {
      actor_email: t.Optional(
        t.Union([
          t.String({
            example: 'admin@example.com',
            description: 'Email address of the actor, if any.',
          }),
          t.Null(),
        ]),
      ),
      actor_id: t.Optional(
        t.String({
          format: 'uuid',
          example: '84e7f82f-831a-4a9d-8f17-c66c2bb6e205',
          description: 'Identifier of the actor that initiated the action.',
        }),
      ),
      actor_name: t.Optional(
        t.String({ example: 'Admin User', description: 'Display name of the actor.' }),
      ),
      actor_type: t.Optional(
        t.UnionEnum(['account_user', 'account_admin_user', 'service_account', 'api_client'], {
          example: 'account_admin_user',
          description: 'Type of the actor.',
          default: undefined,
        }),
      ),
      attested_at: t.Optional(
        t.Date({
          description:
            'When the device last attested, snapshotted for this subject. Does not imply the current connection attested. Omitted when absent.',
        }),
      ),
      attested_cert_fingerprint: t.Optional(
        t.String({
          description:
            "Certificate fingerprint from the device's last attestation. Omitted when absent.",
        }),
      ),
      attested_cert_issuer: t.Optional(
        t.String({
          format: 'byte',
          description:
            "Base64-encoded DER X.509 issuer Name from the device's last attestation. Omitted when absent.",
        }),
      ),
      attested_cert_serial: t.Optional(
        t.String({
          description:
            "Certificate serial from the device's last attestation. Omitted when absent.",
        }),
      ),
      attested_device_serial: t.Optional(
        t.String({
          description: "Device serial from the device's last attestation. Omitted when absent.",
        }),
      ),
      attested_device_uuid: t.Optional(
        t.String({
          description: "Device UUID from the device's last attestation. Omitted when absent.",
        }),
      ),
      attested_mdm_device_id: t.Optional(
        t.String({
          description: "MDM device ID from the device's last attestation. Omitted when absent.",
        }),
      ),
      auth_provider_id: t.Optional(
        t.Union([
          t.String({
            format: 'uuid',
            example: '98776234-1234-5678-9012-345678901234',
            description: 'Identifier of the authentication provider that authenticated the actor.',
          }),
          t.Null(),
        ]),
      ),
      ip: t.Optional(
        t.Union([
          t.String({ example: '1.2.3.4', description: 'IP address the action originated from.' }),
          t.Null(),
        ]),
      ),
      ip_city: t.Optional(
        t.Union([
          t.String({
            example: 'San Francisco',
            description: 'Geo-located city for `ip`, if known.',
          }),
          t.Null(),
        ]),
      ),
      ip_lat: t.Optional(
        t.Union([
          t.Number({ example: 37.7749, description: 'Geo-located latitude for `ip`, if known.' }),
          t.Null(),
        ]),
      ),
      ip_lon: t.Optional(
        t.Union([
          t.Number({
            example: -122.4194,
            description: 'Geo-located longitude for `ip`, if known.',
          }),
          t.Null(),
        ]),
      ),
      ip_region: t.Optional(
        t.Union([
          t.String({
            example: 'California',
            description: 'Geo-located region for `ip`, if known.',
          }),
          t.Null(),
        ]),
      ),
      user_agent: t.Optional(
        t.Union([
          t.String({
            example: 'Mozilla/5.0',
            description: 'User agent of the client that initiated the action.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      title: 'Subject',
      description:
        'Identifies the actor and request context that initiated an action.\n\nUsed to describe the principal behind an audit log entry, an authorized\nflow, or any other event surfaced through the API. May be `null` when\nthe action originated outside the context of a Firezone session.\n',
    },
  ),
  t.Null(),
])

export const ChangeLogSchema = t.Object(
  {
    after: t.Union([
      t.Object(
        {},
        {
          example: { name: 'Jane Smith' },
          description:
            'The state of the object after the change. `null` for `delete`\nevents. Sensitive fields such as tokens, secrets, and password\nhashes are replaced with the literal string `"[redacted]"`.\n',
        },
      ),
      t.Null(),
    ]),
    before: t.Union([
      t.Object(
        {},
        {
          example: { name: 'Jane Doe' },
          description:
            'The state of the object before the change. `null` for `insert`\nevents. Sensitive fields such as tokens, secrets, and password\nhashes are replaced with the literal string `"[redacted]"`.\n',
        },
      ),
      t.Null(),
    ]),
    log_id: t.String({
      example: 'c00060db0c2c8eb400000000',
      description:
        'Opaque identifier for the audit log entry. A 24-character lowercase\nhexadecimal string starting with `c`, lexicographically sortable\nwithin an account and aligned with the order changes were committed.\n',
    }),
    object: t.String({ example: 'actors', description: 'The kind of object that was changed.' }),
    operation: t.UnionEnum(['insert', 'update', 'delete'], {
      example: 'update',
      description: 'The kind of change that was applied.',
      default: undefined,
    }),
    subject: SubjectSchema,
    timestamp: t.Date({
      example: '2026-05-26T12:34:56.789Z',
      description: 'RFC 3339 timestamp identifying when the change was committed.',
    }),
    type: t.Literal('change', { example: 'change' }),
  },
  {
    title: 'ChangeLog',
    description:
      'A single entry from the account audit log.\n\nEach entry records one create, update, or delete event against an\naccount-scoped object.\n',
  },
)

export const ClientSessionSubjectSchema = t.Object(
  {
    actor_email: t.Union([
      t.String({
        example: 'admin@example.com',
        description: 'Email address of the actor, if any.',
      }),
      t.Null(),
    ]),
    actor_id: t.String({
      format: 'uuid',
      example: '84e7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Identifier of the actor that initiated the action.',
    }),
    actor_name: t.String({ example: 'Admin User', description: 'Display name of the actor.' }),
    actor_type: t.UnionEnum(
      ['account_user', 'account_admin_user', 'service_account', 'api_client'],
      { example: 'account_admin_user', description: 'Type of the actor.', default: undefined },
    ),
    attested_at: t.Optional(
      t.Date({
        description:
          'When the device last attested, snapshotted for this subject. Does not imply the current connection attested. Omitted when absent.',
      }),
    ),
    attested_cert_fingerprint: t.Optional(
      t.String({
        description:
          "Certificate fingerprint from the device's last attestation. Omitted when absent.",
      }),
    ),
    attested_cert_issuer: t.Optional(
      t.String({
        format: 'byte',
        description:
          "Base64-encoded DER X.509 issuer Name from the device's last attestation. Omitted when absent.",
      }),
    ),
    attested_cert_serial: t.Optional(
      t.String({
        description: "Certificate serial from the device's last attestation. Omitted when absent.",
      }),
    ),
    attested_device_serial: t.Optional(
      t.String({
        description: "Device serial from the device's last attestation. Omitted when absent.",
      }),
    ),
    attested_device_uuid: t.Optional(
      t.String({
        description: "Device UUID from the device's last attestation. Omitted when absent.",
      }),
    ),
    attested_mdm_device_id: t.Optional(
      t.String({
        description: "MDM device ID from the device's last attestation. Omitted when absent.",
      }),
    ),
    auth_provider_id: t.Union([
      t.String({
        format: 'uuid',
        example: '98776234-1234-5678-9012-345678901234',
        description: 'Identifier of the authentication provider that authenticated the actor.',
      }),
      t.Null(),
    ]),
    device_id: t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier of the Client the session was established from.',
      }),
      t.Null(),
    ]),
    ip: t.Union([
      t.String({ example: '1.2.3.4', description: 'IP address the action originated from.' }),
      t.Null(),
    ]),
    ip_city: t.Union([
      t.String({ example: 'San Francisco', description: 'Geo-located city for `ip`, if known.' }),
      t.Null(),
    ]),
    ip_lat: t.Union([
      t.Number({ example: 37.7749, description: 'Geo-located latitude for `ip`, if known.' }),
      t.Null(),
    ]),
    ip_lon: t.Union([
      t.Number({ example: -122.4194, description: 'Geo-located longitude for `ip`, if known.' }),
      t.Null(),
    ]),
    ip_region: t.Union([
      t.String({ example: 'California', description: 'Geo-located region for `ip`, if known.' }),
      t.Null(),
    ]),
    token_id: t.Union([
      t.String({
        format: 'uuid',
        description: 'Identifier of the Client token the session was established with.',
      }),
      t.Null(),
    ]),
    user_agent: t.Union([
      t.String({
        example: 'Mozilla/5.0',
        description: 'User agent of the client that initiated the action.',
      }),
      t.Null(),
    ]),
  },
  {
    title: 'ClientSessionSubject',
    description:
      'Subject of a session created by a Client (`context: "client"`).\n\nA `Subject` plus the Client and token the session was established with.\n',
  },
)

export const SessionLogSchema = t.Object(
  {
    context: t.UnionEnum(['client', 'gateway', 'portal'], {
      example: 'client',
      description: 'The kind of session that was created.',
      default: undefined,
    }),
    log_id: t.String({
      example: '500060db0c2c8eb400000000',
      description:
        'Opaque identifier for the Session Log entry. A 24-character\nlowercase hexadecimal string starting with `5`.\n',
    }),
    subject: t.Union([ClientSessionSubjectSchema, GatewaySessionSubjectSchema, SubjectSchema], {
      example: {
        actor_email: 'admin@example.com',
        actor_id: '84e7f82f-831a-4a9d-8f17-c66c2bb6e205',
        actor_name: 'Admin User',
        actor_type: 'account_admin_user',
        auth_provider_id: '98776234-1234-5678-9012-345678901234',
        device_id: '11e7f82f-831a-4a9d-8f17-c66c2bb6e205',
        ip: '189.172.73.1',
        ip_city: 'Mexico City',
        ip_lat: 19.4326,
        ip_lon: -99.1332,
        ip_region: 'MX',
        token_id: '22e7f82f-831a-4a9d-8f17-c66c2bb6e205',
        user_agent: 'Linux/6.5.0 connlib/1.5.1',
      },
      description:
        'Who established the session and from where. The shape depends on\n`context`:\n\n- `client`: a `ClientSessionSubject`, the actor plus the Client and\n  token the session was established with.\n- `gateway`: a `GatewaySessionSubject`, the Gateway and its token. A\n  Gateway authenticates as itself, so no actor fields are recorded.\n- `portal`: a plain `Subject`.\n',
    }),
    timestamp: t.Date({
      example: '2026-05-26T12:34:56.789Z',
      description: 'RFC 3339 timestamp identifying when the session was created.',
    }),
    type: t.Literal('session', { example: 'session' }),
  },
  {
    title: 'SessionLog',
    description:
      'A single Session Log entry, recording one Client, Gateway, or Portal\nsession that was created, along with the auth context it was created\nwith.\n',
  },
)

export const FlowLogSchema = t.Object(
  {
    log_id: t.String({
      example: 'f00060db0c2c8eb400000000',
      description:
        'Opaque identifier for the Flow Log entry. A 24-character lowercase\nhexadecimal string starting with `f`.\n',
    }),
    initiator_device_id: t.String({
      format: 'uuid',
      example: '11e7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'ID of the Client that opened the flow. Always a Client.',
    }),
    last_packet: t.Union([
      t.Date({
        example: '2026-05-26T12:33:58.000Z',
        description: 'When the last packet was seen. Null while the flow is open.',
      }),
      t.Null(),
    ]),
    inner_dst_ip: t.String({
      example: '10.0.0.5',
      description: 'Tunnel IP of the responder, on both entries of the flow.',
    }),
    initiator_auth_provider_id: t.Union([
      t.String({
        format: 'uuid',
        example: '7b2c1e40-9f3a-4d21-8c5e-1a2b3c4d5e6f',
        description: 'ID of the Auth Provider the initiating Client authenticated with.\n',
      }),
      t.Null(),
    ]),
    initiator_device_uuid: t.Union([
      t.String({
        example: '0C4A8D24-FA9F-4E56-9B57-40D0D46A245E',
        description: 'Device UUID reported by the initiating Client.',
      }),
      t.Null(),
    ]),
    flow_end: t.Union([
      t.Date({
        example: '2026-05-26T12:34:00.000Z',
        description: 'RFC 3339 timestamp of when the flow ended. Null while the flow is open.',
      }),
      t.Null(),
    ]),
    initiator_device_identifier_for_vendor: t.Union([
      t.String({ description: 'Vendor identifier reported by the initiating Client.' }),
      t.Null(),
    ]),
    policy_authorization_id: t.String({
      format: 'uuid',
      example: '6fa1d58f-0289-42e6-a3ba-7edfa46ee2d5',
      description: 'ID of the Policy Authorization that permitted the flow.',
    }),
    tx_bytes: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 20480,
        description:
          'Bytes sent initiator-to-responder, as counted by the reporting side. Null while the flow is open.',
      }),
      t.Null(),
    ]),
    initiator_client_version: t.Union([
      t.String({
        example: '1.5.1',
        description: 'Firezone Client version reported by the initiating Client.',
      }),
      t.Null(),
    ]),
    type: t.Literal('flow', { example: 'flow' }),
    rx_packets: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description:
          'Packets sent responder-to-initiator, as counted by the reporting side. Null while the flow is open.',
      }),
      t.Null(),
    ]),
    initiator_device_os_name: t.Union([
      t.String({
        example: 'macOS',
        description: 'Operating system reported by the initiating Client.',
      }),
      t.Null(),
    ]),
    timestamp: t.Date({
      example: '2026-05-26T12:34:56.789Z',
      description: 'RFC 3339 timestamp identifying when the flow was ingested.',
    }),
    role: t.UnionEnum(['initiator', 'responder'], {
      example: 'responder',
      description:
        'Which of the two endpoints reported this entry: `initiator` means\n`initiator_device_id` wrote it, `responder` means\n`responder_device_id` did. Gateways always report `responder`;\n  Clients report either role.\n',
      default: undefined,
    }),
    tx_packets: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 80,
        description:
          'Packets sent initiator-to-responder, as counted by the reporting side. Null while the flow is open.',
      }),
      t.Null(),
    ]),
    inner_dst_port: t.Integer({ maximum: 9007199254740991, example: 443 }),
    initiator_device_firebase_installation_id: t.Union([
      t.String({ description: 'Firebase installation ID reported by the initiating Client.' }),
      t.Null(),
    ]),
    inner_src_ip: t.String({
      example: '100.64.0.1',
      description: 'Tunnel IP of the initiator, on both entries of the flow.',
    }),
    responder_device_id: t.String({
      format: 'uuid',
      example: '9d3a1c40-5f2b-4c8e-9a71-0b6d4e2f8c13',
      description:
        'ID of the device the flow was opened to: the Gateway serving the\nResource, or the receiving Client for device-to-device flows.\n',
    }),
    initiator_actor_email: t.Union([t.String({ example: 'user@example.com' }), t.Null()]),
    protocol: t.UnionEnum(['tcp', 'udp'], {
      example: 'tcp',
      description: 'Transport protocol of the flow.',
      default: undefined,
    }),
    authorization_expires_at: t.Date({
      example: '2026-05-26T20:29:00.000Z',
      description: 'When the Policy Authorization expires.',
    }),
    outers: t.Union([
      t.Array(
        t.Object({
          dst_ip: t.String(),
          dst_port: t.Integer({ maximum: 9007199254740991 }),
          path_activated_at: t.Optional(
            t.Union([
              t.Date({ description: 'RFC 3339 timestamp of when the path was selected.' }),
              t.Null(),
            ]),
          ),
          src_ip: t.Optional(t.Union([t.String(), t.Null()])),
          src_port: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
        }),
        {
          minItems: 1,
          example: [
            { dst_ip: '198.51.100.5', dst_port: 51820, src_ip: '203.0.113.10', src_port: 51820 },
          ],
          description:
            'Outer network paths in observation order. Null while the flow is open;\nthe close report replaces it with the complete array. Source IP and\nport must either both be populated or both be absent/null. The two\nentries of a flow can disagree whenever NAT or a relay sits between\nthe peers.\n',
        },
      ),
      t.Null(),
    ]),
    resource_id: t.String({
      format: 'uuid',
      example: '44e7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'ID of the Resource accessed.',
    }),
    inner_src_port: t.Integer({ maximum: 9007199254740991, example: 54321 }),
    rx_bytes: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 102400,
        description:
          'Bytes sent responder-to-initiator, as counted by the reporting side. Null while the flow is open.',
      }),
      t.Null(),
    ]),
    authorized_at: t.Date({
      example: '2026-05-26T12:29:00.000Z',
      description: 'When access to the Resource was authorized.',
    }),
    flow_start: t.Date({
      example: '2026-05-26T12:30:00.000Z',
      description:
        'RFC 3339 timestamp of when the flow began. The `begin`/`end`\nwindow matches flows whose [`flow_start`, `flow_end`) range\noverlaps it.\n',
    }),
    initiator_device_os_version: t.Union([
      t.String({
        example: '15.5',
        description: 'Operating system version reported by the initiating Client.',
      }),
      t.Null(),
    ]),
    inner_domain: t.Union([
      t.String({
        example: 'gitlab.company.com',
        description: 'Domain name for flows to DNS Resources.',
      }),
      t.Null(),
    ]),
    initiator_actor_id: t.Union([
      t.String({
        format: 'uuid',
        example: '84e7f82f-831a-4a9d-8f17-c66c2bb6e205',
        description:
          "ID of the Actor who opened the flow. This is always the initiating\nClient's Actor. A Gateway has no Actor, and for device-to-device\nflows the receiving Client's own Actor is not recorded here.\n",
      }),
      t.Null(),
    ]),
    initiator_actor_name: t.Union([t.String({ example: 'John Doe' }), t.Null()]),
    resource_address: t.Union([
      t.String({
        example: 'gitlab.company.com',
        description: 'Resource address, when the Resource type has one.',
      }),
      t.Null(),
    ]),
    initiator_device_serial: t.Union([
      t.String({
        example: 'C02ABC123',
        description: 'Device serial number reported by the initiating Client.',
      }),
      t.Null(),
    ]),
    resource_name: t.String({ example: 'GitLab' }),
    policy_id: t.String({
      format: 'uuid',
      example: '46f997d1-77c8-4936-8655-8f050dffbfa4',
      description: 'ID of the Policy that permitted the flow.',
    }),
  },
  {
    title: 'FlowLog',
    description:
      'A single Flow Log entry, recording one network flow as accounted by one\nof its two endpoints.\n\nBoth endpoints of a flow report it independently, so a flow yields up to\ntwo entries that differ only in `role` and in the counters each side\nobserved. Every other field is oriented from the initiator regardless of\nwhich side reported the entry: `inner_src_*` is always the initiator,\n`inner_dst_*` always the responder, and `tx_*` always counts\ninitiator-to-responder traffic. `outers` records each outer network path\nin the order it was observed. Comparing the two entries of a flow is how\nreported traffic is cross-checked.\n',
  },
)

export const APIRequestLogSchema = t.Object(
  {
    actor_id: t.String({
      format: 'uuid',
      example: '84e7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'ID of the actor making the API or MCP request.',
    }),
    api_token_id: t.String({
      format: 'uuid',
      example: '44e7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'ID of the API token or MCP OAuth access token used.',
    }),
    content_length: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Value of the Content-Length request header, when present.',
      }),
      t.Null(),
    ]),
    ip: t.String({ example: '189.172.73.1' }),
    ip_city: t.Union([t.String({ example: 'Mexico City' }), t.Null()]),
    ip_lat: t.Union([t.Number({ example: 19.4326 }), t.Null()]),
    ip_lon: t.Union([t.Number({ example: -99.1332 }), t.Null()]),
    ip_region: t.Union([t.String({ example: 'MX' }), t.Null()]),
    log_id: t.String({
      example: 'a00060db0c2c8eb400000000',
      description:
        'Opaque identifier for the API Request Log entry. A 24-character\nlowercase hexadecimal string starting with `a`.\n',
    }),
    mcp: t.Union([
      t.Object(
        {},
        {
          description:
            'MCP execution metadata, null for REST requests. tool_name is the\nrequested tool, not proof of execution. outcome is received, rejected,\nignored, protocol_response, dispatched, succeeded, or failed. A\ndispatched outcome without completion has an unknown result. method\nand path identify the dispatched REST operation; rest_status is its\nstatus and http_status is the outer response status. No arguments or\nresponse bodies are logged. A succeeded result means the REST handler\nreturned 2xx, not necessarily that it changed data.\n',
        },
      ),
      t.Null(),
    ]),
    method: t.String({ example: 'GET', description: 'HTTP request method.' }),
    path: t.String({ example: '/clients', description: 'HTTP request path.' }),
    request_id: t.String({
      example: 'GBKkV1jUWuW2sJoAACkB',
      description: 'Request ID assigned by the server, for correlating with server logs.',
    }),
    timestamp: t.Date({
      example: '2026-05-26T12:34:56.789Z',
      description: 'RFC 3339 timestamp identifying when the request was received.',
    }),
    type: t.Literal('api_request', { example: 'api_request' }),
    user_agent: t.Union([t.String({ example: 'curl/8.7.1' }), t.Null()]),
  },
  {
    title: 'APIRequestLog',
    description: 'A single API Request Log entry, recording one authenticated REST API\nrequest.\n',
  },
)

export const LogSchema = t.Union(
  [ChangeLogSchema, SessionLogSchema, FlowLogSchema, APIRequestLogSchema],
  {
    title: 'Log',
    description:
      'A single Log entry. The `type` field identifies the log stream the\nentry belongs to, which is also encoded in the first character of its\n`log_id` (`c` change, `5` session, `f` flow, `a` api_request).\n',
  },
)

export const DeletedClientTokenResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Object({
        id: t.String({
          format: 'uuid',
          example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
          description: 'Client Token ID',
        }),
      }),
    ),
  },
  {
    title: 'DeletedClientTokenResponse',
    description: 'Response schema for a deleted Client Token',
  },
)

export const EnumStringScalarProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.device_value',
        'defender.exclusion_reason',
        'defender.exposure_level',
        'defender.health_status',
        'defender.managed_by',
        'defender.managed_by_status',
        'defender.onboarding_status',
        'defender.os_architecture',
        'defender.os_platform',
        'defender.risk_score',
        'intune.attestation_status',
        'intune.compliance_state',
        'intune.device_enrollment_type',
        'intune.device_registration_state',
        'intune.exchange_access_state',
        'intune.exchange_access_state_reason',
        'intune.managed_device_owner_type',
        'intune.management_agent',
        'intune.management_state',
        'intune.partner_reported_threat_state',
        'iru.cellular_technology',
        'iru.device_family',
        'iru.external_boot_level',
        'iru.filevault_key_type',
        'iru.firewall_logging_option',
        'iru.lost_mode_status',
        'iru.platform',
        'iru.secure_boot_level',
        'santa.configured_client_mode',
        'santa.last_seen_client_mode',
        'santa.os_type',
        'sentinelone.apps_vulnerability_status',
        'sentinelone.console_migration_status',
        'sentinelone.detection_state',
        'sentinelone.installer_type',
        'sentinelone.location_type',
        'sentinelone.machine_type',
        'sentinelone.mitigation_mode',
        'sentinelone.mitigation_mode_suspicious',
        'sentinelone.network_status',
        'sentinelone.operational_state',
        'sentinelone.os_arch',
        'sentinelone.os_type',
        'sentinelone.proxy_method',
        'sentinelone.ranger_status',
        'sentinelone.remote_profiling_state',
        'sentinelone.scan_status',
        'sophos.cloud_provider',
        'sophos.encryption_overall_status',
        'sophos.health_overall',
        'sophos.health_services_status',
        'sophos.health_threats_status',
        'sophos.isolation_status',
        'sophos.lockdown_status',
        'sophos.os_platform',
        'sophos.type',
      ],
      {
        description: 'enum_string field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['is', 'is_not', 'contains', 'does_not_contain', 'starts_with', 'ends_with'], {
      default: undefined,
    }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.String({ maxLength: 1024 }),
  },
  { additionalProperties: false, title: 'enum_string scalar provider comparison' },
)

export const FlowLogIngestRecordSchema = t.Union(
  [
    t.Not(t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]), {
      description:
        'An open report may include paths known so far, but omits its end time and counters.',
    }),
    t.Unknown(),
  ],
  {
    title: 'FlowLogIngestRecord',
    description:
      "One flow-log record reported by connlib. Attribution is supplied by the\nrequest's ingest token rather than by each record.\n",
  },
)

export const SiteSchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Site ID',
    }),
    name: t.String({ example: 'vpc-us-east', description: 'Site Name' }),
  },
  { title: 'Site', description: 'Site' },
)

export const SiteResponseSchema = t.Object(
  { data: t.Optional(SiteSchema) },
  { title: 'SiteResponse', description: 'Response schema for single Site' },
)

export const ClientTokenListResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(ClientTokenSchema, {
        example: [
          {
            actor_id: '43a7f82f-831a-4a9d-8f17-c66c2bb6e205',
            expires_at: '2025-01-15T12:34:56.789Z',
            id: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
            inserted_at: '2025-01-15T12:34:56.789Z',
            updated_at: '2025-01-15T12:34:56.789Z',
          },
        ],
        description: 'Client Token metadata',
      }),
    ),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  { title: 'ClientTokenListResponse', description: 'Response schema for multiple Client Tokens' },
)

export const IntunePostureProviderUpdateRequestSchema = t.Object(
  {
    intune_posture_provider: t.Object(
      {
        is_disabled: t.Optional(
          t.Boolean({
            example: false,
            description:
              'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          }),
        ),
        name: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 255,
            example: 'Microsoft Intune',
            description: "Name shown to admins, unique across the account's posture providers",
          }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  {
    title: 'IntunePostureProviderUpdateRequest',
    description:
      'PUT/PATCH body for updating an Intune posture provider. All fields are optional; omitted fields keep their current value.',
  },
)

export const IruPostureProviderListResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(IruPostureProviderSchema)),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  { title: 'IruPostureProviderListResponse' },
)

export const EnumStringListProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.device_value',
        'defender.exclusion_reason',
        'defender.exposure_level',
        'defender.health_status',
        'defender.managed_by',
        'defender.managed_by_status',
        'defender.onboarding_status',
        'defender.os_architecture',
        'defender.os_platform',
        'defender.risk_score',
        'intune.attestation_status',
        'intune.compliance_state',
        'intune.device_enrollment_type',
        'intune.device_registration_state',
        'intune.exchange_access_state',
        'intune.exchange_access_state_reason',
        'intune.managed_device_owner_type',
        'intune.management_agent',
        'intune.management_state',
        'intune.partner_reported_threat_state',
        'iru.cellular_technology',
        'iru.device_family',
        'iru.external_boot_level',
        'iru.filevault_key_type',
        'iru.firewall_logging_option',
        'iru.lost_mode_status',
        'iru.platform',
        'iru.secure_boot_level',
        'santa.configured_client_mode',
        'santa.last_seen_client_mode',
        'santa.os_type',
        'sentinelone.apps_vulnerability_status',
        'sentinelone.console_migration_status',
        'sentinelone.detection_state',
        'sentinelone.installer_type',
        'sentinelone.location_type',
        'sentinelone.machine_type',
        'sentinelone.mitigation_mode',
        'sentinelone.mitigation_mode_suspicious',
        'sentinelone.network_status',
        'sentinelone.operational_state',
        'sentinelone.os_arch',
        'sentinelone.os_type',
        'sentinelone.proxy_method',
        'sentinelone.ranger_status',
        'sentinelone.remote_profiling_state',
        'sentinelone.scan_status',
        'sophos.cloud_provider',
        'sophos.encryption_overall_status',
        'sophos.health_overall',
        'sophos.health_services_status',
        'sophos.health_threats_status',
        'sophos.isolation_status',
        'sophos.lockdown_status',
        'sophos.os_platform',
        'sophos.type',
      ],
      {
        description: 'enum_string field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['is_in', 'is_not_in'], { default: undefined }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.Array(t.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
  },
  { additionalProperties: false, title: 'enum_string list provider comparison' },
)

export const IruPostureProviderUpdateRequestSchema = t.Object(
  {
    iru_posture_provider: t.Object(
      {
        is_disabled: t.Optional(
          t.Boolean({
            example: false,
            description:
              'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          }),
        ),
        name: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 255,
            example: 'Iru',
            description: "Name shown to admins, unique across the account's posture providers",
          }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  {
    title: 'IruPostureProviderUpdateRequest',
    description:
      'PUT/PATCH body for updating an Iru posture provider. All fields are optional; omitted fields keep their current value.',
  },
)

export const PolicySchema = t.Object(
  {
    conditions: t.Array(PolicyConditionSchema, {
      example: [{ operator: 'is_in', property: 'remote_ip_location_region', values: ['US', 'CA'] }],
      description: 'Conditions that must be satisfied for the Policy to grant access',
    }),
    description: t.Union([
      t.String({ example: 'Policy to allow something', description: 'Policy Description' }),
      t.Null(),
    ]),
    device_trust: t.UnionEnum(['none', 'organization'], {
      example: 'none',
      description: 'The certificate the Client must present on its current connection',
      default: undefined,
    }),
    flow_log_uploads_enabled: t.Boolean({
      example: true,
      description: 'Whether flow logs are reported for connections authorized by this Policy',
    }),
    group_id: t.Union([
      t.String({
        format: 'uuid',
        example: '88eae9ce-9179-48c6-8430-770e38dd4775',
        description:
          'Group ID. Null if the Group was deleted during directory sync; it is relinked automatically if the Group reappears on a subsequent sync.',
      }),
      t.Null(),
    ]),
    id: t.String({
      format: 'uuid',
      example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Policy ID',
    }),
    is_disabled: t.Boolean({
      example: false,
      description:
        'Whether the Policy is disabled. A disabled Policy grants no access but is otherwise retained.',
    }),
    postures: t.Union([
      t.Union([PolicyPostureNodeSchema, t.Union([t.Null(), t.Null()])], {
        example: {
          and: [
            { field: 'intune.enrolled', op: 'is', value: true },
            { field: 'intune.compliance_state', op: 'is', rows: 'all', value: 'compliant' },
            { field: 'intune.last_sync_at', op: 'within_last', value: 'PT24H' },
            {
              or: [
                { field: 'firezone.last_seen_version', op: 'gte', value: '@latest' },
                { not: { field: 'firezone.hostname', op: 'starts_with', value: 'test-' } },
              ],
            },
          ],
        },
        description:
          'The stored device posture expression, or null when none is required. The connecting device must satisfy this expression and every entry in conditions. Returned on create, update, show, and list, including after an account downgrade.',
      }),
      t.Null(),
    ]),
    require_attestation: t.Boolean({
      example: false,
      description: 'Deprecated: use `device_trust`. True when `device_trust` is `organization`.',
      deprecated: true,
    }),
    resource_id: t.String({
      format: 'uuid',
      example: 'a9f60587-793c-46ae-8525-597f43ab2fb1',
      description: 'Resource ID',
    }),
  },
  { title: 'Policy', description: 'Policy' },
)

export const PolicyResponseSchema = t.Object(
  { data: t.Optional(PolicySchema) },
  { title: 'PolicyResponse', description: 'Response schema for single Policy' },
)

export const DeletedClientTokensResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Object({
        deleted_count: t.Integer({
          maximum: 9007199254740991,
          example: 3,
          description: 'Number of tokens that were deleted',
        }),
      }),
    ),
  },
  {
    title: 'DeletedClientTokensResponse',
    description: 'Response schema for deleted Client Tokens',
  },
)

export const GroupListResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(GroupSchema, { description: 'Group details' })),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  { title: 'GroupListResponse', description: 'Response schema for multiple Groups' },
)

export const IntunePostureProviderResponseSchema = t.Object(
  { data: t.Optional(IntunePostureProviderSchema) },
  { title: 'IntunePostureProviderResponse' },
)

export const OktaAuthProviderListResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(OktaAuthProviderSchema, { description: 'Okta Auth Provider details' }),
    ),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  {
    title: 'OktaAuthProviderListResponse',
    description: 'Response schema for multiple Okta Auth Providers',
  },
)

export const DeletedGatewayTokenResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Object({
        id: t.String({
          format: 'uuid',
          example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
          description: 'Gateway Token ID',
        }),
      }),
    ),
  },
  {
    title: 'DeletedGatewayTokenResponse',
    description: 'Response schema for a deleted Gateway Token',
  },
)

export const VersionNoValueDeviceComparisonSchema = t.Object(
  {
    field: t.Literal('firezone.last_seen_version', {
      description: 'version field; see PolicyPostureNode for platform applicability',
    }),
    op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
    value: t.Optional(
      t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
    ),
  },
  { additionalProperties: false, title: 'version no_value device comparison' },
)

export const EntraAuthProviderListResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(EntraAuthProviderSchema, { description: 'Entra Auth Provider details' }),
    ),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  {
    title: 'EntraAuthProviderListResponse',
    description: 'Response schema for multiple Entra Auth Providers',
  },
)

export const MembershipSchema = t.Object(
  {
    email: t.Union([
      t.String({ example: 'john.doe@example.com', description: 'Actor Email' }),
      t.Null(),
    ]),
    id: t.String({
      format: 'uuid',
      example: '7cb89288-1fb3-433e-a522-2d087e45988d',
      description: 'Actor ID',
    }),
    name: t.String({ example: 'John Doe', description: 'Actor Name' }),
    type: t.UnionEnum(['account_admin_user', 'account_user', 'api_client', 'service_account'], {
      example: 'account_user',
      description: 'Actor Type',
      default: undefined,
    }),
  },
  { title: 'Membership', description: 'Membership' },
)

export const OIDCAuthProviderSchema = t.Object(
  {
    account_id: t.String({
      format: 'uuid',
      example: '5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f',
      description: 'Account ID',
    }),
    client_id: t.String({ example: 'my-client-id', description: 'Client ID' }),
    client_session_lifetime_secs: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 604800,
        description: 'Client session lifetime in seconds. Null when the account default applies.',
      }),
      t.Null(),
    ]),
    context: t.UnionEnum(['clients_and_portal', 'clients_only', 'portal_only'], {
      example: 'clients_and_portal',
      description: 'Context',
      default: undefined,
    }),
    discovery_document_uri: t.String({
      example: 'https://idp.example.com/.well-known/openid-configuration',
      description: 'Discovery document URI',
    }),
    email_verification_method: t.UnionEnum(['none', 'claim', 'proof'], {
      example: 'claim',
      description: 'How sign-in verifies the email claim',
      default: undefined,
    }),
    id: t.String({
      format: 'uuid',
      example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Provider ID',
    }),
    inserted_at: t.Date({ example: '2025-01-01T00:00:00Z', description: 'Creation timestamp' }),
    is_default: t.Boolean({ example: false, description: 'Whether provider is default' }),
    is_disabled: t.Boolean({ example: false, description: 'Whether provider is disabled' }),
    issuer: t.String({ example: 'https://idp.example.com', description: 'Issuer' }),
    name: t.String({ example: 'OIDC Provider', description: 'Provider name' }),
    portal_session_lifetime_secs: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 28800,
        description: 'Portal session lifetime in seconds. Null when the account default applies.',
      }),
      t.Null(),
    ]),
    updated_at: t.Date({ example: '2025-01-15T10:30:00Z', description: 'Update timestamp' }),
  },
  { title: 'OIDCAuthProvider', description: 'OIDC Auth Provider' },
)

export const DefenderDeviceSchema = t.Object(
  {
    last_seen_at: t.Union([t.Date(), t.Null()]),
    machine_tags: t.Union([t.Array(t.String()), t.Null()]),
    managed_by: t.Union([t.String(), t.Null()]),
    vm_resource_id: t.Union([t.String(), t.Null()]),
    updated_at: t.Union([t.Date(), t.Null()]),
    os_platform: t.Union([t.String(), t.Null()]),
    synced_at: t.Date(),
    last_ip_address: t.Union([t.String(), t.Null()]),
    device_value: t.Union([t.String(), t.Null()]),
    inserted_at: t.Union([t.Date(), t.Null()]),
    os_architecture: t.Union([t.String(), t.Null()]),
    rbac_group_name: t.Union([t.String(), t.Null()]),
    exposure_level: t.Union([t.String(), t.Null()]),
    defender_id: t.String(),
    entra_joined: t.Union([t.Boolean(), t.Null()]),
    exclusion_reason: t.Union([t.String(), t.Null()]),
    vm_id: t.Union([t.String(), t.Null()]),
    vm_cloud_provider: t.Union([t.String(), t.Null()]),
    os_processor: t.Union([t.String(), t.Null()]),
    account_id: t.String({ format: 'uuid' }),
    entra_device_id: t.Union([t.String(), t.Null()]),
    os_build: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    managed_by_status: t.Union([t.String(), t.Null()]),
    is_excluded: t.Union([t.Boolean(), t.Null()]),
    vm_subscription_id: t.Union([t.String(), t.Null()]),
    last_external_ip_address: t.Union([t.String(), t.Null()]),
    health_status: t.Union([t.String(), t.Null()]),
    risk_score: t.Union([t.String(), t.Null()]),
    is_potential_duplication: t.Union([t.Boolean(), t.Null()]),
    agent_version: t.Union([t.String(), t.Null()]),
    rbac_group_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    version: t.Union([t.String(), t.Null()]),
    ip_addresses: t.Union([t.Array(t.Object({})), t.Null()]),
    onboarding_status: t.Union([t.String(), t.Null()]),
    computer_dns_name: t.Union([t.String(), t.Null()]),
    first_seen_at: t.Union([t.Date(), t.Null()]),
    posture_provider_id: t.String({ format: 'uuid' }),
  },
  { title: 'DefenderDevice', description: 'Device synced from Microsoft Defender for Endpoint' },
)

export const DefenderDeviceListResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(DefenderDeviceSchema)),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  { title: 'DefenderDeviceListResponse' },
)

export const ExternalIdentityListResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(ExternalIdentitySchema, { description: 'External Identity details' })),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  {
    title: 'ExternalIdentityListResponse',
    description: 'Response schema for multiple External Identities',
  },
)

export const ClientSchema = t.Object(
  {
    actor_id: t.String({
      format: 'uuid',
      example: '6ecc106b-75c1-48a5-846c-14782180c1ff',
      description:
        'ID of the Actor who connected from this Client most recently. `00000000-0000-0000-0000-000000000000` when none of its Actors remain.',
    }),
    created_at: t.Date({
      example: '2025-01-01T00:00:00Z',
      description: 'Client creation timestamp',
    }),
    device_serial: t.Union([
      t.String({
        example: 'GCCFX0DBQ6L5',
        description: 'Device manufacturer serial number (unavailable for mobile devices)',
      }),
      t.Null(),
    ]),
    device_uuid: t.Union([
      t.String({
        example: '7A461FF9-0BE2-64A9-A418-539D9A21827B',
        description: 'Device manufacturer UUID (unavailable for mobile devices)',
      }),
      t.Null(),
    ]),
    firebase_installation_id: t.Union([
      t.String({ description: 'Firebase installation ID (Android only)' }),
      t.Null(),
    ]),
    firezone_id: t.Union([
      t.String({
        example: 'b5bb9d8014a0f9b1d61e21e796d78dccdf1352f23cd32812f4850b878ae4944c',
        description:
          "Identifier the Client reports for itself. Null for a Client whose identity comes from an MDM-issued certificate, since a self-reported value could otherwise be used to claim another Client's record.",
      }),
      t.Null(),
    ]),
    hostname: t.Union([
      t.String({ example: 'johns-macbook.example.com', description: 'Client hostname' }),
      t.Null(),
    ]),
    id: t.String({
      format: 'uuid',
      example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Client ID',
    }),
    identifier_for_vendor: t.Union([
      t.String({ description: 'App installation ID (iOS only)' }),
      t.Null(),
    ]),
    ipv4: t.String({ example: '100.64.0.1', description: 'Tunnel IPv4 Address of Client' }),
    ipv6: t.String({ example: 'fd00:2021:1111::1', description: 'Tunnel IPv6 Address of Client' }),
    last_attested_at: t.Readonly(
      t.Union([
        t.Date({
          example: '2025-01-01T00:00:00Z',
          description:
            'When the device last proved possession of an MDM-provisioned client certificate',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    last_attested_cert_fingerprint: t.Readonly(
      t.Union([
        t.String({
          example: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
          description: 'SHA-256 fingerprint of the client certificate used for device verification',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    last_attested_cert_serial: t.Readonly(
      t.Union([
        t.String({
          example: '4A:2F:00:8C:11:03:9E:5B',
          description: 'Serial number of the client certificate used for device verification',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    last_attested_device_serial: t.Readonly(
      t.Union([
        t.String({
          example: 'GCCFX0DBQ6L5',
          description: 'Device serial number attested by an MDM-provisioned client certificate',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    last_attested_device_uuid: t.Readonly(
      t.Union([
        t.String({
          example: '7A461FF9-0BE2-64A9-A418-539D9A21827B',
          description: 'Device UUID attested by an MDM-provisioned client certificate',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    last_attested_mdm_device_id: t.Readonly(
      t.Union([
        t.String({
          example: '5f2e7b7a-9d54-4bd2-9d4f-8f6c2a01f9d3',
          description: 'MDM device ID attested by an MDM-provisioned client certificate',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    last_seen_at: t.Union([
      t.Date({
        example: '2025-01-01T00:00:00Z',
        description:
          'When the latest connection started. It is not updated while the Client stays connected, so check `online` too. Every Client has connected at least once, when it was created. Null when the Client has not connected since this field started to be recorded in February 2026.',
      }),
      t.Null(),
    ]),
    last_seen_remote_ip: t.Union([
      t.String({ example: '203.0.113.10', description: 'Remote IP from the latest session' }),
      t.Null(),
    ]),
    last_seen_remote_ip_location_city: t.Union([
      t.String({ example: 'New York', description: 'Remote IP city from the latest session' }),
      t.Null(),
    ]),
    last_seen_remote_ip_location_lat: t.Union([
      t.Number({ example: 40.7128, description: 'Remote IP latitude from the latest session' }),
      t.Null(),
    ]),
    last_seen_remote_ip_location_lon: t.Union([
      t.Number({ example: -74.006, description: 'Remote IP longitude from the latest session' }),
      t.Null(),
    ]),
    last_seen_remote_ip_location_region: t.Union([
      t.String({ example: 'US', description: 'Remote IP region from the latest session' }),
      t.Null(),
    ]),
    last_seen_user_agent: t.Union([
      t.String({
        example: 'macOS/14.0 apple-client/1.5.0',
        description: 'User agent from the latest session',
      }),
      t.Null(),
    ]),
    last_seen_version: t.Union([
      t.String({ example: '1.5.0', description: 'Client version from the latest session' }),
      t.Null(),
    ]),
    name: t.String({ example: "John's Macbook Air", description: 'Client Name' }),
    online: t.Boolean({ example: true, description: 'Online status of Client' }),
    public_key: t.Union([
      t.String({
        example: 'WdKAyoA45xJllRUYnFhI5+Y4EjSTs50MzYYHfrIhVAc=',
        description: 'WireGuard public key from the latest session',
      }),
      t.Null(),
    ]),
    slug: t.Union([
      t.String({
        example: 'johns-macbook-air',
        description:
          'DNS label the Client is reached at under `firezone.network`, unique within the Account. Null until the Client connects once.',
      }),
      t.Null(),
    ]),
    updated_at: t.Date({ example: '2025-01-01T00:00:00Z', description: 'Client update timestamp' }),
    verified_at: t.Union([
      t.Date({ example: '2025-01-01T00:00:00Z', description: 'Client verification timestamp' }),
      t.Null(),
    ]),
  },
  { title: 'Client', description: 'Client' },
)

export const ClientsResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(ClientSchema, { description: 'Clients details' })),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  { title: 'ClientsResponse', description: 'Response schema for multiple Clients' },
)

export const GoogleDirectoryListResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(GoogleDirectorySchema, { description: 'Google Directory details' })),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  {
    title: 'GoogleDirectoryListResponse',
    description: 'Response schema for multiple Google Directories',
  },
)

export const GatewaysResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(GatewaySchema, { description: 'Gateways details' })),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  { title: 'GatewaysResponse', description: 'Response schema for multiple Gateways' },
)

export const PolicyCreateRequestSchema = t.Object(
  { policy: PolicyCreateParamsSchema },
  { title: 'PolicyCreateRequest', description: 'POST body for creating a Policy' },
)

export const ResourceSchema = t.Object(
  {
    address: t.Union([
      t.String({
        example: '10.0.0.10',
        description: 'Resource address. Null for `device_pool` Resources.',
      }),
      t.Null(),
    ]),
    address_description: t.Union([
      t.String({ example: 'Production Database', description: 'Resource address description' }),
      t.Null(),
    ]),
    device_membership_criteria: t.Optional(DeviceMembershipCriteriaSchema),
    filters: t.Array(ResourceFilterSchema, {
      example: [{ ports: ['5432'], protocol: 'tcp' }],
      description: 'Traffic filters restricting the protocols and ports the Resource exposes',
    }),
    id: t.String({
      format: 'uuid',
      example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Resource ID',
    }),
    ip_stack: t.Optional(
      t.UnionEnum(['ipv4_only', 'ipv6_only', 'dual'], {
        description: 'IP stack type. Only supported for DNS resources.',
        default: undefined,
      }),
    ),
    name: t.String({ example: 'Prod DB', description: 'Resource name' }),
    site_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '0642e09d-b3a2-47e4-9cd1-c2195faeeb67',
        title: 'SiteID',
        description: 'Site to connect the Resource to. Required for all types except device pools.',
      }),
    ),
    type: t.UnionEnum(['cidr', 'ip', 'dns', 'internet', 'device_pool'], {
      example: 'ip',
      description:
        'Resource type. A `device_pool` has no `address` and no `site_id`; who it holds is `device_membership_criteria`.',
      default: undefined,
    }),
  },
  { title: 'Resource', description: 'Resource' },
)

export const ResourceResponseSchema = t.Object(
  { data: t.Optional(ResourceSchema) },
  { title: 'ResourceResponse', description: 'Response schema for single Resource' },
)

export const VersionNoValueProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.agent_version',
        'intune.attestation_boot_app_security_version',
        'intune.attestation_boot_manager_security_version',
        'intune.attestation_boot_manager_version',
        'intune.attestation_code_integrity_check_version',
        'intune.attestation_content_version',
        'intune.attestation_tpm_version',
        'intune.os_version',
        'iru.agent_version',
        'iru.display_os_version',
        'iru.firewall_version',
        'iru.gatekeeper_opaque_version',
        'iru.gatekeeper_version',
        'iru.malware_removal_tool_version',
        'iru.os_version',
        'iru.supplemental_os_version_extra',
        'iru.xprotect_version',
        'santa.os_version',
        'santa.santa_version',
        'santa.santanetd_version',
        'sentinelone.agent_version',
        'sentinelone.os_revision',
        'sentinelone.ranger_version',
      ],
      {
        description: 'version field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.Optional(
      t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
    ),
  },
  { additionalProperties: false, title: 'version no_value provider comparison' },
)

export const ExternalIdentityResponseSchema = t.Object(
  { data: t.Optional(ExternalIdentitySchema) },
  {
    title: 'ExternalIdentityResponse',
    description: 'Response schema for single External Identity',
  },
)

export const SantaDeviceResponseSchema = t.Object(
  { data: t.Optional(SantaDeviceSchema) },
  { title: 'SantaDeviceResponse' },
)

export const SentinelOnePostureProviderUpdateRequestSchema = t.Object(
  {
    sentinelone_posture_provider: t.Object(
      {
        is_disabled: t.Optional(
          t.Boolean({
            example: false,
            description:
              'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          }),
        ),
        name: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 255,
            example: 'SentinelOne',
            description: "Name shown to admins, unique across the account's posture providers",
          }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  {
    title: 'SentinelOnePostureProviderUpdateRequest',
    description:
      'PUT/PATCH body for updating a SentinelOne posture provider. All fields are optional; omitted fields keep their current value.',
  },
)

export const OktaDirectoryListResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(OktaDirectorySchema, { description: 'Okta Directory details' })),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  {
    title: 'OktaDirectoryListResponse',
    description: 'Response schema for multiple Okta Directories',
  },
)

export const SophosDeviceSchema = t.Object(
  {
    mac_addresses: t.Union([t.Array(t.String()), t.Null()]),
    os_name: t.Union([t.String(), t.Null()]),
    last_seen_at: t.Union([t.Date(), t.Null()]),
    tamper_protection_supported: t.Union([t.Boolean(), t.Null()]),
    last_agent_update_at: t.Union([t.Date(), t.Null()]),
    os_minor_version: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    associated_person_via_login: t.Union([t.String(), t.Null()]),
    updated_at: t.Union([t.Date(), t.Null()]),
    os_platform: t.Union([t.String(), t.Null()]),
    synced_at: t.Date(),
    inserted_at: t.Union([t.Date(), t.Null()]),
    ipv6_addresses: t.Union([t.Array(t.String()), t.Null()]),
    sophos_tenant_id: t.Union([t.String(), t.Null()]),
    group_id: t.Union([t.String(), t.Null()]),
    group_name: t.Union([t.String(), t.Null()]),
    tags: t.Union([t.Array(t.Object({})), t.Null()]),
    serial_number: t.Union([t.String(), t.Null()]),
    isolation_admin_isolated: t.Union([t.Boolean(), t.Null()]),
    group_hierarchy: t.Union([t.Array(t.Object({})), t.Null()]),
    health_threats_status: t.Union([t.String(), t.Null()]),
    account_id: t.String({ format: 'uuid' }),
    encryption_volumes: t.Union([t.Array(t.Object({})), t.Null()]),
    type: t.Union([t.String(), t.Null()]),
    cloud_instance_id: t.Union([t.String(), t.Null()]),
    associated_person_id: t.Union([t.String(), t.Null()]),
    last_os_update_at: t.Union([t.Date(), t.Null()]),
    encryption_overall_status: t.Union([t.String(), t.Null()]),
    associated_person_name: t.Union([t.String(), t.Null()]),
    health_overall: t.Union([t.String(), t.Null()]),
    assigned_products: t.Union([t.Array(t.Object({})), t.Null()]),
    cloud_provider: t.Union([t.String(), t.Null()]),
    packages: t.Union([t.Object({}), t.Null()]),
    os_build: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    os_is_server: t.Union([t.Boolean(), t.Null()]),
    health_services_status: t.Union([t.String(), t.Null()]),
    isolation_status: t.Union([t.String(), t.Null()]),
    device_software: t.Union([t.Object({}), t.Null()]),
    cloned: t.Union([t.Boolean(), t.Null()]),
    lockdown_status: t.Union([t.String(), t.Null()]),
    ipv4_addresses: t.Union([t.Array(t.String()), t.Null()]),
    health_service_details: t.Union([t.Array(t.Object({})), t.Null()]),
    tamper_protection_enabled: t.Union([t.Boolean(), t.Null()]),
    online: t.Union([t.Boolean(), t.Null()]),
    sophos_id: t.String(),
    isolation_self_isolated: t.Union([t.Boolean(), t.Null()]),
    os_major_version: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    posture_provider_id: t.String({ format: 'uuid' }),
    hostname: t.Union([t.String(), t.Null()]),
  },
  { title: 'SophosDevice', description: 'Endpoint synced from Sophos Central' },
)

export const DefenderPostureProviderResponseSchema = t.Object(
  { data: t.Optional(DefenderPostureProviderSchema) },
  { title: 'DefenderPostureProviderResponse' },
)

export const SentinelOnePostureProviderSchema = t.Object(
  {
    account_id: t.String({ format: 'uuid' }),
    disabled_reason: t.Union([t.String(), t.Null()]),
    error_message: t.Union([t.String(), t.Null()]),
    errored_at: t.Union([t.Date(), t.Null()]),
    id: t.String({ format: 'uuid' }),
    inserted_at: t.Date(),
    is_disabled: t.Boolean(),
    is_verified: t.Boolean(),
    management_url: t.String({ format: 'uri' }),
    name: t.String(),
    synced_at: t.Union([t.Date(), t.Null()]),
    type: t.Literal('sentinelone'),
    updated_at: t.Date(),
  },
  { title: 'SentinelOnePostureProvider', description: 'SentinelOne posture provider' },
)

export const SentinelOnePostureProviderResponseSchema = t.Object(
  { data: t.Optional(SentinelOnePostureProviderSchema) },
  { title: 'SentinelOnePostureProviderResponse' },
)

export const OktaAuthProviderResponseSchema = t.Object(
  { data: t.Optional(OktaAuthProviderSchema) },
  {
    title: 'OktaAuthProviderResponse',
    description: 'Response schema for single Okta Auth Provider',
  },
)

export const SophosPostureProviderResponseSchema = t.Object(
  { data: t.Optional(SophosPostureProviderSchema) },
  { title: 'SophosPostureProviderResponse' },
)

export const StringArrayNoValueProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.machine_tags',
        'iru.tags',
        'santa.primary_user_groups',
        'santa.tags',
        'sentinelone.active_protection',
        'sentinelone.ad_computer_member_of',
        'sentinelone.ad_last_user_member_of',
        'sentinelone.missing_permissions',
        'sentinelone.user_actions_needed',
        'sophos.ipv4_addresses',
        'sophos.ipv6_addresses',
        'sophos.mac_addresses',
      ],
      {
        description: 'string_array field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['is_empty', 'is_not_empty', 'exists', 'does_not_exist'], {
      default: undefined,
    }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.Optional(
      t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
    ),
  },
  { additionalProperties: false, title: 'string_array no_value provider comparison' },
)

export const IruPostureProviderResponseSchema = t.Object(
  { data: t.Optional(IruPostureProviderSchema) },
  { title: 'IruPostureProviderResponse' },
)

export const GatewayProvisionResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Intersect([
        GatewaySchema,
        t.Object({
          token: t.Optional(
            t.String({
              description: 'One-time Gateway token secret. Omitted when `issue_token` is false.',
            }),
          ),
        }),
      ]),
    ),
  },
  {
    title: 'GatewayProvisionResponse',
    description:
      'Response schema for a newly provisioned Gateway. Includes the one-time token secret - it is not shown again - unless the request set `issue_token` to false.\n',
  },
)

export const StringScalarProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.computer_dns_name',
        'defender.defender_id',
        'defender.entra_device_id',
        'defender.os_processor',
        'defender.rbac_group_name',
        'defender.version',
        'defender.vm_cloud_provider',
        'defender.vm_id',
        'defender.vm_resource_id',
        'defender.vm_subscription_id',
        'intune.attestation_boot_revision_list_info',
        'intune.attestation_code_integrity_policy',
        'intune.attestation_health_status_mismatch_info',
        'intune.attestation_identity_key',
        'intune.attestation_operating_system_rev_list_info',
        'intune.attestation_pcr0',
        'intune.attestation_pcr_hash_algorithm',
        'intune.attestation_secure_boot_config_policy_fingerprint',
        'intune.device_category_display_name',
        'intune.device_name',
        'intune.eas_device_id',
        'intune.email_address',
        'intune.enrollment_profile_name',
        'intune.entra_device_id',
        'intune.ethernet_mac_address',
        'intune.iccid',
        'intune.imei',
        'intune.intune_id',
        'intune.managed_device_name',
        'intune.manufacturer',
        'intune.meid',
        'intune.model',
        'intune.notes',
        'intune.operating_system',
        'intune.phone_number',
        'intune.serial_number',
        'intune.subscriber_carrier',
        'intune.udid',
        'intune.user_display_name',
        'intune.user_id',
        'intune.user_principal_name',
        'intune.wifi_mac_address',
        'iru.asset_tag',
        'iru.blueprint_id',
        'iru.blueprint_name',
        'iru.device_name',
        'iru.host_name',
        'iru.iru_id',
        'iru.local_hostname',
        'iru.model',
        'iru.model_identifier',
        'iru.model_name',
        'iru.os_build',
        'iru.os_name',
        'iru.serial_number',
        'iru.supplemental_build_version',
        'iru.user_email',
        'iru.user_id',
        'iru.user_name',
        'santa.hostname',
        'santa.machine_model',
        'santa.os_build',
        'santa.primary_user',
        'santa.santa_id',
        'santa.serial_number',
        'santa.temporary_admin_mode_user',
        'sentinelone.account_name',
        'sentinelone.ad_computer_distinguished_name',
        'sentinelone.ad_last_user_distinguished_name',
        'sentinelone.ad_mail',
        'sentinelone.ad_user_principal_name',
        'sentinelone.computer_name',
        'sentinelone.cpu_id',
        'sentinelone.domain',
        'sentinelone.external_id',
        'sentinelone.group_id',
        'sentinelone.group_ip',
        'sentinelone.group_name',
        'sentinelone.last_logged_in_user_name',
        'sentinelone.machine_sid',
        'sentinelone.model_name',
        'sentinelone.os_name',
        'sentinelone.os_username',
        'sentinelone.sentinelone_account_id',
        'sentinelone.sentinelone_id',
        'sentinelone.serial_number',
        'sentinelone.site_id',
        'sentinelone.site_name',
        'sentinelone.storage_name',
        'sentinelone.storage_type',
        'sentinelone.uuid',
        'sophos.associated_person_id',
        'sophos.associated_person_name',
        'sophos.associated_person_via_login',
        'sophos.cloud_instance_id',
        'sophos.group_id',
        'sophos.group_name',
        'sophos.hostname',
        'sophos.os_name',
        'sophos.serial_number',
        'sophos.sophos_id',
      ],
      {
        description: 'string field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['is', 'is_not', 'contains', 'does_not_contain', 'starts_with', 'ends_with'], {
      default: undefined,
    }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.String({ maxLength: 1024 }),
  },
  { additionalProperties: false, title: 'string scalar provider comparison' },
)

export const X509AuthProviderSchema = t.Object(
  {
    account_id: t.String({
      format: 'uuid',
      example: '5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f',
      description: 'Account ID',
    }),
    context: t.Literal('clients_only', { example: 'clients_only', description: 'Context' }),
    id: t.String({
      format: 'uuid',
      example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Provider ID',
    }),
    inserted_at: t.Date({ example: '2025-01-01T00:00:00Z', description: 'Creation timestamp' }),
    is_disabled: t.Boolean({ example: true, description: 'Whether provider is disabled' }),
    name: t.String({ example: 'X.509', description: 'Provider name' }),
    updated_at: t.Date({ example: '2025-01-15T10:30:00Z', description: 'Update timestamp' }),
  },
  { title: 'X509AuthProvider', description: 'X.509 Auth Provider' },
)

export const ActorsResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(ActorSchema, { description: 'Actors details' })),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  { title: 'ActorsResponse', description: 'Response schema for multiple Actors' },
)

export const GoogleAuthProviderResponseSchema = t.Object(
  { data: t.Optional(GoogleAuthProviderSchema) },
  {
    title: 'GoogleAuthProviderResponse',
    description: 'Response schema for single Google Auth Provider',
  },
)

export const ActorUpdateRequestSchema = t.Object(
  {
    actor: t.Object({
      allow_email_otp_sign_in: t.Optional(
        t.Boolean({ example: false, description: 'Allow Email OTP Sign In', default: false }),
      ),
      email: t.Optional(
        t.Union([
          t.String({
            example: 'joe.user@example.com',
            description: 'Actor Email. Optional for service accounts.',
          }),
          t.Null(),
        ]),
      ),
      is_disabled: t.Optional(
        t.Boolean({
          example: false,
          description:
            "Whether the Actor is disabled. Setting this to `true` immediately revokes the Actor's active Client tokens and portal sessions. An Actor cannot disable itself.",
          default: false,
        }),
      ),
      name: t.Optional(t.String({ example: 'Joe User', description: 'Actor Name' })),
      type: t.Optional(
        t.UnionEnum(['account_user', 'service_account'], {
          example: 'account_user',
          description: 'Actor Type. Users can only be promoted to admin in the portal.',
          default: undefined,
        }),
      ),
    }),
  },
  {
    title: 'ActorUpdateRequest',
    description:
      'PATCH/PUT body for updating an Actor. All fields are optional; omitted fields keep their current value.',
  },
)

export const FloatScalarProviderComparisonSchema = t.Object(
  {
    field: t.Literal('iru.device_capacity_gb', {
      description: 'float field; see PolicyPostureNode for platform applicability',
    }),
    op: t.UnionEnum(['eq', 'ne', 'gt', 'gte', 'lt', 'lte'], { default: undefined }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.Number(),
  },
  { additionalProperties: false, title: 'float scalar provider comparison' },
)

export const StringScalarDeviceComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'firezone.device_serial',
        'firezone.device_uuid',
        'firezone.hostname',
        'firezone.identifier_for_vendor',
        'firezone.last_attested_cert_fingerprint',
        'firezone.last_attested_cert_serial',
        'firezone.last_attested_device_serial',
        'firezone.last_attested_device_uuid',
        'firezone.last_attested_mdm_device_id',
        'firezone.last_seen_remote_ip_location_city',
        'firezone.last_seen_user_agent',
        'firezone.name',
      ],
      {
        description: 'string field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['is', 'is_not', 'contains', 'does_not_contain', 'starts_with', 'ends_with'], {
      default: undefined,
    }),
    value: t.String({ maxLength: 1024 }),
  },
  { additionalProperties: false, title: 'string scalar device comparison' },
)

export const MembershipResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Object(
        {
          actor_ids: t.Optional(
            t.Array(t.String({ format: 'uuid', description: 'Actor ID' }), {
              example: [
                '4ddfa557-7dfc-484f-894c-2024ec3fe9f7',
                '89d22f71-939d-442d-b148-897b730adfb4',
              ],
              description: 'Actor IDs',
            }),
          ),
        },
        { description: 'Memberships' },
      ),
    ),
  },
  { title: 'MembershipResponse', description: 'Response schema for Membership Updates' },
)

export const IpNoValueProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.last_external_ip_address',
        'defender.last_ip_address',
        'santa.last_preflight_ip',
        'sentinelone.external_ip',
        'sentinelone.last_ip_to_management',
      ],
      {
        description: 'ip field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.Optional(
      t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
    ),
  },
  { additionalProperties: false, title: 'ip no_value provider comparison' },
)

export const DatetimeNoValueProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.first_seen_at',
        'defender.last_seen_at',
        'intune.android_security_patch_level',
        'intune.attestation_issued_at',
        'intune.compliance_grace_period_expiration_at',
        'intune.eas_activated_at',
        'intune.enrolled_at',
        'intune.exchange_last_successful_sync_at',
        'intune.last_sync_at',
        'intune.management_certificate_expires_at',
        'iru.activation_lock_collected_at',
        'iru.filevault_collected_at',
        'iru.filevault_key_rotation_scheduled_at',
        'iru.firewall_collected_at',
        'iru.first_enrolled_at',
        'iru.gatekeeper_collected_at',
        'iru.inventory_collected_at',
        'iru.last_check_in_at',
        'iru.last_enrolled_at',
        'iru.startup_settings_collected_at',
        'santa.first_seen_at',
        'santa.last_preflight_at',
        'santa.last_sync_at',
        'santa.rule_sync_at',
        'santa.temporary_admin_mode_ends_at',
        'santa.temporary_monitor_mode_ends_at',
        'sentinelone.first_full_mode_at',
        'sentinelone.full_disk_scan_updated_at',
        'sentinelone.last_active_at',
        'sentinelone.last_successful_scan_at',
        'sentinelone.operational_state_expires_at',
        'sentinelone.os_start_time',
        'sentinelone.registered_at',
        'sentinelone.remote_profiling_state_expires_at',
        'sentinelone.scan_aborted_at',
        'sentinelone.scan_finished_at',
        'sentinelone.scan_started_at',
        'sophos.last_agent_update_at',
        'sophos.last_os_update_at',
        'sophos.last_seen_at',
      ],
      {
        description: 'datetime field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.Optional(
      t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
    ),
  },
  { additionalProperties: false, title: 'datetime no_value provider comparison' },
)

export const MembershipListResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(MembershipSchema, { description: 'Membership details' })),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  { title: 'MembershipListResponse', description: 'Response schema for Memberships' },
)

export const DeletedGatewayTokensResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Object({
        deleted_count: t.Integer({
          maximum: 9007199254740991,
          example: 5,
          description: 'Number of tokens that were deleted',
        }),
      }),
    ),
  },
  {
    title: 'DeletedGatewayTokensResponse',
    description: 'Response schema for deleted Gateway Tokens',
  },
)

export const PolicyUpdateParamsSchema = t.Object(
  {
    conditions: t.Optional(
      t.Array(PolicyConditionSchema, {
        example: [{ operator: 'is_in_cidr', property: 'remote_ip', values: ['10.0.0.0/8'] }],
        description: 'Conditions that must be satisfied for the Policy to grant access',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({ example: 'Updated description', description: 'Policy Description' }),
        t.Null(),
      ]),
    ),
    device_trust: t.Optional(
      t.UnionEnum(['none', 'organization'], {
        description:
          "The certificate the Client must present on its current connection. `none` asks for none. `organization` asks for one that chains to one of the account's trust anchors, and returns 422 when the account has no trust anchors.",
        default: undefined,
      }),
    ),
    flow_log_uploads_enabled: t.Optional(
      t.Boolean({
        description:
          'Whether flow logs are reported for connections authorized by this Policy. Always false for Internet Resource policies.',
      }),
    ),
    group_id: t.Optional(t.String({ format: 'uuid', description: 'Group ID' })),
    is_disabled: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the Policy is disabled. A disabled Policy grants no access but is otherwise retained.',
        default: false,
      }),
    ),
    postures: t.Optional(
      t.Union([
        t.Union([PolicyPostureNodeSchema, t.Union([t.Null(), t.Null()])], {
          example: {
            and: [
              { field: 'intune.enrolled', op: 'is', value: true },
              { field: 'intune.compliance_state', op: 'is', rows: 'all', value: 'compliant' },
              { field: 'intune.last_sync_at', op: 'within_last', value: 'PT24H' },
              {
                or: [
                  { field: 'firezone.last_seen_version', op: 'gte', value: '@latest' },
                  { not: { field: 'firezone.hostname', op: 'starts_with', value: 'test-' } },
                ],
              },
            ],
          },
          description:
            "Replaces the entire device posture expression; it is not merged. Omit to preserve existing postures, or set to null to remove them. A non-null expression requires the account's device_posture entitlement (Enterprise); otherwise returns HTTP 403. Clearing postures remains allowed after downgrade. Conditions and postures must both hold. Changing postures revokes this policy's active authorizations and interrupts affected connections until they are reauthorized. See PolicyPostureNode for fields, operators, platform behavior, and limits.",
        }),
        t.Null(),
      ]),
    ),
    require_attestation: t.Optional(
      t.Boolean({
        description:
          'Deprecated: use `device_trust`. `true` is `organization` and `false` is `none`. Ignored when `device_trust` is also given.',
        deprecated: true,
      }),
    ),
    resource_id: t.Optional(t.String({ format: 'uuid', description: 'Resource ID' })),
  },
  {
    title: 'PolicyUpdateParams',
    description:
      'Policy attributes accepted when updating a Policy. All fields are optional; omitted fields keep their current value.',
  },
)

export const ClientTokenShowResponseSchema = t.Object(
  { data: t.Optional(ClientTokenSchema) },
  { title: 'ClientTokenShowResponse', description: 'Response schema for Client Token metadata' },
)

export const DatetimeScalarDeviceComparisonSchema = t.Object(
  {
    field: t.Literal('firezone.last_attested_at', {
      description: 'datetime field; see PolicyPostureNode for platform applicability',
    }),
    op: t.UnionEnum(['before', 'after'], { default: undefined }),
    value: t.Date(),
  },
  { additionalProperties: false, title: 'datetime scalar device comparison' },
)

export const X509AuthProviderResponseSchema = t.Object(
  { data: t.Optional(X509AuthProviderSchema) },
  {
    title: 'X509AuthProviderResponse',
    description: 'Response schema for a single X.509 Auth Provider',
  },
)

export const DefenderPostureProviderListResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(DefenderPostureProviderSchema)),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  { title: 'DefenderPostureProviderListResponse' },
)

export const DeviceMembershipListedDevicesSchema = t.Object(
  {
    device: t.Object(
      {
        field: t.Literal('id'),
        op: t.Literal('in'),
        value: t.Array(t.String({ format: 'uuid' }), { description: 'Client IDs' }),
      },
      { additionalProperties: false },
    ),
  },
  {
    additionalProperties: false,
    example: {
      device: {
        field: 'id',
        op: 'in',
        value: ['7cb89288-1fb3-433e-a522-2d087e45988d', 'cc9f561a-444d-4083-ab38-0abc6cf2314c'],
      },
    },
    title: 'DeviceMembershipListedDevices',
    description: 'Exactly the Clients named',
  },
)

export const LogsResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(LogSchema, {
        example: [
          {
            after: { name: 'Jane Smith' },
            before: { name: 'Jane Doe' },
            log_id: 'c00060db0c2c8eb400000000',
            object: 'actors',
            operation: 'update',
            subject: null,
            timestamp: '2026-05-26T12:34:56.789Z',
            type: 'change',
          },
        ],
        description: 'Log entries for the requested window.',
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          example: { count: 1, limit: 50, next_page: null, prev_page: null },
          description: 'Pagination metadata',
        },
      ),
    ),
  },
  {
    title: 'LogsResponse',
    description:
      'Response schema for a page of Log entries.\n\nEntries are returned most recent first. Each page contains at most 100\nentries (50 by default); use the `metadata.next_page` cursor to fetch\nthe following page.\n',
  },
)

export const EnumStringNoValueProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.device_value',
        'defender.exclusion_reason',
        'defender.exposure_level',
        'defender.health_status',
        'defender.managed_by',
        'defender.managed_by_status',
        'defender.onboarding_status',
        'defender.os_architecture',
        'defender.os_platform',
        'defender.risk_score',
        'intune.attestation_status',
        'intune.compliance_state',
        'intune.device_enrollment_type',
        'intune.device_registration_state',
        'intune.exchange_access_state',
        'intune.exchange_access_state_reason',
        'intune.managed_device_owner_type',
        'intune.management_agent',
        'intune.management_state',
        'intune.partner_reported_threat_state',
        'iru.cellular_technology',
        'iru.device_family',
        'iru.external_boot_level',
        'iru.filevault_key_type',
        'iru.firewall_logging_option',
        'iru.lost_mode_status',
        'iru.platform',
        'iru.secure_boot_level',
        'santa.configured_client_mode',
        'santa.last_seen_client_mode',
        'santa.os_type',
        'sentinelone.apps_vulnerability_status',
        'sentinelone.console_migration_status',
        'sentinelone.detection_state',
        'sentinelone.installer_type',
        'sentinelone.location_type',
        'sentinelone.machine_type',
        'sentinelone.mitigation_mode',
        'sentinelone.mitigation_mode_suspicious',
        'sentinelone.network_status',
        'sentinelone.operational_state',
        'sentinelone.os_arch',
        'sentinelone.os_type',
        'sentinelone.proxy_method',
        'sentinelone.ranger_status',
        'sentinelone.remote_profiling_state',
        'sentinelone.scan_status',
        'sophos.cloud_provider',
        'sophos.encryption_overall_status',
        'sophos.health_overall',
        'sophos.health_services_status',
        'sophos.health_threats_status',
        'sophos.isolation_status',
        'sophos.lockdown_status',
        'sophos.os_platform',
        'sophos.type',
      ],
      {
        description: 'enum_string field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.Optional(
      t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
    ),
  },
  { additionalProperties: false, title: 'enum_string no_value provider comparison' },
)

export const SentinelOnePostureProviderListResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(SentinelOnePostureProviderSchema)),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  { title: 'SentinelOnePostureProviderListResponse' },
)

export const PoolMemberResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Object(
        {
          device_ids: t.Optional(
            t.Array(t.String({ format: 'uuid', description: 'Client ID' }), {
              example: [
                '4ddfa557-7dfc-484f-894c-2024ec3fe9f7',
                '89d22f71-939d-442d-b148-897b730adfb4',
              ],
              description: 'Client IDs currently in the pool',
            }),
          ),
        },
        { description: 'Pool members' },
      ),
    ),
  },
  { title: 'PoolMemberResponse', description: 'Response schema for Pool Member updates' },
)

export const SantaDeviceListResponseSchema = t.Object(
  { data: t.Optional(t.Array(SantaDeviceSchema)), metadata: t.Optional(PaginationMetadataSchema) },
  { title: 'SantaDeviceListResponse' },
)

export const SophosDeviceResponseSchema = t.Object(
  { data: t.Optional(SophosDeviceSchema) },
  { title: 'SophosDeviceResponse' },
)

export const SophosPostureProviderListResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(SophosPostureProviderSchema)),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  { title: 'SophosPostureProviderListResponse' },
)

export const StringRegexDeviceComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'firezone.device_serial',
        'firezone.device_uuid',
        'firezone.hostname',
        'firezone.identifier_for_vendor',
        'firezone.last_attested_cert_fingerprint',
        'firezone.last_attested_cert_serial',
        'firezone.last_attested_device_serial',
        'firezone.last_attested_device_uuid',
        'firezone.last_attested_mdm_device_id',
        'firezone.last_seen_remote_ip_location_city',
        'firezone.last_seen_user_agent',
        'firezone.name',
      ],
      {
        description: 'string field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['matches', 'does_not_match'], { default: undefined }),
    value: t.String({ maxLength: 256, description: 'Regular expression; at most 256 bytes' }),
  },
  { additionalProperties: false, title: 'string regex device comparison' },
)

export const DefenderDeviceResponseSchema = t.Object(
  { data: t.Optional(DefenderDeviceSchema) },
  { title: 'DefenderDeviceResponse' },
)

export const EmailOTPAuthProviderSchema = t.Object(
  {
    account_id: t.String({
      format: 'uuid',
      example: '5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f',
      description: 'Account ID',
    }),
    client_session_lifetime_secs: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 604800,
        description: 'Client session lifetime in seconds. Null when the account default applies.',
      }),
      t.Null(),
    ]),
    context: t.UnionEnum(['clients_and_portal', 'clients_only', 'portal_only'], {
      example: 'clients_and_portal',
      description: 'Context',
      default: undefined,
    }),
    id: t.String({
      format: 'uuid',
      example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Provider ID',
    }),
    inserted_at: t.Date({ example: '2025-01-01T00:00:00Z', description: 'Creation timestamp' }),
    is_disabled: t.Boolean({ example: false, description: 'Whether provider is disabled' }),
    issuer: t.String({ example: 'firezone', description: 'Issuer' }),
    name: t.String({ example: 'Email OTP', description: 'Provider name' }),
    portal_session_lifetime_secs: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 28800,
        description: 'Portal session lifetime in seconds. Null when the account default applies.',
      }),
      t.Null(),
    ]),
    updated_at: t.Date({ example: '2025-01-15T10:30:00Z', description: 'Update timestamp' }),
  },
  { title: 'EmailOTPAuthProvider', description: 'Email OTP Auth Provider' },
)

export const EmailOTPAuthProviderResponseSchema = t.Object(
  { data: t.Optional(EmailOTPAuthProviderSchema) },
  {
    title: 'EmailOTPAuthProviderResponse',
    description: 'Response schema for single Email OTP Auth Provider',
  },
)

export const EntraDirectoryListResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(EntraDirectorySchema, { description: 'Entra Directory details' })),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  {
    title: 'EntraDirectoryListResponse',
    description: 'Response schema for multiple Entra Directories',
  },
)

export const PolicyUpdateRequestSchema = t.Object(
  { policy: PolicyUpdateParamsSchema },
  { title: 'PolicyUpdateRequest', description: 'PUT/PATCH body for updating a Policy' },
)

export const ValidationErrorsSchema = t.Recursive((Self) =>
  t.Record(t.String(), t.Union([t.Array(t.String()), t.Array(Self), Self]), {
    example: { name: ["can't be blank"] },
    title: 'ValidationErrors',
    description:
      'Map of field name to its errors: a list of messages, or the errors of a nested object or list of objects under the same shape.',
  }),
)

export const OIDCAuthProviderListResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(OIDCAuthProviderSchema, { description: 'OIDC Auth Provider details' }),
    ),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  {
    title: 'OIDCAuthProviderListResponse',
    description: 'Response schema for multiple OIDC Auth Providers',
  },
)

export const PoolMemberPutRequestSchema = t.Object(
  {
    pool_members: t.Array(
      t.Object({ device_id: t.String({ format: 'uuid', description: 'Client ID' }) }),
      {
        example: [
          { device_id: '7cb89288-1fb3-433e-a522-2d087e45988d' },
          { device_id: 'cc9f561a-444d-4083-ab38-0abc6cf2314c' },
        ],
      },
    ),
  },
  {
    title: 'PoolMemberPutRequest',
    description:
      "PUT body replacing the pool's entire membership. Any Client not named\nhere is removed from the pool.\n",
    deprecated: true,
  },
)

export const SiteIDSchema = t.Union([
  t.String({
    format: 'uuid',
    example: '0642e09d-b3a2-47e4-9cd1-c2195faeeb67',
    title: 'SiteID',
    description:
      'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
  }),
  t.Null(),
])

export const StringNoValueDeviceComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'firezone.device_serial',
        'firezone.device_uuid',
        'firezone.hostname',
        'firezone.identifier_for_vendor',
        'firezone.last_attested_cert_fingerprint',
        'firezone.last_attested_cert_serial',
        'firezone.last_attested_device_serial',
        'firezone.last_attested_device_uuid',
        'firezone.last_attested_mdm_device_id',
        'firezone.last_seen_remote_ip_location_city',
        'firezone.last_seen_user_agent',
        'firezone.name',
      ],
      {
        description: 'string field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
    value: t.Optional(
      t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
    ),
  },
  { additionalProperties: false, title: 'string no_value device comparison' },
)

export const JsonNoValueProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.ip_addresses',
        'sentinelone.cloud_providers',
        'sentinelone.locations',
        'sentinelone.network_interfaces',
        'sentinelone.tags',
        'sophos.assigned_products',
        'sophos.device_software',
        'sophos.encryption_volumes',
        'sophos.group_hierarchy',
        'sophos.health_service_details',
        'sophos.packages',
        'sophos.tags',
      ],
      {
        description: 'json field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['is_empty', 'is_not_empty', 'exists', 'does_not_exist'], {
      default: undefined,
    }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.Optional(
      t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
    ),
  },
  { additionalProperties: false, title: 'json no_value provider comparison' },
)

export const ProblemDetailsSchema = t.Object(
  {
    detail: t.Optional(
      t.String({
        example: 'The requested resource could not be found.',
        description: 'Human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
    status: t.Integer({
      maximum: 9007199254740991,
      example: 404,
      description: 'HTTP status code.',
    }),
    title: t.String({
      example: 'Not Found',
      description: 'Short, human-readable summary of the problem type (the HTTP status phrase).',
    }),
    type: t.String({
      example: 'about:blank',
      description: 'URI identifying the problem type. Always "about:blank" for now.',
    }),
  },
  {
    title: 'ProblemDetails',
    description: 'RFC 9457 (Problem Details for HTTP APIs) error response.',
  },
)

export const DatetimeDurationDeviceComparisonSchema = t.Object(
  {
    field: t.Literal('firezone.last_attested_at', {
      description: 'datetime field; see PolicyPostureNode for platform applicability',
    }),
    op: t.UnionEnum(['within_last', 'not_within_last'], { default: undefined }),
    value: t.String({
      maxLength: 1024,
      description: 'Positive ISO 8601 duration, such as PT24H or P30D',
    }),
  },
  { additionalProperties: false, title: 'datetime duration device comparison' },
)

export const SantaPostureProviderListResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(SantaPostureProviderSchema)),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  { title: 'SantaPostureProviderListResponse' },
)

export const ResourceUpdateRequestSchema = t.Object(
  {
    resource: t.Object({
      address: t.Optional(
        t.Union([
          t.String({
            example: '10.0.0.10',
            description:
              'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
          }),
          t.Null(),
        ]),
      ),
      address_description: t.Optional(
        t.Union([
          t.String({ example: 'Production Database', description: 'Resource address description' }),
          t.Null(),
        ]),
      ),
      device_membership_criteria: t.Optional(DeviceMembershipCriteriaSchema),
      filters: t.Optional(
        t.Array(ResourceFilterSchema, {
          example: [{ ports: ['5432'], protocol: 'tcp' }],
          description: 'Traffic filters restricting the protocols and ports the Resource exposes',
        }),
      ),
      ip_stack: t.Optional(
        t.Union([
          t.UnionEnum(['ipv4_only', 'ipv6_only', 'dual'], {
            description: 'IP stack type. Only supported for DNS resources.',
            default: undefined,
          }),
          t.Null(),
        ]),
      ),
      name: t.Optional(t.String({ example: 'Prod DB', description: 'Resource name' })),
      site_id: t.Optional(
        t.Union([
          t.String({
            format: 'uuid',
            example: '0642e09d-b3a2-47e4-9cd1-c2195faeeb67',
            title: 'SiteID',
            description:
              'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
          }),
          t.Null(),
        ]),
      ),
      type: t.Optional(
        t.UnionEnum(['cidr', 'ip', 'dns', 'internet', 'device_pool'], {
          example: 'ip',
          description:
            'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
          default: undefined,
        }),
      ),
    }),
  },
  {
    title: 'ResourceUpdateRequest',
    description:
      'PATCH/PUT body for updating a Resource. All fields are optional; omitted fields keep their current value.',
  },
)

export const ActorCreateRequestSchema = t.Object(
  {
    actor: t.Object({
      allow_email_otp_sign_in: t.Optional(
        t.Boolean({ example: false, description: 'Allow Email OTP Sign In', default: false }),
      ),
      email: t.Optional(
        t.Union([
          t.String({
            example: 'joe.user@example.com',
            description: 'Actor Email. Optional for service accounts.',
          }),
          t.Null(),
        ]),
      ),
      name: t.String({ example: 'Joe User', description: 'Actor Name' }),
      type: t.UnionEnum(['account_user', 'service_account'], {
        example: 'account_user',
        description: 'Actor Type. Admins can only be created in the portal.',
        default: undefined,
      }),
    }),
  },
  { title: 'ActorCreateRequest', description: 'POST body for creating an Actor' },
)

export const Ipv4ListDeviceComparisonSchema = t.Object(
  {
    field: t.Literal('firezone.ipv4', {
      description: 'ipv4 field; see PolicyPostureNode for platform applicability',
    }),
    op: t.UnionEnum(['is_in_cidr', 'is_not_in_cidr'], { default: undefined }),
    value: t.Array(t.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
  },
  { additionalProperties: false, title: 'ipv4 list device comparison' },
)

export const SantaPostureProviderUpdateRequestSchema = t.Object(
  {
    santa_posture_provider: t.Object(
      {
        is_disabled: t.Optional(
          t.Boolean({
            example: false,
            description:
              'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          }),
        ),
        name: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 255,
            example: 'Santa',
            description: "Name shown to admins, unique across the account's posture providers",
          }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  {
    title: 'SantaPostureProviderUpdateRequest',
    description:
      'PUT/PATCH body for updating a Santa posture provider. All fields are optional; omitted fields keep their current value.',
  },
)

export const MembershipPatchRequestSchema = t.Object(
  {
    memberships: t.Object({
      add: t.Optional(
        t.Array(t.String({ format: 'uuid', description: 'Actor ID' }), {
          example: ['4ddfa557-7dfc-484f-894c-2024ec3fe9f7'],
          description: 'Array of Actor IDs',
        }),
      ),
      remove: t.Optional(
        t.Array(t.String({ format: 'uuid', description: 'Actor ID' }), {
          example: ['89d22f71-939d-442d-b148-897b730adfb4'],
          description: 'Array of Actor IDs',
        }),
      ),
    }),
  },
  { title: 'MembershipPatchRequest', description: 'PATCH body for updating Memberships' },
)

export const LogResponseSchema = t.Object(
  { data: t.Optional(LogSchema) },
  { title: 'LogResponse', description: 'Response schema for a single Log entry.' },
)

export const SantaPostureProviderResponseSchema = t.Object(
  { data: t.Optional(SantaPostureProviderSchema) },
  { title: 'SantaPostureProviderResponse' },
)

export const EnumStringRegexProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.device_value',
        'defender.exclusion_reason',
        'defender.exposure_level',
        'defender.health_status',
        'defender.managed_by',
        'defender.managed_by_status',
        'defender.onboarding_status',
        'defender.os_architecture',
        'defender.os_platform',
        'defender.risk_score',
        'intune.attestation_status',
        'intune.compliance_state',
        'intune.device_enrollment_type',
        'intune.device_registration_state',
        'intune.exchange_access_state',
        'intune.exchange_access_state_reason',
        'intune.managed_device_owner_type',
        'intune.management_agent',
        'intune.management_state',
        'intune.partner_reported_threat_state',
        'iru.cellular_technology',
        'iru.device_family',
        'iru.external_boot_level',
        'iru.filevault_key_type',
        'iru.firewall_logging_option',
        'iru.lost_mode_status',
        'iru.platform',
        'iru.secure_boot_level',
        'santa.configured_client_mode',
        'santa.last_seen_client_mode',
        'santa.os_type',
        'sentinelone.apps_vulnerability_status',
        'sentinelone.console_migration_status',
        'sentinelone.detection_state',
        'sentinelone.installer_type',
        'sentinelone.location_type',
        'sentinelone.machine_type',
        'sentinelone.mitigation_mode',
        'sentinelone.mitigation_mode_suspicious',
        'sentinelone.network_status',
        'sentinelone.operational_state',
        'sentinelone.os_arch',
        'sentinelone.os_type',
        'sentinelone.proxy_method',
        'sentinelone.ranger_status',
        'sentinelone.remote_profiling_state',
        'sentinelone.scan_status',
        'sophos.cloud_provider',
        'sophos.encryption_overall_status',
        'sophos.health_overall',
        'sophos.health_services_status',
        'sophos.health_threats_status',
        'sophos.isolation_status',
        'sophos.lockdown_status',
        'sophos.os_platform',
        'sophos.type',
      ],
      {
        description: 'enum_string field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['matches', 'does_not_match'], { default: undefined }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.String({ maxLength: 256, description: 'Regular expression; at most 256 bytes' }),
  },
  { additionalProperties: false, title: 'enum_string regex provider comparison' },
)

export const ClientResponseSchema = t.Object(
  { data: t.Optional(ClientSchema) },
  { title: 'ClientResponse', description: 'Response schema for single Client' },
)

export const DefenderPostureProviderUpdateRequestSchema = t.Object(
  {
    defender_posture_provider: t.Object(
      {
        is_disabled: t.Optional(
          t.Boolean({
            example: false,
            description:
              'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          }),
        ),
        name: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 255,
            example: 'Microsoft Defender for Endpoint',
            description: "Name shown to admins, unique across the account's posture providers",
          }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  {
    title: 'DefenderPostureProviderUpdateRequest',
    description:
      'PUT/PATCH body for updating a Defender posture provider. All fields are optional; omitted fields keep their current value.',
  },
)

export const DatetimeDurationProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.first_seen_at',
        'defender.last_seen_at',
        'intune.android_security_patch_level',
        'intune.attestation_issued_at',
        'intune.compliance_grace_period_expiration_at',
        'intune.eas_activated_at',
        'intune.enrolled_at',
        'intune.exchange_last_successful_sync_at',
        'intune.last_sync_at',
        'intune.management_certificate_expires_at',
        'iru.activation_lock_collected_at',
        'iru.filevault_collected_at',
        'iru.filevault_key_rotation_scheduled_at',
        'iru.firewall_collected_at',
        'iru.first_enrolled_at',
        'iru.gatekeeper_collected_at',
        'iru.inventory_collected_at',
        'iru.last_check_in_at',
        'iru.last_enrolled_at',
        'iru.startup_settings_collected_at',
        'santa.first_seen_at',
        'santa.last_preflight_at',
        'santa.last_sync_at',
        'santa.rule_sync_at',
        'santa.temporary_admin_mode_ends_at',
        'santa.temporary_monitor_mode_ends_at',
        'sentinelone.first_full_mode_at',
        'sentinelone.full_disk_scan_updated_at',
        'sentinelone.last_active_at',
        'sentinelone.last_successful_scan_at',
        'sentinelone.operational_state_expires_at',
        'sentinelone.os_start_time',
        'sentinelone.registered_at',
        'sentinelone.remote_profiling_state_expires_at',
        'sentinelone.scan_aborted_at',
        'sentinelone.scan_finished_at',
        'sentinelone.scan_started_at',
        'sophos.last_agent_update_at',
        'sophos.last_os_update_at',
        'sophos.last_seen_at',
      ],
      {
        description: 'datetime field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['within_last', 'not_within_last'], { default: undefined }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.String({
      maxLength: 1024,
      description: 'Positive ISO 8601 duration, such as PT24H or P30D',
    }),
  },
  { additionalProperties: false, title: 'datetime duration provider comparison' },
)

export const PoolMemberSchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      example: '7cb89288-1fb3-433e-a522-2d087e45988d',
      description: 'Client ID',
    }),
    last_seen_at: t.Union([
      t.Date({ example: '2024-01-15T10:30:00Z', description: 'Last time the Client was seen' }),
      t.Null(),
    ]),
    name: t.String({ example: 'jane-laptop', description: 'Client Name' }),
  },
  {
    title: 'PoolMember',
    description: 'A Client a device pool Resource names as a member',
    deprecated: true,
  },
)

export const IntegerScalarProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.os_build',
        'defender.rbac_group_id',
        'intune.attestation_reset_count',
        'intune.attestation_restart_count',
        'intune.free_storage_space_bytes',
        'intune.physical_memory_bytes',
        'intune.total_storage_space_bytes',
        'santa.sip_status',
        'sentinelone.active_threats',
        'sentinelone.core_count',
        'sentinelone.cpu_count',
        'sentinelone.protected_containers_count',
        'sentinelone.protected_pods_count',
        'sentinelone.protected_tasks_count',
        'sentinelone.total_memory',
        'sophos.os_build',
        'sophos.os_major_version',
        'sophos.os_minor_version',
      ],
      {
        description: 'integer field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['eq', 'ne', 'gt', 'gte', 'lt', 'lte'], { default: undefined }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.Integer({ maximum: 9007199254740991 }),
  },
  { additionalProperties: false, title: 'integer scalar provider comparison' },
)

export const AccountLimitSchema = t.Object(
  {
    available: t.Integer({ maximum: 9007199254740991, description: 'Remaining available count' }),
    total: t.Integer({ maximum: 9007199254740991, description: 'Total allowed count' }),
    used: t.Integer({ maximum: 9007199254740991, description: 'Current usage count' }),
  },
  { title: 'AccountLimit', description: 'Account limit with usage information' },
)

export const AccountLimitsSchema = t.Object(
  {
    account_admin_users: t.Optional(AccountLimitSchema),
    adhoc_service_accounts: t.Optional(AccountLimitSchema),
    monthly_active_users: t.Optional(AccountLimitSchema),
    service_accounts: t.Optional(AccountLimitSchema),
    sites: t.Optional(AccountLimitSchema),
    users: t.Optional(AccountLimitSchema),
  },
  { title: 'AccountLimits', description: 'Account limits and usage information' },
)

export const AccountSchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'Account ID' }),
    key: t.String({ minLength: 6, maxLength: 6, description: '6-character account key' }),
    legal_name: t.String({ description: 'Account legal name' }),
    limits: AccountLimitsSchema,
    name: t.String({ description: 'Account name' }),
    slug: t.String({ description: 'Account slug' }),
  },
  { title: 'Account', description: 'Account schema' },
)

export const AccountResponseSchema = t.Object(
  { data: AccountSchema },
  { title: 'AccountResponse', description: 'Response schema for Account' },
)

export const IntegerNoValueProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.os_build',
        'defender.rbac_group_id',
        'intune.attestation_reset_count',
        'intune.attestation_restart_count',
        'intune.free_storage_space_bytes',
        'intune.physical_memory_bytes',
        'intune.total_storage_space_bytes',
        'santa.sip_status',
        'sentinelone.active_threats',
        'sentinelone.core_count',
        'sentinelone.cpu_count',
        'sentinelone.protected_containers_count',
        'sentinelone.protected_pods_count',
        'sentinelone.protected_tasks_count',
        'sentinelone.total_memory',
        'sophos.os_build',
        'sophos.os_major_version',
        'sophos.os_minor_version',
      ],
      {
        description: 'integer field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.Optional(
      t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
    ),
  },
  { additionalProperties: false, title: 'integer no_value provider comparison' },
)

export const DeviceMembershipOwnDevicesSchema = t.Object(
  {
    device: t.Object(
      {
        field: t.Literal('actor_id'),
        op: t.Literal('eq'),
        value: t.Object({ subject: t.Literal('actor_id') }, { additionalProperties: false }),
      },
      { additionalProperties: false },
    ),
  },
  {
    additionalProperties: false,
    example: { device: { field: 'actor_id', op: 'eq', value: { subject: 'actor_id' } } },
    title: 'DeviceMembershipOwnDevices',
    description: 'The Clients of the Actor asking for access',
  },
)

export const ValidationProblemDetailsSchema = t.Object(
  {
    detail: t.Optional(t.String({ example: 'The request body failed validation.' })),
    status: t.Integer({ maximum: 9007199254740991, example: 422 }),
    title: t.String({ example: 'Unprocessable Content' }),
    type: t.String({ example: 'about:blank' }),
    validation_errors: t.Optional(ValidationErrorsSchema),
  },
  {
    title: 'ValidationProblemDetails',
    description:
      'RFC 9457 error response for request validation failures. The `validation_errors` member maps each invalid field to a list of human-readable messages. Errors on nested objects and on the items of a list are reported under the same shape, keyed by field name or list index. It is omitted when the failure is not attributable to individual fields.',
  },
)

export const SophosPostureProviderUpdateRequestSchema = t.Object(
  {
    sophos_posture_provider: t.Object(
      {
        is_disabled: t.Optional(
          t.Boolean({
            example: false,
            description:
              'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          }),
        ),
        name: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 255,
            example: 'Sophos XDR',
            description: "Name shown to admins, unique across the account's posture providers",
          }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  {
    title: 'SophosPostureProviderUpdateRequest',
    description:
      'PUT/PATCH body for updating a Sophos posture provider. All fields are optional; omitted fields keep their current value.',
  },
)

export const SentinelOneDeviceListResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(SentinelOneDeviceSchema)),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  { title: 'SentinelOneDeviceListResponse' },
)

export const GroupUpdateRequestSchema = t.Object(
  {
    group: t.Object({
      name: t.Optional(t.String({ example: 'Engineering', description: 'Group Name' })),
    }),
  },
  {
    title: 'GroupUpdateRequest',
    description:
      'PATCH/PUT body for updating a Group. All fields are optional; omitted fields keep their current value.',
  },
)

export const GitHubAuthProviderSchema = t.Object(
  {
    account_id: t.String({
      format: 'uuid',
      example: '5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f',
      description: 'Account ID',
    }),
    client_session_lifetime_secs: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 604800,
        description: 'Client session lifetime in seconds. Null when the account default applies.',
      }),
      t.Null(),
    ]),
    context: t.UnionEnum(['clients_and_portal', 'clients_only', 'portal_only'], {
      example: 'clients_and_portal',
      description: 'Context',
      default: undefined,
    }),
    email_verification_method: t.UnionEnum(['none', 'proof'], {
      example: 'proof',
      description:
        'How a GitHub identity is first linked to an existing user by email: proof emails a one-time code first, none links on a GitHub-verified email',
      default: undefined,
    }),
    id: t.String({
      format: 'uuid',
      example: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
      description: 'Provider ID',
    }),
    inserted_at: t.Date({ example: '2025-01-01T00:00:00Z', description: 'Creation timestamp' }),
    is_default: t.Boolean({ example: true, description: 'Whether provider is default' }),
    is_disabled: t.Boolean({ example: false, description: 'Whether provider is disabled' }),
    issuer: t.String({ example: 'https://github.com/login/oauth', description: 'Issuer' }),
    name: t.String({ example: 'GitHub', description: 'Provider name' }),
    portal_session_lifetime_secs: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 28800,
        description: 'Portal session lifetime in seconds. Null when the account default applies.',
      }),
      t.Null(),
    ]),
    updated_at: t.Date({ example: '2025-01-15T10:30:00Z', description: 'Update timestamp' }),
  },
  { title: 'GitHubAuthProvider', description: 'GitHub Auth Provider' },
)

export const GitHubAuthProviderResponseSchema = t.Object(
  { data: t.Optional(GitHubAuthProviderSchema) },
  {
    title: 'GitHubAuthProviderResponse',
    description: 'Response schema for single GitHub Auth Provider',
  },
)

export const PoolMemberListResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(PoolMemberSchema, { description: 'Pool member details' })),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  { title: 'PoolMemberListResponse', description: 'Response schema for Pool Members' },
)

export const SophosDeviceListResponseSchema = t.Object(
  { data: t.Optional(t.Array(SophosDeviceSchema)), metadata: t.Optional(PaginationMetadataSchema) },
  { title: 'SophosDeviceListResponse' },
)

export const VersionScalarDeviceComparisonSchema = t.Object(
  {
    field: t.Literal('firezone.last_seen_version', {
      description: 'version field; see PolicyPostureNode for platform applicability',
    }),
    op: t.UnionEnum(['is', 'is_not', 'gt', 'gte', 'lt', 'lte'], { default: undefined }),
    value: t.String({
      maxLength: 1024,
      description: 'Segment-wise version, or @latest for firezone.last_seen_version only',
    }),
  },
  { additionalProperties: false, title: 'version scalar device comparison' },
)

export const SiteUpdateRequestSchema = t.Object(
  {
    site: t.Object({
      name: t.Optional(t.String({ example: 'vpc-us-east', description: 'Site Name' })),
    }),
  },
  {
    title: 'SiteUpdateRequest',
    description:
      'PATCH/PUT body for updating a Site. All fields are optional; omitted fields keep their current value.',
  },
)

export const PoolMemberPatchRequestSchema = t.Object(
  {
    pool_members: t.Object({
      add: t.Optional(
        t.Array(t.String({ format: 'uuid', description: 'Client ID' }), {
          example: ['7cb89288-1fb3-433e-a522-2d087e45988d'],
          description: 'Client IDs to add to the pool',
        }),
      ),
      remove: t.Optional(
        t.Array(t.String({ format: 'uuid', description: 'Client ID' }), {
          example: ['cc9f561a-444d-4083-ab38-0abc6cf2314c'],
          description: 'Client IDs to remove from the pool',
        }),
      ),
    }),
  },
  {
    title: 'PoolMemberPatchRequest',
    description:
      'PATCH body for adding and removing individual pool members. Both\noperations are idempotent, and `remove` is applied before `add`, so a\nClient named in both ends up in the pool.\n',
    deprecated: true,
  },
)

export const SiteListResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(SiteSchema, { description: 'Site details' })),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  { title: 'SiteListResponse', description: 'Response schema for multiple Sites' },
)

export const PolicyListResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(PolicySchema, { description: 'Policy details' })),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  { title: 'PolicyListResponse', description: 'Response schema for multiple Policies' },
)

export const EmailOTPAuthProviderListResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(EmailOTPAuthProviderSchema, { description: 'Email OTP Auth Provider details' }),
    ),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  {
    title: 'EmailOTPAuthProviderListResponse',
    description: 'Response schema for multiple Email OTP Auth Providers',
  },
)

export const FloatNoValueProviderComparisonSchema = t.Object(
  {
    field: t.Literal('iru.device_capacity_gb', {
      description: 'float field; see PolicyPostureNode for platform applicability',
    }),
    op: t.UnionEnum(['exists', 'does_not_exist'], { default: undefined }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.Optional(
      t.Union([t.Null({ description: 'Omit value or use null for this operator' }), t.Null()]),
    ),
  },
  { additionalProperties: false, title: 'float no_value provider comparison' },
)

export const SiteCreateRequestSchema = t.Object(
  { site: t.Object({ name: t.String({ example: 'vpc-us-east', description: 'Site Name' }) }) },
  { title: 'SiteCreateRequest', description: 'POST body for creating a Site' },
)

export const ResourceListResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(ResourceSchema, { description: 'Resource details' })),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  { title: 'ResourceListResponse', description: 'Response schema for multiple Resources' },
)

export const StringListDeviceComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'firezone.device_serial',
        'firezone.device_uuid',
        'firezone.hostname',
        'firezone.identifier_for_vendor',
        'firezone.last_attested_cert_fingerprint',
        'firezone.last_attested_cert_serial',
        'firezone.last_attested_device_serial',
        'firezone.last_attested_device_uuid',
        'firezone.last_attested_mdm_device_id',
        'firezone.last_seen_remote_ip_location_city',
        'firezone.last_seen_user_agent',
        'firezone.name',
      ],
      {
        description: 'string field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['is_in', 'is_not_in'], { default: undefined }),
    value: t.Array(t.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
  },
  { additionalProperties: false, title: 'string list device comparison' },
)

export const StringRegexProviderComparisonSchema = t.Object(
  {
    field: t.UnionEnum(
      [
        'defender.computer_dns_name',
        'defender.defender_id',
        'defender.entra_device_id',
        'defender.os_processor',
        'defender.rbac_group_name',
        'defender.version',
        'defender.vm_cloud_provider',
        'defender.vm_id',
        'defender.vm_resource_id',
        'defender.vm_subscription_id',
        'intune.attestation_boot_revision_list_info',
        'intune.attestation_code_integrity_policy',
        'intune.attestation_health_status_mismatch_info',
        'intune.attestation_identity_key',
        'intune.attestation_operating_system_rev_list_info',
        'intune.attestation_pcr0',
        'intune.attestation_pcr_hash_algorithm',
        'intune.attestation_secure_boot_config_policy_fingerprint',
        'intune.device_category_display_name',
        'intune.device_name',
        'intune.eas_device_id',
        'intune.email_address',
        'intune.enrollment_profile_name',
        'intune.entra_device_id',
        'intune.ethernet_mac_address',
        'intune.iccid',
        'intune.imei',
        'intune.intune_id',
        'intune.managed_device_name',
        'intune.manufacturer',
        'intune.meid',
        'intune.model',
        'intune.notes',
        'intune.operating_system',
        'intune.phone_number',
        'intune.serial_number',
        'intune.subscriber_carrier',
        'intune.udid',
        'intune.user_display_name',
        'intune.user_id',
        'intune.user_principal_name',
        'intune.wifi_mac_address',
        'iru.asset_tag',
        'iru.blueprint_id',
        'iru.blueprint_name',
        'iru.device_name',
        'iru.host_name',
        'iru.iru_id',
        'iru.local_hostname',
        'iru.model',
        'iru.model_identifier',
        'iru.model_name',
        'iru.os_build',
        'iru.os_name',
        'iru.serial_number',
        'iru.supplemental_build_version',
        'iru.user_email',
        'iru.user_id',
        'iru.user_name',
        'santa.hostname',
        'santa.machine_model',
        'santa.os_build',
        'santa.primary_user',
        'santa.santa_id',
        'santa.serial_number',
        'santa.temporary_admin_mode_user',
        'sentinelone.account_name',
        'sentinelone.ad_computer_distinguished_name',
        'sentinelone.ad_last_user_distinguished_name',
        'sentinelone.ad_mail',
        'sentinelone.ad_user_principal_name',
        'sentinelone.computer_name',
        'sentinelone.cpu_id',
        'sentinelone.domain',
        'sentinelone.external_id',
        'sentinelone.group_id',
        'sentinelone.group_ip',
        'sentinelone.group_name',
        'sentinelone.last_logged_in_user_name',
        'sentinelone.machine_sid',
        'sentinelone.model_name',
        'sentinelone.os_name',
        'sentinelone.os_username',
        'sentinelone.sentinelone_account_id',
        'sentinelone.sentinelone_id',
        'sentinelone.serial_number',
        'sentinelone.site_id',
        'sentinelone.site_name',
        'sentinelone.storage_name',
        'sentinelone.storage_type',
        'sentinelone.uuid',
        'sophos.associated_person_id',
        'sophos.associated_person_name',
        'sophos.associated_person_via_login',
        'sophos.cloud_instance_id',
        'sophos.group_id',
        'sophos.group_name',
        'sophos.hostname',
        'sophos.os_name',
        'sophos.serial_number',
        'sophos.sophos_id',
      ],
      {
        description: 'string field; see PolicyPostureNode for platform applicability',
        default: undefined,
      },
    ),
    op: t.UnionEnum(['matches', 'does_not_match'], { default: undefined }),
    rows: t.Optional(
      t.UnionEnum(['any', 'all'], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: t.String({ maxLength: 256, description: 'Regular expression; at most 256 bytes' }),
  },
  { additionalProperties: false, title: 'string regex provider comparison' },
)

export const Ipv6ListDeviceComparisonSchema = t.Object(
  {
    field: t.Literal('firezone.ipv6', {
      description: 'ipv6 field; see PolicyPostureNode for platform applicability',
    }),
    op: t.UnionEnum(['is_in_cidr', 'is_not_in_cidr'], { default: undefined }),
    value: t.Array(t.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
  },
  { additionalProperties: false, title: 'ipv6 list device comparison' },
)

export const PostureFieldListResponseSchema = t.Object(
  { data: t.Array(PostureFieldSchema, { description: 'Posture Fields' }) },
  { title: 'PostureFieldListResponse', description: 'Response schema for every Posture Field' },
)

export const FlowLogIngestRequestSchema = t.Object(
  { flow_logs: t.Array(FlowLogIngestRecordSchema, { maxItems: 10000 }) },
  {
    additionalProperties: false,
    title: 'FlowLogIngestRequest',
    description: 'A batch of flow-log records for one policy authorization.',
  },
)

export const IruDeviceResponseSchema = t.Object(
  { data: t.Optional(IruDeviceSchema) },
  { title: 'IruDeviceResponse' },
)

export const OIDCAuthProviderResponseSchema = t.Object(
  { data: t.Optional(OIDCAuthProviderSchema) },
  {
    title: 'OIDCAuthProviderResponse',
    description: 'Response schema for single OIDC Auth Provider',
  },
)

export const GitHubAuthProviderListResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(GitHubAuthProviderSchema, { description: 'GitHub Auth Provider details' }),
    ),
    metadata: t.Optional(PaginationMetadataSchema),
  },
  {
    title: 'GitHubAuthProviderListResponse',
    description: 'Response schema for multiple GitHub Auth Providers',
  },
)
