import { Type, type Static } from 'typebox'

export const EntraDirectorySchema = Type.Object(
  {
    account_id: Type.String({
      format: 'uuid',
      description: 'Account ID',
      examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'],
    }),
    disabled_reason: Type.Union([
      Type.String({ description: 'Reason for disabling' }),
      Type.Null(),
    ]),
    email_field: Type.Union([Type.Literal('mail'), Type.Literal('userPrincipalName')], {
      description: 'Graph API user field to use as email',
      examples: ['userPrincipalName'],
    }),
    error_message: Type.Union([Type.String({ description: 'Last error message' }), Type.Null()]),
    errored_at: Type.Union([
      Type.String({ format: 'date-time', description: 'Last error timestamp' }),
      Type.Null(),
    ]),
    id: Type.String({
      format: 'uuid',
      description: 'Directory ID',
      examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      examples: ['2025-01-01T00:00:00Z'],
    }),
    is_disabled: Type.Boolean({ description: 'Whether directory is disabled', examples: [false] }),
    name: Type.String({ description: 'Directory name', examples: ['Entra'] }),
    sync_all_groups: Type.Boolean({ description: 'Sync all groups', examples: [false] }),
    synced_at: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'Last sync timestamp',
        examples: ['2025-01-15T10:30:00Z'],
      }),
      Type.Null(),
    ]),
    tenant_id: Type.String({
      description: 'Microsoft Entra tenant ID',
      examples: ['12345678-1234-1234-1234-123456789012'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Update timestamp',
      examples: ['2025-01-15T10:30:00Z'],
    }),
  },
  { ref: 'EntraDirectory', description: 'Entra Directory' },
)

export type EntraDirectory = Static<typeof EntraDirectorySchema>

export const EntraDirectoryResponseSchema = Type.Object(
  { data: Type.Optional(EntraDirectorySchema) },
  { ref: 'EntraDirectoryResponse', description: 'Response schema for single Entra Directory' },
)

export type EntraDirectoryResponse = Static<typeof EntraDirectoryResponseSchema>

export const IruDeviceSchema = Type.Object(
  {
    host_name: Type.Union([Type.String(), Type.Null()]),
    gatekeeper_trusted_developers: Type.Union([Type.Boolean(), Type.Null()]),
    secure_boot_level: Type.Union([Type.String(), Type.Null()]),
    os_name: Type.Union([Type.String(), Type.Null()]),
    filevault_key_rotation_scheduled_at: Type.Union([
      Type.String({ format: 'date-time' }),
      Type.Null(),
    ]),
    firewall_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    model_name: Type.Union([Type.String(), Type.Null()]),
    firewall_logging_option: Type.Union([Type.String(), Type.Null()]),
    shared_ipad: Type.Union([Type.Boolean(), Type.Null()]),
    local_hostname: Type.Union([Type.String(), Type.Null()]),
    activation_lock_allowed_while_supervised: Type.Union([Type.Boolean(), Type.Null()]),
    updated_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    device_activation_lock_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    gatekeeper_version: Type.Union([Type.String(), Type.Null()]),
    bootstrap_token_escrowed: Type.Union([Type.Boolean(), Type.Null()]),
    iru_id: Type.String(),
    synced_at: Type.String({ format: 'date-time' }),
    asset_tag: Type.Union([Type.String(), Type.Null()]),
    blueprint_name: Type.Union([Type.String(), Type.Null()]),
    inserted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    data_roaming: Type.Union([Type.Boolean(), Type.Null()]),
    is_removed: Type.Union([Type.Boolean(), Type.Null()]),
    ssv_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    filevault_key_type: Type.Union([Type.String(), Type.Null()]),
    device_capacity_gb: Type.Union([Type.Number(), Type.Null()]),
    tags: Type.Union([Type.Array(Type.String()), Type.Null()]),
    filevault_key_escrowed: Type.Union([Type.Boolean(), Type.Null()]),
    apple_silicon: Type.Union([Type.Boolean(), Type.Null()]),
    serial_number: Type.Union([Type.String(), Type.Null()]),
    cellular_technology: Type.Union([Type.String(), Type.Null()]),
    blueprint_id: Type.Union([Type.String(), Type.Null()]),
    user_manages_kext: Type.Union([Type.Boolean(), Type.Null()]),
    hotspot: Type.Union([Type.Boolean(), Type.Null()]),
    account_id: Type.String({ format: 'uuid' }),
    mdm_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    user_email: Type.Union([Type.String(), Type.Null()]),
    gatekeeper_opaque_version: Type.Union([Type.String(), Type.Null()]),
    external_boot_level: Type.Union([Type.String(), Type.Null()]),
    firewall_collected_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    software_update_requires_bootstrap_token: Type.Union([Type.Boolean(), Type.Null()]),
    xprotect_version: Type.Union([Type.String(), Type.Null()]),
    agent_installed: Type.Union([Type.Boolean(), Type.Null()]),
    mdm_manages_kext: Type.Union([Type.Boolean(), Type.Null()]),
    display_os_version: Type.Union([Type.String(), Type.Null()]),
    filevault_regeneration_needed: Type.Union([Type.Boolean(), Type.Null()]),
    is_missing: Type.Union([Type.Boolean(), Type.Null()]),
    last_enrolled_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    gatekeeper_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    firewall_version: Type.Union([Type.String(), Type.Null()]),
    first_enrolled_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    firewall_logging: Type.Union([Type.Boolean(), Type.Null()]),
    model_identifier: Type.Union([Type.String(), Type.Null()]),
    os_build: Type.Union([Type.String(), Type.Null()]),
    user_activation_lock_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    activation_lock_collected_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    lost_mode_status: Type.Union([Type.String(), Type.Null()]),
    startup_settings_collected_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    platform: Type.Union([Type.String(), Type.Null()]),
    filevault_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    user_is_archived: Type.Union([Type.Boolean(), Type.Null()]),
    activation_lock_supported: Type.Union([Type.Boolean(), Type.Null()]),
    supplemental_build_version: Type.Union([Type.String(), Type.Null()]),
    sip_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    firewall_allow_signed_applications: Type.Union([Type.Boolean(), Type.Null()]),
    model: Type.Union([Type.String(), Type.Null()]),
    supplemental_os_version_extra: Type.Union([Type.String(), Type.Null()]),
    user_id: Type.Union([Type.String(), Type.Null()]),
    bootstrap_token_auth: Type.Union([Type.Boolean(), Type.Null()]),
    firewall_block_all_incoming: Type.Union([Type.Boolean(), Type.Null()]),
    last_check_in_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    firewall_stealth_mode: Type.Union([Type.Boolean(), Type.Null()]),
    kext_requires_bootstrap_token: Type.Union([Type.Boolean(), Type.Null()]),
    agent_version: Type.Union([Type.String(), Type.Null()]),
    activation_lock_bypass_code_failed: Type.Union([Type.Boolean(), Type.Null()]),
    inventory_collected_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    any_signed_os: Type.Union([Type.Boolean(), Type.Null()]),
    filevault_collected_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    gatekeeper_collected_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    firewall_unloading: Type.Union([Type.Boolean(), Type.Null()]),
    os_version: Type.Union([Type.String(), Type.Null()]),
    malware_removal_tool_version: Type.Union([Type.String(), Type.Null()]),
    device_family: Type.Union([Type.String(), Type.Null()]),
    user_name: Type.Union([Type.String(), Type.Null()]),
    device_name: Type.Union([Type.String(), Type.Null()]),
    posture_provider_id: Type.String({ format: 'uuid' }),
  },
  { ref: 'IruDevice', description: 'Device synced from Iru (formerly Kandji)' },
)

export type IruDevice = Static<typeof IruDeviceSchema>

export const PaginationMetadataSchema = Type.Object(
  {
    count: Type.Integer({ description: 'Total number of matching records', examples: [1] }),
    limit: Type.Integer({ description: 'Page size', examples: [10] }),
    next_page: Type.Union([
      Type.String({ description: 'Cursor to fetch the next page' }),
      Type.Null(),
    ]),
    prev_page: Type.Union([
      Type.String({ description: 'Cursor to fetch the previous page' }),
      Type.Null(),
    ]),
  },
  { ref: 'PaginationMetadata', description: 'Pagination metadata for paginated responses.' },
)

export type PaginationMetadata = Static<typeof PaginationMetadataSchema>

export const IruDeviceListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(IruDeviceSchema)),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  { ref: 'IruDeviceListResponse' },
)

export type IruDeviceListResponse = Static<typeof IruDeviceListResponseSchema>

export const ActorSchema = Type.Object(
  {
    allow_email_otp_sign_in: Type.Optional(
      Type.Boolean({ description: 'Allow Email OTP Sign In', examples: [false], default: false }),
    ),
    created_by_directory_id: Type.Union([
      Type.String({ format: 'uuid', description: 'Directory ID that created this actor' }),
      Type.Null(),
    ]),
    disabled_by_directory_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'Directory ID that disabled this actor because its user is inactive at the identity provider. The directory re-enables the actor when the user is active again. Null when the actor is enabled or was disabled by an admin.',
        readOnly: true,
      }),
      Type.Null(),
    ]),
    email: Type.Union([
      Type.String({ description: 'Actor Email', examples: ['john.doe@example.com'] }),
      Type.Null(),
    ]),
    id: Type.String({
      format: 'uuid',
      description: 'Actor ID',
      examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'When the actor was created',
      examples: ['2024-01-01T00:00:00Z'],
    }),
    is_disabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the actor is disabled',
        examples: [false],
        default: false,
      }),
    ),
    last_seen_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'Latest time the Actor was active: a Client of theirs connected, they signed in to the admin portal, or one of their API or OAuth tokens was used. Null when none of these was recorded, and always null in a delete response.',
        examples: ['2024-01-15T10:30:00Z'],
      }),
      Type.Null(),
    ]),
    name: Type.String({ description: 'Actor Name', examples: ['John Doe'] }),
    type: Type.Union(
      [
        Type.Literal('account_admin_user'),
        Type.Literal('account_user'),
        Type.Literal('api_client'),
        Type.Literal('service_account'),
      ],
      { description: 'Actor Type', examples: ['account_admin_user'] },
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'When the actor was last updated',
      examples: ['2024-01-15T10:30:00Z'],
    }),
  },
  { ref: 'Actor', description: 'Actor' },
)

export type Actor = Static<typeof ActorSchema>

export const ActorResponseSchema = Type.Object(
  { data: Type.Optional(ActorSchema) },
  { ref: 'ActorResponse', description: 'Response schema for single Actor' },
)

export type ActorResponse = Static<typeof ActorResponseSchema>

export const GoogleAuthProviderSchema = Type.Object(
  {
    account_id: Type.String({
      format: 'uuid',
      description: 'Account ID',
      examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'],
    }),
    client_session_lifetime_secs: Type.Union([
      Type.Integer({
        description: 'Client session lifetime in seconds. Null when the account default applies.',
        examples: [604800],
      }),
      Type.Null(),
    ]),
    context: Type.Union(
      [
        Type.Literal('clients_and_portal'),
        Type.Literal('clients_only'),
        Type.Literal('portal_only'),
      ],
      { description: 'Context', examples: ['clients_and_portal'] },
    ),
    id: Type.String({
      format: 'uuid',
      description: 'Provider ID',
      examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      examples: ['2025-01-01T00:00:00Z'],
    }),
    is_default: Type.Boolean({ description: 'Whether provider is default', examples: [true] }),
    is_disabled: Type.Boolean({ description: 'Whether provider is disabled', examples: [false] }),
    issuer: Type.String({ description: 'Issuer', examples: ['https://accounts.google.com'] }),
    name: Type.String({ description: 'Provider name', examples: ['Google'] }),
    portal_session_lifetime_secs: Type.Union([
      Type.Integer({
        description: 'Portal session lifetime in seconds. Null when the account default applies.',
        examples: [28800],
      }),
      Type.Null(),
    ]),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Update timestamp',
      examples: ['2025-01-15T10:30:00Z'],
    }),
    workspace_domains: Type.Array(Type.String(), {
      uniqueItems: true,
      description:
        'Verified Google Workspace domains allowed to sign in. Empty for personal-only providers and existing unrestricted providers.',
      readOnly: true,
    }),
  },
  { ref: 'GoogleAuthProvider', description: 'Google Auth Provider' },
)

export type GoogleAuthProvider = Static<typeof GoogleAuthProviderSchema>

export const GoogleAuthProviderListResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(GoogleAuthProviderSchema, { description: 'Google Auth Provider details' }),
    ),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  {
    ref: 'GoogleAuthProviderListResponse',
    description: 'Response schema for multiple Google Auth Providers',
  },
)

export type GoogleAuthProviderListResponse = Static<typeof GoogleAuthProviderListResponseSchema>

export const GroupSchema = Type.Object(
  {
    directory_id: Type.Union([
      Type.String({ format: 'uuid', description: 'Directory ID this group belongs to' }),
      Type.Null(),
    ]),
    email: Type.Union([
      Type.String({ description: 'Group email address for synced groups' }),
      Type.Null(),
    ]),
    entity_type: Type.Union([Type.Literal('group'), Type.Literal('org_unit')], {
      description: 'Entity type',
      examples: ['group'],
    }),
    id: Type.String({
      format: 'uuid',
      description: 'Group ID',
      examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    idp_id: Type.Union([
      Type.String({ description: 'Identity provider ID for synced groups' }),
      Type.Null(),
    ]),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      examples: ['2024-01-15T10:30:00Z'],
    }),
    name: Type.String({ description: 'Group Name', examples: ['Engineering'] }),
    synced_at: Type.Union([
      Type.String({ format: 'date-time', description: 'Last sync timestamp for synced groups' }),
      Type.Null(),
    ]),
    type: Type.Union([Type.Literal('managed'), Type.Literal('static')], {
      description:
        '`managed` for the built-in Everyone Group, which includes every user and admin Actor implicitly, has no explicit memberships, and cannot be updated or deleted. `static` for every other Group.',
      examples: ['static'],
      readOnly: true,
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Last update timestamp',
      examples: ['2024-01-15T10:30:00Z'],
    }),
  },
  { ref: 'Group', description: 'Group' },
)

export type Group = Static<typeof GroupSchema>

export const GroupResponseSchema = Type.Object(
  { data: Type.Optional(GroupSchema) },
  { ref: 'GroupResponse', description: 'Response schema for single Group' },
)

export type GroupResponse = Static<typeof GroupResponseSchema>

export const GoogleDirectorySchema = Type.Object(
  {
    account_id: Type.String({
      format: 'uuid',
      description: 'Account ID',
      examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'],
    }),
    disabled_reason: Type.Union([
      Type.String({ description: 'Reason for disabling' }),
      Type.Null(),
    ]),
    domain: Type.String({ description: 'Google Workspace domain', examples: ['example.com'] }),
    error_message: Type.Union([Type.String({ description: 'Last error message' }), Type.Null()]),
    errored_at: Type.Union([
      Type.String({ format: 'date-time', description: 'Last error timestamp' }),
      Type.Null(),
    ]),
    group_sync_mode: Type.Union(
      [Type.Literal('all'), Type.Literal('filtered'), Type.Literal('disabled')],
      { description: 'Group sync mode', examples: ['all'] },
    ),
    id: Type.String({
      format: 'uuid',
      description: 'Directory ID',
      examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    impersonation_email: Type.String({
      description: 'Impersonation email',
      examples: ['admin@example.com'],
    }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      examples: ['2025-01-01T00:00:00Z'],
    }),
    is_disabled: Type.Boolean({ description: 'Whether directory is disabled', examples: [false] }),
    name: Type.String({ description: 'Directory name', examples: ['Google'] }),
    orgunit_sync_enabled: Type.Boolean({
      description: 'Whether org unit sync is enabled',
      examples: [true],
    }),
    synced_at: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'Last sync timestamp',
        examples: ['2025-01-15T10:30:00Z'],
      }),
      Type.Null(),
    ]),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Update timestamp',
      examples: ['2025-01-15T10:30:00Z'],
    }),
  },
  { ref: 'GoogleDirectory', description: 'Google Directory' },
)

export type GoogleDirectory = Static<typeof GoogleDirectorySchema>

export const GoogleDirectoryResponseSchema = Type.Object(
  { data: Type.Optional(GoogleDirectorySchema) },
  { ref: 'GoogleDirectoryResponse', description: 'Response schema for single Google Directory' },
)

export type GoogleDirectoryResponse = Static<typeof GoogleDirectoryResponseSchema>

export const MembershipPutRequestSchema = Type.Object(
  {
    memberships: Type.Array(
      Type.Object({
        actor_id: Type.Optional(Type.String({ format: 'uuid', description: 'Actor ID' })),
      }),
      {
        examples: [
          [
            { actor_id: '4ddfa557-7dfc-484f-894c-2024ec3fe9f7' },
            { actor_id: '89d22f71-939d-442d-b148-897b730adfb4' },
          ],
        ],
      },
    ),
  },
  { ref: 'MembershipPutRequest', description: 'PUT body for updating Memberships' },
)

export type MembershipPutRequest = Static<typeof MembershipPutRequestSchema>

export const Ipv6NoValueDeviceComparisonSchema = Type.Object(
  {
    field: Type.Literal('firezone.ipv6', {
      description: 'ipv6 field; see PolicyPostureNode for platform applicability',
    }),
    op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
    value: Type.Optional(
      Type.Union([
        Type.Null({ description: 'Omit value or use null for this operator' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ipv6 no_value device comparison', additionalProperties: false },
)

export type Ipv6NoValueDeviceComparison = Static<typeof Ipv6NoValueDeviceComparisonSchema>

export const IruPostureProviderSchema = Type.Object(
  {
    account_id: Type.String({ format: 'uuid' }),
    disabled_reason: Type.Union([Type.String(), Type.Null()]),
    error_message: Type.Union([Type.String(), Type.Null()]),
    errored_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    id: Type.String({ format: 'uuid' }),
    inserted_at: Type.String({ format: 'date-time' }),
    is_disabled: Type.Boolean(),
    is_verified: Type.Boolean(),
    name: Type.String(),
    region: Type.Union([Type.Literal('us'), Type.Literal('eu')]),
    subdomain: Type.String(),
    synced_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    type: Type.Literal('iru'),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'IruPostureProvider', description: 'Iru (formerly Kandji) posture provider' },
)

export type IruPostureProvider = Static<typeof IruPostureProviderSchema>

export const Ipv4NoValueDeviceComparisonSchema = Type.Object(
  {
    field: Type.Literal('firezone.ipv4', {
      description: 'ipv4 field; see PolicyPostureNode for platform applicability',
    }),
    op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
    value: Type.Optional(
      Type.Union([
        Type.Null({ description: 'Omit value or use null for this operator' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ipv4 no_value device comparison', additionalProperties: false },
)

export type Ipv4NoValueDeviceComparison = Static<typeof Ipv4NoValueDeviceComparisonSchema>

export const IpListProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.last_external_ip_address'),
        Type.Literal('defender.last_ip_address'),
        Type.Literal('santa.last_preflight_ip'),
        Type.Literal('sentinelone.external_ip'),
        Type.Literal('sentinelone.last_ip_to_management'),
      ],
      { description: 'ip field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([Type.Literal('is_in_cidr'), Type.Literal('is_not_in_cidr')]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.Array(Type.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
  },
  { ref: 'ip list provider comparison', additionalProperties: false },
)

export type IpListProviderComparison = Static<typeof IpListProviderComparisonSchema>

export const SentinelOneDeviceSchema = Type.Object(
  {
    last_logged_in_user_name: Type.Union([Type.String(), Type.Null()]),
    sentinelone_id: Type.Union([Type.String(), Type.Null()]),
    user_actions_needed: Type.Union([Type.Array(Type.String()), Type.Null()]),
    operational_state: Type.Union([Type.String(), Type.Null()]),
    os_name: Type.Union([Type.String(), Type.Null()]),
    os_arch: Type.Union([Type.String(), Type.Null()]),
    remote_profiling_state: Type.Union([Type.String(), Type.Null()]),
    has_containerized_workload: Type.Union([Type.Boolean(), Type.Null()]),
    firewall_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    proxy_console: Type.Union([Type.Boolean(), Type.Null()]),
    model_name: Type.Union([Type.String(), Type.Null()]),
    infected: Type.Union([Type.Boolean(), Type.Null()]),
    proxy_deep_visibility: Type.Union([Type.Boolean(), Type.Null()]),
    console_migration_status: Type.Union([Type.String(), Type.Null()]),
    is_hyper_automate: Type.Union([Type.Boolean(), Type.Null()]),
    network_quarantine_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    scan_finished_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    is_active: Type.Union([Type.Boolean(), Type.Null()]),
    external_id: Type.Union([Type.String(), Type.Null()]),
    last_successful_scan_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    updated_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    os_username: Type.Union([Type.String(), Type.Null()]),
    active_protection: Type.Union([Type.Array(Type.String()), Type.Null()]),
    threat_reboot_required: Type.Union([Type.Boolean(), Type.Null()]),
    synced_at: Type.String({ format: 'date-time' }),
    inserted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    location_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    group_id: Type.Union([Type.String(), Type.Null()]),
    site_id: Type.Union([Type.String(), Type.Null()]),
    storage_name: Type.Union([Type.String(), Type.Null()]),
    machine_sid: Type.Union([Type.String(), Type.Null()]),
    remote_profiling_state_expires_at: Type.Union([
      Type.String({ format: 'date-time' }),
      Type.Null(),
    ]),
    group_name: Type.Union([Type.String(), Type.Null()]),
    allow_remote_shell: Type.Union([Type.Boolean(), Type.Null()]),
    tags: Type.Union([Type.Array(Type.Object({})), Type.Null()]),
    protected_pods_count: Type.Union([Type.Integer(), Type.Null()]),
    os_type: Type.Union([Type.String(), Type.Null()]),
    proxy_pac_file_usage: Type.Union([Type.Boolean(), Type.Null()]),
    serial_number: Type.Union([Type.String(), Type.Null()]),
    ad_computer_member_of: Type.Union([Type.Array(Type.String()), Type.Null()]),
    locations: Type.Union([Type.Array(Type.Object({})), Type.Null()]),
    installer_type: Type.Union([Type.String(), Type.Null()]),
    last_active_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    is_ad_connector: Type.Union([Type.Boolean(), Type.Null()]),
    ad_user_principal_name: Type.Union([Type.String(), Type.Null()]),
    core_count: Type.Union([Type.Integer(), Type.Null()]),
    detection_state: Type.Union([Type.String(), Type.Null()]),
    active_threats: Type.Union([Type.Integer(), Type.Null()]),
    is_decommissioned: Type.Union([Type.Boolean(), Type.Null()]),
    account_id: Type.String({ format: 'uuid' }),
    cpu_count: Type.Union([Type.Integer(), Type.Null()]),
    group_ip: Type.Union([Type.String(), Type.Null()]),
    protected_tasks_count: Type.Union([Type.Integer(), Type.Null()]),
    storage_type: Type.Union([Type.String(), Type.Null()]),
    account_name: Type.Union([Type.String(), Type.Null()]),
    ranger_status: Type.Union([Type.String(), Type.Null()]),
    scan_status: Type.Union([Type.String(), Type.Null()]),
    total_memory: Type.Union([Type.Integer(), Type.Null()]),
    encrypted_applications: Type.Union([Type.Boolean(), Type.Null()]),
    ad_last_user_distinguished_name: Type.Union([Type.String(), Type.Null()]),
    missing_permissions: Type.Union([Type.Array(Type.String()), Type.Null()]),
    is_uninstalled: Type.Union([Type.Boolean(), Type.Null()]),
    computer_name: Type.Union([Type.String(), Type.Null()]),
    scan_aborted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    in_remote_shell_session: Type.Union([Type.Boolean(), Type.Null()]),
    first_full_mode_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ad_last_user_member_of: Type.Union([Type.Array(Type.String()), Type.Null()]),
    ad_mail: Type.Union([Type.String(), Type.Null()]),
    external_ip: Type.Union([Type.String(), Type.Null()]),
    is_pending_uninstall: Type.Union([Type.Boolean(), Type.Null()]),
    sentinelone_account_id: Type.Union([Type.String(), Type.Null()]),
    last_ip_to_management: Type.Union([Type.String(), Type.Null()]),
    proxy_method: Type.Union([Type.String(), Type.Null()]),
    network_status: Type.Union([Type.String(), Type.Null()]),
    os_revision: Type.Union([Type.String(), Type.Null()]),
    agent_version: Type.Union([Type.String(), Type.Null()]),
    registered_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    is_up_to_date: Type.Union([Type.Boolean(), Type.Null()]),
    site_name: Type.Union([Type.String(), Type.Null()]),
    apps_vulnerability_status: Type.Union([Type.String(), Type.Null()]),
    domain: Type.Union([Type.String(), Type.Null()]),
    ad_computer_distinguished_name: Type.Union([Type.String(), Type.Null()]),
    os_start_time: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    mitigation_mode_suspicious: Type.Union([Type.String(), Type.Null()]),
    machine_type: Type.Union([Type.String(), Type.Null()]),
    uuid: Type.String(),
    ranger_version: Type.Union([Type.String(), Type.Null()]),
    mitigation_mode: Type.Union([Type.String(), Type.Null()]),
    operational_state_expires_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    network_interfaces: Type.Union([Type.Array(Type.Object({})), Type.Null()]),
    full_disk_scan_updated_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    cloud_providers: Type.Union([Type.Any(), Type.Null()]),
    posture_provider_id: Type.String({ format: 'uuid' }),
    scan_started_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    protected_containers_count: Type.Union([Type.Integer(), Type.Null()]),
    cpu_id: Type.Union([Type.String(), Type.Null()]),
    location_type: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'SentinelOneDevice', description: 'Endpoint agent synced from SentinelOne' },
)

export type SentinelOneDevice = Static<typeof SentinelOneDeviceSchema>

export const SentinelOneDeviceResponseSchema = Type.Object(
  { data: Type.Optional(SentinelOneDeviceSchema) },
  { ref: 'SentinelOneDeviceResponse' },
)

export type SentinelOneDeviceResponse = Static<typeof SentinelOneDeviceResponseSchema>

export const BooleanNoValueProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.enrolled'),
        Type.Literal('defender.entra_joined'),
        Type.Literal('defender.is_excluded'),
        Type.Literal('defender.is_potential_duplication'),
        Type.Literal('defender.os_up_to_date'),
        Type.Literal('intune.attestation_bit_locker_enabled'),
        Type.Literal('intune.attestation_boot_debugging'),
        Type.Literal('intune.attestation_code_integrity'),
        Type.Literal('intune.attestation_data_execution_policy_enabled'),
        Type.Literal('intune.attestation_early_launch_anti_malware_driver_protection'),
        Type.Literal('intune.attestation_operating_system_kernel_debugging'),
        Type.Literal('intune.attestation_safe_mode'),
        Type.Literal('intune.attestation_secure_boot'),
        Type.Literal('intune.attestation_supported'),
        Type.Literal('intune.attestation_test_signing'),
        Type.Literal('intune.attestation_virtual_secure_mode'),
        Type.Literal('intune.attestation_windows_pe'),
        Type.Literal('intune.config_manager_compliance_policy'),
        Type.Literal('intune.config_manager_device_configuration'),
        Type.Literal('intune.config_manager_inventory'),
        Type.Literal('intune.config_manager_modern_apps'),
        Type.Literal('intune.config_manager_resource_access'),
        Type.Literal('intune.config_manager_windows_update_for_business'),
        Type.Literal('intune.eas_activated'),
        Type.Literal('intune.enrolled'),
        Type.Literal('intune.entra_registered'),
        Type.Literal('intune.is_encrypted'),
        Type.Literal('intune.is_supervised'),
        Type.Literal('intune.jail_broken'),
        Type.Literal('intune.os_up_to_date'),
        Type.Literal('intune.require_user_enrollment_approval'),
        Type.Literal('iru.activation_lock_allowed_while_supervised'),
        Type.Literal('iru.activation_lock_bypass_code_failed'),
        Type.Literal('iru.activation_lock_supported'),
        Type.Literal('iru.agent_installed'),
        Type.Literal('iru.any_signed_os'),
        Type.Literal('iru.apple_silicon'),
        Type.Literal('iru.bootstrap_token_auth'),
        Type.Literal('iru.bootstrap_token_escrowed'),
        Type.Literal('iru.data_roaming'),
        Type.Literal('iru.device_activation_lock_enabled'),
        Type.Literal('iru.enrolled'),
        Type.Literal('iru.filevault_enabled'),
        Type.Literal('iru.filevault_key_escrowed'),
        Type.Literal('iru.filevault_regeneration_needed'),
        Type.Literal('iru.firewall_allow_signed_applications'),
        Type.Literal('iru.firewall_block_all_incoming'),
        Type.Literal('iru.firewall_enabled'),
        Type.Literal('iru.firewall_logging'),
        Type.Literal('iru.firewall_stealth_mode'),
        Type.Literal('iru.firewall_unloading'),
        Type.Literal('iru.gatekeeper_enabled'),
        Type.Literal('iru.gatekeeper_trusted_developers'),
        Type.Literal('iru.hotspot'),
        Type.Literal('iru.is_missing'),
        Type.Literal('iru.is_removed'),
        Type.Literal('iru.kext_requires_bootstrap_token'),
        Type.Literal('iru.mdm_enabled'),
        Type.Literal('iru.mdm_manages_kext'),
        Type.Literal('iru.os_up_to_date'),
        Type.Literal('iru.shared_ipad'),
        Type.Literal('iru.sip_enabled'),
        Type.Literal('iru.software_update_requires_bootstrap_token'),
        Type.Literal('iru.ssv_enabled'),
        Type.Literal('iru.user_activation_lock_enabled'),
        Type.Literal('iru.user_is_archived'),
        Type.Literal('iru.user_manages_kext'),
        Type.Literal('santa.enrolled'),
        Type.Literal('santa.os_up_to_date'),
        Type.Literal('sentinelone.allow_remote_shell'),
        Type.Literal('sentinelone.encrypted_applications'),
        Type.Literal('sentinelone.enrolled'),
        Type.Literal('sentinelone.firewall_enabled'),
        Type.Literal('sentinelone.has_containerized_workload'),
        Type.Literal('sentinelone.in_remote_shell_session'),
        Type.Literal('sentinelone.infected'),
        Type.Literal('sentinelone.is_active'),
        Type.Literal('sentinelone.is_ad_connector'),
        Type.Literal('sentinelone.is_decommissioned'),
        Type.Literal('sentinelone.is_hyper_automate'),
        Type.Literal('sentinelone.is_pending_uninstall'),
        Type.Literal('sentinelone.is_uninstalled'),
        Type.Literal('sentinelone.is_up_to_date'),
        Type.Literal('sentinelone.location_enabled'),
        Type.Literal('sentinelone.network_quarantine_enabled'),
        Type.Literal('sentinelone.os_up_to_date'),
        Type.Literal('sentinelone.proxy_console'),
        Type.Literal('sentinelone.proxy_deep_visibility'),
        Type.Literal('sentinelone.proxy_pac_file_usage'),
        Type.Literal('sentinelone.threat_reboot_required'),
        Type.Literal('sophos.cloned'),
        Type.Literal('sophos.enrolled'),
        Type.Literal('sophos.isolation_admin_isolated'),
        Type.Literal('sophos.isolation_self_isolated'),
        Type.Literal('sophos.online'),
        Type.Literal('sophos.os_is_server'),
        Type.Literal('sophos.os_up_to_date'),
        Type.Literal('sophos.tamper_protection_enabled'),
        Type.Literal('sophos.tamper_protection_supported'),
      ],
      { description: 'boolean field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.Optional(
      Type.Union([
        Type.Null({ description: 'Omit value or use null for this operator' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'boolean no_value provider comparison', additionalProperties: false },
)

export type BooleanNoValueProviderComparison = Static<typeof BooleanNoValueProviderComparisonSchema>

export const DeviceMembershipAllDevicesSchema = Type.Object(
  {
    device: Type.Object(
      {
        field: Type.Literal('account_id'),
        op: Type.Literal('eq'),
        value: Type.Object(
          { subject: Type.Literal('account_id') },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  {
    ref: 'DeviceMembershipAllDevices',
    additionalProperties: false,
    description: 'Every Client in the Account',
    examples: [{ device: { field: 'account_id', op: 'eq', value: { subject: 'account_id' } } }],
  },
)

export type DeviceMembershipAllDevices = Static<typeof DeviceMembershipAllDevicesSchema>

export const IntuneDeviceSchema = Type.Object(
  {
    device_registration_state: Type.Union([Type.String(), Type.Null()]),
    attestation_operating_system_rev_list_info: Type.Union([Type.String(), Type.Null()]),
    entra_registered: Type.Union([Type.Boolean(), Type.Null()]),
    attestation_boot_app_security_version: Type.Union([Type.String(), Type.Null()]),
    operating_system: Type.Union([Type.String(), Type.Null()]),
    is_supervised: Type.Union([Type.Boolean(), Type.Null()]),
    notes: Type.Union([Type.String(), Type.Null()]),
    free_storage_space_bytes: Type.Union([Type.Integer(), Type.Null()]),
    attestation_issued_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    config_manager_compliance_policy: Type.Union([Type.Boolean(), Type.Null()]),
    user_display_name: Type.Union([Type.String(), Type.Null()]),
    config_manager_device_configuration: Type.Union([Type.Boolean(), Type.Null()]),
    config_manager_inventory: Type.Union([Type.Boolean(), Type.Null()]),
    updated_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    enrolled_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    total_storage_space_bytes: Type.Union([Type.Integer(), Type.Null()]),
    attestation_operating_system_kernel_debugging: Type.Union([Type.Boolean(), Type.Null()]),
    attestation_data_execution_policy_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    ethernet_mac_address: Type.Union([Type.String(), Type.Null()]),
    synced_at: Type.String({ format: 'date-time' }),
    inserted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    attestation_health_status_mismatch_info: Type.Union([Type.String(), Type.Null()]),
    intune_id: Type.String(),
    management_certificate_expires_at: Type.Union([
      Type.String({ format: 'date-time' }),
      Type.Null(),
    ]),
    compliance_state: Type.Union([Type.String(), Type.Null()]),
    require_user_enrollment_approval: Type.Union([Type.Boolean(), Type.Null()]),
    attestation_code_integrity_check_version: Type.Union([Type.String(), Type.Null()]),
    attestation_pcr0: Type.Union([Type.String(), Type.Null()]),
    attestation_boot_revision_list_info: Type.Union([Type.String(), Type.Null()]),
    attestation_reset_count: Type.Union([Type.Integer(), Type.Null()]),
    attestation_safe_mode: Type.Union([Type.Boolean(), Type.Null()]),
    managed_device_owner_type: Type.Union([Type.String(), Type.Null()]),
    serial_number: Type.Union([Type.String(), Type.Null()]),
    attestation_secure_boot: Type.Union([Type.Boolean(), Type.Null()]),
    device_category_display_name: Type.Union([Type.String(), Type.Null()]),
    attestation_code_integrity_policy: Type.Union([Type.String(), Type.Null()]),
    attestation_virtual_secure_mode: Type.Union([Type.Boolean(), Type.Null()]),
    last_sync_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    is_encrypted: Type.Union([Type.Boolean(), Type.Null()]),
    eas_activated: Type.Union([Type.Boolean(), Type.Null()]),
    manufacturer: Type.Union([Type.String(), Type.Null()]),
    eas_activated_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    account_id: Type.String({ format: 'uuid' }),
    attestation_early_launch_anti_malware_driver_protection: Type.Union([
      Type.Boolean(),
      Type.Null(),
    ]),
    management_agent: Type.Union([Type.String(), Type.Null()]),
    attestation_tpm_version: Type.Union([Type.String(), Type.Null()]),
    management_state: Type.Union([Type.String(), Type.Null()]),
    wifi_mac_address: Type.Union([Type.String(), Type.Null()]),
    attestation_code_integrity: Type.Union([Type.Boolean(), Type.Null()]),
    user_principal_name: Type.Union([Type.String(), Type.Null()]),
    entra_device_id: Type.Union([Type.String(), Type.Null()]),
    android_security_patch_level: Type.Union([Type.String({ format: 'date' }), Type.Null()]),
    attestation_pcr_hash_algorithm: Type.Union([Type.String(), Type.Null()]),
    device_enrollment_type: Type.Union([Type.String(), Type.Null()]),
    subscriber_carrier: Type.Union([Type.String(), Type.Null()]),
    enrollment_profile_name: Type.Union([Type.String(), Type.Null()]),
    model: Type.Union([Type.String(), Type.Null()]),
    attestation_boot_manager_version: Type.Union([Type.String(), Type.Null()]),
    partner_reported_threat_state: Type.Union([Type.String(), Type.Null()]),
    config_manager_modern_apps: Type.Union([Type.Boolean(), Type.Null()]),
    user_id: Type.Union([Type.String(), Type.Null()]),
    jail_broken: Type.Union([Type.Boolean(), Type.Null()]),
    eas_device_id: Type.Union([Type.String(), Type.Null()]),
    exchange_last_successful_sync_at: Type.Union([
      Type.String({ format: 'date-time' }),
      Type.Null(),
    ]),
    attestation_bit_locker_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    attestation_content_version: Type.Union([Type.String(), Type.Null()]),
    exchange_access_state: Type.Union([Type.String(), Type.Null()]),
    managed_device_name: Type.Union([Type.String(), Type.Null()]),
    udid: Type.Union([Type.String(), Type.Null()]),
    attestation_secure_boot_config_policy_fingerprint: Type.Union([Type.String(), Type.Null()]),
    attestation_identity_key: Type.Union([Type.String(), Type.Null()]),
    attestation_boot_manager_security_version: Type.Union([Type.String(), Type.Null()]),
    compliance_grace_period_expiration_at: Type.Union([
      Type.String({ format: 'date-time' }),
      Type.Null(),
    ]),
    exchange_access_state_reason: Type.Union([Type.String(), Type.Null()]),
    attestation_windows_pe: Type.Union([Type.Boolean(), Type.Null()]),
    attestation_status: Type.Union([Type.String(), Type.Null()]),
    iccid: Type.Union([Type.String(), Type.Null()]),
    meid: Type.Union([Type.String(), Type.Null()]),
    attestation_supported: Type.Union([Type.Boolean(), Type.Null()]),
    attestation_test_signing: Type.Union([Type.Boolean(), Type.Null()]),
    attestation_boot_debugging: Type.Union([Type.Boolean(), Type.Null()]),
    phone_number: Type.Union([Type.String(), Type.Null()]),
    attestation_restart_count: Type.Union([Type.Integer(), Type.Null()]),
    imei: Type.Union([Type.String(), Type.Null()]),
    os_version: Type.Union([Type.String(), Type.Null()]),
    physical_memory_bytes: Type.Union([Type.Integer(), Type.Null()]),
    config_manager_windows_update_for_business: Type.Union([Type.Boolean(), Type.Null()]),
    email_address: Type.Union([Type.String(), Type.Null()]),
    device_name: Type.Union([Type.String(), Type.Null()]),
    posture_provider_id: Type.String({ format: 'uuid' }),
    config_manager_resource_access: Type.Union([Type.Boolean(), Type.Null()]),
  },
  { ref: 'IntuneDevice', description: 'Device synced from Microsoft Intune' },
)

export type IntuneDevice = Static<typeof IntuneDeviceSchema>

export const IntuneDeviceListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(IntuneDeviceSchema)),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  { ref: 'IntuneDeviceListResponse' },
)

export type IntuneDeviceListResponse = Static<typeof IntuneDeviceListResponseSchema>

export const DeviceMembershipActorGroupSchema = Type.Object(
  {
    actor_group: Type.Object(
      {
        field: Type.Literal('id'),
        op: Type.Literal('eq'),
        value: Type.String({ format: 'uuid', description: 'Group ID' }),
      },
      { additionalProperties: false },
    ),
  },
  {
    ref: 'DeviceMembershipActorGroup',
    additionalProperties: false,
    description: 'The Clients of every Actor in one Group',
    examples: [
      { actor_group: { field: 'id', op: 'eq', value: 'b3a1c6e2-5f4d-4e7a-9c8b-1d2e3f4a5b6c' } },
    ],
  },
)

export type DeviceMembershipActorGroup = Static<typeof DeviceMembershipActorGroupSchema>

export const PolicyConditionSchema = Type.Object(
  {
    operator: Type.Union(
      [
        Type.Literal('is_in'),
        Type.Literal('is_not_in'),
        Type.Literal('is_in_cidr'),
        Type.Literal('is_not_in_cidr'),
        Type.Literal('is_in_day_of_week_time_ranges'),
        Type.Literal('is'),
      ],
      { description: 'How the values are compared against the property', examples: ['is_in'] },
    ),
    property: Type.Union(
      [
        Type.Literal('remote_ip_location_region'),
        Type.Literal('remote_ip'),
        Type.Literal('auth_provider_id'),
        Type.Literal('current_utc_datetime'),
        Type.Literal('client_verified'),
      ],
      {
        description: 'The attribute of the connection being matched against',
        examples: ['remote_ip_location_region'],
      },
    ),
    values: Type.Array(Type.String(), {
      description: 'The values to compare against, interpreted per the property',
      examples: [['US', 'CA']],
    }),
  },
  {
    ref: 'PolicyCondition',
    description:
      'A condition that must be satisfied for the Policy to grant access.\n\nAll conditions on a Policy must evaluate to true for access to be\ngranted. A condition is made up of a `property`, an `operator`, and a\nlist of `values`. The valid operators and the meaning of `values`\ndepend on the `property`:\n\n* `remote_ip_location_region` with `is_in` / `is_not_in`: `values` are\n  ISO 3166-1 alpha-2 country codes, e.g. `["US", "CA"]`.\n* `remote_ip` with `is_in_cidr` / `is_not_in_cidr`: `values` are CIDR\n  ranges (IPv4 or IPv6), e.g. `["10.0.0.0/8", "2607:f8b0::/32"]`.\n* `auth_provider_id` with `is_in` / `is_not_in`: `values` are\n  authentication provider IDs (UUIDs).\n* `current_utc_datetime` with `is_in_day_of_week_time_ranges`: each\n  value is a `DAY/TIME_RANGES/TIMEZONE` string where `DAY` is one of\n  `M T W R F S U` (Monday through Sunday), `TIME_RANGES` is a\n  comma-separated list of `HH:MM-HH:MM` ranges, and `TIMEZONE` is an\n  IANA timezone name, e.g. `"M/09:00-17:00/America/New_York"`.\n* `client_verified` with `is`: `values` must be `["true"]`.\n',
  },
)

export type PolicyCondition = Static<typeof PolicyConditionSchema>

export const PolicyPostureLeafSchema = Type.Union(
  [
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.enrolled'),
            Type.Literal('defender.entra_joined'),
            Type.Literal('defender.is_excluded'),
            Type.Literal('defender.is_potential_duplication'),
            Type.Literal('defender.os_up_to_date'),
            Type.Literal('intune.attestation_bit_locker_enabled'),
            Type.Literal('intune.attestation_boot_debugging'),
            Type.Literal('intune.attestation_code_integrity'),
            Type.Literal('intune.attestation_data_execution_policy_enabled'),
            Type.Literal('intune.attestation_early_launch_anti_malware_driver_protection'),
            Type.Literal('intune.attestation_operating_system_kernel_debugging'),
            Type.Literal('intune.attestation_safe_mode'),
            Type.Literal('intune.attestation_secure_boot'),
            Type.Literal('intune.attestation_supported'),
            Type.Literal('intune.attestation_test_signing'),
            Type.Literal('intune.attestation_virtual_secure_mode'),
            Type.Literal('intune.attestation_windows_pe'),
            Type.Literal('intune.config_manager_compliance_policy'),
            Type.Literal('intune.config_manager_device_configuration'),
            Type.Literal('intune.config_manager_inventory'),
            Type.Literal('intune.config_manager_modern_apps'),
            Type.Literal('intune.config_manager_resource_access'),
            Type.Literal('intune.config_manager_windows_update_for_business'),
            Type.Literal('intune.eas_activated'),
            Type.Literal('intune.enrolled'),
            Type.Literal('intune.entra_registered'),
            Type.Literal('intune.is_encrypted'),
            Type.Literal('intune.is_supervised'),
            Type.Literal('intune.jail_broken'),
            Type.Literal('intune.os_up_to_date'),
            Type.Literal('intune.require_user_enrollment_approval'),
            Type.Literal('iru.activation_lock_allowed_while_supervised'),
            Type.Literal('iru.activation_lock_bypass_code_failed'),
            Type.Literal('iru.activation_lock_supported'),
            Type.Literal('iru.agent_installed'),
            Type.Literal('iru.any_signed_os'),
            Type.Literal('iru.apple_silicon'),
            Type.Literal('iru.bootstrap_token_auth'),
            Type.Literal('iru.bootstrap_token_escrowed'),
            Type.Literal('iru.data_roaming'),
            Type.Literal('iru.device_activation_lock_enabled'),
            Type.Literal('iru.enrolled'),
            Type.Literal('iru.filevault_enabled'),
            Type.Literal('iru.filevault_key_escrowed'),
            Type.Literal('iru.filevault_regeneration_needed'),
            Type.Literal('iru.firewall_allow_signed_applications'),
            Type.Literal('iru.firewall_block_all_incoming'),
            Type.Literal('iru.firewall_enabled'),
            Type.Literal('iru.firewall_logging'),
            Type.Literal('iru.firewall_stealth_mode'),
            Type.Literal('iru.firewall_unloading'),
            Type.Literal('iru.gatekeeper_enabled'),
            Type.Literal('iru.gatekeeper_trusted_developers'),
            Type.Literal('iru.hotspot'),
            Type.Literal('iru.is_missing'),
            Type.Literal('iru.is_removed'),
            Type.Literal('iru.kext_requires_bootstrap_token'),
            Type.Literal('iru.mdm_enabled'),
            Type.Literal('iru.mdm_manages_kext'),
            Type.Literal('iru.os_up_to_date'),
            Type.Literal('iru.shared_ipad'),
            Type.Literal('iru.sip_enabled'),
            Type.Literal('iru.software_update_requires_bootstrap_token'),
            Type.Literal('iru.ssv_enabled'),
            Type.Literal('iru.user_activation_lock_enabled'),
            Type.Literal('iru.user_is_archived'),
            Type.Literal('iru.user_manages_kext'),
            Type.Literal('santa.enrolled'),
            Type.Literal('santa.os_up_to_date'),
            Type.Literal('sentinelone.allow_remote_shell'),
            Type.Literal('sentinelone.encrypted_applications'),
            Type.Literal('sentinelone.enrolled'),
            Type.Literal('sentinelone.firewall_enabled'),
            Type.Literal('sentinelone.has_containerized_workload'),
            Type.Literal('sentinelone.in_remote_shell_session'),
            Type.Literal('sentinelone.infected'),
            Type.Literal('sentinelone.is_active'),
            Type.Literal('sentinelone.is_ad_connector'),
            Type.Literal('sentinelone.is_decommissioned'),
            Type.Literal('sentinelone.is_hyper_automate'),
            Type.Literal('sentinelone.is_pending_uninstall'),
            Type.Literal('sentinelone.is_uninstalled'),
            Type.Literal('sentinelone.is_up_to_date'),
            Type.Literal('sentinelone.location_enabled'),
            Type.Literal('sentinelone.network_quarantine_enabled'),
            Type.Literal('sentinelone.os_up_to_date'),
            Type.Literal('sentinelone.proxy_console'),
            Type.Literal('sentinelone.proxy_deep_visibility'),
            Type.Literal('sentinelone.proxy_pac_file_usage'),
            Type.Literal('sentinelone.threat_reboot_required'),
            Type.Literal('sophos.cloned'),
            Type.Literal('sophos.enrolled'),
            Type.Literal('sophos.isolation_admin_isolated'),
            Type.Literal('sophos.isolation_self_isolated'),
            Type.Literal('sophos.online'),
            Type.Literal('sophos.os_is_server'),
            Type.Literal('sophos.os_up_to_date'),
            Type.Literal('sophos.tamper_protection_enabled'),
            Type.Literal('sophos.tamper_protection_supported'),
          ],
          { description: 'boolean field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.Optional(
          Type.Union([
            Type.Null({ description: 'Omit value or use null for this operator' }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.enrolled'),
            Type.Literal('defender.entra_joined'),
            Type.Literal('defender.is_excluded'),
            Type.Literal('defender.is_potential_duplication'),
            Type.Literal('defender.os_up_to_date'),
            Type.Literal('intune.attestation_bit_locker_enabled'),
            Type.Literal('intune.attestation_boot_debugging'),
            Type.Literal('intune.attestation_code_integrity'),
            Type.Literal('intune.attestation_data_execution_policy_enabled'),
            Type.Literal('intune.attestation_early_launch_anti_malware_driver_protection'),
            Type.Literal('intune.attestation_operating_system_kernel_debugging'),
            Type.Literal('intune.attestation_safe_mode'),
            Type.Literal('intune.attestation_secure_boot'),
            Type.Literal('intune.attestation_supported'),
            Type.Literal('intune.attestation_test_signing'),
            Type.Literal('intune.attestation_virtual_secure_mode'),
            Type.Literal('intune.attestation_windows_pe'),
            Type.Literal('intune.config_manager_compliance_policy'),
            Type.Literal('intune.config_manager_device_configuration'),
            Type.Literal('intune.config_manager_inventory'),
            Type.Literal('intune.config_manager_modern_apps'),
            Type.Literal('intune.config_manager_resource_access'),
            Type.Literal('intune.config_manager_windows_update_for_business'),
            Type.Literal('intune.eas_activated'),
            Type.Literal('intune.enrolled'),
            Type.Literal('intune.entra_registered'),
            Type.Literal('intune.is_encrypted'),
            Type.Literal('intune.is_supervised'),
            Type.Literal('intune.jail_broken'),
            Type.Literal('intune.os_up_to_date'),
            Type.Literal('intune.require_user_enrollment_approval'),
            Type.Literal('iru.activation_lock_allowed_while_supervised'),
            Type.Literal('iru.activation_lock_bypass_code_failed'),
            Type.Literal('iru.activation_lock_supported'),
            Type.Literal('iru.agent_installed'),
            Type.Literal('iru.any_signed_os'),
            Type.Literal('iru.apple_silicon'),
            Type.Literal('iru.bootstrap_token_auth'),
            Type.Literal('iru.bootstrap_token_escrowed'),
            Type.Literal('iru.data_roaming'),
            Type.Literal('iru.device_activation_lock_enabled'),
            Type.Literal('iru.enrolled'),
            Type.Literal('iru.filevault_enabled'),
            Type.Literal('iru.filevault_key_escrowed'),
            Type.Literal('iru.filevault_regeneration_needed'),
            Type.Literal('iru.firewall_allow_signed_applications'),
            Type.Literal('iru.firewall_block_all_incoming'),
            Type.Literal('iru.firewall_enabled'),
            Type.Literal('iru.firewall_logging'),
            Type.Literal('iru.firewall_stealth_mode'),
            Type.Literal('iru.firewall_unloading'),
            Type.Literal('iru.gatekeeper_enabled'),
            Type.Literal('iru.gatekeeper_trusted_developers'),
            Type.Literal('iru.hotspot'),
            Type.Literal('iru.is_missing'),
            Type.Literal('iru.is_removed'),
            Type.Literal('iru.kext_requires_bootstrap_token'),
            Type.Literal('iru.mdm_enabled'),
            Type.Literal('iru.mdm_manages_kext'),
            Type.Literal('iru.os_up_to_date'),
            Type.Literal('iru.shared_ipad'),
            Type.Literal('iru.sip_enabled'),
            Type.Literal('iru.software_update_requires_bootstrap_token'),
            Type.Literal('iru.ssv_enabled'),
            Type.Literal('iru.user_activation_lock_enabled'),
            Type.Literal('iru.user_is_archived'),
            Type.Literal('iru.user_manages_kext'),
            Type.Literal('santa.enrolled'),
            Type.Literal('santa.os_up_to_date'),
            Type.Literal('sentinelone.allow_remote_shell'),
            Type.Literal('sentinelone.encrypted_applications'),
            Type.Literal('sentinelone.enrolled'),
            Type.Literal('sentinelone.firewall_enabled'),
            Type.Literal('sentinelone.has_containerized_workload'),
            Type.Literal('sentinelone.in_remote_shell_session'),
            Type.Literal('sentinelone.infected'),
            Type.Literal('sentinelone.is_active'),
            Type.Literal('sentinelone.is_ad_connector'),
            Type.Literal('sentinelone.is_decommissioned'),
            Type.Literal('sentinelone.is_hyper_automate'),
            Type.Literal('sentinelone.is_pending_uninstall'),
            Type.Literal('sentinelone.is_uninstalled'),
            Type.Literal('sentinelone.is_up_to_date'),
            Type.Literal('sentinelone.location_enabled'),
            Type.Literal('sentinelone.network_quarantine_enabled'),
            Type.Literal('sentinelone.os_up_to_date'),
            Type.Literal('sentinelone.proxy_console'),
            Type.Literal('sentinelone.proxy_deep_visibility'),
            Type.Literal('sentinelone.proxy_pac_file_usage'),
            Type.Literal('sentinelone.threat_reboot_required'),
            Type.Literal('sophos.cloned'),
            Type.Literal('sophos.enrolled'),
            Type.Literal('sophos.isolation_admin_isolated'),
            Type.Literal('sophos.isolation_self_isolated'),
            Type.Literal('sophos.online'),
            Type.Literal('sophos.os_is_server'),
            Type.Literal('sophos.os_up_to_date'),
            Type.Literal('sophos.tamper_protection_enabled'),
            Type.Literal('sophos.tamper_protection_supported'),
          ],
          { description: 'boolean field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Literal('is'),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.Boolean(),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.first_seen_at'),
            Type.Literal('defender.last_seen_at'),
            Type.Literal('intune.android_security_patch_level'),
            Type.Literal('intune.attestation_issued_at'),
            Type.Literal('intune.compliance_grace_period_expiration_at'),
            Type.Literal('intune.eas_activated_at'),
            Type.Literal('intune.enrolled_at'),
            Type.Literal('intune.exchange_last_successful_sync_at'),
            Type.Literal('intune.last_sync_at'),
            Type.Literal('intune.management_certificate_expires_at'),
            Type.Literal('iru.activation_lock_collected_at'),
            Type.Literal('iru.filevault_collected_at'),
            Type.Literal('iru.filevault_key_rotation_scheduled_at'),
            Type.Literal('iru.firewall_collected_at'),
            Type.Literal('iru.first_enrolled_at'),
            Type.Literal('iru.gatekeeper_collected_at'),
            Type.Literal('iru.inventory_collected_at'),
            Type.Literal('iru.last_check_in_at'),
            Type.Literal('iru.last_enrolled_at'),
            Type.Literal('iru.startup_settings_collected_at'),
            Type.Literal('santa.first_seen_at'),
            Type.Literal('santa.last_preflight_at'),
            Type.Literal('santa.last_sync_at'),
            Type.Literal('santa.rule_sync_at'),
            Type.Literal('santa.temporary_admin_mode_ends_at'),
            Type.Literal('santa.temporary_monitor_mode_ends_at'),
            Type.Literal('sentinelone.first_full_mode_at'),
            Type.Literal('sentinelone.full_disk_scan_updated_at'),
            Type.Literal('sentinelone.last_active_at'),
            Type.Literal('sentinelone.last_successful_scan_at'),
            Type.Literal('sentinelone.operational_state_expires_at'),
            Type.Literal('sentinelone.os_start_time'),
            Type.Literal('sentinelone.registered_at'),
            Type.Literal('sentinelone.remote_profiling_state_expires_at'),
            Type.Literal('sentinelone.scan_aborted_at'),
            Type.Literal('sentinelone.scan_finished_at'),
            Type.Literal('sentinelone.scan_started_at'),
            Type.Literal('sophos.last_agent_update_at'),
            Type.Literal('sophos.last_os_update_at'),
            Type.Literal('sophos.last_seen_at'),
          ],
          { description: 'datetime field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([Type.Literal('within_last'), Type.Literal('not_within_last')]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.String({
          maxLength: 1024,
          description: 'Positive ISO 8601 duration, such as PT24H or P30D',
        }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.first_seen_at'),
            Type.Literal('defender.last_seen_at'),
            Type.Literal('intune.android_security_patch_level'),
            Type.Literal('intune.attestation_issued_at'),
            Type.Literal('intune.compliance_grace_period_expiration_at'),
            Type.Literal('intune.eas_activated_at'),
            Type.Literal('intune.enrolled_at'),
            Type.Literal('intune.exchange_last_successful_sync_at'),
            Type.Literal('intune.last_sync_at'),
            Type.Literal('intune.management_certificate_expires_at'),
            Type.Literal('iru.activation_lock_collected_at'),
            Type.Literal('iru.filevault_collected_at'),
            Type.Literal('iru.filevault_key_rotation_scheduled_at'),
            Type.Literal('iru.firewall_collected_at'),
            Type.Literal('iru.first_enrolled_at'),
            Type.Literal('iru.gatekeeper_collected_at'),
            Type.Literal('iru.inventory_collected_at'),
            Type.Literal('iru.last_check_in_at'),
            Type.Literal('iru.last_enrolled_at'),
            Type.Literal('iru.startup_settings_collected_at'),
            Type.Literal('santa.first_seen_at'),
            Type.Literal('santa.last_preflight_at'),
            Type.Literal('santa.last_sync_at'),
            Type.Literal('santa.rule_sync_at'),
            Type.Literal('santa.temporary_admin_mode_ends_at'),
            Type.Literal('santa.temporary_monitor_mode_ends_at'),
            Type.Literal('sentinelone.first_full_mode_at'),
            Type.Literal('sentinelone.full_disk_scan_updated_at'),
            Type.Literal('sentinelone.last_active_at'),
            Type.Literal('sentinelone.last_successful_scan_at'),
            Type.Literal('sentinelone.operational_state_expires_at'),
            Type.Literal('sentinelone.os_start_time'),
            Type.Literal('sentinelone.registered_at'),
            Type.Literal('sentinelone.remote_profiling_state_expires_at'),
            Type.Literal('sentinelone.scan_aborted_at'),
            Type.Literal('sentinelone.scan_finished_at'),
            Type.Literal('sentinelone.scan_started_at'),
            Type.Literal('sophos.last_agent_update_at'),
            Type.Literal('sophos.last_os_update_at'),
            Type.Literal('sophos.last_seen_at'),
          ],
          { description: 'datetime field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.Optional(
          Type.Union([
            Type.Null({ description: 'Omit value or use null for this operator' }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.first_seen_at'),
            Type.Literal('defender.last_seen_at'),
            Type.Literal('intune.android_security_patch_level'),
            Type.Literal('intune.attestation_issued_at'),
            Type.Literal('intune.compliance_grace_period_expiration_at'),
            Type.Literal('intune.eas_activated_at'),
            Type.Literal('intune.enrolled_at'),
            Type.Literal('intune.exchange_last_successful_sync_at'),
            Type.Literal('intune.last_sync_at'),
            Type.Literal('intune.management_certificate_expires_at'),
            Type.Literal('iru.activation_lock_collected_at'),
            Type.Literal('iru.filevault_collected_at'),
            Type.Literal('iru.filevault_key_rotation_scheduled_at'),
            Type.Literal('iru.firewall_collected_at'),
            Type.Literal('iru.first_enrolled_at'),
            Type.Literal('iru.gatekeeper_collected_at'),
            Type.Literal('iru.inventory_collected_at'),
            Type.Literal('iru.last_check_in_at'),
            Type.Literal('iru.last_enrolled_at'),
            Type.Literal('iru.startup_settings_collected_at'),
            Type.Literal('santa.first_seen_at'),
            Type.Literal('santa.last_preflight_at'),
            Type.Literal('santa.last_sync_at'),
            Type.Literal('santa.rule_sync_at'),
            Type.Literal('santa.temporary_admin_mode_ends_at'),
            Type.Literal('santa.temporary_monitor_mode_ends_at'),
            Type.Literal('sentinelone.first_full_mode_at'),
            Type.Literal('sentinelone.full_disk_scan_updated_at'),
            Type.Literal('sentinelone.last_active_at'),
            Type.Literal('sentinelone.last_successful_scan_at'),
            Type.Literal('sentinelone.operational_state_expires_at'),
            Type.Literal('sentinelone.os_start_time'),
            Type.Literal('sentinelone.registered_at'),
            Type.Literal('sentinelone.remote_profiling_state_expires_at'),
            Type.Literal('sentinelone.scan_aborted_at'),
            Type.Literal('sentinelone.scan_finished_at'),
            Type.Literal('sentinelone.scan_started_at'),
            Type.Literal('sophos.last_agent_update_at'),
            Type.Literal('sophos.last_os_update_at'),
            Type.Literal('sophos.last_seen_at'),
          ],
          { description: 'datetime field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([Type.Literal('before'), Type.Literal('after')]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.String({ format: 'date-time', maxLength: 1024 }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Literal('firezone.last_attested_at', {
          description: 'datetime field; see PolicyPostureNode for platform applicability',
        }),
        op: Type.Union([Type.Literal('within_last'), Type.Literal('not_within_last')]),
        value: Type.String({
          maxLength: 1024,
          description: 'Positive ISO 8601 duration, such as PT24H or P30D',
        }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Literal('firezone.last_attested_at', {
          description: 'datetime field; see PolicyPostureNode for platform applicability',
        }),
        op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
        value: Type.Optional(
          Type.Union([
            Type.Null({ description: 'Omit value or use null for this operator' }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Literal('firezone.last_attested_at', {
          description: 'datetime field; see PolicyPostureNode for platform applicability',
        }),
        op: Type.Union([Type.Literal('before'), Type.Literal('after')]),
        value: Type.String({ format: 'date-time', maxLength: 1024 }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.device_value'),
            Type.Literal('defender.exclusion_reason'),
            Type.Literal('defender.exposure_level'),
            Type.Literal('defender.health_status'),
            Type.Literal('defender.managed_by'),
            Type.Literal('defender.managed_by_status'),
            Type.Literal('defender.onboarding_status'),
            Type.Literal('defender.os_architecture'),
            Type.Literal('defender.os_platform'),
            Type.Literal('defender.risk_score'),
            Type.Literal('intune.attestation_status'),
            Type.Literal('intune.compliance_state'),
            Type.Literal('intune.device_enrollment_type'),
            Type.Literal('intune.device_registration_state'),
            Type.Literal('intune.exchange_access_state'),
            Type.Literal('intune.exchange_access_state_reason'),
            Type.Literal('intune.managed_device_owner_type'),
            Type.Literal('intune.management_agent'),
            Type.Literal('intune.management_state'),
            Type.Literal('intune.partner_reported_threat_state'),
            Type.Literal('iru.cellular_technology'),
            Type.Literal('iru.device_family'),
            Type.Literal('iru.external_boot_level'),
            Type.Literal('iru.filevault_key_type'),
            Type.Literal('iru.firewall_logging_option'),
            Type.Literal('iru.lost_mode_status'),
            Type.Literal('iru.platform'),
            Type.Literal('iru.secure_boot_level'),
            Type.Literal('santa.configured_client_mode'),
            Type.Literal('santa.last_seen_client_mode'),
            Type.Literal('santa.os_type'),
            Type.Literal('sentinelone.apps_vulnerability_status'),
            Type.Literal('sentinelone.console_migration_status'),
            Type.Literal('sentinelone.detection_state'),
            Type.Literal('sentinelone.installer_type'),
            Type.Literal('sentinelone.location_type'),
            Type.Literal('sentinelone.machine_type'),
            Type.Literal('sentinelone.mitigation_mode'),
            Type.Literal('sentinelone.mitigation_mode_suspicious'),
            Type.Literal('sentinelone.network_status'),
            Type.Literal('sentinelone.operational_state'),
            Type.Literal('sentinelone.os_arch'),
            Type.Literal('sentinelone.os_type'),
            Type.Literal('sentinelone.proxy_method'),
            Type.Literal('sentinelone.ranger_status'),
            Type.Literal('sentinelone.remote_profiling_state'),
            Type.Literal('sentinelone.scan_status'),
            Type.Literal('sophos.cloud_provider'),
            Type.Literal('sophos.encryption_overall_status'),
            Type.Literal('sophos.health_overall'),
            Type.Literal('sophos.health_services_status'),
            Type.Literal('sophos.health_threats_status'),
            Type.Literal('sophos.isolation_status'),
            Type.Literal('sophos.lockdown_status'),
            Type.Literal('sophos.os_platform'),
            Type.Literal('sophos.type'),
          ],
          { description: 'enum_string field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([Type.Literal('is_in'), Type.Literal('is_not_in')]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.Array(Type.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.device_value'),
            Type.Literal('defender.exclusion_reason'),
            Type.Literal('defender.exposure_level'),
            Type.Literal('defender.health_status'),
            Type.Literal('defender.managed_by'),
            Type.Literal('defender.managed_by_status'),
            Type.Literal('defender.onboarding_status'),
            Type.Literal('defender.os_architecture'),
            Type.Literal('defender.os_platform'),
            Type.Literal('defender.risk_score'),
            Type.Literal('intune.attestation_status'),
            Type.Literal('intune.compliance_state'),
            Type.Literal('intune.device_enrollment_type'),
            Type.Literal('intune.device_registration_state'),
            Type.Literal('intune.exchange_access_state'),
            Type.Literal('intune.exchange_access_state_reason'),
            Type.Literal('intune.managed_device_owner_type'),
            Type.Literal('intune.management_agent'),
            Type.Literal('intune.management_state'),
            Type.Literal('intune.partner_reported_threat_state'),
            Type.Literal('iru.cellular_technology'),
            Type.Literal('iru.device_family'),
            Type.Literal('iru.external_boot_level'),
            Type.Literal('iru.filevault_key_type'),
            Type.Literal('iru.firewall_logging_option'),
            Type.Literal('iru.lost_mode_status'),
            Type.Literal('iru.platform'),
            Type.Literal('iru.secure_boot_level'),
            Type.Literal('santa.configured_client_mode'),
            Type.Literal('santa.last_seen_client_mode'),
            Type.Literal('santa.os_type'),
            Type.Literal('sentinelone.apps_vulnerability_status'),
            Type.Literal('sentinelone.console_migration_status'),
            Type.Literal('sentinelone.detection_state'),
            Type.Literal('sentinelone.installer_type'),
            Type.Literal('sentinelone.location_type'),
            Type.Literal('sentinelone.machine_type'),
            Type.Literal('sentinelone.mitigation_mode'),
            Type.Literal('sentinelone.mitigation_mode_suspicious'),
            Type.Literal('sentinelone.network_status'),
            Type.Literal('sentinelone.operational_state'),
            Type.Literal('sentinelone.os_arch'),
            Type.Literal('sentinelone.os_type'),
            Type.Literal('sentinelone.proxy_method'),
            Type.Literal('sentinelone.ranger_status'),
            Type.Literal('sentinelone.remote_profiling_state'),
            Type.Literal('sentinelone.scan_status'),
            Type.Literal('sophos.cloud_provider'),
            Type.Literal('sophos.encryption_overall_status'),
            Type.Literal('sophos.health_overall'),
            Type.Literal('sophos.health_services_status'),
            Type.Literal('sophos.health_threats_status'),
            Type.Literal('sophos.isolation_status'),
            Type.Literal('sophos.lockdown_status'),
            Type.Literal('sophos.os_platform'),
            Type.Literal('sophos.type'),
          ],
          { description: 'enum_string field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.Optional(
          Type.Union([
            Type.Null({ description: 'Omit value or use null for this operator' }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.device_value'),
            Type.Literal('defender.exclusion_reason'),
            Type.Literal('defender.exposure_level'),
            Type.Literal('defender.health_status'),
            Type.Literal('defender.managed_by'),
            Type.Literal('defender.managed_by_status'),
            Type.Literal('defender.onboarding_status'),
            Type.Literal('defender.os_architecture'),
            Type.Literal('defender.os_platform'),
            Type.Literal('defender.risk_score'),
            Type.Literal('intune.attestation_status'),
            Type.Literal('intune.compliance_state'),
            Type.Literal('intune.device_enrollment_type'),
            Type.Literal('intune.device_registration_state'),
            Type.Literal('intune.exchange_access_state'),
            Type.Literal('intune.exchange_access_state_reason'),
            Type.Literal('intune.managed_device_owner_type'),
            Type.Literal('intune.management_agent'),
            Type.Literal('intune.management_state'),
            Type.Literal('intune.partner_reported_threat_state'),
            Type.Literal('iru.cellular_technology'),
            Type.Literal('iru.device_family'),
            Type.Literal('iru.external_boot_level'),
            Type.Literal('iru.filevault_key_type'),
            Type.Literal('iru.firewall_logging_option'),
            Type.Literal('iru.lost_mode_status'),
            Type.Literal('iru.platform'),
            Type.Literal('iru.secure_boot_level'),
            Type.Literal('santa.configured_client_mode'),
            Type.Literal('santa.last_seen_client_mode'),
            Type.Literal('santa.os_type'),
            Type.Literal('sentinelone.apps_vulnerability_status'),
            Type.Literal('sentinelone.console_migration_status'),
            Type.Literal('sentinelone.detection_state'),
            Type.Literal('sentinelone.installer_type'),
            Type.Literal('sentinelone.location_type'),
            Type.Literal('sentinelone.machine_type'),
            Type.Literal('sentinelone.mitigation_mode'),
            Type.Literal('sentinelone.mitigation_mode_suspicious'),
            Type.Literal('sentinelone.network_status'),
            Type.Literal('sentinelone.operational_state'),
            Type.Literal('sentinelone.os_arch'),
            Type.Literal('sentinelone.os_type'),
            Type.Literal('sentinelone.proxy_method'),
            Type.Literal('sentinelone.ranger_status'),
            Type.Literal('sentinelone.remote_profiling_state'),
            Type.Literal('sentinelone.scan_status'),
            Type.Literal('sophos.cloud_provider'),
            Type.Literal('sophos.encryption_overall_status'),
            Type.Literal('sophos.health_overall'),
            Type.Literal('sophos.health_services_status'),
            Type.Literal('sophos.health_threats_status'),
            Type.Literal('sophos.isolation_status'),
            Type.Literal('sophos.lockdown_status'),
            Type.Literal('sophos.os_platform'),
            Type.Literal('sophos.type'),
          ],
          { description: 'enum_string field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([Type.Literal('matches'), Type.Literal('does_not_match')]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.String({
          maxLength: 256,
          description: 'Regular expression; at most 256 bytes',
        }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.device_value'),
            Type.Literal('defender.exclusion_reason'),
            Type.Literal('defender.exposure_level'),
            Type.Literal('defender.health_status'),
            Type.Literal('defender.managed_by'),
            Type.Literal('defender.managed_by_status'),
            Type.Literal('defender.onboarding_status'),
            Type.Literal('defender.os_architecture'),
            Type.Literal('defender.os_platform'),
            Type.Literal('defender.risk_score'),
            Type.Literal('intune.attestation_status'),
            Type.Literal('intune.compliance_state'),
            Type.Literal('intune.device_enrollment_type'),
            Type.Literal('intune.device_registration_state'),
            Type.Literal('intune.exchange_access_state'),
            Type.Literal('intune.exchange_access_state_reason'),
            Type.Literal('intune.managed_device_owner_type'),
            Type.Literal('intune.management_agent'),
            Type.Literal('intune.management_state'),
            Type.Literal('intune.partner_reported_threat_state'),
            Type.Literal('iru.cellular_technology'),
            Type.Literal('iru.device_family'),
            Type.Literal('iru.external_boot_level'),
            Type.Literal('iru.filevault_key_type'),
            Type.Literal('iru.firewall_logging_option'),
            Type.Literal('iru.lost_mode_status'),
            Type.Literal('iru.platform'),
            Type.Literal('iru.secure_boot_level'),
            Type.Literal('santa.configured_client_mode'),
            Type.Literal('santa.last_seen_client_mode'),
            Type.Literal('santa.os_type'),
            Type.Literal('sentinelone.apps_vulnerability_status'),
            Type.Literal('sentinelone.console_migration_status'),
            Type.Literal('sentinelone.detection_state'),
            Type.Literal('sentinelone.installer_type'),
            Type.Literal('sentinelone.location_type'),
            Type.Literal('sentinelone.machine_type'),
            Type.Literal('sentinelone.mitigation_mode'),
            Type.Literal('sentinelone.mitigation_mode_suspicious'),
            Type.Literal('sentinelone.network_status'),
            Type.Literal('sentinelone.operational_state'),
            Type.Literal('sentinelone.os_arch'),
            Type.Literal('sentinelone.os_type'),
            Type.Literal('sentinelone.proxy_method'),
            Type.Literal('sentinelone.ranger_status'),
            Type.Literal('sentinelone.remote_profiling_state'),
            Type.Literal('sentinelone.scan_status'),
            Type.Literal('sophos.cloud_provider'),
            Type.Literal('sophos.encryption_overall_status'),
            Type.Literal('sophos.health_overall'),
            Type.Literal('sophos.health_services_status'),
            Type.Literal('sophos.health_threats_status'),
            Type.Literal('sophos.isolation_status'),
            Type.Literal('sophos.lockdown_status'),
            Type.Literal('sophos.os_platform'),
            Type.Literal('sophos.type'),
          ],
          { description: 'enum_string field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([
          Type.Literal('is'),
          Type.Literal('is_not'),
          Type.Literal('contains'),
          Type.Literal('does_not_contain'),
          Type.Literal('starts_with'),
          Type.Literal('ends_with'),
        ]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.String({ maxLength: 1024 }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Literal('iru.device_capacity_gb', {
          description: 'float field; see PolicyPostureNode for platform applicability',
        }),
        op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.Optional(
          Type.Union([
            Type.Null({ description: 'Omit value or use null for this operator' }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Literal('iru.device_capacity_gb', {
          description: 'float field; see PolicyPostureNode for platform applicability',
        }),
        op: Type.Union([
          Type.Literal('eq'),
          Type.Literal('ne'),
          Type.Literal('gt'),
          Type.Literal('gte'),
          Type.Literal('lt'),
          Type.Literal('lte'),
        ]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.Number(),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.os_build'),
            Type.Literal('defender.rbac_group_id'),
            Type.Literal('intune.attestation_reset_count'),
            Type.Literal('intune.attestation_restart_count'),
            Type.Literal('intune.free_storage_space_bytes'),
            Type.Literal('intune.physical_memory_bytes'),
            Type.Literal('intune.total_storage_space_bytes'),
            Type.Literal('santa.sip_status'),
            Type.Literal('sentinelone.active_threats'),
            Type.Literal('sentinelone.core_count'),
            Type.Literal('sentinelone.cpu_count'),
            Type.Literal('sentinelone.protected_containers_count'),
            Type.Literal('sentinelone.protected_pods_count'),
            Type.Literal('sentinelone.protected_tasks_count'),
            Type.Literal('sentinelone.total_memory'),
            Type.Literal('sophos.os_build'),
            Type.Literal('sophos.os_major_version'),
            Type.Literal('sophos.os_minor_version'),
          ],
          { description: 'integer field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.Optional(
          Type.Union([
            Type.Null({ description: 'Omit value or use null for this operator' }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.os_build'),
            Type.Literal('defender.rbac_group_id'),
            Type.Literal('intune.attestation_reset_count'),
            Type.Literal('intune.attestation_restart_count'),
            Type.Literal('intune.free_storage_space_bytes'),
            Type.Literal('intune.physical_memory_bytes'),
            Type.Literal('intune.total_storage_space_bytes'),
            Type.Literal('santa.sip_status'),
            Type.Literal('sentinelone.active_threats'),
            Type.Literal('sentinelone.core_count'),
            Type.Literal('sentinelone.cpu_count'),
            Type.Literal('sentinelone.protected_containers_count'),
            Type.Literal('sentinelone.protected_pods_count'),
            Type.Literal('sentinelone.protected_tasks_count'),
            Type.Literal('sentinelone.total_memory'),
            Type.Literal('sophos.os_build'),
            Type.Literal('sophos.os_major_version'),
            Type.Literal('sophos.os_minor_version'),
          ],
          { description: 'integer field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([
          Type.Literal('eq'),
          Type.Literal('ne'),
          Type.Literal('gt'),
          Type.Literal('gte'),
          Type.Literal('lt'),
          Type.Literal('lte'),
        ]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.Integer(),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.last_external_ip_address'),
            Type.Literal('defender.last_ip_address'),
            Type.Literal('santa.last_preflight_ip'),
            Type.Literal('sentinelone.external_ip'),
            Type.Literal('sentinelone.last_ip_to_management'),
          ],
          { description: 'ip field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([Type.Literal('is_in_cidr'), Type.Literal('is_not_in_cidr')]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.Array(Type.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.last_external_ip_address'),
            Type.Literal('defender.last_ip_address'),
            Type.Literal('santa.last_preflight_ip'),
            Type.Literal('sentinelone.external_ip'),
            Type.Literal('sentinelone.last_ip_to_management'),
          ],
          { description: 'ip field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.Optional(
          Type.Union([
            Type.Null({ description: 'Omit value or use null for this operator' }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Literal('firezone.ipv4', {
          description: 'ipv4 field; see PolicyPostureNode for platform applicability',
        }),
        op: Type.Union([Type.Literal('is_in_cidr'), Type.Literal('is_not_in_cidr')]),
        value: Type.Array(Type.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Literal('firezone.ipv4', {
          description: 'ipv4 field; see PolicyPostureNode for platform applicability',
        }),
        op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
        value: Type.Optional(
          Type.Union([
            Type.Null({ description: 'Omit value or use null for this operator' }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Literal('firezone.ipv6', {
          description: 'ipv6 field; see PolicyPostureNode for platform applicability',
        }),
        op: Type.Union([Type.Literal('is_in_cidr'), Type.Literal('is_not_in_cidr')]),
        value: Type.Array(Type.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Literal('firezone.ipv6', {
          description: 'ipv6 field; see PolicyPostureNode for platform applicability',
        }),
        op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
        value: Type.Optional(
          Type.Union([
            Type.Null({ description: 'Omit value or use null for this operator' }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.ip_addresses'),
            Type.Literal('sentinelone.cloud_providers'),
            Type.Literal('sentinelone.locations'),
            Type.Literal('sentinelone.network_interfaces'),
            Type.Literal('sentinelone.tags'),
            Type.Literal('sophos.assigned_products'),
            Type.Literal('sophos.device_software'),
            Type.Literal('sophos.encryption_volumes'),
            Type.Literal('sophos.group_hierarchy'),
            Type.Literal('sophos.health_service_details'),
            Type.Literal('sophos.packages'),
            Type.Literal('sophos.tags'),
          ],
          { description: 'json field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([
          Type.Literal('is_empty'),
          Type.Literal('is_not_empty'),
          Type.Literal('exists'),
          Type.Literal('does_not_exist'),
        ]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.Optional(
          Type.Union([
            Type.Null({ description: 'Omit value or use null for this operator' }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.computer_dns_name'),
            Type.Literal('defender.defender_id'),
            Type.Literal('defender.entra_device_id'),
            Type.Literal('defender.os_processor'),
            Type.Literal('defender.rbac_group_name'),
            Type.Literal('defender.version'),
            Type.Literal('defender.vm_cloud_provider'),
            Type.Literal('defender.vm_id'),
            Type.Literal('defender.vm_resource_id'),
            Type.Literal('defender.vm_subscription_id'),
            Type.Literal('intune.attestation_boot_revision_list_info'),
            Type.Literal('intune.attestation_code_integrity_policy'),
            Type.Literal('intune.attestation_health_status_mismatch_info'),
            Type.Literal('intune.attestation_identity_key'),
            Type.Literal('intune.attestation_operating_system_rev_list_info'),
            Type.Literal('intune.attestation_pcr0'),
            Type.Literal('intune.attestation_pcr_hash_algorithm'),
            Type.Literal('intune.attestation_secure_boot_config_policy_fingerprint'),
            Type.Literal('intune.device_category_display_name'),
            Type.Literal('intune.device_name'),
            Type.Literal('intune.eas_device_id'),
            Type.Literal('intune.email_address'),
            Type.Literal('intune.enrollment_profile_name'),
            Type.Literal('intune.entra_device_id'),
            Type.Literal('intune.ethernet_mac_address'),
            Type.Literal('intune.iccid'),
            Type.Literal('intune.imei'),
            Type.Literal('intune.intune_id'),
            Type.Literal('intune.managed_device_name'),
            Type.Literal('intune.manufacturer'),
            Type.Literal('intune.meid'),
            Type.Literal('intune.model'),
            Type.Literal('intune.notes'),
            Type.Literal('intune.operating_system'),
            Type.Literal('intune.phone_number'),
            Type.Literal('intune.serial_number'),
            Type.Literal('intune.subscriber_carrier'),
            Type.Literal('intune.udid'),
            Type.Literal('intune.user_display_name'),
            Type.Literal('intune.user_id'),
            Type.Literal('intune.user_principal_name'),
            Type.Literal('intune.wifi_mac_address'),
            Type.Literal('iru.asset_tag'),
            Type.Literal('iru.blueprint_id'),
            Type.Literal('iru.blueprint_name'),
            Type.Literal('iru.device_name'),
            Type.Literal('iru.host_name'),
            Type.Literal('iru.iru_id'),
            Type.Literal('iru.local_hostname'),
            Type.Literal('iru.model'),
            Type.Literal('iru.model_identifier'),
            Type.Literal('iru.model_name'),
            Type.Literal('iru.os_build'),
            Type.Literal('iru.os_name'),
            Type.Literal('iru.serial_number'),
            Type.Literal('iru.supplemental_build_version'),
            Type.Literal('iru.user_email'),
            Type.Literal('iru.user_id'),
            Type.Literal('iru.user_name'),
            Type.Literal('santa.hostname'),
            Type.Literal('santa.machine_model'),
            Type.Literal('santa.os_build'),
            Type.Literal('santa.primary_user'),
            Type.Literal('santa.santa_id'),
            Type.Literal('santa.serial_number'),
            Type.Literal('santa.temporary_admin_mode_user'),
            Type.Literal('sentinelone.account_name'),
            Type.Literal('sentinelone.ad_computer_distinguished_name'),
            Type.Literal('sentinelone.ad_last_user_distinguished_name'),
            Type.Literal('sentinelone.ad_mail'),
            Type.Literal('sentinelone.ad_user_principal_name'),
            Type.Literal('sentinelone.computer_name'),
            Type.Literal('sentinelone.cpu_id'),
            Type.Literal('sentinelone.domain'),
            Type.Literal('sentinelone.external_id'),
            Type.Literal('sentinelone.group_id'),
            Type.Literal('sentinelone.group_ip'),
            Type.Literal('sentinelone.group_name'),
            Type.Literal('sentinelone.last_logged_in_user_name'),
            Type.Literal('sentinelone.machine_sid'),
            Type.Literal('sentinelone.model_name'),
            Type.Literal('sentinelone.os_name'),
            Type.Literal('sentinelone.os_username'),
            Type.Literal('sentinelone.sentinelone_account_id'),
            Type.Literal('sentinelone.sentinelone_id'),
            Type.Literal('sentinelone.serial_number'),
            Type.Literal('sentinelone.site_id'),
            Type.Literal('sentinelone.site_name'),
            Type.Literal('sentinelone.storage_name'),
            Type.Literal('sentinelone.storage_type'),
            Type.Literal('sentinelone.uuid'),
            Type.Literal('sophos.associated_person_id'),
            Type.Literal('sophos.associated_person_name'),
            Type.Literal('sophos.associated_person_via_login'),
            Type.Literal('sophos.cloud_instance_id'),
            Type.Literal('sophos.group_id'),
            Type.Literal('sophos.group_name'),
            Type.Literal('sophos.hostname'),
            Type.Literal('sophos.os_name'),
            Type.Literal('sophos.serial_number'),
            Type.Literal('sophos.sophos_id'),
          ],
          { description: 'string field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([Type.Literal('is_in'), Type.Literal('is_not_in')]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.Array(Type.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.computer_dns_name'),
            Type.Literal('defender.defender_id'),
            Type.Literal('defender.entra_device_id'),
            Type.Literal('defender.os_processor'),
            Type.Literal('defender.rbac_group_name'),
            Type.Literal('defender.version'),
            Type.Literal('defender.vm_cloud_provider'),
            Type.Literal('defender.vm_id'),
            Type.Literal('defender.vm_resource_id'),
            Type.Literal('defender.vm_subscription_id'),
            Type.Literal('intune.attestation_boot_revision_list_info'),
            Type.Literal('intune.attestation_code_integrity_policy'),
            Type.Literal('intune.attestation_health_status_mismatch_info'),
            Type.Literal('intune.attestation_identity_key'),
            Type.Literal('intune.attestation_operating_system_rev_list_info'),
            Type.Literal('intune.attestation_pcr0'),
            Type.Literal('intune.attestation_pcr_hash_algorithm'),
            Type.Literal('intune.attestation_secure_boot_config_policy_fingerprint'),
            Type.Literal('intune.device_category_display_name'),
            Type.Literal('intune.device_name'),
            Type.Literal('intune.eas_device_id'),
            Type.Literal('intune.email_address'),
            Type.Literal('intune.enrollment_profile_name'),
            Type.Literal('intune.entra_device_id'),
            Type.Literal('intune.ethernet_mac_address'),
            Type.Literal('intune.iccid'),
            Type.Literal('intune.imei'),
            Type.Literal('intune.intune_id'),
            Type.Literal('intune.managed_device_name'),
            Type.Literal('intune.manufacturer'),
            Type.Literal('intune.meid'),
            Type.Literal('intune.model'),
            Type.Literal('intune.notes'),
            Type.Literal('intune.operating_system'),
            Type.Literal('intune.phone_number'),
            Type.Literal('intune.serial_number'),
            Type.Literal('intune.subscriber_carrier'),
            Type.Literal('intune.udid'),
            Type.Literal('intune.user_display_name'),
            Type.Literal('intune.user_id'),
            Type.Literal('intune.user_principal_name'),
            Type.Literal('intune.wifi_mac_address'),
            Type.Literal('iru.asset_tag'),
            Type.Literal('iru.blueprint_id'),
            Type.Literal('iru.blueprint_name'),
            Type.Literal('iru.device_name'),
            Type.Literal('iru.host_name'),
            Type.Literal('iru.iru_id'),
            Type.Literal('iru.local_hostname'),
            Type.Literal('iru.model'),
            Type.Literal('iru.model_identifier'),
            Type.Literal('iru.model_name'),
            Type.Literal('iru.os_build'),
            Type.Literal('iru.os_name'),
            Type.Literal('iru.serial_number'),
            Type.Literal('iru.supplemental_build_version'),
            Type.Literal('iru.user_email'),
            Type.Literal('iru.user_id'),
            Type.Literal('iru.user_name'),
            Type.Literal('santa.hostname'),
            Type.Literal('santa.machine_model'),
            Type.Literal('santa.os_build'),
            Type.Literal('santa.primary_user'),
            Type.Literal('santa.santa_id'),
            Type.Literal('santa.serial_number'),
            Type.Literal('santa.temporary_admin_mode_user'),
            Type.Literal('sentinelone.account_name'),
            Type.Literal('sentinelone.ad_computer_distinguished_name'),
            Type.Literal('sentinelone.ad_last_user_distinguished_name'),
            Type.Literal('sentinelone.ad_mail'),
            Type.Literal('sentinelone.ad_user_principal_name'),
            Type.Literal('sentinelone.computer_name'),
            Type.Literal('sentinelone.cpu_id'),
            Type.Literal('sentinelone.domain'),
            Type.Literal('sentinelone.external_id'),
            Type.Literal('sentinelone.group_id'),
            Type.Literal('sentinelone.group_ip'),
            Type.Literal('sentinelone.group_name'),
            Type.Literal('sentinelone.last_logged_in_user_name'),
            Type.Literal('sentinelone.machine_sid'),
            Type.Literal('sentinelone.model_name'),
            Type.Literal('sentinelone.os_name'),
            Type.Literal('sentinelone.os_username'),
            Type.Literal('sentinelone.sentinelone_account_id'),
            Type.Literal('sentinelone.sentinelone_id'),
            Type.Literal('sentinelone.serial_number'),
            Type.Literal('sentinelone.site_id'),
            Type.Literal('sentinelone.site_name'),
            Type.Literal('sentinelone.storage_name'),
            Type.Literal('sentinelone.storage_type'),
            Type.Literal('sentinelone.uuid'),
            Type.Literal('sophos.associated_person_id'),
            Type.Literal('sophos.associated_person_name'),
            Type.Literal('sophos.associated_person_via_login'),
            Type.Literal('sophos.cloud_instance_id'),
            Type.Literal('sophos.group_id'),
            Type.Literal('sophos.group_name'),
            Type.Literal('sophos.hostname'),
            Type.Literal('sophos.os_name'),
            Type.Literal('sophos.serial_number'),
            Type.Literal('sophos.sophos_id'),
          ],
          { description: 'string field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.Optional(
          Type.Union([
            Type.Null({ description: 'Omit value or use null for this operator' }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.computer_dns_name'),
            Type.Literal('defender.defender_id'),
            Type.Literal('defender.entra_device_id'),
            Type.Literal('defender.os_processor'),
            Type.Literal('defender.rbac_group_name'),
            Type.Literal('defender.version'),
            Type.Literal('defender.vm_cloud_provider'),
            Type.Literal('defender.vm_id'),
            Type.Literal('defender.vm_resource_id'),
            Type.Literal('defender.vm_subscription_id'),
            Type.Literal('intune.attestation_boot_revision_list_info'),
            Type.Literal('intune.attestation_code_integrity_policy'),
            Type.Literal('intune.attestation_health_status_mismatch_info'),
            Type.Literal('intune.attestation_identity_key'),
            Type.Literal('intune.attestation_operating_system_rev_list_info'),
            Type.Literal('intune.attestation_pcr0'),
            Type.Literal('intune.attestation_pcr_hash_algorithm'),
            Type.Literal('intune.attestation_secure_boot_config_policy_fingerprint'),
            Type.Literal('intune.device_category_display_name'),
            Type.Literal('intune.device_name'),
            Type.Literal('intune.eas_device_id'),
            Type.Literal('intune.email_address'),
            Type.Literal('intune.enrollment_profile_name'),
            Type.Literal('intune.entra_device_id'),
            Type.Literal('intune.ethernet_mac_address'),
            Type.Literal('intune.iccid'),
            Type.Literal('intune.imei'),
            Type.Literal('intune.intune_id'),
            Type.Literal('intune.managed_device_name'),
            Type.Literal('intune.manufacturer'),
            Type.Literal('intune.meid'),
            Type.Literal('intune.model'),
            Type.Literal('intune.notes'),
            Type.Literal('intune.operating_system'),
            Type.Literal('intune.phone_number'),
            Type.Literal('intune.serial_number'),
            Type.Literal('intune.subscriber_carrier'),
            Type.Literal('intune.udid'),
            Type.Literal('intune.user_display_name'),
            Type.Literal('intune.user_id'),
            Type.Literal('intune.user_principal_name'),
            Type.Literal('intune.wifi_mac_address'),
            Type.Literal('iru.asset_tag'),
            Type.Literal('iru.blueprint_id'),
            Type.Literal('iru.blueprint_name'),
            Type.Literal('iru.device_name'),
            Type.Literal('iru.host_name'),
            Type.Literal('iru.iru_id'),
            Type.Literal('iru.local_hostname'),
            Type.Literal('iru.model'),
            Type.Literal('iru.model_identifier'),
            Type.Literal('iru.model_name'),
            Type.Literal('iru.os_build'),
            Type.Literal('iru.os_name'),
            Type.Literal('iru.serial_number'),
            Type.Literal('iru.supplemental_build_version'),
            Type.Literal('iru.user_email'),
            Type.Literal('iru.user_id'),
            Type.Literal('iru.user_name'),
            Type.Literal('santa.hostname'),
            Type.Literal('santa.machine_model'),
            Type.Literal('santa.os_build'),
            Type.Literal('santa.primary_user'),
            Type.Literal('santa.santa_id'),
            Type.Literal('santa.serial_number'),
            Type.Literal('santa.temporary_admin_mode_user'),
            Type.Literal('sentinelone.account_name'),
            Type.Literal('sentinelone.ad_computer_distinguished_name'),
            Type.Literal('sentinelone.ad_last_user_distinguished_name'),
            Type.Literal('sentinelone.ad_mail'),
            Type.Literal('sentinelone.ad_user_principal_name'),
            Type.Literal('sentinelone.computer_name'),
            Type.Literal('sentinelone.cpu_id'),
            Type.Literal('sentinelone.domain'),
            Type.Literal('sentinelone.external_id'),
            Type.Literal('sentinelone.group_id'),
            Type.Literal('sentinelone.group_ip'),
            Type.Literal('sentinelone.group_name'),
            Type.Literal('sentinelone.last_logged_in_user_name'),
            Type.Literal('sentinelone.machine_sid'),
            Type.Literal('sentinelone.model_name'),
            Type.Literal('sentinelone.os_name'),
            Type.Literal('sentinelone.os_username'),
            Type.Literal('sentinelone.sentinelone_account_id'),
            Type.Literal('sentinelone.sentinelone_id'),
            Type.Literal('sentinelone.serial_number'),
            Type.Literal('sentinelone.site_id'),
            Type.Literal('sentinelone.site_name'),
            Type.Literal('sentinelone.storage_name'),
            Type.Literal('sentinelone.storage_type'),
            Type.Literal('sentinelone.uuid'),
            Type.Literal('sophos.associated_person_id'),
            Type.Literal('sophos.associated_person_name'),
            Type.Literal('sophos.associated_person_via_login'),
            Type.Literal('sophos.cloud_instance_id'),
            Type.Literal('sophos.group_id'),
            Type.Literal('sophos.group_name'),
            Type.Literal('sophos.hostname'),
            Type.Literal('sophos.os_name'),
            Type.Literal('sophos.serial_number'),
            Type.Literal('sophos.sophos_id'),
          ],
          { description: 'string field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([Type.Literal('matches'), Type.Literal('does_not_match')]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.String({
          maxLength: 256,
          description: 'Regular expression; at most 256 bytes',
        }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.computer_dns_name'),
            Type.Literal('defender.defender_id'),
            Type.Literal('defender.entra_device_id'),
            Type.Literal('defender.os_processor'),
            Type.Literal('defender.rbac_group_name'),
            Type.Literal('defender.version'),
            Type.Literal('defender.vm_cloud_provider'),
            Type.Literal('defender.vm_id'),
            Type.Literal('defender.vm_resource_id'),
            Type.Literal('defender.vm_subscription_id'),
            Type.Literal('intune.attestation_boot_revision_list_info'),
            Type.Literal('intune.attestation_code_integrity_policy'),
            Type.Literal('intune.attestation_health_status_mismatch_info'),
            Type.Literal('intune.attestation_identity_key'),
            Type.Literal('intune.attestation_operating_system_rev_list_info'),
            Type.Literal('intune.attestation_pcr0'),
            Type.Literal('intune.attestation_pcr_hash_algorithm'),
            Type.Literal('intune.attestation_secure_boot_config_policy_fingerprint'),
            Type.Literal('intune.device_category_display_name'),
            Type.Literal('intune.device_name'),
            Type.Literal('intune.eas_device_id'),
            Type.Literal('intune.email_address'),
            Type.Literal('intune.enrollment_profile_name'),
            Type.Literal('intune.entra_device_id'),
            Type.Literal('intune.ethernet_mac_address'),
            Type.Literal('intune.iccid'),
            Type.Literal('intune.imei'),
            Type.Literal('intune.intune_id'),
            Type.Literal('intune.managed_device_name'),
            Type.Literal('intune.manufacturer'),
            Type.Literal('intune.meid'),
            Type.Literal('intune.model'),
            Type.Literal('intune.notes'),
            Type.Literal('intune.operating_system'),
            Type.Literal('intune.phone_number'),
            Type.Literal('intune.serial_number'),
            Type.Literal('intune.subscriber_carrier'),
            Type.Literal('intune.udid'),
            Type.Literal('intune.user_display_name'),
            Type.Literal('intune.user_id'),
            Type.Literal('intune.user_principal_name'),
            Type.Literal('intune.wifi_mac_address'),
            Type.Literal('iru.asset_tag'),
            Type.Literal('iru.blueprint_id'),
            Type.Literal('iru.blueprint_name'),
            Type.Literal('iru.device_name'),
            Type.Literal('iru.host_name'),
            Type.Literal('iru.iru_id'),
            Type.Literal('iru.local_hostname'),
            Type.Literal('iru.model'),
            Type.Literal('iru.model_identifier'),
            Type.Literal('iru.model_name'),
            Type.Literal('iru.os_build'),
            Type.Literal('iru.os_name'),
            Type.Literal('iru.serial_number'),
            Type.Literal('iru.supplemental_build_version'),
            Type.Literal('iru.user_email'),
            Type.Literal('iru.user_id'),
            Type.Literal('iru.user_name'),
            Type.Literal('santa.hostname'),
            Type.Literal('santa.machine_model'),
            Type.Literal('santa.os_build'),
            Type.Literal('santa.primary_user'),
            Type.Literal('santa.santa_id'),
            Type.Literal('santa.serial_number'),
            Type.Literal('santa.temporary_admin_mode_user'),
            Type.Literal('sentinelone.account_name'),
            Type.Literal('sentinelone.ad_computer_distinguished_name'),
            Type.Literal('sentinelone.ad_last_user_distinguished_name'),
            Type.Literal('sentinelone.ad_mail'),
            Type.Literal('sentinelone.ad_user_principal_name'),
            Type.Literal('sentinelone.computer_name'),
            Type.Literal('sentinelone.cpu_id'),
            Type.Literal('sentinelone.domain'),
            Type.Literal('sentinelone.external_id'),
            Type.Literal('sentinelone.group_id'),
            Type.Literal('sentinelone.group_ip'),
            Type.Literal('sentinelone.group_name'),
            Type.Literal('sentinelone.last_logged_in_user_name'),
            Type.Literal('sentinelone.machine_sid'),
            Type.Literal('sentinelone.model_name'),
            Type.Literal('sentinelone.os_name'),
            Type.Literal('sentinelone.os_username'),
            Type.Literal('sentinelone.sentinelone_account_id'),
            Type.Literal('sentinelone.sentinelone_id'),
            Type.Literal('sentinelone.serial_number'),
            Type.Literal('sentinelone.site_id'),
            Type.Literal('sentinelone.site_name'),
            Type.Literal('sentinelone.storage_name'),
            Type.Literal('sentinelone.storage_type'),
            Type.Literal('sentinelone.uuid'),
            Type.Literal('sophos.associated_person_id'),
            Type.Literal('sophos.associated_person_name'),
            Type.Literal('sophos.associated_person_via_login'),
            Type.Literal('sophos.cloud_instance_id'),
            Type.Literal('sophos.group_id'),
            Type.Literal('sophos.group_name'),
            Type.Literal('sophos.hostname'),
            Type.Literal('sophos.os_name'),
            Type.Literal('sophos.serial_number'),
            Type.Literal('sophos.sophos_id'),
          ],
          { description: 'string field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([
          Type.Literal('is'),
          Type.Literal('is_not'),
          Type.Literal('contains'),
          Type.Literal('does_not_contain'),
          Type.Literal('starts_with'),
          Type.Literal('ends_with'),
        ]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.String({ maxLength: 1024 }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('firezone.device_serial'),
            Type.Literal('firezone.device_uuid'),
            Type.Literal('firezone.hostname'),
            Type.Literal('firezone.identifier_for_vendor'),
            Type.Literal('firezone.last_attested_cert_fingerprint'),
            Type.Literal('firezone.last_attested_cert_serial'),
            Type.Literal('firezone.last_attested_device_serial'),
            Type.Literal('firezone.last_attested_device_uuid'),
            Type.Literal('firezone.last_attested_mdm_device_id'),
            Type.Literal('firezone.last_seen_remote_ip_location_city'),
            Type.Literal('firezone.last_seen_user_agent'),
            Type.Literal('firezone.name'),
          ],
          { description: 'string field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([Type.Literal('is_in'), Type.Literal('is_not_in')]),
        value: Type.Array(Type.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('firezone.device_serial'),
            Type.Literal('firezone.device_uuid'),
            Type.Literal('firezone.hostname'),
            Type.Literal('firezone.identifier_for_vendor'),
            Type.Literal('firezone.last_attested_cert_fingerprint'),
            Type.Literal('firezone.last_attested_cert_serial'),
            Type.Literal('firezone.last_attested_device_serial'),
            Type.Literal('firezone.last_attested_device_uuid'),
            Type.Literal('firezone.last_attested_mdm_device_id'),
            Type.Literal('firezone.last_seen_remote_ip_location_city'),
            Type.Literal('firezone.last_seen_user_agent'),
            Type.Literal('firezone.name'),
          ],
          { description: 'string field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
        value: Type.Optional(
          Type.Union([
            Type.Null({ description: 'Omit value or use null for this operator' }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('firezone.device_serial'),
            Type.Literal('firezone.device_uuid'),
            Type.Literal('firezone.hostname'),
            Type.Literal('firezone.identifier_for_vendor'),
            Type.Literal('firezone.last_attested_cert_fingerprint'),
            Type.Literal('firezone.last_attested_cert_serial'),
            Type.Literal('firezone.last_attested_device_serial'),
            Type.Literal('firezone.last_attested_device_uuid'),
            Type.Literal('firezone.last_attested_mdm_device_id'),
            Type.Literal('firezone.last_seen_remote_ip_location_city'),
            Type.Literal('firezone.last_seen_user_agent'),
            Type.Literal('firezone.name'),
          ],
          { description: 'string field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([Type.Literal('matches'), Type.Literal('does_not_match')]),
        value: Type.String({
          maxLength: 256,
          description: 'Regular expression; at most 256 bytes',
        }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('firezone.device_serial'),
            Type.Literal('firezone.device_uuid'),
            Type.Literal('firezone.hostname'),
            Type.Literal('firezone.identifier_for_vendor'),
            Type.Literal('firezone.last_attested_cert_fingerprint'),
            Type.Literal('firezone.last_attested_cert_serial'),
            Type.Literal('firezone.last_attested_device_serial'),
            Type.Literal('firezone.last_attested_device_uuid'),
            Type.Literal('firezone.last_attested_mdm_device_id'),
            Type.Literal('firezone.last_seen_remote_ip_location_city'),
            Type.Literal('firezone.last_seen_user_agent'),
            Type.Literal('firezone.name'),
          ],
          { description: 'string field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([
          Type.Literal('is'),
          Type.Literal('is_not'),
          Type.Literal('contains'),
          Type.Literal('does_not_contain'),
          Type.Literal('starts_with'),
          Type.Literal('ends_with'),
        ]),
        value: Type.String({ maxLength: 1024 }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.machine_tags'),
            Type.Literal('iru.tags'),
            Type.Literal('santa.primary_user_groups'),
            Type.Literal('santa.tags'),
            Type.Literal('sentinelone.active_protection'),
            Type.Literal('sentinelone.ad_computer_member_of'),
            Type.Literal('sentinelone.ad_last_user_member_of'),
            Type.Literal('sentinelone.missing_permissions'),
            Type.Literal('sentinelone.user_actions_needed'),
            Type.Literal('sophos.ipv4_addresses'),
            Type.Literal('sophos.ipv6_addresses'),
            Type.Literal('sophos.mac_addresses'),
          ],
          { description: 'string_array field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([Type.Literal('contains_any_of'), Type.Literal('contains_all_of')]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.Array(Type.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.machine_tags'),
            Type.Literal('iru.tags'),
            Type.Literal('santa.primary_user_groups'),
            Type.Literal('santa.tags'),
            Type.Literal('sentinelone.active_protection'),
            Type.Literal('sentinelone.ad_computer_member_of'),
            Type.Literal('sentinelone.ad_last_user_member_of'),
            Type.Literal('sentinelone.missing_permissions'),
            Type.Literal('sentinelone.user_actions_needed'),
            Type.Literal('sophos.ipv4_addresses'),
            Type.Literal('sophos.ipv6_addresses'),
            Type.Literal('sophos.mac_addresses'),
          ],
          { description: 'string_array field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([
          Type.Literal('is_empty'),
          Type.Literal('is_not_empty'),
          Type.Literal('exists'),
          Type.Literal('does_not_exist'),
        ]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.Optional(
          Type.Union([
            Type.Null({ description: 'Omit value or use null for this operator' }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.machine_tags'),
            Type.Literal('iru.tags'),
            Type.Literal('santa.primary_user_groups'),
            Type.Literal('santa.tags'),
            Type.Literal('sentinelone.active_protection'),
            Type.Literal('sentinelone.ad_computer_member_of'),
            Type.Literal('sentinelone.ad_last_user_member_of'),
            Type.Literal('sentinelone.missing_permissions'),
            Type.Literal('sentinelone.user_actions_needed'),
            Type.Literal('sophos.ipv4_addresses'),
            Type.Literal('sophos.ipv6_addresses'),
            Type.Literal('sophos.mac_addresses'),
          ],
          { description: 'string_array field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([Type.Literal('contains'), Type.Literal('does_not_contain')]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.String({ maxLength: 1024 }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.agent_version'),
            Type.Literal('intune.attestation_boot_app_security_version'),
            Type.Literal('intune.attestation_boot_manager_security_version'),
            Type.Literal('intune.attestation_boot_manager_version'),
            Type.Literal('intune.attestation_code_integrity_check_version'),
            Type.Literal('intune.attestation_content_version'),
            Type.Literal('intune.attestation_tpm_version'),
            Type.Literal('intune.os_version'),
            Type.Literal('iru.agent_version'),
            Type.Literal('iru.display_os_version'),
            Type.Literal('iru.firewall_version'),
            Type.Literal('iru.gatekeeper_opaque_version'),
            Type.Literal('iru.gatekeeper_version'),
            Type.Literal('iru.malware_removal_tool_version'),
            Type.Literal('iru.os_version'),
            Type.Literal('iru.supplemental_os_version_extra'),
            Type.Literal('iru.xprotect_version'),
            Type.Literal('santa.os_version'),
            Type.Literal('santa.santa_version'),
            Type.Literal('santa.santanetd_version'),
            Type.Literal('sentinelone.agent_version'),
            Type.Literal('sentinelone.os_revision'),
            Type.Literal('sentinelone.ranger_version'),
          ],
          { description: 'version field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.Optional(
          Type.Union([
            Type.Null({ description: 'Omit value or use null for this operator' }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Union(
          [
            Type.Literal('defender.agent_version'),
            Type.Literal('intune.attestation_boot_app_security_version'),
            Type.Literal('intune.attestation_boot_manager_security_version'),
            Type.Literal('intune.attestation_boot_manager_version'),
            Type.Literal('intune.attestation_code_integrity_check_version'),
            Type.Literal('intune.attestation_content_version'),
            Type.Literal('intune.attestation_tpm_version'),
            Type.Literal('intune.os_version'),
            Type.Literal('iru.agent_version'),
            Type.Literal('iru.display_os_version'),
            Type.Literal('iru.firewall_version'),
            Type.Literal('iru.gatekeeper_opaque_version'),
            Type.Literal('iru.gatekeeper_version'),
            Type.Literal('iru.malware_removal_tool_version'),
            Type.Literal('iru.os_version'),
            Type.Literal('iru.supplemental_os_version_extra'),
            Type.Literal('iru.xprotect_version'),
            Type.Literal('santa.os_version'),
            Type.Literal('santa.santa_version'),
            Type.Literal('santa.santanetd_version'),
            Type.Literal('sentinelone.agent_version'),
            Type.Literal('sentinelone.os_revision'),
            Type.Literal('sentinelone.ranger_version'),
          ],
          { description: 'version field; see PolicyPostureNode for platform applicability' },
        ),
        op: Type.Union([
          Type.Literal('is'),
          Type.Literal('is_not'),
          Type.Literal('gt'),
          Type.Literal('gte'),
          Type.Literal('lt'),
          Type.Literal('lte'),
        ]),
        rows: Type.Optional(
          Type.Union([Type.Literal('any'), Type.Literal('all')], {
            description: 'Match any or every provider row; applies to this leaf independently',
            default: 'any',
          }),
        ),
        value: Type.String({
          maxLength: 1024,
          description: 'Segment-wise version, or @latest for firezone.last_seen_version only',
        }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Literal('firezone.last_seen_version', {
          description: 'version field; see PolicyPostureNode for platform applicability',
        }),
        op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
        value: Type.Optional(
          Type.Union([
            Type.Null({ description: 'Omit value or use null for this operator' }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        field: Type.Literal('firezone.last_seen_version', {
          description: 'version field; see PolicyPostureNode for platform applicability',
        }),
        op: Type.Union([
          Type.Literal('is'),
          Type.Literal('is_not'),
          Type.Literal('gt'),
          Type.Literal('gte'),
          Type.Literal('lt'),
          Type.Literal('lte'),
        ]),
        value: Type.String({
          maxLength: 1024,
          description: 'Segment-wise version, or @latest for firezone.last_seen_version only',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'PolicyPostureLeaf',
    description:
      'One typed comparison. Each alternative enumerates valid fields, their\noperators, and the corresponding value type. All keys are explicit;\nunknown keys are rejected. Provider comparisons optionally accept `rows`;\nFirezone device comparisons do not.\n\nValue length limits are enforced in bytes by the policy parser, including\neach string in a list. The parser additionally checks regex syntax,\nversions, CIDR address families, positive durations, and the `@latest`\nmacro. See PolicyPostureNode for platform and missing-data semantics.\n',
    examples: [{ field: 'intune.compliance_state', op: 'is', rows: 'all', value: 'compliant' }],
  },
)

export type PolicyPostureLeaf = Static<typeof PolicyPostureLeafSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const PolicyPostureNodeSchema = Type.Cyclic(
  {
    PolicyPostureNotSchema: Type.Object(
      { not: Type.Ref('PolicyPostureNodeSchema') },
      {
        additionalProperties: false,
        description: 'Negates one applicable expression. Contains no other keys.',
      },
    ),
    PolicyPostureOrSchema: Type.Object(
      { or: Type.Array(Type.Ref('PolicyPostureNodeSchema'), { minItems: 1, maxItems: 100 }) },
      {
        additionalProperties: false,
        description: 'At least one applicable child expression must hold. Contains no other keys.',
      },
    ),
    PolicyPostureAndSchema: Type.Object(
      { and: Type.Array(Type.Ref('PolicyPostureNodeSchema'), { minItems: 1, maxItems: 100 }) },
      {
        additionalProperties: false,
        description: 'Every applicable child expression must hold. Contains no other keys.',
      },
    ),
    PolicyPostureNodeSchema: Type.Union(
      [
        Type.Ref('PolicyPostureAndSchema'),
        Type.Ref('PolicyPostureOrSchema'),
        Type.Ref('PolicyPostureNotSchema'),
        PolicyPostureLeafSchema,
      ],
      {
        description:
          "One node of a Policy's device posture expression. A node has exactly one\nof these shapes:\n\n* `and`: a non-empty list of nodes that must all hold.\n* `or`: a non-empty list of nodes of which at least one must hold.\n* `not`: a node that must not hold.\n* a leaf: a `field`, an `op`, and for most operators a `value`.\n\nA leaf's `field` is `<provider>.<attribute>`, such as\n`intune.compliance_state` or `firezone.last_seen_version`. The provider\nis one of `firezone` (the connecting device's own record), `intune`,\n`iru`, `defender`, `santa`, `sentinelone` or `sophos`. The attribute is\none of that provider's synced device attributes. Every synced provider also has a\nboolean `enrolled` that is true when the provider knows the device.\n\nThe attribute's type decides which operators apply and what `value`\nmust be:\n\n* strings: `is`, `is_not`, `is_in`, `is_not_in`, `contains`,\n  `does_not_contain`, `starts_with`, `ends_with`, `matches`,\n  `does_not_match`. Comparisons ignore case. `is_in` and `is_not_in`\n  take a list of strings. `matches` and `does_not_match` take a regular\n  expression.\n* booleans: `is` with `true` or `false`.\n* numbers: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`.\n* versions: `is`, `is_not`, `gt`, `gte`, `lt`, `lte`, compared segment\n  by segment, so `14.4` equals `14.4.0`.\n* timestamps: `before` and `after` with an ISO 8601 datetime such as\n  `2026-01-01T00:00:00Z`; `within_last` and `not_within_last` with an\n  ISO 8601 duration such as `PT24H` or `P30D`. A date-only attribute\n  counts as the start of that day in UTC.\n* IP addresses: `is_in_cidr` and `is_not_in_cidr` with a list of CIDRs.\n  `firezone.ipv4` takes IPv4 CIDRs only and `firezone.ipv6` IPv6 only.\n* lists of strings: `contains`, `does_not_contain`, `contains_any_of`,\n  `contains_all_of`, `is_empty`, `is_not_empty`.\n* JSON attributes: `is_empty`, `is_not_empty`.\n\nThe value `@latest` on `firezone.last_seen_version` stands for the newest\nClient release for the device's platform.\n\n`enum_string` uses the string operators; `integer` and `float` use the\nnumeric operators. `string_array` values use a single string for `contains`\nand `does_not_contain`, or a non-empty string list for `contains_any_of`\nand `contains_all_of`.\n\nEvery attribute also accepts `exists` and `does_not_exist`. These and\n`is_empty` / `is_not_empty` take no value: omit `value` or set it to null.\nMissing attributes fail every operator except `does_not_exist`, including\nnegative operators such as `is_not`. A missing provider is evaluated as\none empty row. Its synthetic `enrolled` field is false, so `enrolled is\nfalse` can explicitly match an unenrolled device. `not` negates the\nresult and can also match missing data; use a positive `enrolled is true`\ncheck when enrollment is required.\n\nThe device's platform comes from its matched provider records, such as\nthe operating system an MDM or EDR reports. Leaves that do not apply to\nthat platform are removed before evaluation, including inside `or` and\n`not`. An expression with no applicable leaves passes. A provider with a\nmatched record keeps its leaves, except leaves on fields narrower than\nthe provider. If no record names a platform, no leaves are removed. Each\nfield lists the platforms it applies to.\nProvider `os_up_to_date` fields are computed from known OS releases;\nthey are not raw provider attributes.\n\nWhen a device matches more than one record of a provider, a leaf holds\nwhen any record satisfies it. Set `rows` to `all` to require every\nrecord. Different leaves may match different provider rows; `and` does\nnot require one row to satisfy all leaves. `rows` is not allowed for\n`firezone`, which always describes exactly one connecting device.\n\nExpressions allow at most 10 nested boolean levels and 100 leaves.\nList values contain 1–100 items; strings are at most 1024 bytes and\nregular expressions at most 256 bytes. Unknown fields, incompatible\noperators, invalid values, and exceeded limits return HTTP 422 with\na path in `validation_errors.postures`.\n\n`GET /posture_fields` lists the same fields as structured data.\n\nSupported fields (generated from the same registry used for validation):\n\n### defender fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `defender.agent_version` | version | windows, macos, linux |\n| `defender.computer_dns_name` | string | windows, macos, linux |\n| `defender.defender_id` | string | windows, macos, linux |\n| `defender.device_value` | enum_string | windows, macos, linux |\n| `defender.enrolled` | boolean | windows, macos, linux |\n| `defender.entra_device_id` | string | windows, macos, linux |\n| `defender.entra_joined` | boolean | windows, macos, linux |\n| `defender.exclusion_reason` | enum_string | windows, macos, linux |\n| `defender.exposure_level` | enum_string | windows, macos, linux |\n| `defender.first_seen_at` | datetime | windows, macos, linux |\n| `defender.health_status` | enum_string | windows, macos, linux |\n| `defender.ip_addresses` | json | windows, macos, linux |\n| `defender.is_excluded` | boolean | windows, macos, linux |\n| `defender.is_potential_duplication` | boolean | windows, macos, linux |\n| `defender.last_external_ip_address` | ip | windows, macos, linux |\n| `defender.last_ip_address` | ip | windows, macos, linux |\n| `defender.last_seen_at` | datetime | windows, macos, linux |\n| `defender.machine_tags` | string_array | windows, macos, linux |\n| `defender.managed_by` | enum_string | windows, macos, linux |\n| `defender.managed_by_status` | enum_string | windows, macos, linux |\n| `defender.onboarding_status` | enum_string | windows, macos, linux |\n| `defender.os_architecture` | enum_string | windows, macos, linux |\n| `defender.os_build` | integer | windows, macos, linux |\n| `defender.os_platform` | enum_string | windows, macos, linux |\n| `defender.os_processor` | string | windows, macos, linux |\n| `defender.os_up_to_date` | boolean | macos |\n| `defender.rbac_group_id` | integer | windows, macos, linux |\n| `defender.rbac_group_name` | string | windows, macos, linux |\n| `defender.risk_score` | enum_string | windows, macos, linux |\n| `defender.version` | string | windows, macos, linux |\n| `defender.vm_cloud_provider` | string | windows, macos, linux |\n| `defender.vm_id` | string | windows, macos, linux |\n| `defender.vm_resource_id` | string | windows, macos, linux |\n| `defender.vm_subscription_id` | string | windows, macos, linux |\n\n### firezone fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `firezone.device_serial` | string | windows, macos, linux, ios, android |\n| `firezone.device_uuid` | string | windows, macos, linux, ios, android |\n| `firezone.hostname` | string | windows, macos, linux, ios, android |\n| `firezone.identifier_for_vendor` | string | windows, macos, linux, ios, android |\n| `firezone.ipv4` | ipv4 | windows, macos, linux, ios, android |\n| `firezone.ipv6` | ipv6 | windows, macos, linux, ios, android |\n| `firezone.last_attested_at` | datetime | windows, macos, linux, ios, android |\n| `firezone.last_attested_cert_fingerprint` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_cert_serial` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_device_serial` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_device_uuid` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_mdm_device_id` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_remote_ip_location_city` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_user_agent` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_version` | version | windows, macos, linux, ios, android |\n| `firezone.name` | string | windows, macos, linux, ios, android |\n\n### intune fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `intune.android_security_patch_level` | datetime | windows, macos, ios, android |\n| `intune.attestation_bit_locker_enabled` | boolean | windows |\n| `intune.attestation_boot_app_security_version` | version | windows |\n| `intune.attestation_boot_debugging` | boolean | windows |\n| `intune.attestation_boot_manager_security_version` | version | windows |\n| `intune.attestation_boot_manager_version` | version | windows |\n| `intune.attestation_boot_revision_list_info` | string | windows |\n| `intune.attestation_code_integrity` | boolean | windows |\n| `intune.attestation_code_integrity_check_version` | version | windows |\n| `intune.attestation_code_integrity_policy` | string | windows |\n| `intune.attestation_content_version` | version | windows |\n| `intune.attestation_data_execution_policy_enabled` | boolean | windows |\n| `intune.attestation_early_launch_anti_malware_driver_protection` | boolean | windows |\n| `intune.attestation_health_status_mismatch_info` | string | windows |\n| `intune.attestation_identity_key` | string | windows |\n| `intune.attestation_issued_at` | datetime | windows |\n| `intune.attestation_operating_system_kernel_debugging` | boolean | windows |\n| `intune.attestation_operating_system_rev_list_info` | string | windows |\n| `intune.attestation_pcr0` | string | windows |\n| `intune.attestation_pcr_hash_algorithm` | string | windows |\n| `intune.attestation_reset_count` | integer | windows |\n| `intune.attestation_restart_count` | integer | windows |\n| `intune.attestation_safe_mode` | boolean | windows |\n| `intune.attestation_secure_boot` | boolean | windows |\n| `intune.attestation_secure_boot_config_policy_fingerprint` | string | windows |\n| `intune.attestation_status` | enum_string | windows |\n| `intune.attestation_supported` | boolean | windows |\n| `intune.attestation_test_signing` | boolean | windows |\n| `intune.attestation_tpm_version` | version | windows |\n| `intune.attestation_virtual_secure_mode` | boolean | windows |\n| `intune.attestation_windows_pe` | boolean | windows |\n| `intune.compliance_grace_period_expiration_at` | datetime | windows, macos, ios, android |\n| `intune.compliance_state` | enum_string | windows, macos, ios, android |\n| `intune.config_manager_compliance_policy` | boolean | windows, macos, ios, android |\n| `intune.config_manager_device_configuration` | boolean | windows, macos, ios, android |\n| `intune.config_manager_inventory` | boolean | windows, macos, ios, android |\n| `intune.config_manager_modern_apps` | boolean | windows, macos, ios, android |\n| `intune.config_manager_resource_access` | boolean | windows, macos, ios, android |\n| `intune.config_manager_windows_update_for_business` | boolean | windows, macos, ios, android |\n| `intune.device_category_display_name` | string | windows, macos, ios, android |\n| `intune.device_enrollment_type` | enum_string | windows, macos, ios, android |\n| `intune.device_name` | string | windows, macos, ios, android |\n| `intune.device_registration_state` | enum_string | windows, macos, ios, android |\n| `intune.eas_activated` | boolean | windows, macos, ios, android |\n| `intune.eas_activated_at` | datetime | windows, macos, ios, android |\n| `intune.eas_device_id` | string | windows, macos, ios, android |\n| `intune.email_address` | string | windows, macos, ios, android |\n| `intune.enrolled` | boolean | windows, macos, ios, android |\n| `intune.enrolled_at` | datetime | windows, macos, ios, android |\n| `intune.enrollment_profile_name` | string | windows, macos, ios, android |\n| `intune.entra_device_id` | string | windows, macos, ios, android |\n| `intune.entra_registered` | boolean | windows, macos, ios, android |\n| `intune.ethernet_mac_address` | string | windows, macos, ios, android |\n| `intune.exchange_access_state` | enum_string | windows, macos, ios, android |\n| `intune.exchange_access_state_reason` | enum_string | windows, macos, ios, android |\n| `intune.exchange_last_successful_sync_at` | datetime | windows, macos, ios, android |\n| `intune.free_storage_space_bytes` | integer | windows, macos, ios, android |\n| `intune.iccid` | string | windows, macos, ios, android |\n| `intune.imei` | string | windows, macos, ios, android |\n| `intune.intune_id` | string | windows, macos, ios, android |\n| `intune.is_encrypted` | boolean | windows, macos, ios, android |\n| `intune.is_supervised` | boolean | macos, ios |\n| `intune.jail_broken` | boolean | ios, android |\n| `intune.last_sync_at` | datetime | windows, macos, ios, android |\n| `intune.managed_device_name` | string | windows, macos, ios, android |\n| `intune.managed_device_owner_type` | enum_string | windows, macos, ios, android |\n| `intune.management_agent` | enum_string | windows, macos, ios, android |\n| `intune.management_certificate_expires_at` | datetime | windows, macos, ios, android |\n| `intune.management_state` | enum_string | windows, macos, ios, android |\n| `intune.manufacturer` | string | windows, macos, ios, android |\n| `intune.meid` | string | windows, macos, ios, android |\n| `intune.model` | string | windows, macos, ios, android |\n| `intune.notes` | string | windows, macos, ios, android |\n| `intune.operating_system` | string | windows, macos, ios, android |\n| `intune.os_up_to_date` | boolean | windows, macos, ios, android |\n| `intune.os_version` | version | windows, macos, ios, android |\n| `intune.partner_reported_threat_state` | enum_string | windows, macos, ios, android |\n| `intune.phone_number` | string | windows, macos, ios, android |\n| `intune.physical_memory_bytes` | integer | windows, macos, ios, android |\n| `intune.require_user_enrollment_approval` | boolean | windows, macos, ios, android |\n| `intune.serial_number` | string | windows, macos, ios, android |\n| `intune.subscriber_carrier` | string | windows, macos, ios, android |\n| `intune.total_storage_space_bytes` | integer | windows, macos, ios, android |\n| `intune.udid` | string | windows, macos, ios, android |\n| `intune.user_display_name` | string | windows, macos, ios, android |\n| `intune.user_id` | string | windows, macos, ios, android |\n| `intune.user_principal_name` | string | windows, macos, ios, android |\n| `intune.wifi_mac_address` | string | windows, macos, ios, android |\n\n### iru fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `iru.activation_lock_allowed_while_supervised` | boolean | macos, ios |\n| `iru.activation_lock_bypass_code_failed` | boolean | macos, ios |\n| `iru.activation_lock_collected_at` | datetime | macos, ios |\n| `iru.activation_lock_supported` | boolean | macos, ios |\n| `iru.agent_installed` | boolean | macos, ios |\n| `iru.agent_version` | version | macos, ios |\n| `iru.any_signed_os` | boolean | macos, ios |\n| `iru.apple_silicon` | boolean | macos, ios |\n| `iru.asset_tag` | string | macos, ios |\n| `iru.blueprint_id` | string | macos, ios |\n| `iru.blueprint_name` | string | macos, ios |\n| `iru.bootstrap_token_auth` | boolean | macos, ios |\n| `iru.bootstrap_token_escrowed` | boolean | macos, ios |\n| `iru.cellular_technology` | enum_string | macos, ios |\n| `iru.data_roaming` | boolean | macos, ios |\n| `iru.device_activation_lock_enabled` | boolean | macos, ios |\n| `iru.device_capacity_gb` | float | macos, ios |\n| `iru.device_family` | enum_string | macos, ios |\n| `iru.device_name` | string | macos, ios |\n| `iru.display_os_version` | version | macos, ios |\n| `iru.enrolled` | boolean | macos, ios |\n| `iru.external_boot_level` | enum_string | macos |\n| `iru.filevault_collected_at` | datetime | macos, ios |\n| `iru.filevault_enabled` | boolean | macos |\n| `iru.filevault_key_escrowed` | boolean | macos, ios |\n| `iru.filevault_key_rotation_scheduled_at` | datetime | macos, ios |\n| `iru.filevault_key_type` | enum_string | macos |\n| `iru.filevault_regeneration_needed` | boolean | macos, ios |\n| `iru.firewall_allow_signed_applications` | boolean | macos, ios |\n| `iru.firewall_block_all_incoming` | boolean | macos, ios |\n| `iru.firewall_collected_at` | datetime | macos, ios |\n| `iru.firewall_enabled` | boolean | macos |\n| `iru.firewall_logging` | boolean | macos, ios |\n| `iru.firewall_logging_option` | enum_string | macos |\n| `iru.firewall_stealth_mode` | boolean | macos, ios |\n| `iru.firewall_unloading` | boolean | macos, ios |\n| `iru.firewall_version` | version | macos |\n| `iru.first_enrolled_at` | datetime | macos, ios |\n| `iru.gatekeeper_collected_at` | datetime | macos, ios |\n| `iru.gatekeeper_enabled` | boolean | macos |\n| `iru.gatekeeper_opaque_version` | version | macos |\n| `iru.gatekeeper_trusted_developers` | boolean | macos, ios |\n| `iru.gatekeeper_version` | version | macos |\n| `iru.host_name` | string | macos, ios |\n| `iru.hotspot` | boolean | macos, ios |\n| `iru.inventory_collected_at` | datetime | macos, ios |\n| `iru.iru_id` | string | macos, ios |\n| `iru.is_missing` | boolean | macos, ios |\n| `iru.is_removed` | boolean | macos, ios |\n| `iru.kext_requires_bootstrap_token` | boolean | macos, ios |\n| `iru.last_check_in_at` | datetime | macos, ios |\n| `iru.last_enrolled_at` | datetime | macos, ios |\n| `iru.local_hostname` | string | macos, ios |\n| `iru.lost_mode_status` | enum_string | macos, ios |\n| `iru.malware_removal_tool_version` | version | macos |\n| `iru.mdm_enabled` | boolean | macos, ios |\n| `iru.mdm_manages_kext` | boolean | macos, ios |\n| `iru.model` | string | macos, ios |\n| `iru.model_identifier` | string | macos, ios |\n| `iru.model_name` | string | macos, ios |\n| `iru.os_build` | string | macos, ios |\n| `iru.os_name` | string | macos, ios |\n| `iru.os_up_to_date` | boolean | macos, ios |\n| `iru.os_version` | version | macos, ios |\n| `iru.platform` | enum_string | macos, ios |\n| `iru.secure_boot_level` | enum_string | macos |\n| `iru.serial_number` | string | macos, ios |\n| `iru.shared_ipad` | boolean | macos, ios |\n| `iru.sip_enabled` | boolean | macos |\n| `iru.software_update_requires_bootstrap_token` | boolean | macos, ios |\n| `iru.ssv_enabled` | boolean | macos |\n| `iru.startup_settings_collected_at` | datetime | macos, ios |\n| `iru.supplemental_build_version` | string | macos, ios |\n| `iru.supplemental_os_version_extra` | version | macos, ios |\n| `iru.tags` | string_array | macos, ios |\n| `iru.user_activation_lock_enabled` | boolean | macos, ios |\n| `iru.user_email` | string | macos, ios |\n| `iru.user_id` | string | macos, ios |\n| `iru.user_is_archived` | boolean | macos, ios |\n| `iru.user_manages_kext` | boolean | macos, ios |\n| `iru.user_name` | string | macos, ios |\n| `iru.xprotect_version` | version | macos |\n\n### santa fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `santa.configured_client_mode` | enum_string | macos |\n| `santa.enrolled` | boolean | macos |\n| `santa.first_seen_at` | datetime | macos |\n| `santa.hostname` | string | macos |\n| `santa.last_preflight_at` | datetime | macos |\n| `santa.last_preflight_ip` | ip | macos |\n| `santa.last_seen_client_mode` | enum_string | macos |\n| `santa.last_sync_at` | datetime | macos |\n| `santa.machine_model` | string | macos |\n| `santa.os_build` | string | macos |\n| `santa.os_type` | enum_string | macos |\n| `santa.os_up_to_date` | boolean | macos |\n| `santa.os_version` | version | macos |\n| `santa.primary_user` | string | macos |\n| `santa.primary_user_groups` | string_array | macos |\n| `santa.rule_sync_at` | datetime | macos |\n| `santa.santa_id` | string | macos |\n| `santa.santa_version` | version | macos |\n| `santa.santanetd_version` | version | macos |\n| `santa.serial_number` | string | macos |\n| `santa.sip_status` | integer | macos |\n| `santa.tags` | string_array | macos |\n| `santa.temporary_admin_mode_ends_at` | datetime | macos |\n| `santa.temporary_admin_mode_user` | string | macos |\n| `santa.temporary_monitor_mode_ends_at` | datetime | macos |\n\n### sentinelone fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `sentinelone.account_name` | string | windows, macos, linux |\n| `sentinelone.active_protection` | string_array | windows, macos, linux |\n| `sentinelone.active_threats` | integer | windows, macos, linux |\n| `sentinelone.ad_computer_distinguished_name` | string | windows, macos, linux |\n| `sentinelone.ad_computer_member_of` | string_array | windows, macos, linux |\n| `sentinelone.ad_last_user_distinguished_name` | string | windows, macos, linux |\n| `sentinelone.ad_last_user_member_of` | string_array | windows, macos, linux |\n| `sentinelone.ad_mail` | string | windows, macos, linux |\n| `sentinelone.ad_user_principal_name` | string | windows, macos, linux |\n| `sentinelone.agent_version` | version | windows, macos, linux |\n| `sentinelone.allow_remote_shell` | boolean | windows, macos, linux |\n| `sentinelone.apps_vulnerability_status` | enum_string | windows, macos, linux |\n| `sentinelone.cloud_providers` | json | windows, macos, linux |\n| `sentinelone.computer_name` | string | windows, macos, linux |\n| `sentinelone.console_migration_status` | enum_string | windows, macos, linux |\n| `sentinelone.core_count` | integer | windows, macos, linux |\n| `sentinelone.cpu_count` | integer | windows, macos, linux |\n| `sentinelone.cpu_id` | string | windows, macos, linux |\n| `sentinelone.detection_state` | enum_string | windows, macos, linux |\n| `sentinelone.domain` | string | windows, macos, linux |\n| `sentinelone.encrypted_applications` | boolean | windows, macos, linux |\n| `sentinelone.enrolled` | boolean | windows, macos, linux |\n| `sentinelone.external_id` | string | windows, macos, linux |\n| `sentinelone.external_ip` | ip | windows, macos, linux |\n| `sentinelone.firewall_enabled` | boolean | windows, macos, linux |\n| `sentinelone.first_full_mode_at` | datetime | windows, macos, linux |\n| `sentinelone.full_disk_scan_updated_at` | datetime | windows, macos, linux |\n| `sentinelone.group_id` | string | windows, macos, linux |\n| `sentinelone.group_ip` | string | windows, macos, linux |\n| `sentinelone.group_name` | string | windows, macos, linux |\n| `sentinelone.has_containerized_workload` | boolean | windows, macos, linux |\n| `sentinelone.in_remote_shell_session` | boolean | windows, macos, linux |\n| `sentinelone.infected` | boolean | windows, macos, linux |\n| `sentinelone.installer_type` | enum_string | windows, macos, linux |\n| `sentinelone.is_active` | boolean | windows, macos, linux |\n| `sentinelone.is_ad_connector` | boolean | windows, macos, linux |\n| `sentinelone.is_decommissioned` | boolean | windows, macos, linux |\n| `sentinelone.is_hyper_automate` | boolean | windows, macos, linux |\n| `sentinelone.is_pending_uninstall` | boolean | windows, macos, linux |\n| `sentinelone.is_uninstalled` | boolean | windows, macos, linux |\n| `sentinelone.is_up_to_date` | boolean | windows, macos, linux |\n| `sentinelone.last_active_at` | datetime | windows, macos, linux |\n| `sentinelone.last_ip_to_management` | ip | windows, macos, linux |\n| `sentinelone.last_logged_in_user_name` | string | windows, macos, linux |\n| `sentinelone.last_successful_scan_at` | datetime | windows, macos, linux |\n| `sentinelone.location_enabled` | boolean | windows, macos, linux |\n| `sentinelone.location_type` | enum_string | windows, macos, linux |\n| `sentinelone.locations` | json | windows, macos, linux |\n| `sentinelone.machine_sid` | string | windows, macos, linux |\n| `sentinelone.machine_type` | enum_string | windows, macos, linux |\n| `sentinelone.missing_permissions` | string_array | windows, macos, linux |\n| `sentinelone.mitigation_mode` | enum_string | windows, macos, linux |\n| `sentinelone.mitigation_mode_suspicious` | enum_string | windows, macos, linux |\n| `sentinelone.model_name` | string | windows, macos, linux |\n| `sentinelone.network_interfaces` | json | windows, macos, linux |\n| `sentinelone.network_quarantine_enabled` | boolean | windows, macos, linux |\n| `sentinelone.network_status` | enum_string | windows, macos, linux |\n| `sentinelone.operational_state` | enum_string | windows, macos, linux |\n| `sentinelone.operational_state_expires_at` | datetime | windows, macos, linux |\n| `sentinelone.os_arch` | enum_string | windows, macos, linux |\n| `sentinelone.os_name` | string | windows, macos, linux |\n| `sentinelone.os_revision` | version | windows, macos, linux |\n| `sentinelone.os_start_time` | datetime | windows, macos, linux |\n| `sentinelone.os_type` | enum_string | windows, macos, linux |\n| `sentinelone.os_up_to_date` | boolean | windows, macos |\n| `sentinelone.os_username` | string | windows, macos, linux |\n| `sentinelone.protected_containers_count` | integer | windows, macos, linux |\n| `sentinelone.protected_pods_count` | integer | windows, macos, linux |\n| `sentinelone.protected_tasks_count` | integer | windows, macos, linux |\n| `sentinelone.proxy_console` | boolean | windows, macos, linux |\n| `sentinelone.proxy_deep_visibility` | boolean | windows, macos, linux |\n| `sentinelone.proxy_method` | enum_string | windows, macos, linux |\n| `sentinelone.proxy_pac_file_usage` | boolean | windows, macos, linux |\n| `sentinelone.ranger_status` | enum_string | windows, macos, linux |\n| `sentinelone.ranger_version` | version | windows, macos, linux |\n| `sentinelone.registered_at` | datetime | windows, macos, linux |\n| `sentinelone.remote_profiling_state` | enum_string | windows, macos, linux |\n| `sentinelone.remote_profiling_state_expires_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_aborted_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_finished_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_started_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_status` | enum_string | windows, macos, linux |\n| `sentinelone.sentinelone_account_id` | string | windows, macos, linux |\n| `sentinelone.sentinelone_id` | string | windows, macos, linux |\n| `sentinelone.serial_number` | string | windows, macos, linux |\n| `sentinelone.site_id` | string | windows, macos, linux |\n| `sentinelone.site_name` | string | windows, macos, linux |\n| `sentinelone.storage_name` | string | windows, macos, linux |\n| `sentinelone.storage_type` | string | windows, macos, linux |\n| `sentinelone.tags` | json | windows, macos, linux |\n| `sentinelone.threat_reboot_required` | boolean | windows, macos, linux |\n| `sentinelone.total_memory` | integer | windows, macos, linux |\n| `sentinelone.user_actions_needed` | string_array | windows, macos, linux |\n| `sentinelone.uuid` | string | windows, macos, linux |\n\n### sophos fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `sophos.assigned_products` | json | windows, macos, linux |\n| `sophos.associated_person_id` | string | windows, macos, linux |\n| `sophos.associated_person_name` | string | windows, macos, linux |\n| `sophos.associated_person_via_login` | string | windows, macos, linux |\n| `sophos.cloned` | boolean | windows, macos, linux |\n| `sophos.cloud_instance_id` | string | windows, macos, linux |\n| `sophos.cloud_provider` | enum_string | windows, macos, linux |\n| `sophos.device_software` | json | windows, macos, linux |\n| `sophos.encryption_overall_status` | enum_string | windows, macos, linux |\n| `sophos.encryption_volumes` | json | windows, macos, linux |\n| `sophos.enrolled` | boolean | windows, macos, linux |\n| `sophos.group_hierarchy` | json | windows, macos, linux |\n| `sophos.group_id` | string | windows, macos, linux |\n| `sophos.group_name` | string | windows, macos, linux |\n| `sophos.health_overall` | enum_string | windows, macos, linux |\n| `sophos.health_service_details` | json | windows, macos, linux |\n| `sophos.health_services_status` | enum_string | windows, macos, linux |\n| `sophos.health_threats_status` | enum_string | windows, macos, linux |\n| `sophos.hostname` | string | windows, macos, linux |\n| `sophos.ipv4_addresses` | string_array | windows, macos, linux |\n| `sophos.ipv6_addresses` | string_array | windows, macos, linux |\n| `sophos.isolation_admin_isolated` | boolean | windows, macos, linux |\n| `sophos.isolation_self_isolated` | boolean | windows, macos, linux |\n| `sophos.isolation_status` | enum_string | windows, macos, linux |\n| `sophos.last_agent_update_at` | datetime | windows, macos, linux |\n| `sophos.last_os_update_at` | datetime | windows, macos, linux |\n| `sophos.last_seen_at` | datetime | windows, macos, linux |\n| `sophos.lockdown_status` | enum_string | windows, macos, linux |\n| `sophos.mac_addresses` | string_array | windows, macos, linux |\n| `sophos.online` | boolean | windows, macos, linux |\n| `sophos.os_build` | integer | windows, macos, linux |\n| `sophos.os_is_server` | boolean | windows, macos, linux |\n| `sophos.os_major_version` | integer | windows, macos, linux |\n| `sophos.os_minor_version` | integer | windows, macos, linux |\n| `sophos.os_name` | string | windows, macos, linux |\n| `sophos.os_platform` | enum_string | windows, macos, linux |\n| `sophos.os_up_to_date` | boolean | macos |\n| `sophos.packages` | json | windows, macos, linux |\n| `sophos.serial_number` | string | windows, macos, linux |\n| `sophos.sophos_id` | string | windows, macos, linux |\n| `sophos.tags` | json | windows, macos, linux |\n| `sophos.tamper_protection_enabled` | boolean | windows, macos, linux |\n| `sophos.tamper_protection_supported` | boolean | windows, macos, linux |\n| `sophos.type` | enum_string | windows, macos, linux |",
        examples: [
          {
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
        ],
      },
    ),
  },
  'PolicyPostureNodeSchema',
  { ref: 'PolicyPostureNode' },
)

export type PolicyPostureNode = Static<typeof PolicyPostureNodeSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const PolicyPostureAndSchema = Type.Cyclic(
  {
    PolicyPostureNotSchema: Type.Object(
      { not: Type.Ref('PolicyPostureNodeSchema') },
      {
        additionalProperties: false,
        description: 'Negates one applicable expression. Contains no other keys.',
      },
    ),
    PolicyPostureOrSchema: Type.Object(
      { or: Type.Array(Type.Ref('PolicyPostureNodeSchema'), { minItems: 1, maxItems: 100 }) },
      {
        additionalProperties: false,
        description: 'At least one applicable child expression must hold. Contains no other keys.',
      },
    ),
    PolicyPostureNodeSchema: Type.Union(
      [
        Type.Ref('PolicyPostureAndSchema'),
        Type.Ref('PolicyPostureOrSchema'),
        Type.Ref('PolicyPostureNotSchema'),
        PolicyPostureLeafSchema,
      ],
      {
        description:
          "One node of a Policy's device posture expression. A node has exactly one\nof these shapes:\n\n* `and`: a non-empty list of nodes that must all hold.\n* `or`: a non-empty list of nodes of which at least one must hold.\n* `not`: a node that must not hold.\n* a leaf: a `field`, an `op`, and for most operators a `value`.\n\nA leaf's `field` is `<provider>.<attribute>`, such as\n`intune.compliance_state` or `firezone.last_seen_version`. The provider\nis one of `firezone` (the connecting device's own record), `intune`,\n`iru`, `defender`, `santa`, `sentinelone` or `sophos`. The attribute is\none of that provider's synced device attributes. Every synced provider also has a\nboolean `enrolled` that is true when the provider knows the device.\n\nThe attribute's type decides which operators apply and what `value`\nmust be:\n\n* strings: `is`, `is_not`, `is_in`, `is_not_in`, `contains`,\n  `does_not_contain`, `starts_with`, `ends_with`, `matches`,\n  `does_not_match`. Comparisons ignore case. `is_in` and `is_not_in`\n  take a list of strings. `matches` and `does_not_match` take a regular\n  expression.\n* booleans: `is` with `true` or `false`.\n* numbers: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`.\n* versions: `is`, `is_not`, `gt`, `gte`, `lt`, `lte`, compared segment\n  by segment, so `14.4` equals `14.4.0`.\n* timestamps: `before` and `after` with an ISO 8601 datetime such as\n  `2026-01-01T00:00:00Z`; `within_last` and `not_within_last` with an\n  ISO 8601 duration such as `PT24H` or `P30D`. A date-only attribute\n  counts as the start of that day in UTC.\n* IP addresses: `is_in_cidr` and `is_not_in_cidr` with a list of CIDRs.\n  `firezone.ipv4` takes IPv4 CIDRs only and `firezone.ipv6` IPv6 only.\n* lists of strings: `contains`, `does_not_contain`, `contains_any_of`,\n  `contains_all_of`, `is_empty`, `is_not_empty`.\n* JSON attributes: `is_empty`, `is_not_empty`.\n\nThe value `@latest` on `firezone.last_seen_version` stands for the newest\nClient release for the device's platform.\n\n`enum_string` uses the string operators; `integer` and `float` use the\nnumeric operators. `string_array` values use a single string for `contains`\nand `does_not_contain`, or a non-empty string list for `contains_any_of`\nand `contains_all_of`.\n\nEvery attribute also accepts `exists` and `does_not_exist`. These and\n`is_empty` / `is_not_empty` take no value: omit `value` or set it to null.\nMissing attributes fail every operator except `does_not_exist`, including\nnegative operators such as `is_not`. A missing provider is evaluated as\none empty row. Its synthetic `enrolled` field is false, so `enrolled is\nfalse` can explicitly match an unenrolled device. `not` negates the\nresult and can also match missing data; use a positive `enrolled is true`\ncheck when enrollment is required.\n\nThe device's platform comes from its matched provider records, such as\nthe operating system an MDM or EDR reports. Leaves that do not apply to\nthat platform are removed before evaluation, including inside `or` and\n`not`. An expression with no applicable leaves passes. A provider with a\nmatched record keeps its leaves, except leaves on fields narrower than\nthe provider. If no record names a platform, no leaves are removed. Each\nfield lists the platforms it applies to.\nProvider `os_up_to_date` fields are computed from known OS releases;\nthey are not raw provider attributes.\n\nWhen a device matches more than one record of a provider, a leaf holds\nwhen any record satisfies it. Set `rows` to `all` to require every\nrecord. Different leaves may match different provider rows; `and` does\nnot require one row to satisfy all leaves. `rows` is not allowed for\n`firezone`, which always describes exactly one connecting device.\n\nExpressions allow at most 10 nested boolean levels and 100 leaves.\nList values contain 1–100 items; strings are at most 1024 bytes and\nregular expressions at most 256 bytes. Unknown fields, incompatible\noperators, invalid values, and exceeded limits return HTTP 422 with\na path in `validation_errors.postures`.\n\n`GET /posture_fields` lists the same fields as structured data.\n\nSupported fields (generated from the same registry used for validation):\n\n### defender fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `defender.agent_version` | version | windows, macos, linux |\n| `defender.computer_dns_name` | string | windows, macos, linux |\n| `defender.defender_id` | string | windows, macos, linux |\n| `defender.device_value` | enum_string | windows, macos, linux |\n| `defender.enrolled` | boolean | windows, macos, linux |\n| `defender.entra_device_id` | string | windows, macos, linux |\n| `defender.entra_joined` | boolean | windows, macos, linux |\n| `defender.exclusion_reason` | enum_string | windows, macos, linux |\n| `defender.exposure_level` | enum_string | windows, macos, linux |\n| `defender.first_seen_at` | datetime | windows, macos, linux |\n| `defender.health_status` | enum_string | windows, macos, linux |\n| `defender.ip_addresses` | json | windows, macos, linux |\n| `defender.is_excluded` | boolean | windows, macos, linux |\n| `defender.is_potential_duplication` | boolean | windows, macos, linux |\n| `defender.last_external_ip_address` | ip | windows, macos, linux |\n| `defender.last_ip_address` | ip | windows, macos, linux |\n| `defender.last_seen_at` | datetime | windows, macos, linux |\n| `defender.machine_tags` | string_array | windows, macos, linux |\n| `defender.managed_by` | enum_string | windows, macos, linux |\n| `defender.managed_by_status` | enum_string | windows, macos, linux |\n| `defender.onboarding_status` | enum_string | windows, macos, linux |\n| `defender.os_architecture` | enum_string | windows, macos, linux |\n| `defender.os_build` | integer | windows, macos, linux |\n| `defender.os_platform` | enum_string | windows, macos, linux |\n| `defender.os_processor` | string | windows, macos, linux |\n| `defender.os_up_to_date` | boolean | macos |\n| `defender.rbac_group_id` | integer | windows, macos, linux |\n| `defender.rbac_group_name` | string | windows, macos, linux |\n| `defender.risk_score` | enum_string | windows, macos, linux |\n| `defender.version` | string | windows, macos, linux |\n| `defender.vm_cloud_provider` | string | windows, macos, linux |\n| `defender.vm_id` | string | windows, macos, linux |\n| `defender.vm_resource_id` | string | windows, macos, linux |\n| `defender.vm_subscription_id` | string | windows, macos, linux |\n\n### firezone fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `firezone.device_serial` | string | windows, macos, linux, ios, android |\n| `firezone.device_uuid` | string | windows, macos, linux, ios, android |\n| `firezone.hostname` | string | windows, macos, linux, ios, android |\n| `firezone.identifier_for_vendor` | string | windows, macos, linux, ios, android |\n| `firezone.ipv4` | ipv4 | windows, macos, linux, ios, android |\n| `firezone.ipv6` | ipv6 | windows, macos, linux, ios, android |\n| `firezone.last_attested_at` | datetime | windows, macos, linux, ios, android |\n| `firezone.last_attested_cert_fingerprint` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_cert_serial` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_device_serial` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_device_uuid` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_mdm_device_id` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_remote_ip_location_city` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_user_agent` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_version` | version | windows, macos, linux, ios, android |\n| `firezone.name` | string | windows, macos, linux, ios, android |\n\n### intune fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `intune.android_security_patch_level` | datetime | windows, macos, ios, android |\n| `intune.attestation_bit_locker_enabled` | boolean | windows |\n| `intune.attestation_boot_app_security_version` | version | windows |\n| `intune.attestation_boot_debugging` | boolean | windows |\n| `intune.attestation_boot_manager_security_version` | version | windows |\n| `intune.attestation_boot_manager_version` | version | windows |\n| `intune.attestation_boot_revision_list_info` | string | windows |\n| `intune.attestation_code_integrity` | boolean | windows |\n| `intune.attestation_code_integrity_check_version` | version | windows |\n| `intune.attestation_code_integrity_policy` | string | windows |\n| `intune.attestation_content_version` | version | windows |\n| `intune.attestation_data_execution_policy_enabled` | boolean | windows |\n| `intune.attestation_early_launch_anti_malware_driver_protection` | boolean | windows |\n| `intune.attestation_health_status_mismatch_info` | string | windows |\n| `intune.attestation_identity_key` | string | windows |\n| `intune.attestation_issued_at` | datetime | windows |\n| `intune.attestation_operating_system_kernel_debugging` | boolean | windows |\n| `intune.attestation_operating_system_rev_list_info` | string | windows |\n| `intune.attestation_pcr0` | string | windows |\n| `intune.attestation_pcr_hash_algorithm` | string | windows |\n| `intune.attestation_reset_count` | integer | windows |\n| `intune.attestation_restart_count` | integer | windows |\n| `intune.attestation_safe_mode` | boolean | windows |\n| `intune.attestation_secure_boot` | boolean | windows |\n| `intune.attestation_secure_boot_config_policy_fingerprint` | string | windows |\n| `intune.attestation_status` | enum_string | windows |\n| `intune.attestation_supported` | boolean | windows |\n| `intune.attestation_test_signing` | boolean | windows |\n| `intune.attestation_tpm_version` | version | windows |\n| `intune.attestation_virtual_secure_mode` | boolean | windows |\n| `intune.attestation_windows_pe` | boolean | windows |\n| `intune.compliance_grace_period_expiration_at` | datetime | windows, macos, ios, android |\n| `intune.compliance_state` | enum_string | windows, macos, ios, android |\n| `intune.config_manager_compliance_policy` | boolean | windows, macos, ios, android |\n| `intune.config_manager_device_configuration` | boolean | windows, macos, ios, android |\n| `intune.config_manager_inventory` | boolean | windows, macos, ios, android |\n| `intune.config_manager_modern_apps` | boolean | windows, macos, ios, android |\n| `intune.config_manager_resource_access` | boolean | windows, macos, ios, android |\n| `intune.config_manager_windows_update_for_business` | boolean | windows, macos, ios, android |\n| `intune.device_category_display_name` | string | windows, macos, ios, android |\n| `intune.device_enrollment_type` | enum_string | windows, macos, ios, android |\n| `intune.device_name` | string | windows, macos, ios, android |\n| `intune.device_registration_state` | enum_string | windows, macos, ios, android |\n| `intune.eas_activated` | boolean | windows, macos, ios, android |\n| `intune.eas_activated_at` | datetime | windows, macos, ios, android |\n| `intune.eas_device_id` | string | windows, macos, ios, android |\n| `intune.email_address` | string | windows, macos, ios, android |\n| `intune.enrolled` | boolean | windows, macos, ios, android |\n| `intune.enrolled_at` | datetime | windows, macos, ios, android |\n| `intune.enrollment_profile_name` | string | windows, macos, ios, android |\n| `intune.entra_device_id` | string | windows, macos, ios, android |\n| `intune.entra_registered` | boolean | windows, macos, ios, android |\n| `intune.ethernet_mac_address` | string | windows, macos, ios, android |\n| `intune.exchange_access_state` | enum_string | windows, macos, ios, android |\n| `intune.exchange_access_state_reason` | enum_string | windows, macos, ios, android |\n| `intune.exchange_last_successful_sync_at` | datetime | windows, macos, ios, android |\n| `intune.free_storage_space_bytes` | integer | windows, macos, ios, android |\n| `intune.iccid` | string | windows, macos, ios, android |\n| `intune.imei` | string | windows, macos, ios, android |\n| `intune.intune_id` | string | windows, macos, ios, android |\n| `intune.is_encrypted` | boolean | windows, macos, ios, android |\n| `intune.is_supervised` | boolean | macos, ios |\n| `intune.jail_broken` | boolean | ios, android |\n| `intune.last_sync_at` | datetime | windows, macos, ios, android |\n| `intune.managed_device_name` | string | windows, macos, ios, android |\n| `intune.managed_device_owner_type` | enum_string | windows, macos, ios, android |\n| `intune.management_agent` | enum_string | windows, macos, ios, android |\n| `intune.management_certificate_expires_at` | datetime | windows, macos, ios, android |\n| `intune.management_state` | enum_string | windows, macos, ios, android |\n| `intune.manufacturer` | string | windows, macos, ios, android |\n| `intune.meid` | string | windows, macos, ios, android |\n| `intune.model` | string | windows, macos, ios, android |\n| `intune.notes` | string | windows, macos, ios, android |\n| `intune.operating_system` | string | windows, macos, ios, android |\n| `intune.os_up_to_date` | boolean | windows, macos, ios, android |\n| `intune.os_version` | version | windows, macos, ios, android |\n| `intune.partner_reported_threat_state` | enum_string | windows, macos, ios, android |\n| `intune.phone_number` | string | windows, macos, ios, android |\n| `intune.physical_memory_bytes` | integer | windows, macos, ios, android |\n| `intune.require_user_enrollment_approval` | boolean | windows, macos, ios, android |\n| `intune.serial_number` | string | windows, macos, ios, android |\n| `intune.subscriber_carrier` | string | windows, macos, ios, android |\n| `intune.total_storage_space_bytes` | integer | windows, macos, ios, android |\n| `intune.udid` | string | windows, macos, ios, android |\n| `intune.user_display_name` | string | windows, macos, ios, android |\n| `intune.user_id` | string | windows, macos, ios, android |\n| `intune.user_principal_name` | string | windows, macos, ios, android |\n| `intune.wifi_mac_address` | string | windows, macos, ios, android |\n\n### iru fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `iru.activation_lock_allowed_while_supervised` | boolean | macos, ios |\n| `iru.activation_lock_bypass_code_failed` | boolean | macos, ios |\n| `iru.activation_lock_collected_at` | datetime | macos, ios |\n| `iru.activation_lock_supported` | boolean | macos, ios |\n| `iru.agent_installed` | boolean | macos, ios |\n| `iru.agent_version` | version | macos, ios |\n| `iru.any_signed_os` | boolean | macos, ios |\n| `iru.apple_silicon` | boolean | macos, ios |\n| `iru.asset_tag` | string | macos, ios |\n| `iru.blueprint_id` | string | macos, ios |\n| `iru.blueprint_name` | string | macos, ios |\n| `iru.bootstrap_token_auth` | boolean | macos, ios |\n| `iru.bootstrap_token_escrowed` | boolean | macos, ios |\n| `iru.cellular_technology` | enum_string | macos, ios |\n| `iru.data_roaming` | boolean | macos, ios |\n| `iru.device_activation_lock_enabled` | boolean | macos, ios |\n| `iru.device_capacity_gb` | float | macos, ios |\n| `iru.device_family` | enum_string | macos, ios |\n| `iru.device_name` | string | macos, ios |\n| `iru.display_os_version` | version | macos, ios |\n| `iru.enrolled` | boolean | macos, ios |\n| `iru.external_boot_level` | enum_string | macos |\n| `iru.filevault_collected_at` | datetime | macos, ios |\n| `iru.filevault_enabled` | boolean | macos |\n| `iru.filevault_key_escrowed` | boolean | macos, ios |\n| `iru.filevault_key_rotation_scheduled_at` | datetime | macos, ios |\n| `iru.filevault_key_type` | enum_string | macos |\n| `iru.filevault_regeneration_needed` | boolean | macos, ios |\n| `iru.firewall_allow_signed_applications` | boolean | macos, ios |\n| `iru.firewall_block_all_incoming` | boolean | macos, ios |\n| `iru.firewall_collected_at` | datetime | macos, ios |\n| `iru.firewall_enabled` | boolean | macos |\n| `iru.firewall_logging` | boolean | macos, ios |\n| `iru.firewall_logging_option` | enum_string | macos |\n| `iru.firewall_stealth_mode` | boolean | macos, ios |\n| `iru.firewall_unloading` | boolean | macos, ios |\n| `iru.firewall_version` | version | macos |\n| `iru.first_enrolled_at` | datetime | macos, ios |\n| `iru.gatekeeper_collected_at` | datetime | macos, ios |\n| `iru.gatekeeper_enabled` | boolean | macos |\n| `iru.gatekeeper_opaque_version` | version | macos |\n| `iru.gatekeeper_trusted_developers` | boolean | macos, ios |\n| `iru.gatekeeper_version` | version | macos |\n| `iru.host_name` | string | macos, ios |\n| `iru.hotspot` | boolean | macos, ios |\n| `iru.inventory_collected_at` | datetime | macos, ios |\n| `iru.iru_id` | string | macos, ios |\n| `iru.is_missing` | boolean | macos, ios |\n| `iru.is_removed` | boolean | macos, ios |\n| `iru.kext_requires_bootstrap_token` | boolean | macos, ios |\n| `iru.last_check_in_at` | datetime | macos, ios |\n| `iru.last_enrolled_at` | datetime | macos, ios |\n| `iru.local_hostname` | string | macos, ios |\n| `iru.lost_mode_status` | enum_string | macos, ios |\n| `iru.malware_removal_tool_version` | version | macos |\n| `iru.mdm_enabled` | boolean | macos, ios |\n| `iru.mdm_manages_kext` | boolean | macos, ios |\n| `iru.model` | string | macos, ios |\n| `iru.model_identifier` | string | macos, ios |\n| `iru.model_name` | string | macos, ios |\n| `iru.os_build` | string | macos, ios |\n| `iru.os_name` | string | macos, ios |\n| `iru.os_up_to_date` | boolean | macos, ios |\n| `iru.os_version` | version | macos, ios |\n| `iru.platform` | enum_string | macos, ios |\n| `iru.secure_boot_level` | enum_string | macos |\n| `iru.serial_number` | string | macos, ios |\n| `iru.shared_ipad` | boolean | macos, ios |\n| `iru.sip_enabled` | boolean | macos |\n| `iru.software_update_requires_bootstrap_token` | boolean | macos, ios |\n| `iru.ssv_enabled` | boolean | macos |\n| `iru.startup_settings_collected_at` | datetime | macos, ios |\n| `iru.supplemental_build_version` | string | macos, ios |\n| `iru.supplemental_os_version_extra` | version | macos, ios |\n| `iru.tags` | string_array | macos, ios |\n| `iru.user_activation_lock_enabled` | boolean | macos, ios |\n| `iru.user_email` | string | macos, ios |\n| `iru.user_id` | string | macos, ios |\n| `iru.user_is_archived` | boolean | macos, ios |\n| `iru.user_manages_kext` | boolean | macos, ios |\n| `iru.user_name` | string | macos, ios |\n| `iru.xprotect_version` | version | macos |\n\n### santa fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `santa.configured_client_mode` | enum_string | macos |\n| `santa.enrolled` | boolean | macos |\n| `santa.first_seen_at` | datetime | macos |\n| `santa.hostname` | string | macos |\n| `santa.last_preflight_at` | datetime | macos |\n| `santa.last_preflight_ip` | ip | macos |\n| `santa.last_seen_client_mode` | enum_string | macos |\n| `santa.last_sync_at` | datetime | macos |\n| `santa.machine_model` | string | macos |\n| `santa.os_build` | string | macos |\n| `santa.os_type` | enum_string | macos |\n| `santa.os_up_to_date` | boolean | macos |\n| `santa.os_version` | version | macos |\n| `santa.primary_user` | string | macos |\n| `santa.primary_user_groups` | string_array | macos |\n| `santa.rule_sync_at` | datetime | macos |\n| `santa.santa_id` | string | macos |\n| `santa.santa_version` | version | macos |\n| `santa.santanetd_version` | version | macos |\n| `santa.serial_number` | string | macos |\n| `santa.sip_status` | integer | macos |\n| `santa.tags` | string_array | macos |\n| `santa.temporary_admin_mode_ends_at` | datetime | macos |\n| `santa.temporary_admin_mode_user` | string | macos |\n| `santa.temporary_monitor_mode_ends_at` | datetime | macos |\n\n### sentinelone fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `sentinelone.account_name` | string | windows, macos, linux |\n| `sentinelone.active_protection` | string_array | windows, macos, linux |\n| `sentinelone.active_threats` | integer | windows, macos, linux |\n| `sentinelone.ad_computer_distinguished_name` | string | windows, macos, linux |\n| `sentinelone.ad_computer_member_of` | string_array | windows, macos, linux |\n| `sentinelone.ad_last_user_distinguished_name` | string | windows, macos, linux |\n| `sentinelone.ad_last_user_member_of` | string_array | windows, macos, linux |\n| `sentinelone.ad_mail` | string | windows, macos, linux |\n| `sentinelone.ad_user_principal_name` | string | windows, macos, linux |\n| `sentinelone.agent_version` | version | windows, macos, linux |\n| `sentinelone.allow_remote_shell` | boolean | windows, macos, linux |\n| `sentinelone.apps_vulnerability_status` | enum_string | windows, macos, linux |\n| `sentinelone.cloud_providers` | json | windows, macos, linux |\n| `sentinelone.computer_name` | string | windows, macos, linux |\n| `sentinelone.console_migration_status` | enum_string | windows, macos, linux |\n| `sentinelone.core_count` | integer | windows, macos, linux |\n| `sentinelone.cpu_count` | integer | windows, macos, linux |\n| `sentinelone.cpu_id` | string | windows, macos, linux |\n| `sentinelone.detection_state` | enum_string | windows, macos, linux |\n| `sentinelone.domain` | string | windows, macos, linux |\n| `sentinelone.encrypted_applications` | boolean | windows, macos, linux |\n| `sentinelone.enrolled` | boolean | windows, macos, linux |\n| `sentinelone.external_id` | string | windows, macos, linux |\n| `sentinelone.external_ip` | ip | windows, macos, linux |\n| `sentinelone.firewall_enabled` | boolean | windows, macos, linux |\n| `sentinelone.first_full_mode_at` | datetime | windows, macos, linux |\n| `sentinelone.full_disk_scan_updated_at` | datetime | windows, macos, linux |\n| `sentinelone.group_id` | string | windows, macos, linux |\n| `sentinelone.group_ip` | string | windows, macos, linux |\n| `sentinelone.group_name` | string | windows, macos, linux |\n| `sentinelone.has_containerized_workload` | boolean | windows, macos, linux |\n| `sentinelone.in_remote_shell_session` | boolean | windows, macos, linux |\n| `sentinelone.infected` | boolean | windows, macos, linux |\n| `sentinelone.installer_type` | enum_string | windows, macos, linux |\n| `sentinelone.is_active` | boolean | windows, macos, linux |\n| `sentinelone.is_ad_connector` | boolean | windows, macos, linux |\n| `sentinelone.is_decommissioned` | boolean | windows, macos, linux |\n| `sentinelone.is_hyper_automate` | boolean | windows, macos, linux |\n| `sentinelone.is_pending_uninstall` | boolean | windows, macos, linux |\n| `sentinelone.is_uninstalled` | boolean | windows, macos, linux |\n| `sentinelone.is_up_to_date` | boolean | windows, macos, linux |\n| `sentinelone.last_active_at` | datetime | windows, macos, linux |\n| `sentinelone.last_ip_to_management` | ip | windows, macos, linux |\n| `sentinelone.last_logged_in_user_name` | string | windows, macos, linux |\n| `sentinelone.last_successful_scan_at` | datetime | windows, macos, linux |\n| `sentinelone.location_enabled` | boolean | windows, macos, linux |\n| `sentinelone.location_type` | enum_string | windows, macos, linux |\n| `sentinelone.locations` | json | windows, macos, linux |\n| `sentinelone.machine_sid` | string | windows, macos, linux |\n| `sentinelone.machine_type` | enum_string | windows, macos, linux |\n| `sentinelone.missing_permissions` | string_array | windows, macos, linux |\n| `sentinelone.mitigation_mode` | enum_string | windows, macos, linux |\n| `sentinelone.mitigation_mode_suspicious` | enum_string | windows, macos, linux |\n| `sentinelone.model_name` | string | windows, macos, linux |\n| `sentinelone.network_interfaces` | json | windows, macos, linux |\n| `sentinelone.network_quarantine_enabled` | boolean | windows, macos, linux |\n| `sentinelone.network_status` | enum_string | windows, macos, linux |\n| `sentinelone.operational_state` | enum_string | windows, macos, linux |\n| `sentinelone.operational_state_expires_at` | datetime | windows, macos, linux |\n| `sentinelone.os_arch` | enum_string | windows, macos, linux |\n| `sentinelone.os_name` | string | windows, macos, linux |\n| `sentinelone.os_revision` | version | windows, macos, linux |\n| `sentinelone.os_start_time` | datetime | windows, macos, linux |\n| `sentinelone.os_type` | enum_string | windows, macos, linux |\n| `sentinelone.os_up_to_date` | boolean | windows, macos |\n| `sentinelone.os_username` | string | windows, macos, linux |\n| `sentinelone.protected_containers_count` | integer | windows, macos, linux |\n| `sentinelone.protected_pods_count` | integer | windows, macos, linux |\n| `sentinelone.protected_tasks_count` | integer | windows, macos, linux |\n| `sentinelone.proxy_console` | boolean | windows, macos, linux |\n| `sentinelone.proxy_deep_visibility` | boolean | windows, macos, linux |\n| `sentinelone.proxy_method` | enum_string | windows, macos, linux |\n| `sentinelone.proxy_pac_file_usage` | boolean | windows, macos, linux |\n| `sentinelone.ranger_status` | enum_string | windows, macos, linux |\n| `sentinelone.ranger_version` | version | windows, macos, linux |\n| `sentinelone.registered_at` | datetime | windows, macos, linux |\n| `sentinelone.remote_profiling_state` | enum_string | windows, macos, linux |\n| `sentinelone.remote_profiling_state_expires_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_aborted_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_finished_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_started_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_status` | enum_string | windows, macos, linux |\n| `sentinelone.sentinelone_account_id` | string | windows, macos, linux |\n| `sentinelone.sentinelone_id` | string | windows, macos, linux |\n| `sentinelone.serial_number` | string | windows, macos, linux |\n| `sentinelone.site_id` | string | windows, macos, linux |\n| `sentinelone.site_name` | string | windows, macos, linux |\n| `sentinelone.storage_name` | string | windows, macos, linux |\n| `sentinelone.storage_type` | string | windows, macos, linux |\n| `sentinelone.tags` | json | windows, macos, linux |\n| `sentinelone.threat_reboot_required` | boolean | windows, macos, linux |\n| `sentinelone.total_memory` | integer | windows, macos, linux |\n| `sentinelone.user_actions_needed` | string_array | windows, macos, linux |\n| `sentinelone.uuid` | string | windows, macos, linux |\n\n### sophos fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `sophos.assigned_products` | json | windows, macos, linux |\n| `sophos.associated_person_id` | string | windows, macos, linux |\n| `sophos.associated_person_name` | string | windows, macos, linux |\n| `sophos.associated_person_via_login` | string | windows, macos, linux |\n| `sophos.cloned` | boolean | windows, macos, linux |\n| `sophos.cloud_instance_id` | string | windows, macos, linux |\n| `sophos.cloud_provider` | enum_string | windows, macos, linux |\n| `sophos.device_software` | json | windows, macos, linux |\n| `sophos.encryption_overall_status` | enum_string | windows, macos, linux |\n| `sophos.encryption_volumes` | json | windows, macos, linux |\n| `sophos.enrolled` | boolean | windows, macos, linux |\n| `sophos.group_hierarchy` | json | windows, macos, linux |\n| `sophos.group_id` | string | windows, macos, linux |\n| `sophos.group_name` | string | windows, macos, linux |\n| `sophos.health_overall` | enum_string | windows, macos, linux |\n| `sophos.health_service_details` | json | windows, macos, linux |\n| `sophos.health_services_status` | enum_string | windows, macos, linux |\n| `sophos.health_threats_status` | enum_string | windows, macos, linux |\n| `sophos.hostname` | string | windows, macos, linux |\n| `sophos.ipv4_addresses` | string_array | windows, macos, linux |\n| `sophos.ipv6_addresses` | string_array | windows, macos, linux |\n| `sophos.isolation_admin_isolated` | boolean | windows, macos, linux |\n| `sophos.isolation_self_isolated` | boolean | windows, macos, linux |\n| `sophos.isolation_status` | enum_string | windows, macos, linux |\n| `sophos.last_agent_update_at` | datetime | windows, macos, linux |\n| `sophos.last_os_update_at` | datetime | windows, macos, linux |\n| `sophos.last_seen_at` | datetime | windows, macos, linux |\n| `sophos.lockdown_status` | enum_string | windows, macos, linux |\n| `sophos.mac_addresses` | string_array | windows, macos, linux |\n| `sophos.online` | boolean | windows, macos, linux |\n| `sophos.os_build` | integer | windows, macos, linux |\n| `sophos.os_is_server` | boolean | windows, macos, linux |\n| `sophos.os_major_version` | integer | windows, macos, linux |\n| `sophos.os_minor_version` | integer | windows, macos, linux |\n| `sophos.os_name` | string | windows, macos, linux |\n| `sophos.os_platform` | enum_string | windows, macos, linux |\n| `sophos.os_up_to_date` | boolean | macos |\n| `sophos.packages` | json | windows, macos, linux |\n| `sophos.serial_number` | string | windows, macos, linux |\n| `sophos.sophos_id` | string | windows, macos, linux |\n| `sophos.tags` | json | windows, macos, linux |\n| `sophos.tamper_protection_enabled` | boolean | windows, macos, linux |\n| `sophos.tamper_protection_supported` | boolean | windows, macos, linux |\n| `sophos.type` | enum_string | windows, macos, linux |",
        examples: [
          {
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
        ],
      },
    ),
    PolicyPostureAndSchema: Type.Object(
      { and: Type.Array(Type.Ref('PolicyPostureNodeSchema'), { minItems: 1, maxItems: 100 }) },
      {
        additionalProperties: false,
        description: 'Every applicable child expression must hold. Contains no other keys.',
      },
    ),
  },
  'PolicyPostureAndSchema',
  { ref: 'PolicyPostureAnd' },
)

export type PolicyPostureAnd = Static<typeof PolicyPostureAndSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const PolicyPostureOrSchema = Type.Cyclic(
  {
    PolicyPostureNotSchema: Type.Object(
      { not: Type.Ref('PolicyPostureNodeSchema') },
      {
        additionalProperties: false,
        description: 'Negates one applicable expression. Contains no other keys.',
      },
    ),
    PolicyPostureNodeSchema: Type.Union(
      [
        Type.Ref('PolicyPostureAndSchema'),
        Type.Ref('PolicyPostureOrSchema'),
        Type.Ref('PolicyPostureNotSchema'),
        PolicyPostureLeafSchema,
      ],
      {
        description:
          "One node of a Policy's device posture expression. A node has exactly one\nof these shapes:\n\n* `and`: a non-empty list of nodes that must all hold.\n* `or`: a non-empty list of nodes of which at least one must hold.\n* `not`: a node that must not hold.\n* a leaf: a `field`, an `op`, and for most operators a `value`.\n\nA leaf's `field` is `<provider>.<attribute>`, such as\n`intune.compliance_state` or `firezone.last_seen_version`. The provider\nis one of `firezone` (the connecting device's own record), `intune`,\n`iru`, `defender`, `santa`, `sentinelone` or `sophos`. The attribute is\none of that provider's synced device attributes. Every synced provider also has a\nboolean `enrolled` that is true when the provider knows the device.\n\nThe attribute's type decides which operators apply and what `value`\nmust be:\n\n* strings: `is`, `is_not`, `is_in`, `is_not_in`, `contains`,\n  `does_not_contain`, `starts_with`, `ends_with`, `matches`,\n  `does_not_match`. Comparisons ignore case. `is_in` and `is_not_in`\n  take a list of strings. `matches` and `does_not_match` take a regular\n  expression.\n* booleans: `is` with `true` or `false`.\n* numbers: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`.\n* versions: `is`, `is_not`, `gt`, `gte`, `lt`, `lte`, compared segment\n  by segment, so `14.4` equals `14.4.0`.\n* timestamps: `before` and `after` with an ISO 8601 datetime such as\n  `2026-01-01T00:00:00Z`; `within_last` and `not_within_last` with an\n  ISO 8601 duration such as `PT24H` or `P30D`. A date-only attribute\n  counts as the start of that day in UTC.\n* IP addresses: `is_in_cidr` and `is_not_in_cidr` with a list of CIDRs.\n  `firezone.ipv4` takes IPv4 CIDRs only and `firezone.ipv6` IPv6 only.\n* lists of strings: `contains`, `does_not_contain`, `contains_any_of`,\n  `contains_all_of`, `is_empty`, `is_not_empty`.\n* JSON attributes: `is_empty`, `is_not_empty`.\n\nThe value `@latest` on `firezone.last_seen_version` stands for the newest\nClient release for the device's platform.\n\n`enum_string` uses the string operators; `integer` and `float` use the\nnumeric operators. `string_array` values use a single string for `contains`\nand `does_not_contain`, or a non-empty string list for `contains_any_of`\nand `contains_all_of`.\n\nEvery attribute also accepts `exists` and `does_not_exist`. These and\n`is_empty` / `is_not_empty` take no value: omit `value` or set it to null.\nMissing attributes fail every operator except `does_not_exist`, including\nnegative operators such as `is_not`. A missing provider is evaluated as\none empty row. Its synthetic `enrolled` field is false, so `enrolled is\nfalse` can explicitly match an unenrolled device. `not` negates the\nresult and can also match missing data; use a positive `enrolled is true`\ncheck when enrollment is required.\n\nThe device's platform comes from its matched provider records, such as\nthe operating system an MDM or EDR reports. Leaves that do not apply to\nthat platform are removed before evaluation, including inside `or` and\n`not`. An expression with no applicable leaves passes. A provider with a\nmatched record keeps its leaves, except leaves on fields narrower than\nthe provider. If no record names a platform, no leaves are removed. Each\nfield lists the platforms it applies to.\nProvider `os_up_to_date` fields are computed from known OS releases;\nthey are not raw provider attributes.\n\nWhen a device matches more than one record of a provider, a leaf holds\nwhen any record satisfies it. Set `rows` to `all` to require every\nrecord. Different leaves may match different provider rows; `and` does\nnot require one row to satisfy all leaves. `rows` is not allowed for\n`firezone`, which always describes exactly one connecting device.\n\nExpressions allow at most 10 nested boolean levels and 100 leaves.\nList values contain 1–100 items; strings are at most 1024 bytes and\nregular expressions at most 256 bytes. Unknown fields, incompatible\noperators, invalid values, and exceeded limits return HTTP 422 with\na path in `validation_errors.postures`.\n\n`GET /posture_fields` lists the same fields as structured data.\n\nSupported fields (generated from the same registry used for validation):\n\n### defender fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `defender.agent_version` | version | windows, macos, linux |\n| `defender.computer_dns_name` | string | windows, macos, linux |\n| `defender.defender_id` | string | windows, macos, linux |\n| `defender.device_value` | enum_string | windows, macos, linux |\n| `defender.enrolled` | boolean | windows, macos, linux |\n| `defender.entra_device_id` | string | windows, macos, linux |\n| `defender.entra_joined` | boolean | windows, macos, linux |\n| `defender.exclusion_reason` | enum_string | windows, macos, linux |\n| `defender.exposure_level` | enum_string | windows, macos, linux |\n| `defender.first_seen_at` | datetime | windows, macos, linux |\n| `defender.health_status` | enum_string | windows, macos, linux |\n| `defender.ip_addresses` | json | windows, macos, linux |\n| `defender.is_excluded` | boolean | windows, macos, linux |\n| `defender.is_potential_duplication` | boolean | windows, macos, linux |\n| `defender.last_external_ip_address` | ip | windows, macos, linux |\n| `defender.last_ip_address` | ip | windows, macos, linux |\n| `defender.last_seen_at` | datetime | windows, macos, linux |\n| `defender.machine_tags` | string_array | windows, macos, linux |\n| `defender.managed_by` | enum_string | windows, macos, linux |\n| `defender.managed_by_status` | enum_string | windows, macos, linux |\n| `defender.onboarding_status` | enum_string | windows, macos, linux |\n| `defender.os_architecture` | enum_string | windows, macos, linux |\n| `defender.os_build` | integer | windows, macos, linux |\n| `defender.os_platform` | enum_string | windows, macos, linux |\n| `defender.os_processor` | string | windows, macos, linux |\n| `defender.os_up_to_date` | boolean | macos |\n| `defender.rbac_group_id` | integer | windows, macos, linux |\n| `defender.rbac_group_name` | string | windows, macos, linux |\n| `defender.risk_score` | enum_string | windows, macos, linux |\n| `defender.version` | string | windows, macos, linux |\n| `defender.vm_cloud_provider` | string | windows, macos, linux |\n| `defender.vm_id` | string | windows, macos, linux |\n| `defender.vm_resource_id` | string | windows, macos, linux |\n| `defender.vm_subscription_id` | string | windows, macos, linux |\n\n### firezone fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `firezone.device_serial` | string | windows, macos, linux, ios, android |\n| `firezone.device_uuid` | string | windows, macos, linux, ios, android |\n| `firezone.hostname` | string | windows, macos, linux, ios, android |\n| `firezone.identifier_for_vendor` | string | windows, macos, linux, ios, android |\n| `firezone.ipv4` | ipv4 | windows, macos, linux, ios, android |\n| `firezone.ipv6` | ipv6 | windows, macos, linux, ios, android |\n| `firezone.last_attested_at` | datetime | windows, macos, linux, ios, android |\n| `firezone.last_attested_cert_fingerprint` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_cert_serial` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_device_serial` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_device_uuid` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_mdm_device_id` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_remote_ip_location_city` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_user_agent` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_version` | version | windows, macos, linux, ios, android |\n| `firezone.name` | string | windows, macos, linux, ios, android |\n\n### intune fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `intune.android_security_patch_level` | datetime | windows, macos, ios, android |\n| `intune.attestation_bit_locker_enabled` | boolean | windows |\n| `intune.attestation_boot_app_security_version` | version | windows |\n| `intune.attestation_boot_debugging` | boolean | windows |\n| `intune.attestation_boot_manager_security_version` | version | windows |\n| `intune.attestation_boot_manager_version` | version | windows |\n| `intune.attestation_boot_revision_list_info` | string | windows |\n| `intune.attestation_code_integrity` | boolean | windows |\n| `intune.attestation_code_integrity_check_version` | version | windows |\n| `intune.attestation_code_integrity_policy` | string | windows |\n| `intune.attestation_content_version` | version | windows |\n| `intune.attestation_data_execution_policy_enabled` | boolean | windows |\n| `intune.attestation_early_launch_anti_malware_driver_protection` | boolean | windows |\n| `intune.attestation_health_status_mismatch_info` | string | windows |\n| `intune.attestation_identity_key` | string | windows |\n| `intune.attestation_issued_at` | datetime | windows |\n| `intune.attestation_operating_system_kernel_debugging` | boolean | windows |\n| `intune.attestation_operating_system_rev_list_info` | string | windows |\n| `intune.attestation_pcr0` | string | windows |\n| `intune.attestation_pcr_hash_algorithm` | string | windows |\n| `intune.attestation_reset_count` | integer | windows |\n| `intune.attestation_restart_count` | integer | windows |\n| `intune.attestation_safe_mode` | boolean | windows |\n| `intune.attestation_secure_boot` | boolean | windows |\n| `intune.attestation_secure_boot_config_policy_fingerprint` | string | windows |\n| `intune.attestation_status` | enum_string | windows |\n| `intune.attestation_supported` | boolean | windows |\n| `intune.attestation_test_signing` | boolean | windows |\n| `intune.attestation_tpm_version` | version | windows |\n| `intune.attestation_virtual_secure_mode` | boolean | windows |\n| `intune.attestation_windows_pe` | boolean | windows |\n| `intune.compliance_grace_period_expiration_at` | datetime | windows, macos, ios, android |\n| `intune.compliance_state` | enum_string | windows, macos, ios, android |\n| `intune.config_manager_compliance_policy` | boolean | windows, macos, ios, android |\n| `intune.config_manager_device_configuration` | boolean | windows, macos, ios, android |\n| `intune.config_manager_inventory` | boolean | windows, macos, ios, android |\n| `intune.config_manager_modern_apps` | boolean | windows, macos, ios, android |\n| `intune.config_manager_resource_access` | boolean | windows, macos, ios, android |\n| `intune.config_manager_windows_update_for_business` | boolean | windows, macos, ios, android |\n| `intune.device_category_display_name` | string | windows, macos, ios, android |\n| `intune.device_enrollment_type` | enum_string | windows, macos, ios, android |\n| `intune.device_name` | string | windows, macos, ios, android |\n| `intune.device_registration_state` | enum_string | windows, macos, ios, android |\n| `intune.eas_activated` | boolean | windows, macos, ios, android |\n| `intune.eas_activated_at` | datetime | windows, macos, ios, android |\n| `intune.eas_device_id` | string | windows, macos, ios, android |\n| `intune.email_address` | string | windows, macos, ios, android |\n| `intune.enrolled` | boolean | windows, macos, ios, android |\n| `intune.enrolled_at` | datetime | windows, macos, ios, android |\n| `intune.enrollment_profile_name` | string | windows, macos, ios, android |\n| `intune.entra_device_id` | string | windows, macos, ios, android |\n| `intune.entra_registered` | boolean | windows, macos, ios, android |\n| `intune.ethernet_mac_address` | string | windows, macos, ios, android |\n| `intune.exchange_access_state` | enum_string | windows, macos, ios, android |\n| `intune.exchange_access_state_reason` | enum_string | windows, macos, ios, android |\n| `intune.exchange_last_successful_sync_at` | datetime | windows, macos, ios, android |\n| `intune.free_storage_space_bytes` | integer | windows, macos, ios, android |\n| `intune.iccid` | string | windows, macos, ios, android |\n| `intune.imei` | string | windows, macos, ios, android |\n| `intune.intune_id` | string | windows, macos, ios, android |\n| `intune.is_encrypted` | boolean | windows, macos, ios, android |\n| `intune.is_supervised` | boolean | macos, ios |\n| `intune.jail_broken` | boolean | ios, android |\n| `intune.last_sync_at` | datetime | windows, macos, ios, android |\n| `intune.managed_device_name` | string | windows, macos, ios, android |\n| `intune.managed_device_owner_type` | enum_string | windows, macos, ios, android |\n| `intune.management_agent` | enum_string | windows, macos, ios, android |\n| `intune.management_certificate_expires_at` | datetime | windows, macos, ios, android |\n| `intune.management_state` | enum_string | windows, macos, ios, android |\n| `intune.manufacturer` | string | windows, macos, ios, android |\n| `intune.meid` | string | windows, macos, ios, android |\n| `intune.model` | string | windows, macos, ios, android |\n| `intune.notes` | string | windows, macos, ios, android |\n| `intune.operating_system` | string | windows, macos, ios, android |\n| `intune.os_up_to_date` | boolean | windows, macos, ios, android |\n| `intune.os_version` | version | windows, macos, ios, android |\n| `intune.partner_reported_threat_state` | enum_string | windows, macos, ios, android |\n| `intune.phone_number` | string | windows, macos, ios, android |\n| `intune.physical_memory_bytes` | integer | windows, macos, ios, android |\n| `intune.require_user_enrollment_approval` | boolean | windows, macos, ios, android |\n| `intune.serial_number` | string | windows, macos, ios, android |\n| `intune.subscriber_carrier` | string | windows, macos, ios, android |\n| `intune.total_storage_space_bytes` | integer | windows, macos, ios, android |\n| `intune.udid` | string | windows, macos, ios, android |\n| `intune.user_display_name` | string | windows, macos, ios, android |\n| `intune.user_id` | string | windows, macos, ios, android |\n| `intune.user_principal_name` | string | windows, macos, ios, android |\n| `intune.wifi_mac_address` | string | windows, macos, ios, android |\n\n### iru fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `iru.activation_lock_allowed_while_supervised` | boolean | macos, ios |\n| `iru.activation_lock_bypass_code_failed` | boolean | macos, ios |\n| `iru.activation_lock_collected_at` | datetime | macos, ios |\n| `iru.activation_lock_supported` | boolean | macos, ios |\n| `iru.agent_installed` | boolean | macos, ios |\n| `iru.agent_version` | version | macos, ios |\n| `iru.any_signed_os` | boolean | macos, ios |\n| `iru.apple_silicon` | boolean | macos, ios |\n| `iru.asset_tag` | string | macos, ios |\n| `iru.blueprint_id` | string | macos, ios |\n| `iru.blueprint_name` | string | macos, ios |\n| `iru.bootstrap_token_auth` | boolean | macos, ios |\n| `iru.bootstrap_token_escrowed` | boolean | macos, ios |\n| `iru.cellular_technology` | enum_string | macos, ios |\n| `iru.data_roaming` | boolean | macos, ios |\n| `iru.device_activation_lock_enabled` | boolean | macos, ios |\n| `iru.device_capacity_gb` | float | macos, ios |\n| `iru.device_family` | enum_string | macos, ios |\n| `iru.device_name` | string | macos, ios |\n| `iru.display_os_version` | version | macos, ios |\n| `iru.enrolled` | boolean | macos, ios |\n| `iru.external_boot_level` | enum_string | macos |\n| `iru.filevault_collected_at` | datetime | macos, ios |\n| `iru.filevault_enabled` | boolean | macos |\n| `iru.filevault_key_escrowed` | boolean | macos, ios |\n| `iru.filevault_key_rotation_scheduled_at` | datetime | macos, ios |\n| `iru.filevault_key_type` | enum_string | macos |\n| `iru.filevault_regeneration_needed` | boolean | macos, ios |\n| `iru.firewall_allow_signed_applications` | boolean | macos, ios |\n| `iru.firewall_block_all_incoming` | boolean | macos, ios |\n| `iru.firewall_collected_at` | datetime | macos, ios |\n| `iru.firewall_enabled` | boolean | macos |\n| `iru.firewall_logging` | boolean | macos, ios |\n| `iru.firewall_logging_option` | enum_string | macos |\n| `iru.firewall_stealth_mode` | boolean | macos, ios |\n| `iru.firewall_unloading` | boolean | macos, ios |\n| `iru.firewall_version` | version | macos |\n| `iru.first_enrolled_at` | datetime | macos, ios |\n| `iru.gatekeeper_collected_at` | datetime | macos, ios |\n| `iru.gatekeeper_enabled` | boolean | macos |\n| `iru.gatekeeper_opaque_version` | version | macos |\n| `iru.gatekeeper_trusted_developers` | boolean | macos, ios |\n| `iru.gatekeeper_version` | version | macos |\n| `iru.host_name` | string | macos, ios |\n| `iru.hotspot` | boolean | macos, ios |\n| `iru.inventory_collected_at` | datetime | macos, ios |\n| `iru.iru_id` | string | macos, ios |\n| `iru.is_missing` | boolean | macos, ios |\n| `iru.is_removed` | boolean | macos, ios |\n| `iru.kext_requires_bootstrap_token` | boolean | macos, ios |\n| `iru.last_check_in_at` | datetime | macos, ios |\n| `iru.last_enrolled_at` | datetime | macos, ios |\n| `iru.local_hostname` | string | macos, ios |\n| `iru.lost_mode_status` | enum_string | macos, ios |\n| `iru.malware_removal_tool_version` | version | macos |\n| `iru.mdm_enabled` | boolean | macos, ios |\n| `iru.mdm_manages_kext` | boolean | macos, ios |\n| `iru.model` | string | macos, ios |\n| `iru.model_identifier` | string | macos, ios |\n| `iru.model_name` | string | macos, ios |\n| `iru.os_build` | string | macos, ios |\n| `iru.os_name` | string | macos, ios |\n| `iru.os_up_to_date` | boolean | macos, ios |\n| `iru.os_version` | version | macos, ios |\n| `iru.platform` | enum_string | macos, ios |\n| `iru.secure_boot_level` | enum_string | macos |\n| `iru.serial_number` | string | macos, ios |\n| `iru.shared_ipad` | boolean | macos, ios |\n| `iru.sip_enabled` | boolean | macos |\n| `iru.software_update_requires_bootstrap_token` | boolean | macos, ios |\n| `iru.ssv_enabled` | boolean | macos |\n| `iru.startup_settings_collected_at` | datetime | macos, ios |\n| `iru.supplemental_build_version` | string | macos, ios |\n| `iru.supplemental_os_version_extra` | version | macos, ios |\n| `iru.tags` | string_array | macos, ios |\n| `iru.user_activation_lock_enabled` | boolean | macos, ios |\n| `iru.user_email` | string | macos, ios |\n| `iru.user_id` | string | macos, ios |\n| `iru.user_is_archived` | boolean | macos, ios |\n| `iru.user_manages_kext` | boolean | macos, ios |\n| `iru.user_name` | string | macos, ios |\n| `iru.xprotect_version` | version | macos |\n\n### santa fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `santa.configured_client_mode` | enum_string | macos |\n| `santa.enrolled` | boolean | macos |\n| `santa.first_seen_at` | datetime | macos |\n| `santa.hostname` | string | macos |\n| `santa.last_preflight_at` | datetime | macos |\n| `santa.last_preflight_ip` | ip | macos |\n| `santa.last_seen_client_mode` | enum_string | macos |\n| `santa.last_sync_at` | datetime | macos |\n| `santa.machine_model` | string | macos |\n| `santa.os_build` | string | macos |\n| `santa.os_type` | enum_string | macos |\n| `santa.os_up_to_date` | boolean | macos |\n| `santa.os_version` | version | macos |\n| `santa.primary_user` | string | macos |\n| `santa.primary_user_groups` | string_array | macos |\n| `santa.rule_sync_at` | datetime | macos |\n| `santa.santa_id` | string | macos |\n| `santa.santa_version` | version | macos |\n| `santa.santanetd_version` | version | macos |\n| `santa.serial_number` | string | macos |\n| `santa.sip_status` | integer | macos |\n| `santa.tags` | string_array | macos |\n| `santa.temporary_admin_mode_ends_at` | datetime | macos |\n| `santa.temporary_admin_mode_user` | string | macos |\n| `santa.temporary_monitor_mode_ends_at` | datetime | macos |\n\n### sentinelone fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `sentinelone.account_name` | string | windows, macos, linux |\n| `sentinelone.active_protection` | string_array | windows, macos, linux |\n| `sentinelone.active_threats` | integer | windows, macos, linux |\n| `sentinelone.ad_computer_distinguished_name` | string | windows, macos, linux |\n| `sentinelone.ad_computer_member_of` | string_array | windows, macos, linux |\n| `sentinelone.ad_last_user_distinguished_name` | string | windows, macos, linux |\n| `sentinelone.ad_last_user_member_of` | string_array | windows, macos, linux |\n| `sentinelone.ad_mail` | string | windows, macos, linux |\n| `sentinelone.ad_user_principal_name` | string | windows, macos, linux |\n| `sentinelone.agent_version` | version | windows, macos, linux |\n| `sentinelone.allow_remote_shell` | boolean | windows, macos, linux |\n| `sentinelone.apps_vulnerability_status` | enum_string | windows, macos, linux |\n| `sentinelone.cloud_providers` | json | windows, macos, linux |\n| `sentinelone.computer_name` | string | windows, macos, linux |\n| `sentinelone.console_migration_status` | enum_string | windows, macos, linux |\n| `sentinelone.core_count` | integer | windows, macos, linux |\n| `sentinelone.cpu_count` | integer | windows, macos, linux |\n| `sentinelone.cpu_id` | string | windows, macos, linux |\n| `sentinelone.detection_state` | enum_string | windows, macos, linux |\n| `sentinelone.domain` | string | windows, macos, linux |\n| `sentinelone.encrypted_applications` | boolean | windows, macos, linux |\n| `sentinelone.enrolled` | boolean | windows, macos, linux |\n| `sentinelone.external_id` | string | windows, macos, linux |\n| `sentinelone.external_ip` | ip | windows, macos, linux |\n| `sentinelone.firewall_enabled` | boolean | windows, macos, linux |\n| `sentinelone.first_full_mode_at` | datetime | windows, macos, linux |\n| `sentinelone.full_disk_scan_updated_at` | datetime | windows, macos, linux |\n| `sentinelone.group_id` | string | windows, macos, linux |\n| `sentinelone.group_ip` | string | windows, macos, linux |\n| `sentinelone.group_name` | string | windows, macos, linux |\n| `sentinelone.has_containerized_workload` | boolean | windows, macos, linux |\n| `sentinelone.in_remote_shell_session` | boolean | windows, macos, linux |\n| `sentinelone.infected` | boolean | windows, macos, linux |\n| `sentinelone.installer_type` | enum_string | windows, macos, linux |\n| `sentinelone.is_active` | boolean | windows, macos, linux |\n| `sentinelone.is_ad_connector` | boolean | windows, macos, linux |\n| `sentinelone.is_decommissioned` | boolean | windows, macos, linux |\n| `sentinelone.is_hyper_automate` | boolean | windows, macos, linux |\n| `sentinelone.is_pending_uninstall` | boolean | windows, macos, linux |\n| `sentinelone.is_uninstalled` | boolean | windows, macos, linux |\n| `sentinelone.is_up_to_date` | boolean | windows, macos, linux |\n| `sentinelone.last_active_at` | datetime | windows, macos, linux |\n| `sentinelone.last_ip_to_management` | ip | windows, macos, linux |\n| `sentinelone.last_logged_in_user_name` | string | windows, macos, linux |\n| `sentinelone.last_successful_scan_at` | datetime | windows, macos, linux |\n| `sentinelone.location_enabled` | boolean | windows, macos, linux |\n| `sentinelone.location_type` | enum_string | windows, macos, linux |\n| `sentinelone.locations` | json | windows, macos, linux |\n| `sentinelone.machine_sid` | string | windows, macos, linux |\n| `sentinelone.machine_type` | enum_string | windows, macos, linux |\n| `sentinelone.missing_permissions` | string_array | windows, macos, linux |\n| `sentinelone.mitigation_mode` | enum_string | windows, macos, linux |\n| `sentinelone.mitigation_mode_suspicious` | enum_string | windows, macos, linux |\n| `sentinelone.model_name` | string | windows, macos, linux |\n| `sentinelone.network_interfaces` | json | windows, macos, linux |\n| `sentinelone.network_quarantine_enabled` | boolean | windows, macos, linux |\n| `sentinelone.network_status` | enum_string | windows, macos, linux |\n| `sentinelone.operational_state` | enum_string | windows, macos, linux |\n| `sentinelone.operational_state_expires_at` | datetime | windows, macos, linux |\n| `sentinelone.os_arch` | enum_string | windows, macos, linux |\n| `sentinelone.os_name` | string | windows, macos, linux |\n| `sentinelone.os_revision` | version | windows, macos, linux |\n| `sentinelone.os_start_time` | datetime | windows, macos, linux |\n| `sentinelone.os_type` | enum_string | windows, macos, linux |\n| `sentinelone.os_up_to_date` | boolean | windows, macos |\n| `sentinelone.os_username` | string | windows, macos, linux |\n| `sentinelone.protected_containers_count` | integer | windows, macos, linux |\n| `sentinelone.protected_pods_count` | integer | windows, macos, linux |\n| `sentinelone.protected_tasks_count` | integer | windows, macos, linux |\n| `sentinelone.proxy_console` | boolean | windows, macos, linux |\n| `sentinelone.proxy_deep_visibility` | boolean | windows, macos, linux |\n| `sentinelone.proxy_method` | enum_string | windows, macos, linux |\n| `sentinelone.proxy_pac_file_usage` | boolean | windows, macos, linux |\n| `sentinelone.ranger_status` | enum_string | windows, macos, linux |\n| `sentinelone.ranger_version` | version | windows, macos, linux |\n| `sentinelone.registered_at` | datetime | windows, macos, linux |\n| `sentinelone.remote_profiling_state` | enum_string | windows, macos, linux |\n| `sentinelone.remote_profiling_state_expires_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_aborted_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_finished_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_started_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_status` | enum_string | windows, macos, linux |\n| `sentinelone.sentinelone_account_id` | string | windows, macos, linux |\n| `sentinelone.sentinelone_id` | string | windows, macos, linux |\n| `sentinelone.serial_number` | string | windows, macos, linux |\n| `sentinelone.site_id` | string | windows, macos, linux |\n| `sentinelone.site_name` | string | windows, macos, linux |\n| `sentinelone.storage_name` | string | windows, macos, linux |\n| `sentinelone.storage_type` | string | windows, macos, linux |\n| `sentinelone.tags` | json | windows, macos, linux |\n| `sentinelone.threat_reboot_required` | boolean | windows, macos, linux |\n| `sentinelone.total_memory` | integer | windows, macos, linux |\n| `sentinelone.user_actions_needed` | string_array | windows, macos, linux |\n| `sentinelone.uuid` | string | windows, macos, linux |\n\n### sophos fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `sophos.assigned_products` | json | windows, macos, linux |\n| `sophos.associated_person_id` | string | windows, macos, linux |\n| `sophos.associated_person_name` | string | windows, macos, linux |\n| `sophos.associated_person_via_login` | string | windows, macos, linux |\n| `sophos.cloned` | boolean | windows, macos, linux |\n| `sophos.cloud_instance_id` | string | windows, macos, linux |\n| `sophos.cloud_provider` | enum_string | windows, macos, linux |\n| `sophos.device_software` | json | windows, macos, linux |\n| `sophos.encryption_overall_status` | enum_string | windows, macos, linux |\n| `sophos.encryption_volumes` | json | windows, macos, linux |\n| `sophos.enrolled` | boolean | windows, macos, linux |\n| `sophos.group_hierarchy` | json | windows, macos, linux |\n| `sophos.group_id` | string | windows, macos, linux |\n| `sophos.group_name` | string | windows, macos, linux |\n| `sophos.health_overall` | enum_string | windows, macos, linux |\n| `sophos.health_service_details` | json | windows, macos, linux |\n| `sophos.health_services_status` | enum_string | windows, macos, linux |\n| `sophos.health_threats_status` | enum_string | windows, macos, linux |\n| `sophos.hostname` | string | windows, macos, linux |\n| `sophos.ipv4_addresses` | string_array | windows, macos, linux |\n| `sophos.ipv6_addresses` | string_array | windows, macos, linux |\n| `sophos.isolation_admin_isolated` | boolean | windows, macos, linux |\n| `sophos.isolation_self_isolated` | boolean | windows, macos, linux |\n| `sophos.isolation_status` | enum_string | windows, macos, linux |\n| `sophos.last_agent_update_at` | datetime | windows, macos, linux |\n| `sophos.last_os_update_at` | datetime | windows, macos, linux |\n| `sophos.last_seen_at` | datetime | windows, macos, linux |\n| `sophos.lockdown_status` | enum_string | windows, macos, linux |\n| `sophos.mac_addresses` | string_array | windows, macos, linux |\n| `sophos.online` | boolean | windows, macos, linux |\n| `sophos.os_build` | integer | windows, macos, linux |\n| `sophos.os_is_server` | boolean | windows, macos, linux |\n| `sophos.os_major_version` | integer | windows, macos, linux |\n| `sophos.os_minor_version` | integer | windows, macos, linux |\n| `sophos.os_name` | string | windows, macos, linux |\n| `sophos.os_platform` | enum_string | windows, macos, linux |\n| `sophos.os_up_to_date` | boolean | macos |\n| `sophos.packages` | json | windows, macos, linux |\n| `sophos.serial_number` | string | windows, macos, linux |\n| `sophos.sophos_id` | string | windows, macos, linux |\n| `sophos.tags` | json | windows, macos, linux |\n| `sophos.tamper_protection_enabled` | boolean | windows, macos, linux |\n| `sophos.tamper_protection_supported` | boolean | windows, macos, linux |\n| `sophos.type` | enum_string | windows, macos, linux |",
        examples: [
          {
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
        ],
      },
    ),
    PolicyPostureAndSchema: Type.Object(
      { and: Type.Array(Type.Ref('PolicyPostureNodeSchema'), { minItems: 1, maxItems: 100 }) },
      {
        additionalProperties: false,
        description: 'Every applicable child expression must hold. Contains no other keys.',
      },
    ),
    PolicyPostureOrSchema: Type.Object(
      { or: Type.Array(Type.Ref('PolicyPostureNodeSchema'), { minItems: 1, maxItems: 100 }) },
      {
        additionalProperties: false,
        description: 'At least one applicable child expression must hold. Contains no other keys.',
      },
    ),
  },
  'PolicyPostureOrSchema',
  { ref: 'PolicyPostureOr' },
)

export type PolicyPostureOr = Static<typeof PolicyPostureOrSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const PolicyPostureNotSchema = Type.Cyclic(
  {
    PolicyPostureOrSchema: Type.Object(
      { or: Type.Array(Type.Ref('PolicyPostureNodeSchema'), { minItems: 1, maxItems: 100 }) },
      {
        additionalProperties: false,
        description: 'At least one applicable child expression must hold. Contains no other keys.',
      },
    ),
    PolicyPostureNodeSchema: Type.Union(
      [
        Type.Ref('PolicyPostureAndSchema'),
        Type.Ref('PolicyPostureOrSchema'),
        Type.Ref('PolicyPostureNotSchema'),
        PolicyPostureLeafSchema,
      ],
      {
        description:
          "One node of a Policy's device posture expression. A node has exactly one\nof these shapes:\n\n* `and`: a non-empty list of nodes that must all hold.\n* `or`: a non-empty list of nodes of which at least one must hold.\n* `not`: a node that must not hold.\n* a leaf: a `field`, an `op`, and for most operators a `value`.\n\nA leaf's `field` is `<provider>.<attribute>`, such as\n`intune.compliance_state` or `firezone.last_seen_version`. The provider\nis one of `firezone` (the connecting device's own record), `intune`,\n`iru`, `defender`, `santa`, `sentinelone` or `sophos`. The attribute is\none of that provider's synced device attributes. Every synced provider also has a\nboolean `enrolled` that is true when the provider knows the device.\n\nThe attribute's type decides which operators apply and what `value`\nmust be:\n\n* strings: `is`, `is_not`, `is_in`, `is_not_in`, `contains`,\n  `does_not_contain`, `starts_with`, `ends_with`, `matches`,\n  `does_not_match`. Comparisons ignore case. `is_in` and `is_not_in`\n  take a list of strings. `matches` and `does_not_match` take a regular\n  expression.\n* booleans: `is` with `true` or `false`.\n* numbers: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`.\n* versions: `is`, `is_not`, `gt`, `gte`, `lt`, `lte`, compared segment\n  by segment, so `14.4` equals `14.4.0`.\n* timestamps: `before` and `after` with an ISO 8601 datetime such as\n  `2026-01-01T00:00:00Z`; `within_last` and `not_within_last` with an\n  ISO 8601 duration such as `PT24H` or `P30D`. A date-only attribute\n  counts as the start of that day in UTC.\n* IP addresses: `is_in_cidr` and `is_not_in_cidr` with a list of CIDRs.\n  `firezone.ipv4` takes IPv4 CIDRs only and `firezone.ipv6` IPv6 only.\n* lists of strings: `contains`, `does_not_contain`, `contains_any_of`,\n  `contains_all_of`, `is_empty`, `is_not_empty`.\n* JSON attributes: `is_empty`, `is_not_empty`.\n\nThe value `@latest` on `firezone.last_seen_version` stands for the newest\nClient release for the device's platform.\n\n`enum_string` uses the string operators; `integer` and `float` use the\nnumeric operators. `string_array` values use a single string for `contains`\nand `does_not_contain`, or a non-empty string list for `contains_any_of`\nand `contains_all_of`.\n\nEvery attribute also accepts `exists` and `does_not_exist`. These and\n`is_empty` / `is_not_empty` take no value: omit `value` or set it to null.\nMissing attributes fail every operator except `does_not_exist`, including\nnegative operators such as `is_not`. A missing provider is evaluated as\none empty row. Its synthetic `enrolled` field is false, so `enrolled is\nfalse` can explicitly match an unenrolled device. `not` negates the\nresult and can also match missing data; use a positive `enrolled is true`\ncheck when enrollment is required.\n\nThe device's platform comes from its matched provider records, such as\nthe operating system an MDM or EDR reports. Leaves that do not apply to\nthat platform are removed before evaluation, including inside `or` and\n`not`. An expression with no applicable leaves passes. A provider with a\nmatched record keeps its leaves, except leaves on fields narrower than\nthe provider. If no record names a platform, no leaves are removed. Each\nfield lists the platforms it applies to.\nProvider `os_up_to_date` fields are computed from known OS releases;\nthey are not raw provider attributes.\n\nWhen a device matches more than one record of a provider, a leaf holds\nwhen any record satisfies it. Set `rows` to `all` to require every\nrecord. Different leaves may match different provider rows; `and` does\nnot require one row to satisfy all leaves. `rows` is not allowed for\n`firezone`, which always describes exactly one connecting device.\n\nExpressions allow at most 10 nested boolean levels and 100 leaves.\nList values contain 1–100 items; strings are at most 1024 bytes and\nregular expressions at most 256 bytes. Unknown fields, incompatible\noperators, invalid values, and exceeded limits return HTTP 422 with\na path in `validation_errors.postures`.\n\n`GET /posture_fields` lists the same fields as structured data.\n\nSupported fields (generated from the same registry used for validation):\n\n### defender fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `defender.agent_version` | version | windows, macos, linux |\n| `defender.computer_dns_name` | string | windows, macos, linux |\n| `defender.defender_id` | string | windows, macos, linux |\n| `defender.device_value` | enum_string | windows, macos, linux |\n| `defender.enrolled` | boolean | windows, macos, linux |\n| `defender.entra_device_id` | string | windows, macos, linux |\n| `defender.entra_joined` | boolean | windows, macos, linux |\n| `defender.exclusion_reason` | enum_string | windows, macos, linux |\n| `defender.exposure_level` | enum_string | windows, macos, linux |\n| `defender.first_seen_at` | datetime | windows, macos, linux |\n| `defender.health_status` | enum_string | windows, macos, linux |\n| `defender.ip_addresses` | json | windows, macos, linux |\n| `defender.is_excluded` | boolean | windows, macos, linux |\n| `defender.is_potential_duplication` | boolean | windows, macos, linux |\n| `defender.last_external_ip_address` | ip | windows, macos, linux |\n| `defender.last_ip_address` | ip | windows, macos, linux |\n| `defender.last_seen_at` | datetime | windows, macos, linux |\n| `defender.machine_tags` | string_array | windows, macos, linux |\n| `defender.managed_by` | enum_string | windows, macos, linux |\n| `defender.managed_by_status` | enum_string | windows, macos, linux |\n| `defender.onboarding_status` | enum_string | windows, macos, linux |\n| `defender.os_architecture` | enum_string | windows, macos, linux |\n| `defender.os_build` | integer | windows, macos, linux |\n| `defender.os_platform` | enum_string | windows, macos, linux |\n| `defender.os_processor` | string | windows, macos, linux |\n| `defender.os_up_to_date` | boolean | macos |\n| `defender.rbac_group_id` | integer | windows, macos, linux |\n| `defender.rbac_group_name` | string | windows, macos, linux |\n| `defender.risk_score` | enum_string | windows, macos, linux |\n| `defender.version` | string | windows, macos, linux |\n| `defender.vm_cloud_provider` | string | windows, macos, linux |\n| `defender.vm_id` | string | windows, macos, linux |\n| `defender.vm_resource_id` | string | windows, macos, linux |\n| `defender.vm_subscription_id` | string | windows, macos, linux |\n\n### firezone fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `firezone.device_serial` | string | windows, macos, linux, ios, android |\n| `firezone.device_uuid` | string | windows, macos, linux, ios, android |\n| `firezone.hostname` | string | windows, macos, linux, ios, android |\n| `firezone.identifier_for_vendor` | string | windows, macos, linux, ios, android |\n| `firezone.ipv4` | ipv4 | windows, macos, linux, ios, android |\n| `firezone.ipv6` | ipv6 | windows, macos, linux, ios, android |\n| `firezone.last_attested_at` | datetime | windows, macos, linux, ios, android |\n| `firezone.last_attested_cert_fingerprint` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_cert_serial` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_device_serial` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_device_uuid` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_mdm_device_id` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_remote_ip_location_city` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_user_agent` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_version` | version | windows, macos, linux, ios, android |\n| `firezone.name` | string | windows, macos, linux, ios, android |\n\n### intune fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `intune.android_security_patch_level` | datetime | windows, macos, ios, android |\n| `intune.attestation_bit_locker_enabled` | boolean | windows |\n| `intune.attestation_boot_app_security_version` | version | windows |\n| `intune.attestation_boot_debugging` | boolean | windows |\n| `intune.attestation_boot_manager_security_version` | version | windows |\n| `intune.attestation_boot_manager_version` | version | windows |\n| `intune.attestation_boot_revision_list_info` | string | windows |\n| `intune.attestation_code_integrity` | boolean | windows |\n| `intune.attestation_code_integrity_check_version` | version | windows |\n| `intune.attestation_code_integrity_policy` | string | windows |\n| `intune.attestation_content_version` | version | windows |\n| `intune.attestation_data_execution_policy_enabled` | boolean | windows |\n| `intune.attestation_early_launch_anti_malware_driver_protection` | boolean | windows |\n| `intune.attestation_health_status_mismatch_info` | string | windows |\n| `intune.attestation_identity_key` | string | windows |\n| `intune.attestation_issued_at` | datetime | windows |\n| `intune.attestation_operating_system_kernel_debugging` | boolean | windows |\n| `intune.attestation_operating_system_rev_list_info` | string | windows |\n| `intune.attestation_pcr0` | string | windows |\n| `intune.attestation_pcr_hash_algorithm` | string | windows |\n| `intune.attestation_reset_count` | integer | windows |\n| `intune.attestation_restart_count` | integer | windows |\n| `intune.attestation_safe_mode` | boolean | windows |\n| `intune.attestation_secure_boot` | boolean | windows |\n| `intune.attestation_secure_boot_config_policy_fingerprint` | string | windows |\n| `intune.attestation_status` | enum_string | windows |\n| `intune.attestation_supported` | boolean | windows |\n| `intune.attestation_test_signing` | boolean | windows |\n| `intune.attestation_tpm_version` | version | windows |\n| `intune.attestation_virtual_secure_mode` | boolean | windows |\n| `intune.attestation_windows_pe` | boolean | windows |\n| `intune.compliance_grace_period_expiration_at` | datetime | windows, macos, ios, android |\n| `intune.compliance_state` | enum_string | windows, macos, ios, android |\n| `intune.config_manager_compliance_policy` | boolean | windows, macos, ios, android |\n| `intune.config_manager_device_configuration` | boolean | windows, macos, ios, android |\n| `intune.config_manager_inventory` | boolean | windows, macos, ios, android |\n| `intune.config_manager_modern_apps` | boolean | windows, macos, ios, android |\n| `intune.config_manager_resource_access` | boolean | windows, macos, ios, android |\n| `intune.config_manager_windows_update_for_business` | boolean | windows, macos, ios, android |\n| `intune.device_category_display_name` | string | windows, macos, ios, android |\n| `intune.device_enrollment_type` | enum_string | windows, macos, ios, android |\n| `intune.device_name` | string | windows, macos, ios, android |\n| `intune.device_registration_state` | enum_string | windows, macos, ios, android |\n| `intune.eas_activated` | boolean | windows, macos, ios, android |\n| `intune.eas_activated_at` | datetime | windows, macos, ios, android |\n| `intune.eas_device_id` | string | windows, macos, ios, android |\n| `intune.email_address` | string | windows, macos, ios, android |\n| `intune.enrolled` | boolean | windows, macos, ios, android |\n| `intune.enrolled_at` | datetime | windows, macos, ios, android |\n| `intune.enrollment_profile_name` | string | windows, macos, ios, android |\n| `intune.entra_device_id` | string | windows, macos, ios, android |\n| `intune.entra_registered` | boolean | windows, macos, ios, android |\n| `intune.ethernet_mac_address` | string | windows, macos, ios, android |\n| `intune.exchange_access_state` | enum_string | windows, macos, ios, android |\n| `intune.exchange_access_state_reason` | enum_string | windows, macos, ios, android |\n| `intune.exchange_last_successful_sync_at` | datetime | windows, macos, ios, android |\n| `intune.free_storage_space_bytes` | integer | windows, macos, ios, android |\n| `intune.iccid` | string | windows, macos, ios, android |\n| `intune.imei` | string | windows, macos, ios, android |\n| `intune.intune_id` | string | windows, macos, ios, android |\n| `intune.is_encrypted` | boolean | windows, macos, ios, android |\n| `intune.is_supervised` | boolean | macos, ios |\n| `intune.jail_broken` | boolean | ios, android |\n| `intune.last_sync_at` | datetime | windows, macos, ios, android |\n| `intune.managed_device_name` | string | windows, macos, ios, android |\n| `intune.managed_device_owner_type` | enum_string | windows, macos, ios, android |\n| `intune.management_agent` | enum_string | windows, macos, ios, android |\n| `intune.management_certificate_expires_at` | datetime | windows, macos, ios, android |\n| `intune.management_state` | enum_string | windows, macos, ios, android |\n| `intune.manufacturer` | string | windows, macos, ios, android |\n| `intune.meid` | string | windows, macos, ios, android |\n| `intune.model` | string | windows, macos, ios, android |\n| `intune.notes` | string | windows, macos, ios, android |\n| `intune.operating_system` | string | windows, macos, ios, android |\n| `intune.os_up_to_date` | boolean | windows, macos, ios, android |\n| `intune.os_version` | version | windows, macos, ios, android |\n| `intune.partner_reported_threat_state` | enum_string | windows, macos, ios, android |\n| `intune.phone_number` | string | windows, macos, ios, android |\n| `intune.physical_memory_bytes` | integer | windows, macos, ios, android |\n| `intune.require_user_enrollment_approval` | boolean | windows, macos, ios, android |\n| `intune.serial_number` | string | windows, macos, ios, android |\n| `intune.subscriber_carrier` | string | windows, macos, ios, android |\n| `intune.total_storage_space_bytes` | integer | windows, macos, ios, android |\n| `intune.udid` | string | windows, macos, ios, android |\n| `intune.user_display_name` | string | windows, macos, ios, android |\n| `intune.user_id` | string | windows, macos, ios, android |\n| `intune.user_principal_name` | string | windows, macos, ios, android |\n| `intune.wifi_mac_address` | string | windows, macos, ios, android |\n\n### iru fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `iru.activation_lock_allowed_while_supervised` | boolean | macos, ios |\n| `iru.activation_lock_bypass_code_failed` | boolean | macos, ios |\n| `iru.activation_lock_collected_at` | datetime | macos, ios |\n| `iru.activation_lock_supported` | boolean | macos, ios |\n| `iru.agent_installed` | boolean | macos, ios |\n| `iru.agent_version` | version | macos, ios |\n| `iru.any_signed_os` | boolean | macos, ios |\n| `iru.apple_silicon` | boolean | macos, ios |\n| `iru.asset_tag` | string | macos, ios |\n| `iru.blueprint_id` | string | macos, ios |\n| `iru.blueprint_name` | string | macos, ios |\n| `iru.bootstrap_token_auth` | boolean | macos, ios |\n| `iru.bootstrap_token_escrowed` | boolean | macos, ios |\n| `iru.cellular_technology` | enum_string | macos, ios |\n| `iru.data_roaming` | boolean | macos, ios |\n| `iru.device_activation_lock_enabled` | boolean | macos, ios |\n| `iru.device_capacity_gb` | float | macos, ios |\n| `iru.device_family` | enum_string | macos, ios |\n| `iru.device_name` | string | macos, ios |\n| `iru.display_os_version` | version | macos, ios |\n| `iru.enrolled` | boolean | macos, ios |\n| `iru.external_boot_level` | enum_string | macos |\n| `iru.filevault_collected_at` | datetime | macos, ios |\n| `iru.filevault_enabled` | boolean | macos |\n| `iru.filevault_key_escrowed` | boolean | macos, ios |\n| `iru.filevault_key_rotation_scheduled_at` | datetime | macos, ios |\n| `iru.filevault_key_type` | enum_string | macos |\n| `iru.filevault_regeneration_needed` | boolean | macos, ios |\n| `iru.firewall_allow_signed_applications` | boolean | macos, ios |\n| `iru.firewall_block_all_incoming` | boolean | macos, ios |\n| `iru.firewall_collected_at` | datetime | macos, ios |\n| `iru.firewall_enabled` | boolean | macos |\n| `iru.firewall_logging` | boolean | macos, ios |\n| `iru.firewall_logging_option` | enum_string | macos |\n| `iru.firewall_stealth_mode` | boolean | macos, ios |\n| `iru.firewall_unloading` | boolean | macos, ios |\n| `iru.firewall_version` | version | macos |\n| `iru.first_enrolled_at` | datetime | macos, ios |\n| `iru.gatekeeper_collected_at` | datetime | macos, ios |\n| `iru.gatekeeper_enabled` | boolean | macos |\n| `iru.gatekeeper_opaque_version` | version | macos |\n| `iru.gatekeeper_trusted_developers` | boolean | macos, ios |\n| `iru.gatekeeper_version` | version | macos |\n| `iru.host_name` | string | macos, ios |\n| `iru.hotspot` | boolean | macos, ios |\n| `iru.inventory_collected_at` | datetime | macos, ios |\n| `iru.iru_id` | string | macos, ios |\n| `iru.is_missing` | boolean | macos, ios |\n| `iru.is_removed` | boolean | macos, ios |\n| `iru.kext_requires_bootstrap_token` | boolean | macos, ios |\n| `iru.last_check_in_at` | datetime | macos, ios |\n| `iru.last_enrolled_at` | datetime | macos, ios |\n| `iru.local_hostname` | string | macos, ios |\n| `iru.lost_mode_status` | enum_string | macos, ios |\n| `iru.malware_removal_tool_version` | version | macos |\n| `iru.mdm_enabled` | boolean | macos, ios |\n| `iru.mdm_manages_kext` | boolean | macos, ios |\n| `iru.model` | string | macos, ios |\n| `iru.model_identifier` | string | macos, ios |\n| `iru.model_name` | string | macos, ios |\n| `iru.os_build` | string | macos, ios |\n| `iru.os_name` | string | macos, ios |\n| `iru.os_up_to_date` | boolean | macos, ios |\n| `iru.os_version` | version | macos, ios |\n| `iru.platform` | enum_string | macos, ios |\n| `iru.secure_boot_level` | enum_string | macos |\n| `iru.serial_number` | string | macos, ios |\n| `iru.shared_ipad` | boolean | macos, ios |\n| `iru.sip_enabled` | boolean | macos |\n| `iru.software_update_requires_bootstrap_token` | boolean | macos, ios |\n| `iru.ssv_enabled` | boolean | macos |\n| `iru.startup_settings_collected_at` | datetime | macos, ios |\n| `iru.supplemental_build_version` | string | macos, ios |\n| `iru.supplemental_os_version_extra` | version | macos, ios |\n| `iru.tags` | string_array | macos, ios |\n| `iru.user_activation_lock_enabled` | boolean | macos, ios |\n| `iru.user_email` | string | macos, ios |\n| `iru.user_id` | string | macos, ios |\n| `iru.user_is_archived` | boolean | macos, ios |\n| `iru.user_manages_kext` | boolean | macos, ios |\n| `iru.user_name` | string | macos, ios |\n| `iru.xprotect_version` | version | macos |\n\n### santa fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `santa.configured_client_mode` | enum_string | macos |\n| `santa.enrolled` | boolean | macos |\n| `santa.first_seen_at` | datetime | macos |\n| `santa.hostname` | string | macos |\n| `santa.last_preflight_at` | datetime | macos |\n| `santa.last_preflight_ip` | ip | macos |\n| `santa.last_seen_client_mode` | enum_string | macos |\n| `santa.last_sync_at` | datetime | macos |\n| `santa.machine_model` | string | macos |\n| `santa.os_build` | string | macos |\n| `santa.os_type` | enum_string | macos |\n| `santa.os_up_to_date` | boolean | macos |\n| `santa.os_version` | version | macos |\n| `santa.primary_user` | string | macos |\n| `santa.primary_user_groups` | string_array | macos |\n| `santa.rule_sync_at` | datetime | macos |\n| `santa.santa_id` | string | macos |\n| `santa.santa_version` | version | macos |\n| `santa.santanetd_version` | version | macos |\n| `santa.serial_number` | string | macos |\n| `santa.sip_status` | integer | macos |\n| `santa.tags` | string_array | macos |\n| `santa.temporary_admin_mode_ends_at` | datetime | macos |\n| `santa.temporary_admin_mode_user` | string | macos |\n| `santa.temporary_monitor_mode_ends_at` | datetime | macos |\n\n### sentinelone fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `sentinelone.account_name` | string | windows, macos, linux |\n| `sentinelone.active_protection` | string_array | windows, macos, linux |\n| `sentinelone.active_threats` | integer | windows, macos, linux |\n| `sentinelone.ad_computer_distinguished_name` | string | windows, macos, linux |\n| `sentinelone.ad_computer_member_of` | string_array | windows, macos, linux |\n| `sentinelone.ad_last_user_distinguished_name` | string | windows, macos, linux |\n| `sentinelone.ad_last_user_member_of` | string_array | windows, macos, linux |\n| `sentinelone.ad_mail` | string | windows, macos, linux |\n| `sentinelone.ad_user_principal_name` | string | windows, macos, linux |\n| `sentinelone.agent_version` | version | windows, macos, linux |\n| `sentinelone.allow_remote_shell` | boolean | windows, macos, linux |\n| `sentinelone.apps_vulnerability_status` | enum_string | windows, macos, linux |\n| `sentinelone.cloud_providers` | json | windows, macos, linux |\n| `sentinelone.computer_name` | string | windows, macos, linux |\n| `sentinelone.console_migration_status` | enum_string | windows, macos, linux |\n| `sentinelone.core_count` | integer | windows, macos, linux |\n| `sentinelone.cpu_count` | integer | windows, macos, linux |\n| `sentinelone.cpu_id` | string | windows, macos, linux |\n| `sentinelone.detection_state` | enum_string | windows, macos, linux |\n| `sentinelone.domain` | string | windows, macos, linux |\n| `sentinelone.encrypted_applications` | boolean | windows, macos, linux |\n| `sentinelone.enrolled` | boolean | windows, macos, linux |\n| `sentinelone.external_id` | string | windows, macos, linux |\n| `sentinelone.external_ip` | ip | windows, macos, linux |\n| `sentinelone.firewall_enabled` | boolean | windows, macos, linux |\n| `sentinelone.first_full_mode_at` | datetime | windows, macos, linux |\n| `sentinelone.full_disk_scan_updated_at` | datetime | windows, macos, linux |\n| `sentinelone.group_id` | string | windows, macos, linux |\n| `sentinelone.group_ip` | string | windows, macos, linux |\n| `sentinelone.group_name` | string | windows, macos, linux |\n| `sentinelone.has_containerized_workload` | boolean | windows, macos, linux |\n| `sentinelone.in_remote_shell_session` | boolean | windows, macos, linux |\n| `sentinelone.infected` | boolean | windows, macos, linux |\n| `sentinelone.installer_type` | enum_string | windows, macos, linux |\n| `sentinelone.is_active` | boolean | windows, macos, linux |\n| `sentinelone.is_ad_connector` | boolean | windows, macos, linux |\n| `sentinelone.is_decommissioned` | boolean | windows, macos, linux |\n| `sentinelone.is_hyper_automate` | boolean | windows, macos, linux |\n| `sentinelone.is_pending_uninstall` | boolean | windows, macos, linux |\n| `sentinelone.is_uninstalled` | boolean | windows, macos, linux |\n| `sentinelone.is_up_to_date` | boolean | windows, macos, linux |\n| `sentinelone.last_active_at` | datetime | windows, macos, linux |\n| `sentinelone.last_ip_to_management` | ip | windows, macos, linux |\n| `sentinelone.last_logged_in_user_name` | string | windows, macos, linux |\n| `sentinelone.last_successful_scan_at` | datetime | windows, macos, linux |\n| `sentinelone.location_enabled` | boolean | windows, macos, linux |\n| `sentinelone.location_type` | enum_string | windows, macos, linux |\n| `sentinelone.locations` | json | windows, macos, linux |\n| `sentinelone.machine_sid` | string | windows, macos, linux |\n| `sentinelone.machine_type` | enum_string | windows, macos, linux |\n| `sentinelone.missing_permissions` | string_array | windows, macos, linux |\n| `sentinelone.mitigation_mode` | enum_string | windows, macos, linux |\n| `sentinelone.mitigation_mode_suspicious` | enum_string | windows, macos, linux |\n| `sentinelone.model_name` | string | windows, macos, linux |\n| `sentinelone.network_interfaces` | json | windows, macos, linux |\n| `sentinelone.network_quarantine_enabled` | boolean | windows, macos, linux |\n| `sentinelone.network_status` | enum_string | windows, macos, linux |\n| `sentinelone.operational_state` | enum_string | windows, macos, linux |\n| `sentinelone.operational_state_expires_at` | datetime | windows, macos, linux |\n| `sentinelone.os_arch` | enum_string | windows, macos, linux |\n| `sentinelone.os_name` | string | windows, macos, linux |\n| `sentinelone.os_revision` | version | windows, macos, linux |\n| `sentinelone.os_start_time` | datetime | windows, macos, linux |\n| `sentinelone.os_type` | enum_string | windows, macos, linux |\n| `sentinelone.os_up_to_date` | boolean | windows, macos |\n| `sentinelone.os_username` | string | windows, macos, linux |\n| `sentinelone.protected_containers_count` | integer | windows, macos, linux |\n| `sentinelone.protected_pods_count` | integer | windows, macos, linux |\n| `sentinelone.protected_tasks_count` | integer | windows, macos, linux |\n| `sentinelone.proxy_console` | boolean | windows, macos, linux |\n| `sentinelone.proxy_deep_visibility` | boolean | windows, macos, linux |\n| `sentinelone.proxy_method` | enum_string | windows, macos, linux |\n| `sentinelone.proxy_pac_file_usage` | boolean | windows, macos, linux |\n| `sentinelone.ranger_status` | enum_string | windows, macos, linux |\n| `sentinelone.ranger_version` | version | windows, macos, linux |\n| `sentinelone.registered_at` | datetime | windows, macos, linux |\n| `sentinelone.remote_profiling_state` | enum_string | windows, macos, linux |\n| `sentinelone.remote_profiling_state_expires_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_aborted_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_finished_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_started_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_status` | enum_string | windows, macos, linux |\n| `sentinelone.sentinelone_account_id` | string | windows, macos, linux |\n| `sentinelone.sentinelone_id` | string | windows, macos, linux |\n| `sentinelone.serial_number` | string | windows, macos, linux |\n| `sentinelone.site_id` | string | windows, macos, linux |\n| `sentinelone.site_name` | string | windows, macos, linux |\n| `sentinelone.storage_name` | string | windows, macos, linux |\n| `sentinelone.storage_type` | string | windows, macos, linux |\n| `sentinelone.tags` | json | windows, macos, linux |\n| `sentinelone.threat_reboot_required` | boolean | windows, macos, linux |\n| `sentinelone.total_memory` | integer | windows, macos, linux |\n| `sentinelone.user_actions_needed` | string_array | windows, macos, linux |\n| `sentinelone.uuid` | string | windows, macos, linux |\n\n### sophos fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `sophos.assigned_products` | json | windows, macos, linux |\n| `sophos.associated_person_id` | string | windows, macos, linux |\n| `sophos.associated_person_name` | string | windows, macos, linux |\n| `sophos.associated_person_via_login` | string | windows, macos, linux |\n| `sophos.cloned` | boolean | windows, macos, linux |\n| `sophos.cloud_instance_id` | string | windows, macos, linux |\n| `sophos.cloud_provider` | enum_string | windows, macos, linux |\n| `sophos.device_software` | json | windows, macos, linux |\n| `sophos.encryption_overall_status` | enum_string | windows, macos, linux |\n| `sophos.encryption_volumes` | json | windows, macos, linux |\n| `sophos.enrolled` | boolean | windows, macos, linux |\n| `sophos.group_hierarchy` | json | windows, macos, linux |\n| `sophos.group_id` | string | windows, macos, linux |\n| `sophos.group_name` | string | windows, macos, linux |\n| `sophos.health_overall` | enum_string | windows, macos, linux |\n| `sophos.health_service_details` | json | windows, macos, linux |\n| `sophos.health_services_status` | enum_string | windows, macos, linux |\n| `sophos.health_threats_status` | enum_string | windows, macos, linux |\n| `sophos.hostname` | string | windows, macos, linux |\n| `sophos.ipv4_addresses` | string_array | windows, macos, linux |\n| `sophos.ipv6_addresses` | string_array | windows, macos, linux |\n| `sophos.isolation_admin_isolated` | boolean | windows, macos, linux |\n| `sophos.isolation_self_isolated` | boolean | windows, macos, linux |\n| `sophos.isolation_status` | enum_string | windows, macos, linux |\n| `sophos.last_agent_update_at` | datetime | windows, macos, linux |\n| `sophos.last_os_update_at` | datetime | windows, macos, linux |\n| `sophos.last_seen_at` | datetime | windows, macos, linux |\n| `sophos.lockdown_status` | enum_string | windows, macos, linux |\n| `sophos.mac_addresses` | string_array | windows, macos, linux |\n| `sophos.online` | boolean | windows, macos, linux |\n| `sophos.os_build` | integer | windows, macos, linux |\n| `sophos.os_is_server` | boolean | windows, macos, linux |\n| `sophos.os_major_version` | integer | windows, macos, linux |\n| `sophos.os_minor_version` | integer | windows, macos, linux |\n| `sophos.os_name` | string | windows, macos, linux |\n| `sophos.os_platform` | enum_string | windows, macos, linux |\n| `sophos.os_up_to_date` | boolean | macos |\n| `sophos.packages` | json | windows, macos, linux |\n| `sophos.serial_number` | string | windows, macos, linux |\n| `sophos.sophos_id` | string | windows, macos, linux |\n| `sophos.tags` | json | windows, macos, linux |\n| `sophos.tamper_protection_enabled` | boolean | windows, macos, linux |\n| `sophos.tamper_protection_supported` | boolean | windows, macos, linux |\n| `sophos.type` | enum_string | windows, macos, linux |",
        examples: [
          {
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
        ],
      },
    ),
    PolicyPostureAndSchema: Type.Object(
      { and: Type.Array(Type.Ref('PolicyPostureNodeSchema'), { minItems: 1, maxItems: 100 }) },
      {
        additionalProperties: false,
        description: 'Every applicable child expression must hold. Contains no other keys.',
      },
    ),
    PolicyPostureNotSchema: Type.Object(
      { not: Type.Ref('PolicyPostureNodeSchema') },
      {
        additionalProperties: false,
        description: 'Negates one applicable expression. Contains no other keys.',
      },
    ),
  },
  'PolicyPostureNotSchema',
  { ref: 'PolicyPostureNot' },
)

export type PolicyPostureNot = Static<typeof PolicyPostureNotSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const PolicyCreateParamsSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Array(PolicyConditionSchema, {
        description: 'Conditions that must be satisfied for the Policy to grant access',
        examples: [
          [{ operator: 'is_in', property: 'remote_ip_location_region', values: ['US', 'CA'] }],
        ],
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Policy Description', examples: ['Policy to allow something'] }),
        Type.Null(),
      ]),
    ),
    device_trust: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('organization')], {
        description:
          "The certificate the Client must present on its current connection. `none` asks for none. `organization` asks for one that chains to one of the account's trust anchors, and returns 422 when the account has no trust anchors.",
        examples: ['none'],
        default: 'none',
      }),
    ),
    flow_log_uploads_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether flow logs are reported for connections authorized by this Policy. Defaults to true. Always false for Internet Resource policies.',
        examples: [true],
        default: true,
      }),
    ),
    group_id: Type.String({
      format: 'uuid',
      description: 'Group ID',
      examples: ['88eae9ce-9179-48c6-8430-770e38dd4775'],
    }),
    is_disabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the Policy is disabled. A disabled Policy grants no access but is otherwise retained. Defaults to false.',
        examples: [false],
        default: false,
      }),
    ),
    postures: Type.Optional(
      Type.Union([
        Type.Union([PolicyPostureNodeSchema, Type.Union([Type.Null(), Type.Null()])], {
          description:
            "Device posture expression required in addition to every entry in conditions. Omit or set to null for no posture requirement. A non-null expression requires the account's device_posture entitlement (Enterprise); otherwise returns HTTP 403. See PolicyPostureNode for fields, operators, platform behavior, and limits.",
          examples: [
            {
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
          ],
        }),
        Type.Null(),
      ]),
    ),
    require_attestation: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: use `device_trust`. `true` is `organization` and `false` is `none`. Ignored when `device_trust` is also given.',
        examples: [false],
        deprecated: true,
        default: false,
      }),
    ),
    resource_id: Type.String({
      format: 'uuid',
      description: 'Resource ID',
      examples: ['a9f60587-793c-46ae-8525-597f43ab2fb1'],
    }),
  },
  { ref: 'PolicyCreateParams', description: 'Policy attributes accepted when creating a Policy' },
)

export type PolicyCreateParams = Static<typeof PolicyCreateParamsSchema>

export const StringListProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.computer_dns_name'),
        Type.Literal('defender.defender_id'),
        Type.Literal('defender.entra_device_id'),
        Type.Literal('defender.os_processor'),
        Type.Literal('defender.rbac_group_name'),
        Type.Literal('defender.version'),
        Type.Literal('defender.vm_cloud_provider'),
        Type.Literal('defender.vm_id'),
        Type.Literal('defender.vm_resource_id'),
        Type.Literal('defender.vm_subscription_id'),
        Type.Literal('intune.attestation_boot_revision_list_info'),
        Type.Literal('intune.attestation_code_integrity_policy'),
        Type.Literal('intune.attestation_health_status_mismatch_info'),
        Type.Literal('intune.attestation_identity_key'),
        Type.Literal('intune.attestation_operating_system_rev_list_info'),
        Type.Literal('intune.attestation_pcr0'),
        Type.Literal('intune.attestation_pcr_hash_algorithm'),
        Type.Literal('intune.attestation_secure_boot_config_policy_fingerprint'),
        Type.Literal('intune.device_category_display_name'),
        Type.Literal('intune.device_name'),
        Type.Literal('intune.eas_device_id'),
        Type.Literal('intune.email_address'),
        Type.Literal('intune.enrollment_profile_name'),
        Type.Literal('intune.entra_device_id'),
        Type.Literal('intune.ethernet_mac_address'),
        Type.Literal('intune.iccid'),
        Type.Literal('intune.imei'),
        Type.Literal('intune.intune_id'),
        Type.Literal('intune.managed_device_name'),
        Type.Literal('intune.manufacturer'),
        Type.Literal('intune.meid'),
        Type.Literal('intune.model'),
        Type.Literal('intune.notes'),
        Type.Literal('intune.operating_system'),
        Type.Literal('intune.phone_number'),
        Type.Literal('intune.serial_number'),
        Type.Literal('intune.subscriber_carrier'),
        Type.Literal('intune.udid'),
        Type.Literal('intune.user_display_name'),
        Type.Literal('intune.user_id'),
        Type.Literal('intune.user_principal_name'),
        Type.Literal('intune.wifi_mac_address'),
        Type.Literal('iru.asset_tag'),
        Type.Literal('iru.blueprint_id'),
        Type.Literal('iru.blueprint_name'),
        Type.Literal('iru.device_name'),
        Type.Literal('iru.host_name'),
        Type.Literal('iru.iru_id'),
        Type.Literal('iru.local_hostname'),
        Type.Literal('iru.model'),
        Type.Literal('iru.model_identifier'),
        Type.Literal('iru.model_name'),
        Type.Literal('iru.os_build'),
        Type.Literal('iru.os_name'),
        Type.Literal('iru.serial_number'),
        Type.Literal('iru.supplemental_build_version'),
        Type.Literal('iru.user_email'),
        Type.Literal('iru.user_id'),
        Type.Literal('iru.user_name'),
        Type.Literal('santa.hostname'),
        Type.Literal('santa.machine_model'),
        Type.Literal('santa.os_build'),
        Type.Literal('santa.primary_user'),
        Type.Literal('santa.santa_id'),
        Type.Literal('santa.serial_number'),
        Type.Literal('santa.temporary_admin_mode_user'),
        Type.Literal('sentinelone.account_name'),
        Type.Literal('sentinelone.ad_computer_distinguished_name'),
        Type.Literal('sentinelone.ad_last_user_distinguished_name'),
        Type.Literal('sentinelone.ad_mail'),
        Type.Literal('sentinelone.ad_user_principal_name'),
        Type.Literal('sentinelone.computer_name'),
        Type.Literal('sentinelone.cpu_id'),
        Type.Literal('sentinelone.domain'),
        Type.Literal('sentinelone.external_id'),
        Type.Literal('sentinelone.group_id'),
        Type.Literal('sentinelone.group_ip'),
        Type.Literal('sentinelone.group_name'),
        Type.Literal('sentinelone.last_logged_in_user_name'),
        Type.Literal('sentinelone.machine_sid'),
        Type.Literal('sentinelone.model_name'),
        Type.Literal('sentinelone.os_name'),
        Type.Literal('sentinelone.os_username'),
        Type.Literal('sentinelone.sentinelone_account_id'),
        Type.Literal('sentinelone.sentinelone_id'),
        Type.Literal('sentinelone.serial_number'),
        Type.Literal('sentinelone.site_id'),
        Type.Literal('sentinelone.site_name'),
        Type.Literal('sentinelone.storage_name'),
        Type.Literal('sentinelone.storage_type'),
        Type.Literal('sentinelone.uuid'),
        Type.Literal('sophos.associated_person_id'),
        Type.Literal('sophos.associated_person_name'),
        Type.Literal('sophos.associated_person_via_login'),
        Type.Literal('sophos.cloud_instance_id'),
        Type.Literal('sophos.group_id'),
        Type.Literal('sophos.group_name'),
        Type.Literal('sophos.hostname'),
        Type.Literal('sophos.os_name'),
        Type.Literal('sophos.serial_number'),
        Type.Literal('sophos.sophos_id'),
      ],
      { description: 'string field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([Type.Literal('is_in'), Type.Literal('is_not_in')]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.Array(Type.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
  },
  { ref: 'string list provider comparison', additionalProperties: false },
)

export type StringListProviderComparison = Static<typeof StringListProviderComparisonSchema>

export const SantaDeviceSchema = Type.Object(
  {
    account_id: Type.String({ format: 'uuid' }),
    configured_client_mode: Type.Union([Type.String(), Type.Null()]),
    first_seen_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    hostname: Type.Union([Type.String(), Type.Null()]),
    id: Type.String({ format: 'uuid' }),
    inserted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    last_preflight_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    last_preflight_ip: Type.Union([Type.String(), Type.Null()]),
    last_seen_client_mode: Type.Union([Type.String(), Type.Null()]),
    last_sync_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    machine_model: Type.Union([Type.String(), Type.Null()]),
    os_build: Type.Union([Type.String(), Type.Null()]),
    os_type: Type.Union([Type.String(), Type.Null()]),
    os_version: Type.Union([Type.String(), Type.Null()]),
    posture_provider_id: Type.String({ format: 'uuid' }),
    primary_user: Type.Union([Type.String(), Type.Null()]),
    primary_user_groups: Type.Union([Type.Array(Type.String()), Type.Null()]),
    rule_sync_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    santa_id: Type.String(),
    santa_version: Type.Union([Type.String(), Type.Null()]),
    santanetd_version: Type.Union([Type.String(), Type.Null()]),
    serial_number: Type.Union([Type.String(), Type.Null()]),
    sip_status: Type.Union([Type.Integer(), Type.Null()]),
    synced_at: Type.String({ format: 'date-time' }),
    tags: Type.Union([Type.Array(Type.String()), Type.Null()]),
    temporary_admin_mode_ends_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    temporary_admin_mode_user: Type.Union([Type.String(), Type.Null()]),
    temporary_monitor_mode_ends_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    updated_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
  },
  { ref: 'SantaDevice', description: 'Santa host synced from North Pole Security Workshop' },
)

export type SantaDevice = Static<typeof SantaDeviceSchema>

export const IntunePostureProviderSchema = Type.Object(
  {
    account_id: Type.String({ format: 'uuid' }),
    disabled_reason: Type.Union([Type.String(), Type.Null()]),
    error_message: Type.Union([Type.String(), Type.Null()]),
    errored_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    id: Type.String({ format: 'uuid' }),
    inserted_at: Type.String({ format: 'date-time' }),
    is_disabled: Type.Boolean(),
    is_verified: Type.Boolean(),
    name: Type.String(),
    synced_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    tenant_id: Type.String(),
    type: Type.Literal('intune'),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'IntunePostureProvider', description: 'Microsoft Intune posture provider' },
)

export type IntunePostureProvider = Static<typeof IntunePostureProviderSchema>

export const IntunePostureProviderListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(IntunePostureProviderSchema)),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  { ref: 'IntunePostureProviderListResponse' },
)

export type IntunePostureProviderListResponse = Static<
  typeof IntunePostureProviderListResponseSchema
>

export const DatetimeScalarProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.first_seen_at'),
        Type.Literal('defender.last_seen_at'),
        Type.Literal('intune.android_security_patch_level'),
        Type.Literal('intune.attestation_issued_at'),
        Type.Literal('intune.compliance_grace_period_expiration_at'),
        Type.Literal('intune.eas_activated_at'),
        Type.Literal('intune.enrolled_at'),
        Type.Literal('intune.exchange_last_successful_sync_at'),
        Type.Literal('intune.last_sync_at'),
        Type.Literal('intune.management_certificate_expires_at'),
        Type.Literal('iru.activation_lock_collected_at'),
        Type.Literal('iru.filevault_collected_at'),
        Type.Literal('iru.filevault_key_rotation_scheduled_at'),
        Type.Literal('iru.firewall_collected_at'),
        Type.Literal('iru.first_enrolled_at'),
        Type.Literal('iru.gatekeeper_collected_at'),
        Type.Literal('iru.inventory_collected_at'),
        Type.Literal('iru.last_check_in_at'),
        Type.Literal('iru.last_enrolled_at'),
        Type.Literal('iru.startup_settings_collected_at'),
        Type.Literal('santa.first_seen_at'),
        Type.Literal('santa.last_preflight_at'),
        Type.Literal('santa.last_sync_at'),
        Type.Literal('santa.rule_sync_at'),
        Type.Literal('santa.temporary_admin_mode_ends_at'),
        Type.Literal('santa.temporary_monitor_mode_ends_at'),
        Type.Literal('sentinelone.first_full_mode_at'),
        Type.Literal('sentinelone.full_disk_scan_updated_at'),
        Type.Literal('sentinelone.last_active_at'),
        Type.Literal('sentinelone.last_successful_scan_at'),
        Type.Literal('sentinelone.operational_state_expires_at'),
        Type.Literal('sentinelone.os_start_time'),
        Type.Literal('sentinelone.registered_at'),
        Type.Literal('sentinelone.remote_profiling_state_expires_at'),
        Type.Literal('sentinelone.scan_aborted_at'),
        Type.Literal('sentinelone.scan_finished_at'),
        Type.Literal('sentinelone.scan_started_at'),
        Type.Literal('sophos.last_agent_update_at'),
        Type.Literal('sophos.last_os_update_at'),
        Type.Literal('sophos.last_seen_at'),
      ],
      { description: 'datetime field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([Type.Literal('before'), Type.Literal('after')]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.String({ format: 'date-time', maxLength: 1024 }),
  },
  { ref: 'datetime scalar provider comparison', additionalProperties: false },
)

export type DatetimeScalarProviderComparison = Static<typeof DatetimeScalarProviderComparisonSchema>

export const SantaPostureProviderSchema = Type.Object(
  {
    account_id: Type.String({ format: 'uuid' }),
    api_url: Type.String({ format: 'uri' }),
    disabled_reason: Type.Union([Type.String(), Type.Null()]),
    error_message: Type.Union([Type.String(), Type.Null()]),
    errored_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    id: Type.String({ format: 'uuid' }),
    inserted_at: Type.String({ format: 'date-time' }),
    is_disabled: Type.Boolean(),
    is_verified: Type.Boolean(),
    name: Type.String(),
    synced_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    type: Type.Literal('santa'),
    updated_at: Type.String({ format: 'date-time' }),
  },
  {
    ref: 'SantaPostureProvider',
    description: 'Santa posture provider backed by North Pole Security Workshop',
  },
)

export type SantaPostureProvider = Static<typeof SantaPostureProviderSchema>

export const VersionScalarProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.agent_version'),
        Type.Literal('intune.attestation_boot_app_security_version'),
        Type.Literal('intune.attestation_boot_manager_security_version'),
        Type.Literal('intune.attestation_boot_manager_version'),
        Type.Literal('intune.attestation_code_integrity_check_version'),
        Type.Literal('intune.attestation_content_version'),
        Type.Literal('intune.attestation_tpm_version'),
        Type.Literal('intune.os_version'),
        Type.Literal('iru.agent_version'),
        Type.Literal('iru.display_os_version'),
        Type.Literal('iru.firewall_version'),
        Type.Literal('iru.gatekeeper_opaque_version'),
        Type.Literal('iru.gatekeeper_version'),
        Type.Literal('iru.malware_removal_tool_version'),
        Type.Literal('iru.os_version'),
        Type.Literal('iru.supplemental_os_version_extra'),
        Type.Literal('iru.xprotect_version'),
        Type.Literal('santa.os_version'),
        Type.Literal('santa.santa_version'),
        Type.Literal('santa.santanetd_version'),
        Type.Literal('sentinelone.agent_version'),
        Type.Literal('sentinelone.os_revision'),
        Type.Literal('sentinelone.ranger_version'),
      ],
      { description: 'version field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([
      Type.Literal('is'),
      Type.Literal('is_not'),
      Type.Literal('gt'),
      Type.Literal('gte'),
      Type.Literal('lt'),
      Type.Literal('lte'),
    ]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.String({
      maxLength: 1024,
      description: 'Segment-wise version, or @latest for firezone.last_seen_version only',
    }),
  },
  { ref: 'version scalar provider comparison', additionalProperties: false },
)

export type VersionScalarProviderComparison = Static<typeof VersionScalarProviderComparisonSchema>

export const BooleanScalarProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.enrolled'),
        Type.Literal('defender.entra_joined'),
        Type.Literal('defender.is_excluded'),
        Type.Literal('defender.is_potential_duplication'),
        Type.Literal('defender.os_up_to_date'),
        Type.Literal('intune.attestation_bit_locker_enabled'),
        Type.Literal('intune.attestation_boot_debugging'),
        Type.Literal('intune.attestation_code_integrity'),
        Type.Literal('intune.attestation_data_execution_policy_enabled'),
        Type.Literal('intune.attestation_early_launch_anti_malware_driver_protection'),
        Type.Literal('intune.attestation_operating_system_kernel_debugging'),
        Type.Literal('intune.attestation_safe_mode'),
        Type.Literal('intune.attestation_secure_boot'),
        Type.Literal('intune.attestation_supported'),
        Type.Literal('intune.attestation_test_signing'),
        Type.Literal('intune.attestation_virtual_secure_mode'),
        Type.Literal('intune.attestation_windows_pe'),
        Type.Literal('intune.config_manager_compliance_policy'),
        Type.Literal('intune.config_manager_device_configuration'),
        Type.Literal('intune.config_manager_inventory'),
        Type.Literal('intune.config_manager_modern_apps'),
        Type.Literal('intune.config_manager_resource_access'),
        Type.Literal('intune.config_manager_windows_update_for_business'),
        Type.Literal('intune.eas_activated'),
        Type.Literal('intune.enrolled'),
        Type.Literal('intune.entra_registered'),
        Type.Literal('intune.is_encrypted'),
        Type.Literal('intune.is_supervised'),
        Type.Literal('intune.jail_broken'),
        Type.Literal('intune.os_up_to_date'),
        Type.Literal('intune.require_user_enrollment_approval'),
        Type.Literal('iru.activation_lock_allowed_while_supervised'),
        Type.Literal('iru.activation_lock_bypass_code_failed'),
        Type.Literal('iru.activation_lock_supported'),
        Type.Literal('iru.agent_installed'),
        Type.Literal('iru.any_signed_os'),
        Type.Literal('iru.apple_silicon'),
        Type.Literal('iru.bootstrap_token_auth'),
        Type.Literal('iru.bootstrap_token_escrowed'),
        Type.Literal('iru.data_roaming'),
        Type.Literal('iru.device_activation_lock_enabled'),
        Type.Literal('iru.enrolled'),
        Type.Literal('iru.filevault_enabled'),
        Type.Literal('iru.filevault_key_escrowed'),
        Type.Literal('iru.filevault_regeneration_needed'),
        Type.Literal('iru.firewall_allow_signed_applications'),
        Type.Literal('iru.firewall_block_all_incoming'),
        Type.Literal('iru.firewall_enabled'),
        Type.Literal('iru.firewall_logging'),
        Type.Literal('iru.firewall_stealth_mode'),
        Type.Literal('iru.firewall_unloading'),
        Type.Literal('iru.gatekeeper_enabled'),
        Type.Literal('iru.gatekeeper_trusted_developers'),
        Type.Literal('iru.hotspot'),
        Type.Literal('iru.is_missing'),
        Type.Literal('iru.is_removed'),
        Type.Literal('iru.kext_requires_bootstrap_token'),
        Type.Literal('iru.mdm_enabled'),
        Type.Literal('iru.mdm_manages_kext'),
        Type.Literal('iru.os_up_to_date'),
        Type.Literal('iru.shared_ipad'),
        Type.Literal('iru.sip_enabled'),
        Type.Literal('iru.software_update_requires_bootstrap_token'),
        Type.Literal('iru.ssv_enabled'),
        Type.Literal('iru.user_activation_lock_enabled'),
        Type.Literal('iru.user_is_archived'),
        Type.Literal('iru.user_manages_kext'),
        Type.Literal('santa.enrolled'),
        Type.Literal('santa.os_up_to_date'),
        Type.Literal('sentinelone.allow_remote_shell'),
        Type.Literal('sentinelone.encrypted_applications'),
        Type.Literal('sentinelone.enrolled'),
        Type.Literal('sentinelone.firewall_enabled'),
        Type.Literal('sentinelone.has_containerized_workload'),
        Type.Literal('sentinelone.in_remote_shell_session'),
        Type.Literal('sentinelone.infected'),
        Type.Literal('sentinelone.is_active'),
        Type.Literal('sentinelone.is_ad_connector'),
        Type.Literal('sentinelone.is_decommissioned'),
        Type.Literal('sentinelone.is_hyper_automate'),
        Type.Literal('sentinelone.is_pending_uninstall'),
        Type.Literal('sentinelone.is_uninstalled'),
        Type.Literal('sentinelone.is_up_to_date'),
        Type.Literal('sentinelone.location_enabled'),
        Type.Literal('sentinelone.network_quarantine_enabled'),
        Type.Literal('sentinelone.os_up_to_date'),
        Type.Literal('sentinelone.proxy_console'),
        Type.Literal('sentinelone.proxy_deep_visibility'),
        Type.Literal('sentinelone.proxy_pac_file_usage'),
        Type.Literal('sentinelone.threat_reboot_required'),
        Type.Literal('sophos.cloned'),
        Type.Literal('sophos.enrolled'),
        Type.Literal('sophos.isolation_admin_isolated'),
        Type.Literal('sophos.isolation_self_isolated'),
        Type.Literal('sophos.online'),
        Type.Literal('sophos.os_is_server'),
        Type.Literal('sophos.os_up_to_date'),
        Type.Literal('sophos.tamper_protection_enabled'),
        Type.Literal('sophos.tamper_protection_supported'),
      ],
      { description: 'boolean field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Literal('is'),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.Boolean(),
  },
  { ref: 'boolean scalar provider comparison', additionalProperties: false },
)

export type BooleanScalarProviderComparison = Static<typeof BooleanScalarProviderComparisonSchema>

export const StringArrayScalarProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.machine_tags'),
        Type.Literal('iru.tags'),
        Type.Literal('santa.primary_user_groups'),
        Type.Literal('santa.tags'),
        Type.Literal('sentinelone.active_protection'),
        Type.Literal('sentinelone.ad_computer_member_of'),
        Type.Literal('sentinelone.ad_last_user_member_of'),
        Type.Literal('sentinelone.missing_permissions'),
        Type.Literal('sentinelone.user_actions_needed'),
        Type.Literal('sophos.ipv4_addresses'),
        Type.Literal('sophos.ipv6_addresses'),
        Type.Literal('sophos.mac_addresses'),
      ],
      { description: 'string_array field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([Type.Literal('contains'), Type.Literal('does_not_contain')]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.String({ maxLength: 1024 }),
  },
  { ref: 'string_array scalar provider comparison', additionalProperties: false },
)

export type StringArrayScalarProviderComparison = Static<
  typeof StringArrayScalarProviderComparisonSchema
>

export const OktaAuthProviderSchema = Type.Object(
  {
    account_id: Type.String({
      format: 'uuid',
      description: 'Account ID',
      examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'],
    }),
    client_id: Type.String({ description: 'Client ID', examples: ['0oa1b2c3d4e5EXAMPLE'] }),
    client_session_lifetime_secs: Type.Union([
      Type.Integer({
        description: 'Client session lifetime in seconds. Null when the account default applies.',
        examples: [604800],
      }),
      Type.Null(),
    ]),
    context: Type.Union(
      [
        Type.Literal('clients_and_portal'),
        Type.Literal('clients_only'),
        Type.Literal('portal_only'),
      ],
      { description: 'Context', examples: ['clients_and_portal'] },
    ),
    id: Type.String({
      format: 'uuid',
      description: 'Provider ID',
      examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      examples: ['2025-01-01T00:00:00Z'],
    }),
    is_default: Type.Boolean({ description: 'Whether provider is default', examples: [false] }),
    is_disabled: Type.Boolean({ description: 'Whether provider is disabled', examples: [false] }),
    issuer: Type.String({ description: 'Issuer', examples: ['https://example.okta.com'] }),
    name: Type.String({ description: 'Provider name', examples: ['Okta'] }),
    okta_domain: Type.String({ description: 'Okta domain', examples: ['example.okta.com'] }),
    portal_session_lifetime_secs: Type.Union([
      Type.Integer({
        description: 'Portal session lifetime in seconds. Null when the account default applies.',
        examples: [28800],
      }),
      Type.Null(),
    ]),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Update timestamp',
      examples: ['2025-01-15T10:30:00Z'],
    }),
  },
  { ref: 'OktaAuthProvider', description: 'Okta Auth Provider' },
)

export type OktaAuthProvider = Static<typeof OktaAuthProviderSchema>

export const GatewaySchema = Type.Object(
  {
    gateway_token_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'ID of the token this Gateway last connected with. Null until the Gateway connects for the first time.',
        examples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'],
      }),
      Type.Null(),
    ]),
    id: Type.String({
      format: 'uuid',
      description: 'Gateway ID',
      examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    ipv4: Type.String({
      description: 'Tunnel IPv4 address (see last_seen_remote_ip for the public IP)',
      examples: ['100.64.0.1'],
    }),
    ipv6: Type.String({
      description: 'Tunnel IPv6 address (see last_seen_remote_ip for the public IP)',
      examples: ['fd00:2021:1111::1'],
    }),
    last_seen_at: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'Timestamp of the latest connection',
        examples: ['2025-01-01T00:00:00Z'],
      }),
      Type.Null(),
    ]),
    last_seen_remote_ip: Type.Union([
      Type.String({
        description: 'Remote IP from the latest session',
        examples: ['198.51.100.10'],
      }),
      Type.Null(),
    ]),
    last_seen_remote_ip_location_city: Type.Union([
      Type.String({
        description: 'Remote IP city from the latest session',
        examples: ['San Francisco'],
      }),
      Type.Null(),
    ]),
    last_seen_remote_ip_location_lat: Type.Union([
      Type.Number({
        description: 'Remote IP latitude from the latest session',
        examples: [37.7749],
      }),
      Type.Null(),
    ]),
    last_seen_remote_ip_location_lon: Type.Union([
      Type.Number({
        description: 'Remote IP longitude from the latest session',
        examples: [-122.4194],
      }),
      Type.Null(),
    ]),
    last_seen_remote_ip_location_region: Type.Union([
      Type.String({ description: 'Remote IP region from the latest session', examples: ['US-CA'] }),
      Type.Null(),
    ]),
    last_seen_user_agent: Type.Union([
      Type.String({
        description: 'User agent from the latest session',
        examples: ['Linux/6.1.0 connlib/1.5.0'],
      }),
      Type.Null(),
    ]),
    last_seen_version: Type.Union([
      Type.String({ description: 'Gateway version from the latest session', examples: ['1.5.0'] }),
      Type.Null(),
    ]),
    name: Type.String({ description: 'Gateway Name', examples: ['vpc-us-east'] }),
    online: Type.Boolean({ description: 'Online status of Gateway', examples: [true] }),
    public_key: Type.Union([
      Type.String({
        description: 'WireGuard public key from the latest session',
        examples: ['WdKAyoA45xJllRUYnFhI5+Y4EjSTs50MzYYHfrIhVAc='],
      }),
      Type.Null(),
    ]),
    rotated_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'When the token identified by `gateway_token_id` was rotated out. Null in the normal case. When set, a replacement token has been minted and this one stays valid only until the Gateway connects with the replacement or 4 hours elapse from this timestamp, whichever comes first - so a non-null value means a rotation is pending and the Gateway has not picked it up yet.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'Gateway', description: 'Gateway' },
)

export type Gateway = Static<typeof GatewaySchema>

export const GatewayResponseSchema = Type.Object(
  { data: Type.Optional(GatewaySchema) },
  { ref: 'GatewayResponse', description: 'Response schema for single Gateway' },
)

export type GatewayResponse = Static<typeof GatewayResponseSchema>

export const DeviceMembershipCriteriaSchema = Type.Union(
  [
    Type.Object(
      {
        device: Type.Object(
          {
            field: Type.Literal('id'),
            op: Type.Literal('in'),
            value: Type.Array(Type.String({ format: 'uuid' }), { description: 'Client IDs' }),
          },
          { additionalProperties: false },
        ),
      },
      {
        additionalProperties: false,
        description: 'Exactly the Clients named',
        examples: [
          {
            device: {
              field: 'id',
              op: 'in',
              value: [
                '7cb89288-1fb3-433e-a522-2d087e45988d',
                'cc9f561a-444d-4083-ab38-0abc6cf2314c',
              ],
            },
          },
        ],
      },
    ),
    Type.Object(
      {
        device: Type.Object(
          {
            field: Type.Literal('actor_id'),
            op: Type.Literal('eq'),
            value: Type.Object(
              { subject: Type.Literal('actor_id') },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
      },
      {
        additionalProperties: false,
        description: 'The Clients of the Actor asking for access',
        examples: [{ device: { field: 'actor_id', op: 'eq', value: { subject: 'actor_id' } } }],
      },
    ),
    Type.Object(
      {
        device: Type.Object(
          {
            field: Type.Literal('account_id'),
            op: Type.Literal('eq'),
            value: Type.Object(
              { subject: Type.Literal('account_id') },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
      },
      {
        additionalProperties: false,
        description: 'Every Client in the Account',
        examples: [{ device: { field: 'account_id', op: 'eq', value: { subject: 'account_id' } } }],
      },
    ),
    Type.Object(
      {
        actor_group: Type.Object(
          {
            field: Type.Literal('id'),
            op: Type.Literal('eq'),
            value: Type.String({ format: 'uuid', description: 'Group ID' }),
          },
          { additionalProperties: false },
        ),
      },
      {
        additionalProperties: false,
        description: 'The Clients of every Actor in one Group',
        examples: [
          { actor_group: { field: 'id', op: 'eq', value: 'b3a1c6e2-5f4d-4e7a-9c8b-1d2e3f4a5b6c' } },
        ],
      },
    ),
  ],
  {
    ref: 'DeviceMembershipCriteria',
    description:
      'Who a `device_pool` Resource holds. Required for a device pool, absent for every\nother Resource type.\n\nThe object has exactly one key, naming where the field lives: `device` is the\nClient row itself, and `actor_group` is a group the Client\'s owner belongs to.\nThe value is one rule comparing a field against either a literal or an attribute\nof the Actor asking for access. More sources can be added later without changing\nthe rules already stored.\n\nThe four rules the API accepts, and who each one holds:\n\n    {"device": {"field": "id", "op": "in", "value": ["<client id>", ...]}}\n    {"device": {"field": "actor_id", "op": "eq", "value": {"subject": "actor_id"}}}\n    {"device": {"field": "account_id", "op": "eq", "value": {"subject": "account_id"}}}\n    {"actor_group": {"field": "id", "op": "eq", "value": "<group id>"}}\n\nIn order: exactly the Clients named, the asking Actor\'s own Clients, every Client\nin the Account, and the Clients of every Actor in one Group.\n\nEditing the list of Clients the first rule names drops the connections to the\nClients removed and leaves every other connection through the pool alone.\n\nEvery other change to this field is a breaking update, because any Client can move\nin or out of the pool: every active connection through the pool is dropped, and\nClients reconnect to the members they may still reach.\n\nClients older than the device-pool protocol only understand a pool that names its\nmembers, so they are sent the first rule and never the other three.\n',
    examples: [{ device: { field: 'actor_id', op: 'eq', value: { subject: 'actor_id' } } }],
  },
)

export type DeviceMembershipCriteria = Static<typeof DeviceMembershipCriteriaSchema>

export const ResourceFilterSchema = Type.Object(
  {
    ports: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Port numbers or ranges (e.g. `80` or `8000 - 9000`) the filter allows. Not applicable to `icmp`.',
        examples: [['80', '443', '8000 - 9000']],
      }),
    ),
    protocol: Type.Union([Type.Literal('tcp'), Type.Literal('udp'), Type.Literal('icmp')], {
      description: 'Transport protocol the filter applies to',
      examples: ['tcp'],
    }),
  },
  {
    ref: 'ResourceFilter',
    description: 'Traffic filter restricting the protocols and ports the Resource exposes',
  },
)

export type ResourceFilter = Static<typeof ResourceFilterSchema>

export const ResourceCreateRequestSchema = Type.Object(
  {
    resource: Type.Object({
      address: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
            examples: ['10.0.0.10'],
          }),
          Type.Null(),
        ]),
      ),
      address_description: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Resource address description',
            examples: ['Production Database'],
          }),
          Type.Null(),
        ]),
      ),
      device_membership_criteria: Type.Optional(DeviceMembershipCriteriaSchema),
      filters: Type.Optional(
        Type.Array(ResourceFilterSchema, {
          description: 'Traffic filters restricting the protocols and ports the Resource exposes',
          examples: [[{ ports: ['5432'], protocol: 'tcp' }]],
        }),
      ),
      ip_stack: Type.Optional(
        Type.Union([
          Type.Union([Type.Literal('ipv4_only'), Type.Literal('ipv6_only'), Type.Literal('dual')], {
            description: 'IP stack type. Only supported for DNS resources.',
          }),
          Type.Null(),
        ]),
      ),
      name: Type.String({ description: 'Resource name', examples: ['Prod DB'] }),
      site_id: Type.Optional(
        Type.Union([
          Type.String({
            format: 'uuid',
            description:
              'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
            examples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'],
          }),
          Type.Null(),
        ]),
      ),
      type: Type.Union(
        [
          Type.Literal('cidr'),
          Type.Literal('ip'),
          Type.Literal('dns'),
          Type.Literal('internet'),
          Type.Literal('device_pool'),
        ],
        {
          description:
            'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
          examples: ['ip'],
        },
      ),
    }),
  },
  {
    ref: 'ResourceCreateRequest',
    description:
      'POST body for creating a Resource. `site_id` is required for every type except `device_pool`, which needs `device_membership_criteria` instead.',
  },
)

export type ResourceCreateRequest = Static<typeof ResourceCreateRequestSchema>

export const ClientTokenWithSecretSchema = Type.Object(
  {
    actor_id: Type.String({
      format: 'uuid',
      description: 'Actor ID',
      examples: ['43a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    expires_at: Type.String({
      format: 'date-time',
      description: 'Expiration',
      examples: ['2025-01-15T12:34:56.789Z'],
    }),
    id: Type.String({
      format: 'uuid',
      description: 'Client Token ID',
      examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      examples: ['2025-01-15T12:34:56.789Z'],
    }),
    token: Type.String({ description: 'Encoded token secret', examples: ['secret-token-here'] }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Update timestamp',
      examples: ['2025-01-15T12:34:56.789Z'],
    }),
  },
  {
    ref: 'ClientTokenWithSecret',
    description:
      'Client Token as returned when it is created, including the encoded secret. The secret is shown once and cannot be retrieved later.',
  },
)

export type ClientTokenWithSecret = Static<typeof ClientTokenWithSecretSchema>

export const ClientTokenCreateResponseSchema = Type.Object(
  { data: Type.Optional(ClientTokenWithSecretSchema) },
  { ref: 'ClientTokenCreateResponse', description: 'Response schema for a new Client Token' },
)

export type ClientTokenCreateResponse = Static<typeof ClientTokenCreateResponseSchema>

export const PostureFieldSchema = Type.Object(
  {
    field: Type.String({
      description: "Value for a leaf's `field`, as `<provider>.<attribute>`",
      examples: ['intune.compliance_state'],
    }),
    operators: Type.Array(
      Type.Union([
        Type.Literal('is'),
        Type.Literal('is_not'),
        Type.Literal('is_in'),
        Type.Literal('is_not_in'),
        Type.Literal('contains'),
        Type.Literal('does_not_contain'),
        Type.Literal('starts_with'),
        Type.Literal('ends_with'),
        Type.Literal('matches'),
        Type.Literal('does_not_match'),
        Type.Literal('eq'),
        Type.Literal('ne'),
        Type.Literal('gt'),
        Type.Literal('gte'),
        Type.Literal('lt'),
        Type.Literal('lte'),
        Type.Literal('before'),
        Type.Literal('after'),
        Type.Literal('within_last'),
        Type.Literal('not_within_last'),
        Type.Literal('is_in_cidr'),
        Type.Literal('is_not_in_cidr'),
        Type.Literal('contains_any_of'),
        Type.Literal('contains_all_of'),
        Type.Literal('is_empty'),
        Type.Literal('is_not_empty'),
        Type.Literal('exists'),
        Type.Literal('does_not_exist'),
      ]),
      {
        description: "Values for a leaf's `op` that this field accepts",
        examples: [['is', 'is_not', 'exists', 'does_not_exist']],
      },
    ),
    platforms: Type.Array(
      Type.Union([
        Type.Literal('windows'),
        Type.Literal('macos'),
        Type.Literal('linux'),
        Type.Literal('ios'),
        Type.Literal('android'),
      ]),
      {
        description:
          "Platforms the field applies to. A leaf on this field is skipped when the device's provider records place it on any other platform.",
        examples: [['windows', 'macos', 'ios', 'android']],
      },
    ),
    provider: Type.Union(
      [
        Type.Literal('firezone'),
        Type.Literal('intune'),
        Type.Literal('iru'),
        Type.Literal('defender'),
        Type.Literal('santa'),
        Type.Literal('sentinelone'),
        Type.Literal('sophos'),
      ],
      { description: 'Provider the field comes from', examples: ['intune'] },
    ),
    rows_supported: Type.Boolean({
      description:
        'Whether a leaf on this field accepts `rows`. False for `firezone` fields, which describe exactly one connecting device.',
      examples: [true],
    }),
    type: Type.Union(
      [
        Type.Literal('string'),
        Type.Literal('enum_string'),
        Type.Literal('boolean'),
        Type.Literal('integer'),
        Type.Literal('float'),
        Type.Literal('version'),
        Type.Literal('datetime'),
        Type.Literal('ip'),
        Type.Literal('ipv4'),
        Type.Literal('ipv6'),
        Type.Literal('string_array'),
        Type.Literal('json'),
      ],
      {
        description: 'Type of the field, which decides the operators and the value',
        examples: ['enum_string'],
      },
    ),
  },
  { ref: 'PostureField', description: "A field a Policy's `postures` expression can test" },
)

export type PostureField = Static<typeof PostureFieldSchema>

export const DefenderPostureProviderSchema = Type.Object(
  {
    account_id: Type.String({ format: 'uuid' }),
    disabled_reason: Type.Union([Type.String(), Type.Null()]),
    error_message: Type.Union([Type.String(), Type.Null()]),
    errored_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    id: Type.String({ format: 'uuid' }),
    inserted_at: Type.String({ format: 'date-time' }),
    is_disabled: Type.Boolean(),
    is_verified: Type.Boolean(),
    name: Type.String(),
    synced_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    tenant_id: Type.String(),
    type: Type.Literal('defender'),
    updated_at: Type.String({ format: 'date-time' }),
  },
  {
    ref: 'DefenderPostureProvider',
    description: 'Microsoft Defender for Endpoint posture provider',
  },
)

export type DefenderPostureProvider = Static<typeof DefenderPostureProviderSchema>

export const GatewayCreateSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'Gateway Name. Randomly generated when omitted.',
        examples: ['vpc-us-east'],
      }),
    ),
  },
  { ref: 'GatewayCreate', description: 'Create schema for a single Gateway' },
)

export type GatewayCreate = Static<typeof GatewayCreateSchema>

export const GatewayCreateRequestSchema = Type.Object(
  {
    gateway: Type.Optional(GatewayCreateSchema),
    issue_token: Type.Optional(
      Type.Boolean({
        description:
          "Whether to mint the Gateway's token and return it in the response. Requires the `gateway_tokens:write` scope when true.\n",
        default: true,
      }),
    ),
  },
  { ref: 'GatewayCreateRequest', description: 'Request body for provisioning a Gateway' },
)

export type GatewayCreateRequest = Static<typeof GatewayCreateRequestSchema>

export const ClientTokenSchema = Type.Object(
  {
    actor_id: Type.String({
      format: 'uuid',
      description: 'Actor ID',
      examples: ['43a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    expires_at: Type.String({
      format: 'date-time',
      description: 'Expiration',
      examples: ['2025-01-15T12:34:56.789Z'],
    }),
    id: Type.String({
      format: 'uuid',
      description: 'Client Token ID',
      examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      examples: ['2025-01-15T12:34:56.789Z'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Update timestamp',
      examples: ['2025-01-15T12:34:56.789Z'],
    }),
  },
  { ref: 'ClientToken', description: 'Client Token metadata' },
)

export type ClientToken = Static<typeof ClientTokenSchema>

export const EntraAuthProviderSchema = Type.Object(
  {
    account_id: Type.String({
      format: 'uuid',
      description: 'Account ID',
      examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'],
    }),
    client_session_lifetime_secs: Type.Union([
      Type.Integer({
        description: 'Client session lifetime in seconds. Null when the account default applies.',
        examples: [604800],
      }),
      Type.Null(),
    ]),
    context: Type.Union(
      [
        Type.Literal('clients_and_portal'),
        Type.Literal('clients_only'),
        Type.Literal('portal_only'),
      ],
      { description: 'Context', examples: ['clients_and_portal'] },
    ),
    email_claim: Type.Union(
      [Type.Literal('email'), Type.Literal('upn'), Type.Literal('preferred_username')],
      { description: 'OIDC claim to use as email', examples: ['upn'] },
    ),
    id: Type.String({
      format: 'uuid',
      description: 'Provider ID',
      examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      examples: ['2025-01-01T00:00:00Z'],
    }),
    is_default: Type.Boolean({ description: 'Whether provider is default', examples: [false] }),
    is_disabled: Type.Boolean({ description: 'Whether provider is disabled', examples: [false] }),
    name: Type.String({ description: 'Provider name', examples: ['Entra'] }),
    portal_session_lifetime_secs: Type.Union([
      Type.Integer({
        description: 'Portal session lifetime in seconds. Null when the account default applies.',
        examples: [28800],
      }),
      Type.Null(),
    ]),
    sign_in_tenant_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'Verified tenant ID whose sign-in endpoint users authenticate through, so that B2B guest users of that tenant can sign in. Null when users authenticate through their home tenant.',
        examples: ['12345678-1234-1234-1234-123456789012'],
        readOnly: true,
      }),
      Type.Null(),
    ]),
    tenant_ids: Type.Array(Type.String({ format: 'uuid' }), {
      minItems: 1,
      uniqueItems: true,
      description: 'Verified Entra tenant IDs allowed to authenticate through this provider',
      examples: [['12345678-1234-1234-1234-123456789012']],
      readOnly: true,
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Update timestamp',
      examples: ['2025-01-15T10:30:00Z'],
    }),
  },
  { ref: 'EntraAuthProvider', description: 'Entra Auth Provider' },
)

export type EntraAuthProvider = Static<typeof EntraAuthProviderSchema>

export const StringArrayListProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.machine_tags'),
        Type.Literal('iru.tags'),
        Type.Literal('santa.primary_user_groups'),
        Type.Literal('santa.tags'),
        Type.Literal('sentinelone.active_protection'),
        Type.Literal('sentinelone.ad_computer_member_of'),
        Type.Literal('sentinelone.ad_last_user_member_of'),
        Type.Literal('sentinelone.missing_permissions'),
        Type.Literal('sentinelone.user_actions_needed'),
        Type.Literal('sophos.ipv4_addresses'),
        Type.Literal('sophos.ipv6_addresses'),
        Type.Literal('sophos.mac_addresses'),
      ],
      { description: 'string_array field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([Type.Literal('contains_any_of'), Type.Literal('contains_all_of')]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.Array(Type.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
  },
  { ref: 'string_array list provider comparison', additionalProperties: false },
)

export type StringArrayListProviderComparison = Static<
  typeof StringArrayListProviderComparisonSchema
>

export const StringNoValueProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.computer_dns_name'),
        Type.Literal('defender.defender_id'),
        Type.Literal('defender.entra_device_id'),
        Type.Literal('defender.os_processor'),
        Type.Literal('defender.rbac_group_name'),
        Type.Literal('defender.version'),
        Type.Literal('defender.vm_cloud_provider'),
        Type.Literal('defender.vm_id'),
        Type.Literal('defender.vm_resource_id'),
        Type.Literal('defender.vm_subscription_id'),
        Type.Literal('intune.attestation_boot_revision_list_info'),
        Type.Literal('intune.attestation_code_integrity_policy'),
        Type.Literal('intune.attestation_health_status_mismatch_info'),
        Type.Literal('intune.attestation_identity_key'),
        Type.Literal('intune.attestation_operating_system_rev_list_info'),
        Type.Literal('intune.attestation_pcr0'),
        Type.Literal('intune.attestation_pcr_hash_algorithm'),
        Type.Literal('intune.attestation_secure_boot_config_policy_fingerprint'),
        Type.Literal('intune.device_category_display_name'),
        Type.Literal('intune.device_name'),
        Type.Literal('intune.eas_device_id'),
        Type.Literal('intune.email_address'),
        Type.Literal('intune.enrollment_profile_name'),
        Type.Literal('intune.entra_device_id'),
        Type.Literal('intune.ethernet_mac_address'),
        Type.Literal('intune.iccid'),
        Type.Literal('intune.imei'),
        Type.Literal('intune.intune_id'),
        Type.Literal('intune.managed_device_name'),
        Type.Literal('intune.manufacturer'),
        Type.Literal('intune.meid'),
        Type.Literal('intune.model'),
        Type.Literal('intune.notes'),
        Type.Literal('intune.operating_system'),
        Type.Literal('intune.phone_number'),
        Type.Literal('intune.serial_number'),
        Type.Literal('intune.subscriber_carrier'),
        Type.Literal('intune.udid'),
        Type.Literal('intune.user_display_name'),
        Type.Literal('intune.user_id'),
        Type.Literal('intune.user_principal_name'),
        Type.Literal('intune.wifi_mac_address'),
        Type.Literal('iru.asset_tag'),
        Type.Literal('iru.blueprint_id'),
        Type.Literal('iru.blueprint_name'),
        Type.Literal('iru.device_name'),
        Type.Literal('iru.host_name'),
        Type.Literal('iru.iru_id'),
        Type.Literal('iru.local_hostname'),
        Type.Literal('iru.model'),
        Type.Literal('iru.model_identifier'),
        Type.Literal('iru.model_name'),
        Type.Literal('iru.os_build'),
        Type.Literal('iru.os_name'),
        Type.Literal('iru.serial_number'),
        Type.Literal('iru.supplemental_build_version'),
        Type.Literal('iru.user_email'),
        Type.Literal('iru.user_id'),
        Type.Literal('iru.user_name'),
        Type.Literal('santa.hostname'),
        Type.Literal('santa.machine_model'),
        Type.Literal('santa.os_build'),
        Type.Literal('santa.primary_user'),
        Type.Literal('santa.santa_id'),
        Type.Literal('santa.serial_number'),
        Type.Literal('santa.temporary_admin_mode_user'),
        Type.Literal('sentinelone.account_name'),
        Type.Literal('sentinelone.ad_computer_distinguished_name'),
        Type.Literal('sentinelone.ad_last_user_distinguished_name'),
        Type.Literal('sentinelone.ad_mail'),
        Type.Literal('sentinelone.ad_user_principal_name'),
        Type.Literal('sentinelone.computer_name'),
        Type.Literal('sentinelone.cpu_id'),
        Type.Literal('sentinelone.domain'),
        Type.Literal('sentinelone.external_id'),
        Type.Literal('sentinelone.group_id'),
        Type.Literal('sentinelone.group_ip'),
        Type.Literal('sentinelone.group_name'),
        Type.Literal('sentinelone.last_logged_in_user_name'),
        Type.Literal('sentinelone.machine_sid'),
        Type.Literal('sentinelone.model_name'),
        Type.Literal('sentinelone.os_name'),
        Type.Literal('sentinelone.os_username'),
        Type.Literal('sentinelone.sentinelone_account_id'),
        Type.Literal('sentinelone.sentinelone_id'),
        Type.Literal('sentinelone.serial_number'),
        Type.Literal('sentinelone.site_id'),
        Type.Literal('sentinelone.site_name'),
        Type.Literal('sentinelone.storage_name'),
        Type.Literal('sentinelone.storage_type'),
        Type.Literal('sentinelone.uuid'),
        Type.Literal('sophos.associated_person_id'),
        Type.Literal('sophos.associated_person_name'),
        Type.Literal('sophos.associated_person_via_login'),
        Type.Literal('sophos.cloud_instance_id'),
        Type.Literal('sophos.group_id'),
        Type.Literal('sophos.group_name'),
        Type.Literal('sophos.hostname'),
        Type.Literal('sophos.os_name'),
        Type.Literal('sophos.serial_number'),
        Type.Literal('sophos.sophos_id'),
      ],
      { description: 'string field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.Optional(
      Type.Union([
        Type.Null({ description: 'Omit value or use null for this operator' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'string no_value provider comparison', additionalProperties: false },
)

export type StringNoValueProviderComparison = Static<typeof StringNoValueProviderComparisonSchema>

export const EntraAuthProviderResponseSchema = Type.Object(
  { data: Type.Optional(EntraAuthProviderSchema) },
  {
    ref: 'EntraAuthProviderResponse',
    description: 'Response schema for single Entra Auth Provider',
  },
)

export type EntraAuthProviderResponse = Static<typeof EntraAuthProviderResponseSchema>

export const ClientTokenCreateSchema = Type.Object(
  {
    expires_at: Type.String({
      format: 'date-time',
      description: 'Expiration',
      examples: ['2025-01-15T12:34:56.789Z'],
    }),
  },
  { ref: 'ClientTokenCreate', description: 'Client Token attributes' },
)

export type ClientTokenCreate = Static<typeof ClientTokenCreateSchema>

export const ClientTokenRequestSchema = Type.Object(
  { client_token: ClientTokenCreateSchema },
  { ref: 'ClientTokenRequest', description: 'POST body for creating a Client Token' },
)

export type ClientTokenRequest = Static<typeof ClientTokenRequestSchema>

export const DatetimeNoValueDeviceComparisonSchema = Type.Object(
  {
    field: Type.Literal('firezone.last_attested_at', {
      description: 'datetime field; see PolicyPostureNode for platform applicability',
    }),
    op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
    value: Type.Optional(
      Type.Union([
        Type.Null({ description: 'Omit value or use null for this operator' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'datetime no_value device comparison', additionalProperties: false },
)

export type DatetimeNoValueDeviceComparison = Static<typeof DatetimeNoValueDeviceComparisonSchema>

export const ExternalIdentitySchema = Type.Object(
  {
    account_id: Type.String({
      format: 'uuid',
      description: 'Account ID',
      examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'],
    }),
    actor_id: Type.String({
      format: 'uuid',
      description: 'Actor ID',
      examples: ['cdfa97e6-cca1-41db-8fc7-864daedb46df'],
    }),
    directory_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'Directory UUID reference',
        examples: ['9f8e7d6c-5b4a-3c2b-1a0e-9f8e7d6c5b4a'],
      }),
      Type.Null(),
    ]),
    email: Type.String({
      description: 'Email address, falling back to the IdP identifier when unset',
      examples: ['john.doe@example.com'],
    }),
    family_name: Type.Union([
      Type.String({ description: 'Family name', examples: ['Doe'] }),
      Type.Null(),
    ]),
    firezone_avatar_url: Type.Union([
      Type.String({
        description: 'Firezone-hosted avatar URL',
        examples: ['https://avatars.firezone.dev/u/2551705710219359.png'],
      }),
      Type.Null(),
    ]),
    given_name: Type.Union([
      Type.String({ description: 'Given name', examples: ['John'] }),
      Type.Null(),
    ]),
    id: Type.String({
      format: 'uuid',
      description: 'External Identity ID',
      examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    idp_id: Type.String({
      description: 'IDP-specific identifier for this identity',
      examples: ['2551705710219359'],
    }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      examples: ['2025-01-01T00:00:00Z'],
    }),
    issuer: Type.String({
      description:
        "Identity issuer URL (e.g., 'https://accounts.google.com', 'https://company.okta.com')",
      examples: ['https://accounts.google.com'],
    }),
    middle_name: Type.Union([Type.String({ description: 'Middle name' }), Type.Null()]),
    name: Type.Union([
      Type.String({ description: 'Full name', examples: ['John Doe'] }),
      Type.Null(),
    ]),
    nickname: Type.Union([Type.String({ description: 'Nickname' }), Type.Null()]),
    picture: Type.Union([
      Type.String({
        description:
          'Profile picture URL, from the identity provider at sign-in or else from directory sync',
        examples: ['https://example.com/avatar.jpg'],
      }),
      Type.Null(),
    ]),
    preferred_username: Type.Union([
      Type.String({ description: 'Preferred username', examples: ['jdoe'] }),
      Type.Null(),
    ]),
    profile: Type.Union([Type.String({ description: 'Profile URL' }), Type.Null()]),
    synced_at: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'Last sync timestamp',
        examples: ['2025-01-15T10:30:00Z'],
      }),
      Type.Null(),
    ]),
  },
  { ref: 'ExternalIdentity', description: 'External Identity' },
)

export type ExternalIdentity = Static<typeof ExternalIdentitySchema>

export const IntuneDeviceResponseSchema = Type.Object(
  { data: Type.Optional(IntuneDeviceSchema) },
  { ref: 'IntuneDeviceResponse' },
)

export type IntuneDeviceResponse = Static<typeof IntuneDeviceResponseSchema>

export const ClientPutSchema = Type.Object(
  {
    name: Type.String({ description: 'Client Name', examples: ["John's Macbook Air"] }),
    slug: Type.Optional(
      Type.String({
        description:
          'DNS label the Client is reached at under `firezone.network`, unique within the Account. One to 63 lowercase letters, digits or hyphens, starting and ending with a letter or digit. Left as it is when omitted.',
        examples: ['johns-macbook-air'],
      }),
    ),
  },
  { ref: 'ClientPut', description: 'Put schema for updating a single Client' },
)

export type ClientPut = Static<typeof ClientPutSchema>

export const ClientPutRequestSchema = Type.Object(
  { client: ClientPutSchema },
  { ref: 'ClientPutRequest', description: 'PUT body for updating a Client' },
)

export type ClientPutRequest = Static<typeof ClientPutRequestSchema>

export const OktaDirectorySchema = Type.Object(
  {
    account_id: Type.String({
      format: 'uuid',
      description: 'Account ID',
      examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'],
    }),
    client_id: Type.String({ description: 'Client ID', examples: ['0oa1b2c3d4e5EXAMPLE'] }),
    disabled_reason: Type.Union([
      Type.String({ description: 'Reason for disabling' }),
      Type.Null(),
    ]),
    error_message: Type.Union([Type.String({ description: 'Last error message' }), Type.Null()]),
    errored_at: Type.Union([
      Type.String({ format: 'date-time', description: 'Last error timestamp' }),
      Type.Null(),
    ]),
    id: Type.String({
      format: 'uuid',
      description: 'Directory ID',
      examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      examples: ['2025-01-01T00:00:00Z'],
    }),
    is_disabled: Type.Boolean({ description: 'Whether directory is disabled', examples: [false] }),
    kid: Type.String({ description: 'Key ID', examples: ['kid-2f8a1c9e'] }),
    name: Type.String({ description: 'Directory name', examples: ['Okta'] }),
    okta_domain: Type.String({ description: 'Okta domain', examples: ['example.okta.com'] }),
    synced_at: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'Last sync timestamp',
        examples: ['2025-01-15T10:30:00Z'],
      }),
      Type.Null(),
    ]),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Update timestamp',
      examples: ['2025-01-15T10:30:00Z'],
    }),
  },
  { ref: 'OktaDirectory', description: 'Okta Directory' },
)

export type OktaDirectory = Static<typeof OktaDirectorySchema>

export const OktaDirectoryResponseSchema = Type.Object(
  { data: Type.Optional(OktaDirectorySchema) },
  { ref: 'OktaDirectoryResponse', description: 'Response schema for single Okta Directory' },
)

export type OktaDirectoryResponse = Static<typeof OktaDirectoryResponseSchema>

export const GatewaySessionSubjectSchema = Type.Object(
  {
    gateway_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'Identifier of the Gateway the session was established from.',
      }),
      Type.Null(),
    ]),
    ip: Type.Union([
      Type.String({ description: 'IP address the session came from.' }),
      Type.Null(),
    ]),
    ip_city: Type.Union([
      Type.String({ description: 'Geo-located city for `ip`, if known.' }),
      Type.Null(),
    ]),
    ip_lat: Type.Union([
      Type.Number({ description: 'Geo-located latitude for `ip`, if known.' }),
      Type.Null(),
    ]),
    ip_lon: Type.Union([
      Type.Number({ description: 'Geo-located longitude for `ip`, if known.' }),
      Type.Null(),
    ]),
    ip_region: Type.Union([
      Type.String({ description: 'Geo-located region for `ip`, if known.' }),
      Type.Null(),
    ]),
    token_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'Identifier of the Gateway token the session was established with.',
      }),
      Type.Null(),
    ]),
    user_agent: Type.Union([
      Type.String({ description: 'User agent reported by the Gateway.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'GatewaySessionSubject',
    description:
      'Subject of a session created by a Gateway (`context: "gateway"`).\n\nA Gateway authenticates with a token rather than as an actor, so no actor\nfields are recorded.\n',
  },
)

export type GatewaySessionSubject = Static<typeof GatewaySessionSubjectSchema>

export const GatewayTokenSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'Gateway Token ID',
      examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    token: Type.String({ description: 'Gateway Token', examples: ['secret-token-here'] }),
  },
  { ref: 'GatewayToken', description: 'Gateway Token' },
)

export type GatewayToken = Static<typeof GatewayTokenSchema>

export const GatewayTokenResponseSchema = Type.Object(
  { data: Type.Optional(GatewayTokenSchema) },
  { ref: 'GatewayTokenResponse', description: 'Response schema for a new Gateway Token' },
)

export type GatewayTokenResponse = Static<typeof GatewayTokenResponseSchema>

export const GatewayUpdateSchema = Type.Object(
  { name: Type.String({ description: 'Gateway Name', examples: ['vpc-us-east'] }) },
  { ref: 'GatewayUpdate', description: 'Update schema for a single Gateway' },
)

export type GatewayUpdate = Static<typeof GatewayUpdateSchema>

export const GatewayUpdateRequestSchema = Type.Object(
  { gateway: GatewayUpdateSchema },
  { ref: 'GatewayUpdateRequest', description: 'Request body for updating a Gateway' },
)

export type GatewayUpdateRequest = Static<typeof GatewayUpdateRequestSchema>

export const SophosPostureProviderSchema = Type.Object(
  {
    account_id: Type.String({ format: 'uuid' }),
    client_id: Type.String(),
    data_region_url: Type.String({ format: 'uri' }),
    disabled_reason: Type.Union([Type.String(), Type.Null()]),
    error_message: Type.Union([Type.String(), Type.Null()]),
    errored_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    id: Type.String({ format: 'uuid' }),
    inserted_at: Type.String({ format: 'date-time' }),
    is_disabled: Type.Boolean(),
    is_verified: Type.Boolean(),
    name: Type.String(),
    synced_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    tenant_id: Type.String(),
    type: Type.Literal('sophos'),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'SophosPostureProvider', description: 'Sophos XDR posture provider' },
)

export type SophosPostureProvider = Static<typeof SophosPostureProviderSchema>

export const GroupCreateRequestSchema = Type.Object(
  {
    group: Type.Object({
      name: Type.String({ description: 'Group Name', examples: ['Engineering'] }),
    }),
  },
  { ref: 'GroupCreateRequest', description: 'POST body for creating a Group' },
)

export type GroupCreateRequest = Static<typeof GroupCreateRequestSchema>

export const SubjectSchema = Type.Union([
  Type.Object(
    {
      actor_email: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Email address of the actor, if any.',
            examples: ['admin@example.com'],
          }),
          Type.Null(),
        ]),
      ),
      actor_id: Type.Optional(
        Type.String({
          format: 'uuid',
          description: 'Identifier of the actor that initiated the action.',
          examples: ['84e7f82f-831a-4a9d-8f17-c66c2bb6e205'],
        }),
      ),
      actor_name: Type.Optional(
        Type.String({ description: 'Display name of the actor.', examples: ['Admin User'] }),
      ),
      actor_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('account_user'),
            Type.Literal('account_admin_user'),
            Type.Literal('service_account'),
            Type.Literal('api_client'),
          ],
          { description: 'Type of the actor.', examples: ['account_admin_user'] },
        ),
      ),
      attested_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'When the device last attested, snapshotted for this subject. Does not imply the current connection attested. Omitted when absent.',
        }),
      ),
      attested_cert_fingerprint: Type.Optional(
        Type.String({
          description:
            "Certificate fingerprint from the device's last attestation. Omitted when absent.",
        }),
      ),
      attested_cert_issuer: Type.Optional(
        Type.String({
          description:
            "Base64-encoded DER X.509 issuer Name from the device's last attestation. Omitted when absent.",
        }),
      ),
      attested_cert_serial: Type.Optional(
        Type.String({
          description:
            "Certificate serial from the device's last attestation. Omitted when absent.",
        }),
      ),
      attested_device_serial: Type.Optional(
        Type.String({
          description: "Device serial from the device's last attestation. Omitted when absent.",
        }),
      ),
      attested_device_uuid: Type.Optional(
        Type.String({
          description: "Device UUID from the device's last attestation. Omitted when absent.",
        }),
      ),
      attested_mdm_device_id: Type.Optional(
        Type.String({
          description: "MDM device ID from the device's last attestation. Omitted when absent.",
        }),
      ),
      auth_provider_id: Type.Optional(
        Type.Union([
          Type.String({
            format: 'uuid',
            description: 'Identifier of the authentication provider that authenticated the actor.',
            examples: ['98776234-1234-5678-9012-345678901234'],
          }),
          Type.Null(),
        ]),
      ),
      ip: Type.Optional(
        Type.Union([
          Type.String({
            description: 'IP address the action originated from.',
            examples: ['1.2.3.4'],
          }),
          Type.Null(),
        ]),
      ),
      ip_city: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Geo-located city for `ip`, if known.',
            examples: ['San Francisco'],
          }),
          Type.Null(),
        ]),
      ),
      ip_lat: Type.Optional(
        Type.Union([
          Type.Number({
            description: 'Geo-located latitude for `ip`, if known.',
            examples: [37.7749],
          }),
          Type.Null(),
        ]),
      ),
      ip_lon: Type.Optional(
        Type.Union([
          Type.Number({
            description: 'Geo-located longitude for `ip`, if known.',
            examples: [-122.4194],
          }),
          Type.Null(),
        ]),
      ),
      ip_region: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Geo-located region for `ip`, if known.',
            examples: ['California'],
          }),
          Type.Null(),
        ]),
      ),
      user_agent: Type.Optional(
        Type.Union([
          Type.String({
            description: 'User agent of the client that initiated the action.',
            examples: ['Mozilla/5.0'],
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'Subject',
      description:
        'Identifies the actor and request context that initiated an action.\n\nUsed to describe the principal behind an audit log entry, an authorized\nflow, or any other event surfaced through the API. May be `null` when\nthe action originated outside the context of a Firezone session.\n',
    },
  ),
  Type.Null(),
])

export type Subject = Static<typeof SubjectSchema>

export const ChangeLogSchema = Type.Object(
  {
    after: Type.Union([
      Type.Any({
        description:
          'The state of the object after the change. `null` for `delete`\nevents. Sensitive fields such as tokens, secrets, and password\nhashes are replaced with the literal string `"[redacted]"`.\n',
        examples: [{ name: 'Jane Smith' }],
      }),
      Type.Null(),
    ]),
    before: Type.Union([
      Type.Any({
        description:
          'The state of the object before the change. `null` for `insert`\nevents. Sensitive fields such as tokens, secrets, and password\nhashes are replaced with the literal string `"[redacted]"`.\n',
        examples: [{ name: 'Jane Doe' }],
      }),
      Type.Null(),
    ]),
    log_id: Type.String({
      description:
        'Opaque identifier for the audit log entry. A 24-character lowercase\nhexadecimal string starting with `c`, lexicographically sortable\nwithin an account and aligned with the order changes were committed.\n',
      examples: ['c00060db0c2c8eb400000000'],
    }),
    object: Type.String({
      description: 'The kind of object that was changed.',
      examples: ['actors'],
    }),
    operation: Type.Union(
      [Type.Literal('insert'), Type.Literal('update'), Type.Literal('delete')],
      { description: 'The kind of change that was applied.', examples: ['update'] },
    ),
    subject: SubjectSchema,
    timestamp: Type.String({
      format: 'date-time',
      description: 'RFC 3339 timestamp identifying when the change was committed.',
      examples: ['2026-05-26T12:34:56.789Z'],
    }),
    type: Type.Literal('change', { examples: ['change'] }),
  },
  {
    ref: 'ChangeLog',
    description:
      'A single entry from the account audit log.\n\nEach entry records one create, update, or delete event against an\naccount-scoped object.\n',
  },
)

export type ChangeLog = Static<typeof ChangeLogSchema>

export const ClientSessionSubjectSchema = Type.Object(
  {
    actor_email: Type.Union([
      Type.String({
        description: 'Email address of the actor, if any.',
        examples: ['admin@example.com'],
      }),
      Type.Null(),
    ]),
    actor_id: Type.String({
      format: 'uuid',
      description: 'Identifier of the actor that initiated the action.',
      examples: ['84e7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    actor_name: Type.String({
      description: 'Display name of the actor.',
      examples: ['Admin User'],
    }),
    actor_type: Type.Union(
      [
        Type.Literal('account_user'),
        Type.Literal('account_admin_user'),
        Type.Literal('service_account'),
        Type.Literal('api_client'),
      ],
      { description: 'Type of the actor.', examples: ['account_admin_user'] },
    ),
    attested_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the device last attested, snapshotted for this subject. Does not imply the current connection attested. Omitted when absent.',
      }),
    ),
    attested_cert_fingerprint: Type.Optional(
      Type.String({
        description:
          "Certificate fingerprint from the device's last attestation. Omitted when absent.",
      }),
    ),
    attested_cert_issuer: Type.Optional(
      Type.String({
        description:
          "Base64-encoded DER X.509 issuer Name from the device's last attestation. Omitted when absent.",
      }),
    ),
    attested_cert_serial: Type.Optional(
      Type.String({
        description: "Certificate serial from the device's last attestation. Omitted when absent.",
      }),
    ),
    attested_device_serial: Type.Optional(
      Type.String({
        description: "Device serial from the device's last attestation. Omitted when absent.",
      }),
    ),
    attested_device_uuid: Type.Optional(
      Type.String({
        description: "Device UUID from the device's last attestation. Omitted when absent.",
      }),
    ),
    attested_mdm_device_id: Type.Optional(
      Type.String({
        description: "MDM device ID from the device's last attestation. Omitted when absent.",
      }),
    ),
    auth_provider_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'Identifier of the authentication provider that authenticated the actor.',
        examples: ['98776234-1234-5678-9012-345678901234'],
      }),
      Type.Null(),
    ]),
    device_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'Identifier of the Client the session was established from.',
      }),
      Type.Null(),
    ]),
    ip: Type.Union([
      Type.String({ description: 'IP address the action originated from.', examples: ['1.2.3.4'] }),
      Type.Null(),
    ]),
    ip_city: Type.Union([
      Type.String({
        description: 'Geo-located city for `ip`, if known.',
        examples: ['San Francisco'],
      }),
      Type.Null(),
    ]),
    ip_lat: Type.Union([
      Type.Number({ description: 'Geo-located latitude for `ip`, if known.', examples: [37.7749] }),
      Type.Null(),
    ]),
    ip_lon: Type.Union([
      Type.Number({
        description: 'Geo-located longitude for `ip`, if known.',
        examples: [-122.4194],
      }),
      Type.Null(),
    ]),
    ip_region: Type.Union([
      Type.String({
        description: 'Geo-located region for `ip`, if known.',
        examples: ['California'],
      }),
      Type.Null(),
    ]),
    token_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'Identifier of the Client token the session was established with.',
      }),
      Type.Null(),
    ]),
    user_agent: Type.Union([
      Type.String({
        description: 'User agent of the client that initiated the action.',
        examples: ['Mozilla/5.0'],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'ClientSessionSubject',
    description:
      'Subject of a session created by a Client (`context: "client"`).\n\nA `Subject` plus the Client and token the session was established with.\n',
  },
)

export type ClientSessionSubject = Static<typeof ClientSessionSubjectSchema>

export const SessionLogSchema = Type.Object(
  {
    context: Type.Union([Type.Literal('client'), Type.Literal('gateway'), Type.Literal('portal')], {
      description: 'The kind of session that was created.',
      examples: ['client'],
    }),
    log_id: Type.String({
      description:
        'Opaque identifier for the Session Log entry. A 24-character\nlowercase hexadecimal string starting with `5`.\n',
      examples: ['500060db0c2c8eb400000000'],
    }),
    subject: Type.Union([ClientSessionSubjectSchema, GatewaySessionSubjectSchema, SubjectSchema], {
      description:
        'Who established the session and from where. The shape depends on\n`context`:\n\n- `client`: a `ClientSessionSubject`, the actor plus the Client and\n  token the session was established with.\n- `gateway`: a `GatewaySessionSubject`, the Gateway and its token. A\n  Gateway authenticates as itself, so no actor fields are recorded.\n- `portal`: a plain `Subject`.\n',
      examples: [
        {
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
      ],
    }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'RFC 3339 timestamp identifying when the session was created.',
      examples: ['2026-05-26T12:34:56.789Z'],
    }),
    type: Type.Literal('session', { examples: ['session'] }),
  },
  {
    ref: 'SessionLog',
    description:
      'A single Session Log entry, recording one Client, Gateway, or Portal\nsession that was created, along with the auth context it was created\nwith.\n',
  },
)

export type SessionLog = Static<typeof SessionLogSchema>

export const FlowLogSchema = Type.Object(
  {
    log_id: Type.String({
      description:
        'Opaque identifier for the Flow Log entry. A 24-character lowercase\nhexadecimal string starting with `f`.\n',
      examples: ['f00060db0c2c8eb400000000'],
    }),
    initiator_device_id: Type.String({
      format: 'uuid',
      description: 'ID of the Client that opened the flow. Always a Client.',
      examples: ['11e7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    last_packet: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'When the last packet was seen. Null while the flow is open.',
        examples: ['2026-05-26T12:33:58.000Z'],
      }),
      Type.Null(),
    ]),
    inner_dst_ip: Type.String({
      description: 'Tunnel IP of the responder, on both entries of the flow.',
      examples: ['10.0.0.5'],
    }),
    initiator_auth_provider_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'ID of the Auth Provider the initiating Client authenticated with.\n',
        examples: ['7b2c1e40-9f3a-4d21-8c5e-1a2b3c4d5e6f'],
      }),
      Type.Null(),
    ]),
    initiator_device_uuid: Type.Union([
      Type.String({
        description: 'Device UUID reported by the initiating Client.',
        examples: ['0C4A8D24-FA9F-4E56-9B57-40D0D46A245E'],
      }),
      Type.Null(),
    ]),
    flow_end: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'RFC 3339 timestamp of when the flow ended. Null while the flow is open.',
        examples: ['2026-05-26T12:34:00.000Z'],
      }),
      Type.Null(),
    ]),
    initiator_device_identifier_for_vendor: Type.Union([
      Type.String({ description: 'Vendor identifier reported by the initiating Client.' }),
      Type.Null(),
    ]),
    policy_authorization_id: Type.String({
      format: 'uuid',
      description: 'ID of the Policy Authorization that permitted the flow.',
      examples: ['6fa1d58f-0289-42e6-a3ba-7edfa46ee2d5'],
    }),
    tx_bytes: Type.Union([
      Type.Integer({
        description:
          'Bytes sent initiator-to-responder, as counted by the reporting side. Null while the flow is open.',
        examples: [20480],
      }),
      Type.Null(),
    ]),
    initiator_client_version: Type.Union([
      Type.String({
        description: 'Firezone Client version reported by the initiating Client.',
        examples: ['1.5.1'],
      }),
      Type.Null(),
    ]),
    type: Type.Literal('flow', { examples: ['flow'] }),
    rx_packets: Type.Union([
      Type.Integer({
        description:
          'Packets sent responder-to-initiator, as counted by the reporting side. Null while the flow is open.',
        examples: [100],
      }),
      Type.Null(),
    ]),
    initiator_device_os_name: Type.Union([
      Type.String({
        description: 'Operating system reported by the initiating Client.',
        examples: ['macOS'],
      }),
      Type.Null(),
    ]),
    timestamp: Type.String({
      format: 'date-time',
      description: 'RFC 3339 timestamp identifying when the flow was ingested.',
      examples: ['2026-05-26T12:34:56.789Z'],
    }),
    role: Type.Union([Type.Literal('initiator'), Type.Literal('responder')], {
      description:
        'Which of the two endpoints reported this entry: `initiator` means\n`initiator_device_id` wrote it, `responder` means\n`responder_device_id` did. Gateways always report `responder`;\n  Clients report either role.\n',
      examples: ['responder'],
    }),
    tx_packets: Type.Union([
      Type.Integer({
        description:
          'Packets sent initiator-to-responder, as counted by the reporting side. Null while the flow is open.',
        examples: [80],
      }),
      Type.Null(),
    ]),
    inner_dst_port: Type.Integer({ examples: [443] }),
    initiator_device_firebase_installation_id: Type.Union([
      Type.String({ description: 'Firebase installation ID reported by the initiating Client.' }),
      Type.Null(),
    ]),
    inner_src_ip: Type.String({
      description: 'Tunnel IP of the initiator, on both entries of the flow.',
      examples: ['100.64.0.1'],
    }),
    responder_device_id: Type.String({
      format: 'uuid',
      description:
        'ID of the device the flow was opened to: the Gateway serving the\nResource, or the receiving Client for device-to-device flows.\n',
      examples: ['9d3a1c40-5f2b-4c8e-9a71-0b6d4e2f8c13'],
    }),
    initiator_actor_email: Type.Union([
      Type.String({ examples: ['user@example.com'] }),
      Type.Null(),
    ]),
    protocol: Type.Union([Type.Literal('tcp'), Type.Literal('udp')], {
      description: 'Transport protocol of the flow.',
      examples: ['tcp'],
    }),
    authorization_expires_at: Type.String({
      format: 'date-time',
      description: 'When the Policy Authorization expires.',
      examples: ['2026-05-26T20:29:00.000Z'],
    }),
    outers: Type.Union([
      Type.Array(
        Type.Object({
          dst_ip: Type.String(),
          dst_port: Type.Integer(),
          path_activated_at: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: 'RFC 3339 timestamp of when the path was selected.',
              }),
              Type.Null(),
            ]),
          ),
          src_ip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          src_port: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        }),
        {
          minItems: 1,
          description:
            'Outer network paths in observation order. Null while the flow is open;\nthe close report replaces it with the complete array. Source IP and\nport must either both be populated or both be absent/null. The two\nentries of a flow can disagree whenever NAT or a relay sits between\nthe peers.\n',
          examples: [
            [{ dst_ip: '198.51.100.5', dst_port: 51820, src_ip: '203.0.113.10', src_port: 51820 }],
          ],
        },
      ),
      Type.Null(),
    ]),
    resource_id: Type.String({
      format: 'uuid',
      description: 'ID of the Resource accessed.',
      examples: ['44e7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    inner_src_port: Type.Integer({ examples: [54321] }),
    rx_bytes: Type.Union([
      Type.Integer({
        description:
          'Bytes sent responder-to-initiator, as counted by the reporting side. Null while the flow is open.',
        examples: [102400],
      }),
      Type.Null(),
    ]),
    authorized_at: Type.String({
      format: 'date-time',
      description: 'When access to the Resource was authorized.',
      examples: ['2026-05-26T12:29:00.000Z'],
    }),
    flow_start: Type.String({
      format: 'date-time',
      description:
        'RFC 3339 timestamp of when the flow began. The `begin`/`end`\nwindow matches flows whose [`flow_start`, `flow_end`) range\noverlaps it.\n',
      examples: ['2026-05-26T12:30:00.000Z'],
    }),
    initiator_device_os_version: Type.Union([
      Type.String({
        description: 'Operating system version reported by the initiating Client.',
        examples: ['15.5'],
      }),
      Type.Null(),
    ]),
    inner_domain: Type.Union([
      Type.String({
        description: 'Domain name for flows to DNS Resources.',
        examples: ['gitlab.company.com'],
      }),
      Type.Null(),
    ]),
    initiator_actor_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          "ID of the Actor who opened the flow. This is always the initiating\nClient's Actor. A Gateway has no Actor, and for device-to-device\nflows the receiving Client's own Actor is not recorded here.\n",
        examples: ['84e7f82f-831a-4a9d-8f17-c66c2bb6e205'],
      }),
      Type.Null(),
    ]),
    initiator_actor_name: Type.Union([Type.String({ examples: ['John Doe'] }), Type.Null()]),
    resource_address: Type.Union([
      Type.String({
        description: 'Resource address, when the Resource type has one.',
        examples: ['gitlab.company.com'],
      }),
      Type.Null(),
    ]),
    initiator_device_serial: Type.Union([
      Type.String({
        description: 'Device serial number reported by the initiating Client.',
        examples: ['C02ABC123'],
      }),
      Type.Null(),
    ]),
    resource_name: Type.String({ examples: ['GitLab'] }),
    policy_id: Type.String({
      format: 'uuid',
      description: 'ID of the Policy that permitted the flow.',
      examples: ['46f997d1-77c8-4936-8655-8f050dffbfa4'],
    }),
  },
  {
    ref: 'FlowLog',
    description:
      'A single Flow Log entry, recording one network flow as accounted by one\nof its two endpoints.\n\nBoth endpoints of a flow report it independently, so a flow yields up to\ntwo entries that differ only in `role` and in the counters each side\nobserved. Every other field is oriented from the initiator regardless of\nwhich side reported the entry: `inner_src_*` is always the initiator,\n`inner_dst_*` always the responder, and `tx_*` always counts\ninitiator-to-responder traffic. `outers` records each outer network path\nin the order it was observed. Comparing the two entries of a flow is how\nreported traffic is cross-checked.\n',
  },
)

export type FlowLog = Static<typeof FlowLogSchema>

export const APIRequestLogSchema = Type.Object(
  {
    actor_id: Type.String({
      format: 'uuid',
      description: 'ID of the actor making the API or MCP request.',
      examples: ['84e7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    api_token_id: Type.String({
      format: 'uuid',
      description: 'ID of the API token or MCP OAuth access token used.',
      examples: ['44e7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    content_length: Type.Union([
      Type.Integer({ description: 'Value of the Content-Length request header, when present.' }),
      Type.Null(),
    ]),
    ip: Type.String({ examples: ['189.172.73.1'] }),
    ip_city: Type.Union([Type.String({ examples: ['Mexico City'] }), Type.Null()]),
    ip_lat: Type.Union([Type.Number({ examples: [19.4326] }), Type.Null()]),
    ip_lon: Type.Union([Type.Number({ examples: [-99.1332] }), Type.Null()]),
    ip_region: Type.Union([Type.String({ examples: ['MX'] }), Type.Null()]),
    log_id: Type.String({
      description:
        'Opaque identifier for the API Request Log entry. A 24-character\nlowercase hexadecimal string starting with `a`.\n',
      examples: ['a00060db0c2c8eb400000000'],
    }),
    mcp: Type.Union([
      Type.Any({
        description:
          'MCP execution metadata, null for REST requests. tool_name is the\nrequested tool, not proof of execution. outcome is received, rejected,\nignored, protocol_response, dispatched, succeeded, or failed. A\ndispatched outcome without completion has an unknown result. method\nand path identify the dispatched REST operation; rest_status is its\nstatus and http_status is the outer response status. No arguments or\nresponse bodies are logged. A succeeded result means the REST handler\nreturned 2xx, not necessarily that it changed data.\n',
      }),
      Type.Null(),
    ]),
    method: Type.String({ description: 'HTTP request method.', examples: ['GET'] }),
    path: Type.String({ description: 'HTTP request path.', examples: ['/clients'] }),
    request_id: Type.String({
      description: 'Request ID assigned by the server, for correlating with server logs.',
      examples: ['GBKkV1jUWuW2sJoAACkB'],
    }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'RFC 3339 timestamp identifying when the request was received.',
      examples: ['2026-05-26T12:34:56.789Z'],
    }),
    type: Type.Literal('api_request', { examples: ['api_request'] }),
    user_agent: Type.Union([Type.String({ examples: ['curl/8.7.1'] }), Type.Null()]),
  },
  {
    ref: 'APIRequestLog',
    description: 'A single API Request Log entry, recording one authenticated REST API\nrequest.\n',
  },
)

export type APIRequestLog = Static<typeof APIRequestLogSchema>

export const LogSchema = Type.Union(
  [ChangeLogSchema, SessionLogSchema, FlowLogSchema, APIRequestLogSchema],
  {
    ref: 'Log',
    description:
      'A single Log entry. The `type` field identifies the log stream the\nentry belongs to, which is also encoded in the first character of its\n`log_id` (`c` change, `5` session, `f` flow, `a` api_request).\n',
  },
)

export type Log = Static<typeof LogSchema>

export const DeletedClientTokenResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        id: Type.String({
          format: 'uuid',
          description: 'Client Token ID',
          examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
        }),
      }),
    ),
  },
  { ref: 'DeletedClientTokenResponse', description: 'Response schema for a deleted Client Token' },
)

export type DeletedClientTokenResponse = Static<typeof DeletedClientTokenResponseSchema>

export const EnumStringScalarProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.device_value'),
        Type.Literal('defender.exclusion_reason'),
        Type.Literal('defender.exposure_level'),
        Type.Literal('defender.health_status'),
        Type.Literal('defender.managed_by'),
        Type.Literal('defender.managed_by_status'),
        Type.Literal('defender.onboarding_status'),
        Type.Literal('defender.os_architecture'),
        Type.Literal('defender.os_platform'),
        Type.Literal('defender.risk_score'),
        Type.Literal('intune.attestation_status'),
        Type.Literal('intune.compliance_state'),
        Type.Literal('intune.device_enrollment_type'),
        Type.Literal('intune.device_registration_state'),
        Type.Literal('intune.exchange_access_state'),
        Type.Literal('intune.exchange_access_state_reason'),
        Type.Literal('intune.managed_device_owner_type'),
        Type.Literal('intune.management_agent'),
        Type.Literal('intune.management_state'),
        Type.Literal('intune.partner_reported_threat_state'),
        Type.Literal('iru.cellular_technology'),
        Type.Literal('iru.device_family'),
        Type.Literal('iru.external_boot_level'),
        Type.Literal('iru.filevault_key_type'),
        Type.Literal('iru.firewall_logging_option'),
        Type.Literal('iru.lost_mode_status'),
        Type.Literal('iru.platform'),
        Type.Literal('iru.secure_boot_level'),
        Type.Literal('santa.configured_client_mode'),
        Type.Literal('santa.last_seen_client_mode'),
        Type.Literal('santa.os_type'),
        Type.Literal('sentinelone.apps_vulnerability_status'),
        Type.Literal('sentinelone.console_migration_status'),
        Type.Literal('sentinelone.detection_state'),
        Type.Literal('sentinelone.installer_type'),
        Type.Literal('sentinelone.location_type'),
        Type.Literal('sentinelone.machine_type'),
        Type.Literal('sentinelone.mitigation_mode'),
        Type.Literal('sentinelone.mitigation_mode_suspicious'),
        Type.Literal('sentinelone.network_status'),
        Type.Literal('sentinelone.operational_state'),
        Type.Literal('sentinelone.os_arch'),
        Type.Literal('sentinelone.os_type'),
        Type.Literal('sentinelone.proxy_method'),
        Type.Literal('sentinelone.ranger_status'),
        Type.Literal('sentinelone.remote_profiling_state'),
        Type.Literal('sentinelone.scan_status'),
        Type.Literal('sophos.cloud_provider'),
        Type.Literal('sophos.encryption_overall_status'),
        Type.Literal('sophos.health_overall'),
        Type.Literal('sophos.health_services_status'),
        Type.Literal('sophos.health_threats_status'),
        Type.Literal('sophos.isolation_status'),
        Type.Literal('sophos.lockdown_status'),
        Type.Literal('sophos.os_platform'),
        Type.Literal('sophos.type'),
      ],
      { description: 'enum_string field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([
      Type.Literal('is'),
      Type.Literal('is_not'),
      Type.Literal('contains'),
      Type.Literal('does_not_contain'),
      Type.Literal('starts_with'),
      Type.Literal('ends_with'),
    ]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.String({ maxLength: 1024 }),
  },
  { ref: 'enum_string scalar provider comparison', additionalProperties: false },
)

export type EnumStringScalarProviderComparison = Static<
  typeof EnumStringScalarProviderComparisonSchema
>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const FlowLogIngestRecordSchema = Type.Union(
  [
    Type.Any({
      description:
        'An open report may include paths known so far, but omits its end time and counters.',
    }),
    Type.Any({
      description: 'A close report includes outer paths, its end time, and all counters.',
    }),
  ],
  {
    ref: 'FlowLogIngestRecord',
    description:
      "One flow-log record reported by connlib. Attribution is supplied by the\nrequest's ingest token rather than by each record.\n",
  },
)

export type FlowLogIngestRecord = Static<typeof FlowLogIngestRecordSchema>

export const SiteSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'Site ID',
      examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    name: Type.String({ description: 'Site Name', examples: ['vpc-us-east'] }),
  },
  { ref: 'Site', description: 'Site' },
)

export type Site = Static<typeof SiteSchema>

export const SiteResponseSchema = Type.Object(
  { data: Type.Optional(SiteSchema) },
  { ref: 'SiteResponse', description: 'Response schema for single Site' },
)

export type SiteResponse = Static<typeof SiteResponseSchema>

export const ClientTokenListResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(ClientTokenSchema, {
        description: 'Client Token metadata',
        examples: [
          [
            {
              actor_id: '43a7f82f-831a-4a9d-8f17-c66c2bb6e205',
              expires_at: '2025-01-15T12:34:56.789Z',
              id: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
              inserted_at: '2025-01-15T12:34:56.789Z',
              updated_at: '2025-01-15T12:34:56.789Z',
            },
          ],
        ],
      }),
    ),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  { ref: 'ClientTokenListResponse', description: 'Response schema for multiple Client Tokens' },
)

export type ClientTokenListResponse = Static<typeof ClientTokenListResponseSchema>

export const IntunePostureProviderUpdateRequestSchema = Type.Object(
  {
    intune_posture_provider: Type.Object(
      {
        is_disabled: Type.Optional(
          Type.Boolean({
            description:
              'Whether the provider is disabled. A provider can be enabled only while it is verified.',
            examples: [false],
          }),
        ),
        name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description: "Name shown to admins, unique across the account's posture providers",
            examples: ['Microsoft Intune'],
          }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  {
    ref: 'IntunePostureProviderUpdateRequest',
    description:
      'PUT/PATCH body for updating an Intune posture provider. All fields are optional; omitted fields keep their current value.',
  },
)

export type IntunePostureProviderUpdateRequest = Static<
  typeof IntunePostureProviderUpdateRequestSchema
>

export const IruPostureProviderListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(IruPostureProviderSchema)),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  { ref: 'IruPostureProviderListResponse' },
)

export type IruPostureProviderListResponse = Static<typeof IruPostureProviderListResponseSchema>

export const EnumStringListProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.device_value'),
        Type.Literal('defender.exclusion_reason'),
        Type.Literal('defender.exposure_level'),
        Type.Literal('defender.health_status'),
        Type.Literal('defender.managed_by'),
        Type.Literal('defender.managed_by_status'),
        Type.Literal('defender.onboarding_status'),
        Type.Literal('defender.os_architecture'),
        Type.Literal('defender.os_platform'),
        Type.Literal('defender.risk_score'),
        Type.Literal('intune.attestation_status'),
        Type.Literal('intune.compliance_state'),
        Type.Literal('intune.device_enrollment_type'),
        Type.Literal('intune.device_registration_state'),
        Type.Literal('intune.exchange_access_state'),
        Type.Literal('intune.exchange_access_state_reason'),
        Type.Literal('intune.managed_device_owner_type'),
        Type.Literal('intune.management_agent'),
        Type.Literal('intune.management_state'),
        Type.Literal('intune.partner_reported_threat_state'),
        Type.Literal('iru.cellular_technology'),
        Type.Literal('iru.device_family'),
        Type.Literal('iru.external_boot_level'),
        Type.Literal('iru.filevault_key_type'),
        Type.Literal('iru.firewall_logging_option'),
        Type.Literal('iru.lost_mode_status'),
        Type.Literal('iru.platform'),
        Type.Literal('iru.secure_boot_level'),
        Type.Literal('santa.configured_client_mode'),
        Type.Literal('santa.last_seen_client_mode'),
        Type.Literal('santa.os_type'),
        Type.Literal('sentinelone.apps_vulnerability_status'),
        Type.Literal('sentinelone.console_migration_status'),
        Type.Literal('sentinelone.detection_state'),
        Type.Literal('sentinelone.installer_type'),
        Type.Literal('sentinelone.location_type'),
        Type.Literal('sentinelone.machine_type'),
        Type.Literal('sentinelone.mitigation_mode'),
        Type.Literal('sentinelone.mitigation_mode_suspicious'),
        Type.Literal('sentinelone.network_status'),
        Type.Literal('sentinelone.operational_state'),
        Type.Literal('sentinelone.os_arch'),
        Type.Literal('sentinelone.os_type'),
        Type.Literal('sentinelone.proxy_method'),
        Type.Literal('sentinelone.ranger_status'),
        Type.Literal('sentinelone.remote_profiling_state'),
        Type.Literal('sentinelone.scan_status'),
        Type.Literal('sophos.cloud_provider'),
        Type.Literal('sophos.encryption_overall_status'),
        Type.Literal('sophos.health_overall'),
        Type.Literal('sophos.health_services_status'),
        Type.Literal('sophos.health_threats_status'),
        Type.Literal('sophos.isolation_status'),
        Type.Literal('sophos.lockdown_status'),
        Type.Literal('sophos.os_platform'),
        Type.Literal('sophos.type'),
      ],
      { description: 'enum_string field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([Type.Literal('is_in'), Type.Literal('is_not_in')]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.Array(Type.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
  },
  { ref: 'enum_string list provider comparison', additionalProperties: false },
)

export type EnumStringListProviderComparison = Static<typeof EnumStringListProviderComparisonSchema>

export const IruPostureProviderUpdateRequestSchema = Type.Object(
  {
    iru_posture_provider: Type.Object(
      {
        is_disabled: Type.Optional(
          Type.Boolean({
            description:
              'Whether the provider is disabled. A provider can be enabled only while it is verified.',
            examples: [false],
          }),
        ),
        name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description: "Name shown to admins, unique across the account's posture providers",
            examples: ['Iru'],
          }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  {
    ref: 'IruPostureProviderUpdateRequest',
    description:
      'PUT/PATCH body for updating an Iru posture provider. All fields are optional; omitted fields keep their current value.',
  },
)

export type IruPostureProviderUpdateRequest = Static<typeof IruPostureProviderUpdateRequestSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const PolicySchema = Type.Object(
  {
    conditions: Type.Array(PolicyConditionSchema, {
      description: 'Conditions that must be satisfied for the Policy to grant access',
      examples: [
        [{ operator: 'is_in', property: 'remote_ip_location_region', values: ['US', 'CA'] }],
      ],
    }),
    description: Type.Union([
      Type.String({ description: 'Policy Description', examples: ['Policy to allow something'] }),
      Type.Null(),
    ]),
    device_trust: Type.Union([Type.Literal('none'), Type.Literal('organization')], {
      description: 'The certificate the Client must present on its current connection',
      examples: ['none'],
    }),
    flow_log_uploads_enabled: Type.Boolean({
      description: 'Whether flow logs are reported for connections authorized by this Policy',
      examples: [true],
    }),
    group_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'Group ID. Null if the Group was deleted during directory sync; it is relinked automatically if the Group reappears on a subsequent sync.',
        examples: ['88eae9ce-9179-48c6-8430-770e38dd4775'],
      }),
      Type.Null(),
    ]),
    id: Type.String({
      format: 'uuid',
      description: 'Policy ID',
      examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    is_disabled: Type.Boolean({
      description:
        'Whether the Policy is disabled. A disabled Policy grants no access but is otherwise retained.',
      examples: [false],
    }),
    postures: Type.Union([
      Type.Union([PolicyPostureNodeSchema, Type.Union([Type.Null(), Type.Null()])], {
        description:
          'The stored device posture expression, or null when none is required. The connecting device must satisfy this expression and every entry in conditions. Returned on create, update, show, and list, including after an account downgrade.',
        examples: [
          {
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
        ],
      }),
      Type.Null(),
    ]),
    require_attestation: Type.Boolean({
      description: 'Deprecated: use `device_trust`. True when `device_trust` is `organization`.',
      examples: [false],
      deprecated: true,
    }),
    resource_id: Type.String({
      format: 'uuid',
      description: 'Resource ID',
      examples: ['a9f60587-793c-46ae-8525-597f43ab2fb1'],
    }),
  },
  { ref: 'Policy', description: 'Policy' },
)

export type Policy = Static<typeof PolicySchema>

export const PolicyResponseSchema = Type.Object(
  { data: Type.Optional(PolicySchema) },
  { ref: 'PolicyResponse', description: 'Response schema for single Policy' },
)

export type PolicyResponse = Static<typeof PolicyResponseSchema>

export const DeletedClientTokensResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        deleted_count: Type.Integer({
          description: 'Number of tokens that were deleted',
          examples: [3],
        }),
      }),
    ),
  },
  { ref: 'DeletedClientTokensResponse', description: 'Response schema for deleted Client Tokens' },
)

export type DeletedClientTokensResponse = Static<typeof DeletedClientTokensResponseSchema>

export const GroupListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(GroupSchema, { description: 'Group details' })),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  { ref: 'GroupListResponse', description: 'Response schema for multiple Groups' },
)

export type GroupListResponse = Static<typeof GroupListResponseSchema>

export const IntunePostureProviderResponseSchema = Type.Object(
  { data: Type.Optional(IntunePostureProviderSchema) },
  { ref: 'IntunePostureProviderResponse' },
)

export type IntunePostureProviderResponse = Static<typeof IntunePostureProviderResponseSchema>

export const OktaAuthProviderListResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(OktaAuthProviderSchema, { description: 'Okta Auth Provider details' }),
    ),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  {
    ref: 'OktaAuthProviderListResponse',
    description: 'Response schema for multiple Okta Auth Providers',
  },
)

export type OktaAuthProviderListResponse = Static<typeof OktaAuthProviderListResponseSchema>

export const DeletedGatewayTokenResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        id: Type.String({
          format: 'uuid',
          description: 'Gateway Token ID',
          examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
        }),
      }),
    ),
  },
  {
    ref: 'DeletedGatewayTokenResponse',
    description: 'Response schema for a deleted Gateway Token',
  },
)

export type DeletedGatewayTokenResponse = Static<typeof DeletedGatewayTokenResponseSchema>

export const VersionNoValueDeviceComparisonSchema = Type.Object(
  {
    field: Type.Literal('firezone.last_seen_version', {
      description: 'version field; see PolicyPostureNode for platform applicability',
    }),
    op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
    value: Type.Optional(
      Type.Union([
        Type.Null({ description: 'Omit value or use null for this operator' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'version no_value device comparison', additionalProperties: false },
)

export type VersionNoValueDeviceComparison = Static<typeof VersionNoValueDeviceComparisonSchema>

export const EntraAuthProviderListResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(EntraAuthProviderSchema, { description: 'Entra Auth Provider details' }),
    ),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  {
    ref: 'EntraAuthProviderListResponse',
    description: 'Response schema for multiple Entra Auth Providers',
  },
)

export type EntraAuthProviderListResponse = Static<typeof EntraAuthProviderListResponseSchema>

export const MembershipSchema = Type.Object(
  {
    email: Type.Union([
      Type.String({ description: 'Actor Email', examples: ['john.doe@example.com'] }),
      Type.Null(),
    ]),
    id: Type.String({
      format: 'uuid',
      description: 'Actor ID',
      examples: ['7cb89288-1fb3-433e-a522-2d087e45988d'],
    }),
    name: Type.String({ description: 'Actor Name', examples: ['John Doe'] }),
    type: Type.Union(
      [
        Type.Literal('account_admin_user'),
        Type.Literal('account_user'),
        Type.Literal('api_client'),
        Type.Literal('service_account'),
      ],
      { description: 'Actor Type', examples: ['account_user'] },
    ),
  },
  { ref: 'Membership', description: 'Membership' },
)

export type Membership = Static<typeof MembershipSchema>

export const OIDCAuthProviderSchema = Type.Object(
  {
    account_id: Type.String({
      format: 'uuid',
      description: 'Account ID',
      examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'],
    }),
    client_id: Type.String({ description: 'Client ID', examples: ['my-client-id'] }),
    client_session_lifetime_secs: Type.Union([
      Type.Integer({
        description: 'Client session lifetime in seconds. Null when the account default applies.',
        examples: [604800],
      }),
      Type.Null(),
    ]),
    context: Type.Union(
      [
        Type.Literal('clients_and_portal'),
        Type.Literal('clients_only'),
        Type.Literal('portal_only'),
      ],
      { description: 'Context', examples: ['clients_and_portal'] },
    ),
    discovery_document_uri: Type.String({
      description: 'Discovery document URI',
      examples: ['https://idp.example.com/.well-known/openid-configuration'],
    }),
    email_verification_method: Type.Union(
      [Type.Literal('none'), Type.Literal('claim'), Type.Literal('proof')],
      { description: 'How sign-in verifies the email claim', examples: ['claim'] },
    ),
    id: Type.String({
      format: 'uuid',
      description: 'Provider ID',
      examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      examples: ['2025-01-01T00:00:00Z'],
    }),
    is_default: Type.Boolean({ description: 'Whether provider is default', examples: [false] }),
    is_disabled: Type.Boolean({ description: 'Whether provider is disabled', examples: [false] }),
    issuer: Type.String({ description: 'Issuer', examples: ['https://idp.example.com'] }),
    name: Type.String({ description: 'Provider name', examples: ['OIDC Provider'] }),
    portal_session_lifetime_secs: Type.Union([
      Type.Integer({
        description: 'Portal session lifetime in seconds. Null when the account default applies.',
        examples: [28800],
      }),
      Type.Null(),
    ]),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Update timestamp',
      examples: ['2025-01-15T10:30:00Z'],
    }),
  },
  { ref: 'OIDCAuthProvider', description: 'OIDC Auth Provider' },
)

export type OIDCAuthProvider = Static<typeof OIDCAuthProviderSchema>

export const DefenderDeviceSchema = Type.Object(
  {
    last_seen_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    machine_tags: Type.Union([Type.Array(Type.String()), Type.Null()]),
    managed_by: Type.Union([Type.String(), Type.Null()]),
    vm_resource_id: Type.Union([Type.String(), Type.Null()]),
    updated_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    os_platform: Type.Union([Type.String(), Type.Null()]),
    synced_at: Type.String({ format: 'date-time' }),
    last_ip_address: Type.Union([Type.String(), Type.Null()]),
    device_value: Type.Union([Type.String(), Type.Null()]),
    inserted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    os_architecture: Type.Union([Type.String(), Type.Null()]),
    rbac_group_name: Type.Union([Type.String(), Type.Null()]),
    exposure_level: Type.Union([Type.String(), Type.Null()]),
    defender_id: Type.String(),
    entra_joined: Type.Union([Type.Boolean(), Type.Null()]),
    exclusion_reason: Type.Union([Type.String(), Type.Null()]),
    vm_id: Type.Union([Type.String(), Type.Null()]),
    vm_cloud_provider: Type.Union([Type.String(), Type.Null()]),
    os_processor: Type.Union([Type.String(), Type.Null()]),
    account_id: Type.String({ format: 'uuid' }),
    entra_device_id: Type.Union([Type.String(), Type.Null()]),
    os_build: Type.Union([Type.Integer(), Type.Null()]),
    managed_by_status: Type.Union([Type.String(), Type.Null()]),
    is_excluded: Type.Union([Type.Boolean(), Type.Null()]),
    vm_subscription_id: Type.Union([Type.String(), Type.Null()]),
    last_external_ip_address: Type.Union([Type.String(), Type.Null()]),
    health_status: Type.Union([Type.String(), Type.Null()]),
    risk_score: Type.Union([Type.String(), Type.Null()]),
    is_potential_duplication: Type.Union([Type.Boolean(), Type.Null()]),
    agent_version: Type.Union([Type.String(), Type.Null()]),
    rbac_group_id: Type.Union([Type.Integer(), Type.Null()]),
    version: Type.Union([Type.String(), Type.Null()]),
    ip_addresses: Type.Union([Type.Array(Type.Object({})), Type.Null()]),
    onboarding_status: Type.Union([Type.String(), Type.Null()]),
    computer_dns_name: Type.Union([Type.String(), Type.Null()]),
    first_seen_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    posture_provider_id: Type.String({ format: 'uuid' }),
  },
  { ref: 'DefenderDevice', description: 'Device synced from Microsoft Defender for Endpoint' },
)

export type DefenderDevice = Static<typeof DefenderDeviceSchema>

export const DefenderDeviceListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(DefenderDeviceSchema)),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  { ref: 'DefenderDeviceListResponse' },
)

export type DefenderDeviceListResponse = Static<typeof DefenderDeviceListResponseSchema>

export const ExternalIdentityListResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(ExternalIdentitySchema, { description: 'External Identity details' }),
    ),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  {
    ref: 'ExternalIdentityListResponse',
    description: 'Response schema for multiple External Identities',
  },
)

export type ExternalIdentityListResponse = Static<typeof ExternalIdentityListResponseSchema>

export const ClientSchema = Type.Object(
  {
    actor_id: Type.String({
      format: 'uuid',
      description:
        'ID of the Actor who connected from this Client most recently. `00000000-0000-0000-0000-000000000000` when none of its Actors remain.',
      examples: ['6ecc106b-75c1-48a5-846c-14782180c1ff'],
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Client creation timestamp',
      examples: ['2025-01-01T00:00:00Z'],
    }),
    device_serial: Type.Union([
      Type.String({
        description: 'Device manufacturer serial number (unavailable for mobile devices)',
        examples: ['GCCFX0DBQ6L5'],
      }),
      Type.Null(),
    ]),
    device_uuid: Type.Union([
      Type.String({
        description: 'Device manufacturer UUID (unavailable for mobile devices)',
        examples: ['7A461FF9-0BE2-64A9-A418-539D9A21827B'],
      }),
      Type.Null(),
    ]),
    firebase_installation_id: Type.Union([
      Type.String({ description: 'Firebase installation ID (Android only)' }),
      Type.Null(),
    ]),
    firezone_id: Type.Union([
      Type.String({
        description:
          "Identifier the Client reports for itself. Null for a Client whose identity comes from an MDM-issued certificate, since a self-reported value could otherwise be used to claim another Client's record.",
        examples: ['b5bb9d8014a0f9b1d61e21e796d78dccdf1352f23cd32812f4850b878ae4944c'],
      }),
      Type.Null(),
    ]),
    hostname: Type.Union([
      Type.String({ description: 'Client hostname', examples: ['johns-macbook.example.com'] }),
      Type.Null(),
    ]),
    id: Type.String({
      format: 'uuid',
      description: 'Client ID',
      examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    identifier_for_vendor: Type.Union([
      Type.String({ description: 'App installation ID (iOS only)' }),
      Type.Null(),
    ]),
    ipv4: Type.String({ description: 'Tunnel IPv4 Address of Client', examples: ['100.64.0.1'] }),
    ipv6: Type.String({
      description: 'Tunnel IPv6 Address of Client',
      examples: ['fd00:2021:1111::1'],
    }),
    last_attested_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'When the device last proved possession of an MDM-provisioned client certificate',
        examples: ['2025-01-01T00:00:00Z'],
        readOnly: true,
      }),
      Type.Null(),
    ]),
    last_attested_cert_fingerprint: Type.Union([
      Type.String({
        description: 'SHA-256 fingerprint of the client certificate used for device verification',
        examples: ['9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08'],
        readOnly: true,
      }),
      Type.Null(),
    ]),
    last_attested_cert_serial: Type.Union([
      Type.String({
        description: 'Serial number of the client certificate used for device verification',
        examples: ['4A:2F:00:8C:11:03:9E:5B'],
        readOnly: true,
      }),
      Type.Null(),
    ]),
    last_attested_device_serial: Type.Union([
      Type.String({
        description: 'Device serial number attested by an MDM-provisioned client certificate',
        examples: ['GCCFX0DBQ6L5'],
        readOnly: true,
      }),
      Type.Null(),
    ]),
    last_attested_device_uuid: Type.Union([
      Type.String({
        description: 'Device UUID attested by an MDM-provisioned client certificate',
        examples: ['7A461FF9-0BE2-64A9-A418-539D9A21827B'],
        readOnly: true,
      }),
      Type.Null(),
    ]),
    last_attested_mdm_device_id: Type.Union([
      Type.String({
        description: 'MDM device ID attested by an MDM-provisioned client certificate',
        examples: ['5f2e7b7a-9d54-4bd2-9d4f-8f6c2a01f9d3'],
        readOnly: true,
      }),
      Type.Null(),
    ]),
    last_seen_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'When the latest connection started. It is not updated while the Client stays connected, so check `online` too. Every Client has connected at least once, when it was created. Null when the Client has not connected since this field started to be recorded in February 2026.',
        examples: ['2025-01-01T00:00:00Z'],
      }),
      Type.Null(),
    ]),
    last_seen_remote_ip: Type.Union([
      Type.String({ description: 'Remote IP from the latest session', examples: ['203.0.113.10'] }),
      Type.Null(),
    ]),
    last_seen_remote_ip_location_city: Type.Union([
      Type.String({
        description: 'Remote IP city from the latest session',
        examples: ['New York'],
      }),
      Type.Null(),
    ]),
    last_seen_remote_ip_location_lat: Type.Union([
      Type.Number({
        description: 'Remote IP latitude from the latest session',
        examples: [40.7128],
      }),
      Type.Null(),
    ]),
    last_seen_remote_ip_location_lon: Type.Union([
      Type.Number({
        description: 'Remote IP longitude from the latest session',
        examples: [-74.006],
      }),
      Type.Null(),
    ]),
    last_seen_remote_ip_location_region: Type.Union([
      Type.String({ description: 'Remote IP region from the latest session', examples: ['US'] }),
      Type.Null(),
    ]),
    last_seen_user_agent: Type.Union([
      Type.String({
        description: 'User agent from the latest session',
        examples: ['macOS/14.0 apple-client/1.5.0'],
      }),
      Type.Null(),
    ]),
    last_seen_version: Type.Union([
      Type.String({ description: 'Client version from the latest session', examples: ['1.5.0'] }),
      Type.Null(),
    ]),
    name: Type.String({ description: 'Client Name', examples: ["John's Macbook Air"] }),
    online: Type.Boolean({ description: 'Online status of Client', examples: [true] }),
    public_key: Type.Union([
      Type.String({
        description: 'WireGuard public key from the latest session',
        examples: ['WdKAyoA45xJllRUYnFhI5+Y4EjSTs50MzYYHfrIhVAc='],
      }),
      Type.Null(),
    ]),
    slug: Type.Union([
      Type.String({
        description:
          'DNS label the Client is reached at under `firezone.network`, unique within the Account. Null until the Client connects once.',
        examples: ['johns-macbook-air'],
      }),
      Type.Null(),
    ]),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Client update timestamp',
      examples: ['2025-01-01T00:00:00Z'],
    }),
    verified_at: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'Client verification timestamp',
        examples: ['2025-01-01T00:00:00Z'],
      }),
      Type.Null(),
    ]),
  },
  { ref: 'Client', description: 'Client' },
)

export type Client = Static<typeof ClientSchema>

export const ClientsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ClientSchema, { description: 'Clients details' })),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  { ref: 'ClientsResponse', description: 'Response schema for multiple Clients' },
)

export type ClientsResponse = Static<typeof ClientsResponseSchema>

export const GoogleDirectoryListResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(GoogleDirectorySchema, { description: 'Google Directory details' }),
    ),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  {
    ref: 'GoogleDirectoryListResponse',
    description: 'Response schema for multiple Google Directories',
  },
)

export type GoogleDirectoryListResponse = Static<typeof GoogleDirectoryListResponseSchema>

export const GatewaysResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(GatewaySchema, { description: 'Gateways details' })),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  { ref: 'GatewaysResponse', description: 'Response schema for multiple Gateways' },
)

export type GatewaysResponse = Static<typeof GatewaysResponseSchema>

export const PolicyCreateRequestSchema = Type.Object(
  { policy: PolicyCreateParamsSchema },
  { ref: 'PolicyCreateRequest', description: 'POST body for creating a Policy' },
)

export type PolicyCreateRequest = Static<typeof PolicyCreateRequestSchema>

export const ResourceSchema = Type.Object(
  {
    address: Type.Union([
      Type.String({
        description: 'Resource address. Null for `device_pool` Resources.',
        examples: ['10.0.0.10'],
      }),
      Type.Null(),
    ]),
    address_description: Type.Union([
      Type.String({
        description: 'Resource address description',
        examples: ['Production Database'],
      }),
      Type.Null(),
    ]),
    device_membership_criteria: Type.Optional(DeviceMembershipCriteriaSchema),
    filters: Type.Array(ResourceFilterSchema, {
      description: 'Traffic filters restricting the protocols and ports the Resource exposes',
      examples: [[{ ports: ['5432'], protocol: 'tcp' }]],
    }),
    id: Type.String({
      format: 'uuid',
      description: 'Resource ID',
      examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    ip_stack: Type.Optional(
      Type.Union([Type.Literal('ipv4_only'), Type.Literal('ipv6_only'), Type.Literal('dual')], {
        description: 'IP stack type. Only supported for DNS resources.',
      }),
    ),
    name: Type.String({ description: 'Resource name', examples: ['Prod DB'] }),
    site_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Site to connect the Resource to. Required for all types except device pools.',
        examples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'],
      }),
    ),
    type: Type.Union(
      [
        Type.Literal('cidr'),
        Type.Literal('ip'),
        Type.Literal('dns'),
        Type.Literal('internet'),
        Type.Literal('device_pool'),
      ],
      {
        description:
          'Resource type. A `device_pool` has no `address` and no `site_id`; who it holds is `device_membership_criteria`.',
        examples: ['ip'],
      },
    ),
  },
  { ref: 'Resource', description: 'Resource' },
)

export type Resource = Static<typeof ResourceSchema>

export const ResourceResponseSchema = Type.Object(
  { data: Type.Optional(ResourceSchema) },
  { ref: 'ResourceResponse', description: 'Response schema for single Resource' },
)

export type ResourceResponse = Static<typeof ResourceResponseSchema>

export const VersionNoValueProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.agent_version'),
        Type.Literal('intune.attestation_boot_app_security_version'),
        Type.Literal('intune.attestation_boot_manager_security_version'),
        Type.Literal('intune.attestation_boot_manager_version'),
        Type.Literal('intune.attestation_code_integrity_check_version'),
        Type.Literal('intune.attestation_content_version'),
        Type.Literal('intune.attestation_tpm_version'),
        Type.Literal('intune.os_version'),
        Type.Literal('iru.agent_version'),
        Type.Literal('iru.display_os_version'),
        Type.Literal('iru.firewall_version'),
        Type.Literal('iru.gatekeeper_opaque_version'),
        Type.Literal('iru.gatekeeper_version'),
        Type.Literal('iru.malware_removal_tool_version'),
        Type.Literal('iru.os_version'),
        Type.Literal('iru.supplemental_os_version_extra'),
        Type.Literal('iru.xprotect_version'),
        Type.Literal('santa.os_version'),
        Type.Literal('santa.santa_version'),
        Type.Literal('santa.santanetd_version'),
        Type.Literal('sentinelone.agent_version'),
        Type.Literal('sentinelone.os_revision'),
        Type.Literal('sentinelone.ranger_version'),
      ],
      { description: 'version field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.Optional(
      Type.Union([
        Type.Null({ description: 'Omit value or use null for this operator' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'version no_value provider comparison', additionalProperties: false },
)

export type VersionNoValueProviderComparison = Static<typeof VersionNoValueProviderComparisonSchema>

export const ExternalIdentityResponseSchema = Type.Object(
  { data: Type.Optional(ExternalIdentitySchema) },
  { ref: 'ExternalIdentityResponse', description: 'Response schema for single External Identity' },
)

export type ExternalIdentityResponse = Static<typeof ExternalIdentityResponseSchema>

export const SantaDeviceResponseSchema = Type.Object(
  { data: Type.Optional(SantaDeviceSchema) },
  { ref: 'SantaDeviceResponse' },
)

export type SantaDeviceResponse = Static<typeof SantaDeviceResponseSchema>

export const SentinelOnePostureProviderUpdateRequestSchema = Type.Object(
  {
    sentinelone_posture_provider: Type.Object(
      {
        is_disabled: Type.Optional(
          Type.Boolean({
            description:
              'Whether the provider is disabled. A provider can be enabled only while it is verified.',
            examples: [false],
          }),
        ),
        name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description: "Name shown to admins, unique across the account's posture providers",
            examples: ['SentinelOne'],
          }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  {
    ref: 'SentinelOnePostureProviderUpdateRequest',
    description:
      'PUT/PATCH body for updating a SentinelOne posture provider. All fields are optional; omitted fields keep their current value.',
  },
)

export type SentinelOnePostureProviderUpdateRequest = Static<
  typeof SentinelOnePostureProviderUpdateRequestSchema
>

export const OktaDirectoryListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(OktaDirectorySchema, { description: 'Okta Directory details' })),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  {
    ref: 'OktaDirectoryListResponse',
    description: 'Response schema for multiple Okta Directories',
  },
)

export type OktaDirectoryListResponse = Static<typeof OktaDirectoryListResponseSchema>

export const SophosDeviceSchema = Type.Object(
  {
    mac_addresses: Type.Union([Type.Array(Type.String()), Type.Null()]),
    os_name: Type.Union([Type.String(), Type.Null()]),
    last_seen_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    tamper_protection_supported: Type.Union([Type.Boolean(), Type.Null()]),
    last_agent_update_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    os_minor_version: Type.Union([Type.Integer(), Type.Null()]),
    associated_person_via_login: Type.Union([Type.String(), Type.Null()]),
    updated_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    os_platform: Type.Union([Type.String(), Type.Null()]),
    synced_at: Type.String({ format: 'date-time' }),
    inserted_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ipv6_addresses: Type.Union([Type.Array(Type.String()), Type.Null()]),
    sophos_tenant_id: Type.Union([Type.String(), Type.Null()]),
    group_id: Type.Union([Type.String(), Type.Null()]),
    group_name: Type.Union([Type.String(), Type.Null()]),
    tags: Type.Union([Type.Array(Type.Object({})), Type.Null()]),
    serial_number: Type.Union([Type.String(), Type.Null()]),
    isolation_admin_isolated: Type.Union([Type.Boolean(), Type.Null()]),
    group_hierarchy: Type.Union([Type.Array(Type.Object({})), Type.Null()]),
    health_threats_status: Type.Union([Type.String(), Type.Null()]),
    account_id: Type.String({ format: 'uuid' }),
    encryption_volumes: Type.Union([Type.Array(Type.Object({})), Type.Null()]),
    type: Type.Union([Type.String(), Type.Null()]),
    cloud_instance_id: Type.Union([Type.String(), Type.Null()]),
    associated_person_id: Type.Union([Type.String(), Type.Null()]),
    last_os_update_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    encryption_overall_status: Type.Union([Type.String(), Type.Null()]),
    associated_person_name: Type.Union([Type.String(), Type.Null()]),
    health_overall: Type.Union([Type.String(), Type.Null()]),
    assigned_products: Type.Union([Type.Array(Type.Object({})), Type.Null()]),
    cloud_provider: Type.Union([Type.String(), Type.Null()]),
    packages: Type.Union([Type.Any(), Type.Null()]),
    os_build: Type.Union([Type.Integer(), Type.Null()]),
    os_is_server: Type.Union([Type.Boolean(), Type.Null()]),
    health_services_status: Type.Union([Type.String(), Type.Null()]),
    isolation_status: Type.Union([Type.String(), Type.Null()]),
    device_software: Type.Union([Type.Any(), Type.Null()]),
    cloned: Type.Union([Type.Boolean(), Type.Null()]),
    lockdown_status: Type.Union([Type.String(), Type.Null()]),
    ipv4_addresses: Type.Union([Type.Array(Type.String()), Type.Null()]),
    health_service_details: Type.Union([Type.Array(Type.Object({})), Type.Null()]),
    tamper_protection_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    online: Type.Union([Type.Boolean(), Type.Null()]),
    sophos_id: Type.String(),
    isolation_self_isolated: Type.Union([Type.Boolean(), Type.Null()]),
    os_major_version: Type.Union([Type.Integer(), Type.Null()]),
    posture_provider_id: Type.String({ format: 'uuid' }),
    hostname: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'SophosDevice', description: 'Endpoint synced from Sophos Central' },
)

export type SophosDevice = Static<typeof SophosDeviceSchema>

export const DefenderPostureProviderResponseSchema = Type.Object(
  { data: Type.Optional(DefenderPostureProviderSchema) },
  { ref: 'DefenderPostureProviderResponse' },
)

export type DefenderPostureProviderResponse = Static<typeof DefenderPostureProviderResponseSchema>

export const SentinelOnePostureProviderSchema = Type.Object(
  {
    account_id: Type.String({ format: 'uuid' }),
    disabled_reason: Type.Union([Type.String(), Type.Null()]),
    error_message: Type.Union([Type.String(), Type.Null()]),
    errored_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    id: Type.String({ format: 'uuid' }),
    inserted_at: Type.String({ format: 'date-time' }),
    is_disabled: Type.Boolean(),
    is_verified: Type.Boolean(),
    management_url: Type.String({ format: 'uri' }),
    name: Type.String(),
    synced_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    type: Type.Literal('sentinelone'),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'SentinelOnePostureProvider', description: 'SentinelOne posture provider' },
)

export type SentinelOnePostureProvider = Static<typeof SentinelOnePostureProviderSchema>

export const SentinelOnePostureProviderResponseSchema = Type.Object(
  { data: Type.Optional(SentinelOnePostureProviderSchema) },
  { ref: 'SentinelOnePostureProviderResponse' },
)

export type SentinelOnePostureProviderResponse = Static<
  typeof SentinelOnePostureProviderResponseSchema
>

export const OktaAuthProviderResponseSchema = Type.Object(
  { data: Type.Optional(OktaAuthProviderSchema) },
  { ref: 'OktaAuthProviderResponse', description: 'Response schema for single Okta Auth Provider' },
)

export type OktaAuthProviderResponse = Static<typeof OktaAuthProviderResponseSchema>

export const SophosPostureProviderResponseSchema = Type.Object(
  { data: Type.Optional(SophosPostureProviderSchema) },
  { ref: 'SophosPostureProviderResponse' },
)

export type SophosPostureProviderResponse = Static<typeof SophosPostureProviderResponseSchema>

export const StringArrayNoValueProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.machine_tags'),
        Type.Literal('iru.tags'),
        Type.Literal('santa.primary_user_groups'),
        Type.Literal('santa.tags'),
        Type.Literal('sentinelone.active_protection'),
        Type.Literal('sentinelone.ad_computer_member_of'),
        Type.Literal('sentinelone.ad_last_user_member_of'),
        Type.Literal('sentinelone.missing_permissions'),
        Type.Literal('sentinelone.user_actions_needed'),
        Type.Literal('sophos.ipv4_addresses'),
        Type.Literal('sophos.ipv6_addresses'),
        Type.Literal('sophos.mac_addresses'),
      ],
      { description: 'string_array field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([
      Type.Literal('is_empty'),
      Type.Literal('is_not_empty'),
      Type.Literal('exists'),
      Type.Literal('does_not_exist'),
    ]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.Optional(
      Type.Union([
        Type.Null({ description: 'Omit value or use null for this operator' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'string_array no_value provider comparison', additionalProperties: false },
)

export type StringArrayNoValueProviderComparison = Static<
  typeof StringArrayNoValueProviderComparisonSchema
>

export const IruPostureProviderResponseSchema = Type.Object(
  { data: Type.Optional(IruPostureProviderSchema) },
  { ref: 'IruPostureProviderResponse' },
)

export type IruPostureProviderResponse = Static<typeof IruPostureProviderResponseSchema>

export const GatewayProvisionResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Intersect([
        GatewaySchema,
        Type.Object({
          token: Type.Optional(
            Type.String({
              description: 'One-time Gateway token secret. Omitted when `issue_token` is false.',
            }),
          ),
        }),
      ]),
    ),
  },
  {
    ref: 'GatewayProvisionResponse',
    description:
      'Response schema for a newly provisioned Gateway. Includes the one-time token secret - it is not shown again - unless the request set `issue_token` to false.\n',
  },
)

export type GatewayProvisionResponse = Static<typeof GatewayProvisionResponseSchema>

export const StringScalarProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.computer_dns_name'),
        Type.Literal('defender.defender_id'),
        Type.Literal('defender.entra_device_id'),
        Type.Literal('defender.os_processor'),
        Type.Literal('defender.rbac_group_name'),
        Type.Literal('defender.version'),
        Type.Literal('defender.vm_cloud_provider'),
        Type.Literal('defender.vm_id'),
        Type.Literal('defender.vm_resource_id'),
        Type.Literal('defender.vm_subscription_id'),
        Type.Literal('intune.attestation_boot_revision_list_info'),
        Type.Literal('intune.attestation_code_integrity_policy'),
        Type.Literal('intune.attestation_health_status_mismatch_info'),
        Type.Literal('intune.attestation_identity_key'),
        Type.Literal('intune.attestation_operating_system_rev_list_info'),
        Type.Literal('intune.attestation_pcr0'),
        Type.Literal('intune.attestation_pcr_hash_algorithm'),
        Type.Literal('intune.attestation_secure_boot_config_policy_fingerprint'),
        Type.Literal('intune.device_category_display_name'),
        Type.Literal('intune.device_name'),
        Type.Literal('intune.eas_device_id'),
        Type.Literal('intune.email_address'),
        Type.Literal('intune.enrollment_profile_name'),
        Type.Literal('intune.entra_device_id'),
        Type.Literal('intune.ethernet_mac_address'),
        Type.Literal('intune.iccid'),
        Type.Literal('intune.imei'),
        Type.Literal('intune.intune_id'),
        Type.Literal('intune.managed_device_name'),
        Type.Literal('intune.manufacturer'),
        Type.Literal('intune.meid'),
        Type.Literal('intune.model'),
        Type.Literal('intune.notes'),
        Type.Literal('intune.operating_system'),
        Type.Literal('intune.phone_number'),
        Type.Literal('intune.serial_number'),
        Type.Literal('intune.subscriber_carrier'),
        Type.Literal('intune.udid'),
        Type.Literal('intune.user_display_name'),
        Type.Literal('intune.user_id'),
        Type.Literal('intune.user_principal_name'),
        Type.Literal('intune.wifi_mac_address'),
        Type.Literal('iru.asset_tag'),
        Type.Literal('iru.blueprint_id'),
        Type.Literal('iru.blueprint_name'),
        Type.Literal('iru.device_name'),
        Type.Literal('iru.host_name'),
        Type.Literal('iru.iru_id'),
        Type.Literal('iru.local_hostname'),
        Type.Literal('iru.model'),
        Type.Literal('iru.model_identifier'),
        Type.Literal('iru.model_name'),
        Type.Literal('iru.os_build'),
        Type.Literal('iru.os_name'),
        Type.Literal('iru.serial_number'),
        Type.Literal('iru.supplemental_build_version'),
        Type.Literal('iru.user_email'),
        Type.Literal('iru.user_id'),
        Type.Literal('iru.user_name'),
        Type.Literal('santa.hostname'),
        Type.Literal('santa.machine_model'),
        Type.Literal('santa.os_build'),
        Type.Literal('santa.primary_user'),
        Type.Literal('santa.santa_id'),
        Type.Literal('santa.serial_number'),
        Type.Literal('santa.temporary_admin_mode_user'),
        Type.Literal('sentinelone.account_name'),
        Type.Literal('sentinelone.ad_computer_distinguished_name'),
        Type.Literal('sentinelone.ad_last_user_distinguished_name'),
        Type.Literal('sentinelone.ad_mail'),
        Type.Literal('sentinelone.ad_user_principal_name'),
        Type.Literal('sentinelone.computer_name'),
        Type.Literal('sentinelone.cpu_id'),
        Type.Literal('sentinelone.domain'),
        Type.Literal('sentinelone.external_id'),
        Type.Literal('sentinelone.group_id'),
        Type.Literal('sentinelone.group_ip'),
        Type.Literal('sentinelone.group_name'),
        Type.Literal('sentinelone.last_logged_in_user_name'),
        Type.Literal('sentinelone.machine_sid'),
        Type.Literal('sentinelone.model_name'),
        Type.Literal('sentinelone.os_name'),
        Type.Literal('sentinelone.os_username'),
        Type.Literal('sentinelone.sentinelone_account_id'),
        Type.Literal('sentinelone.sentinelone_id'),
        Type.Literal('sentinelone.serial_number'),
        Type.Literal('sentinelone.site_id'),
        Type.Literal('sentinelone.site_name'),
        Type.Literal('sentinelone.storage_name'),
        Type.Literal('sentinelone.storage_type'),
        Type.Literal('sentinelone.uuid'),
        Type.Literal('sophos.associated_person_id'),
        Type.Literal('sophos.associated_person_name'),
        Type.Literal('sophos.associated_person_via_login'),
        Type.Literal('sophos.cloud_instance_id'),
        Type.Literal('sophos.group_id'),
        Type.Literal('sophos.group_name'),
        Type.Literal('sophos.hostname'),
        Type.Literal('sophos.os_name'),
        Type.Literal('sophos.serial_number'),
        Type.Literal('sophos.sophos_id'),
      ],
      { description: 'string field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([
      Type.Literal('is'),
      Type.Literal('is_not'),
      Type.Literal('contains'),
      Type.Literal('does_not_contain'),
      Type.Literal('starts_with'),
      Type.Literal('ends_with'),
    ]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.String({ maxLength: 1024 }),
  },
  { ref: 'string scalar provider comparison', additionalProperties: false },
)

export type StringScalarProviderComparison = Static<typeof StringScalarProviderComparisonSchema>

export const X509AuthProviderSchema = Type.Object(
  {
    account_id: Type.String({
      format: 'uuid',
      description: 'Account ID',
      examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'],
    }),
    context: Type.Literal('clients_only', { description: 'Context', examples: ['clients_only'] }),
    id: Type.String({
      format: 'uuid',
      description: 'Provider ID',
      examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      examples: ['2025-01-01T00:00:00Z'],
    }),
    is_disabled: Type.Boolean({ description: 'Whether provider is disabled', examples: [true] }),
    name: Type.String({ description: 'Provider name', examples: ['X.509'] }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Update timestamp',
      examples: ['2025-01-15T10:30:00Z'],
    }),
  },
  { ref: 'X509AuthProvider', description: 'X.509 Auth Provider' },
)

export type X509AuthProvider = Static<typeof X509AuthProviderSchema>

export const ActorsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ActorSchema, { description: 'Actors details' })),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  { ref: 'ActorsResponse', description: 'Response schema for multiple Actors' },
)

export type ActorsResponse = Static<typeof ActorsResponseSchema>

export const GoogleAuthProviderResponseSchema = Type.Object(
  { data: Type.Optional(GoogleAuthProviderSchema) },
  {
    ref: 'GoogleAuthProviderResponse',
    description: 'Response schema for single Google Auth Provider',
  },
)

export type GoogleAuthProviderResponse = Static<typeof GoogleAuthProviderResponseSchema>

export const ActorUpdateRequestSchema = Type.Object(
  {
    actor: Type.Object({
      allow_email_otp_sign_in: Type.Optional(
        Type.Boolean({ description: 'Allow Email OTP Sign In', examples: [false], default: false }),
      ),
      email: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Actor Email. Optional for service accounts.',
            examples: ['joe.user@example.com'],
          }),
          Type.Null(),
        ]),
      ),
      is_disabled: Type.Optional(
        Type.Boolean({
          description:
            "Whether the Actor is disabled. Setting this to `true` immediately revokes the Actor's active Client tokens and portal sessions. An Actor cannot disable itself.",
          examples: [false],
          default: false,
        }),
      ),
      name: Type.Optional(Type.String({ description: 'Actor Name', examples: ['Joe User'] })),
      type: Type.Optional(
        Type.Union([Type.Literal('account_user'), Type.Literal('service_account')], {
          description: 'Actor Type. Users can only be promoted to admin in the portal.',
          examples: ['account_user'],
        }),
      ),
    }),
  },
  {
    ref: 'ActorUpdateRequest',
    description:
      'PATCH/PUT body for updating an Actor. All fields are optional; omitted fields keep their current value.',
  },
)

export type ActorUpdateRequest = Static<typeof ActorUpdateRequestSchema>

export const FloatScalarProviderComparisonSchema = Type.Object(
  {
    field: Type.Literal('iru.device_capacity_gb', {
      description: 'float field; see PolicyPostureNode for platform applicability',
    }),
    op: Type.Union([
      Type.Literal('eq'),
      Type.Literal('ne'),
      Type.Literal('gt'),
      Type.Literal('gte'),
      Type.Literal('lt'),
      Type.Literal('lte'),
    ]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.Number(),
  },
  { ref: 'float scalar provider comparison', additionalProperties: false },
)

export type FloatScalarProviderComparison = Static<typeof FloatScalarProviderComparisonSchema>

export const StringScalarDeviceComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('firezone.device_serial'),
        Type.Literal('firezone.device_uuid'),
        Type.Literal('firezone.hostname'),
        Type.Literal('firezone.identifier_for_vendor'),
        Type.Literal('firezone.last_attested_cert_fingerprint'),
        Type.Literal('firezone.last_attested_cert_serial'),
        Type.Literal('firezone.last_attested_device_serial'),
        Type.Literal('firezone.last_attested_device_uuid'),
        Type.Literal('firezone.last_attested_mdm_device_id'),
        Type.Literal('firezone.last_seen_remote_ip_location_city'),
        Type.Literal('firezone.last_seen_user_agent'),
        Type.Literal('firezone.name'),
      ],
      { description: 'string field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([
      Type.Literal('is'),
      Type.Literal('is_not'),
      Type.Literal('contains'),
      Type.Literal('does_not_contain'),
      Type.Literal('starts_with'),
      Type.Literal('ends_with'),
    ]),
    value: Type.String({ maxLength: 1024 }),
  },
  { ref: 'string scalar device comparison', additionalProperties: false },
)

export type StringScalarDeviceComparison = Static<typeof StringScalarDeviceComparisonSchema>

export const MembershipResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object(
        {
          actor_ids: Type.Optional(
            Type.Array(Type.String({ format: 'uuid', description: 'Actor ID' }), {
              description: 'Actor IDs',
              examples: [
                ['4ddfa557-7dfc-484f-894c-2024ec3fe9f7', '89d22f71-939d-442d-b148-897b730adfb4'],
              ],
            }),
          ),
        },
        { description: 'Memberships' },
      ),
    ),
  },
  { ref: 'MembershipResponse', description: 'Response schema for Membership Updates' },
)

export type MembershipResponse = Static<typeof MembershipResponseSchema>

export const IpNoValueProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.last_external_ip_address'),
        Type.Literal('defender.last_ip_address'),
        Type.Literal('santa.last_preflight_ip'),
        Type.Literal('sentinelone.external_ip'),
        Type.Literal('sentinelone.last_ip_to_management'),
      ],
      { description: 'ip field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.Optional(
      Type.Union([
        Type.Null({ description: 'Omit value or use null for this operator' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ip no_value provider comparison', additionalProperties: false },
)

export type IpNoValueProviderComparison = Static<typeof IpNoValueProviderComparisonSchema>

export const DatetimeNoValueProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.first_seen_at'),
        Type.Literal('defender.last_seen_at'),
        Type.Literal('intune.android_security_patch_level'),
        Type.Literal('intune.attestation_issued_at'),
        Type.Literal('intune.compliance_grace_period_expiration_at'),
        Type.Literal('intune.eas_activated_at'),
        Type.Literal('intune.enrolled_at'),
        Type.Literal('intune.exchange_last_successful_sync_at'),
        Type.Literal('intune.last_sync_at'),
        Type.Literal('intune.management_certificate_expires_at'),
        Type.Literal('iru.activation_lock_collected_at'),
        Type.Literal('iru.filevault_collected_at'),
        Type.Literal('iru.filevault_key_rotation_scheduled_at'),
        Type.Literal('iru.firewall_collected_at'),
        Type.Literal('iru.first_enrolled_at'),
        Type.Literal('iru.gatekeeper_collected_at'),
        Type.Literal('iru.inventory_collected_at'),
        Type.Literal('iru.last_check_in_at'),
        Type.Literal('iru.last_enrolled_at'),
        Type.Literal('iru.startup_settings_collected_at'),
        Type.Literal('santa.first_seen_at'),
        Type.Literal('santa.last_preflight_at'),
        Type.Literal('santa.last_sync_at'),
        Type.Literal('santa.rule_sync_at'),
        Type.Literal('santa.temporary_admin_mode_ends_at'),
        Type.Literal('santa.temporary_monitor_mode_ends_at'),
        Type.Literal('sentinelone.first_full_mode_at'),
        Type.Literal('sentinelone.full_disk_scan_updated_at'),
        Type.Literal('sentinelone.last_active_at'),
        Type.Literal('sentinelone.last_successful_scan_at'),
        Type.Literal('sentinelone.operational_state_expires_at'),
        Type.Literal('sentinelone.os_start_time'),
        Type.Literal('sentinelone.registered_at'),
        Type.Literal('sentinelone.remote_profiling_state_expires_at'),
        Type.Literal('sentinelone.scan_aborted_at'),
        Type.Literal('sentinelone.scan_finished_at'),
        Type.Literal('sentinelone.scan_started_at'),
        Type.Literal('sophos.last_agent_update_at'),
        Type.Literal('sophos.last_os_update_at'),
        Type.Literal('sophos.last_seen_at'),
      ],
      { description: 'datetime field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.Optional(
      Type.Union([
        Type.Null({ description: 'Omit value or use null for this operator' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'datetime no_value provider comparison', additionalProperties: false },
)

export type DatetimeNoValueProviderComparison = Static<
  typeof DatetimeNoValueProviderComparisonSchema
>

export const MembershipListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(MembershipSchema, { description: 'Membership details' })),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  { ref: 'MembershipListResponse', description: 'Response schema for Memberships' },
)

export type MembershipListResponse = Static<typeof MembershipListResponseSchema>

export const DeletedGatewayTokensResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        deleted_count: Type.Integer({
          description: 'Number of tokens that were deleted',
          examples: [5],
        }),
      }),
    ),
  },
  {
    ref: 'DeletedGatewayTokensResponse',
    description: 'Response schema for deleted Gateway Tokens',
  },
)

export type DeletedGatewayTokensResponse = Static<typeof DeletedGatewayTokensResponseSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const PolicyUpdateParamsSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Array(PolicyConditionSchema, {
        description: 'Conditions that must be satisfied for the Policy to grant access',
        examples: [[{ operator: 'is_in_cidr', property: 'remote_ip', values: ['10.0.0.0/8'] }]],
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Policy Description', examples: ['Updated description'] }),
        Type.Null(),
      ]),
    ),
    device_trust: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('organization')], {
        description:
          "The certificate the Client must present on its current connection. `none` asks for none. `organization` asks for one that chains to one of the account's trust anchors, and returns 422 when the account has no trust anchors.",
      }),
    ),
    flow_log_uploads_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether flow logs are reported for connections authorized by this Policy. Always false for Internet Resource policies.',
      }),
    ),
    group_id: Type.Optional(Type.String({ format: 'uuid', description: 'Group ID' })),
    is_disabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the Policy is disabled. A disabled Policy grants no access but is otherwise retained.',
        examples: [false],
        default: false,
      }),
    ),
    postures: Type.Optional(
      Type.Union([
        Type.Union([PolicyPostureNodeSchema, Type.Union([Type.Null(), Type.Null()])], {
          description:
            "Replaces the entire device posture expression; it is not merged. Omit to preserve existing postures, or set to null to remove them. A non-null expression requires the account's device_posture entitlement (Enterprise); otherwise returns HTTP 403. Clearing postures remains allowed after downgrade. Conditions and postures must both hold. Changing postures revokes this policy's active authorizations and interrupts affected connections until they are reauthorized. See PolicyPostureNode for fields, operators, platform behavior, and limits.",
          examples: [
            {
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
          ],
        }),
        Type.Null(),
      ]),
    ),
    require_attestation: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: use `device_trust`. `true` is `organization` and `false` is `none`. Ignored when `device_trust` is also given.',
        deprecated: true,
      }),
    ),
    resource_id: Type.Optional(Type.String({ format: 'uuid', description: 'Resource ID' })),
  },
  {
    ref: 'PolicyUpdateParams',
    description:
      'Policy attributes accepted when updating a Policy. All fields are optional; omitted fields keep their current value.',
  },
)

export type PolicyUpdateParams = Static<typeof PolicyUpdateParamsSchema>

export const ClientTokenShowResponseSchema = Type.Object(
  { data: Type.Optional(ClientTokenSchema) },
  { ref: 'ClientTokenShowResponse', description: 'Response schema for Client Token metadata' },
)

export type ClientTokenShowResponse = Static<typeof ClientTokenShowResponseSchema>

export const DatetimeScalarDeviceComparisonSchema = Type.Object(
  {
    field: Type.Literal('firezone.last_attested_at', {
      description: 'datetime field; see PolicyPostureNode for platform applicability',
    }),
    op: Type.Union([Type.Literal('before'), Type.Literal('after')]),
    value: Type.String({ format: 'date-time', maxLength: 1024 }),
  },
  { ref: 'datetime scalar device comparison', additionalProperties: false },
)

export type DatetimeScalarDeviceComparison = Static<typeof DatetimeScalarDeviceComparisonSchema>

export const X509AuthProviderResponseSchema = Type.Object(
  { data: Type.Optional(X509AuthProviderSchema) },
  {
    ref: 'X509AuthProviderResponse',
    description: 'Response schema for a single X.509 Auth Provider',
  },
)

export type X509AuthProviderResponse = Static<typeof X509AuthProviderResponseSchema>

export const DefenderPostureProviderListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(DefenderPostureProviderSchema)),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  { ref: 'DefenderPostureProviderListResponse' },
)

export type DefenderPostureProviderListResponse = Static<
  typeof DefenderPostureProviderListResponseSchema
>

export const DeviceMembershipListedDevicesSchema = Type.Object(
  {
    device: Type.Object(
      {
        field: Type.Literal('id'),
        op: Type.Literal('in'),
        value: Type.Array(Type.String({ format: 'uuid' }), { description: 'Client IDs' }),
      },
      { additionalProperties: false },
    ),
  },
  {
    ref: 'DeviceMembershipListedDevices',
    additionalProperties: false,
    description: 'Exactly the Clients named',
    examples: [
      {
        device: {
          field: 'id',
          op: 'in',
          value: ['7cb89288-1fb3-433e-a522-2d087e45988d', 'cc9f561a-444d-4083-ab38-0abc6cf2314c'],
        },
      },
    ],
  },
)

export type DeviceMembershipListedDevices = Static<typeof DeviceMembershipListedDevicesSchema>

export const LogsResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(LogSchema, {
        description: 'Log entries for the requested window.',
        examples: [
          [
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
        ],
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Pagination metadata',
          examples: [{ count: 1, limit: 50, next_page: null, prev_page: null }],
        },
      ),
    ),
  },
  {
    ref: 'LogsResponse',
    description:
      'Response schema for a page of Log entries.\n\nEntries are returned most recent first. Each page contains at most 100\nentries (50 by default); use the `metadata.next_page` cursor to fetch\nthe following page.\n',
  },
)

export type LogsResponse = Static<typeof LogsResponseSchema>

export const EnumStringNoValueProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.device_value'),
        Type.Literal('defender.exclusion_reason'),
        Type.Literal('defender.exposure_level'),
        Type.Literal('defender.health_status'),
        Type.Literal('defender.managed_by'),
        Type.Literal('defender.managed_by_status'),
        Type.Literal('defender.onboarding_status'),
        Type.Literal('defender.os_architecture'),
        Type.Literal('defender.os_platform'),
        Type.Literal('defender.risk_score'),
        Type.Literal('intune.attestation_status'),
        Type.Literal('intune.compliance_state'),
        Type.Literal('intune.device_enrollment_type'),
        Type.Literal('intune.device_registration_state'),
        Type.Literal('intune.exchange_access_state'),
        Type.Literal('intune.exchange_access_state_reason'),
        Type.Literal('intune.managed_device_owner_type'),
        Type.Literal('intune.management_agent'),
        Type.Literal('intune.management_state'),
        Type.Literal('intune.partner_reported_threat_state'),
        Type.Literal('iru.cellular_technology'),
        Type.Literal('iru.device_family'),
        Type.Literal('iru.external_boot_level'),
        Type.Literal('iru.filevault_key_type'),
        Type.Literal('iru.firewall_logging_option'),
        Type.Literal('iru.lost_mode_status'),
        Type.Literal('iru.platform'),
        Type.Literal('iru.secure_boot_level'),
        Type.Literal('santa.configured_client_mode'),
        Type.Literal('santa.last_seen_client_mode'),
        Type.Literal('santa.os_type'),
        Type.Literal('sentinelone.apps_vulnerability_status'),
        Type.Literal('sentinelone.console_migration_status'),
        Type.Literal('sentinelone.detection_state'),
        Type.Literal('sentinelone.installer_type'),
        Type.Literal('sentinelone.location_type'),
        Type.Literal('sentinelone.machine_type'),
        Type.Literal('sentinelone.mitigation_mode'),
        Type.Literal('sentinelone.mitigation_mode_suspicious'),
        Type.Literal('sentinelone.network_status'),
        Type.Literal('sentinelone.operational_state'),
        Type.Literal('sentinelone.os_arch'),
        Type.Literal('sentinelone.os_type'),
        Type.Literal('sentinelone.proxy_method'),
        Type.Literal('sentinelone.ranger_status'),
        Type.Literal('sentinelone.remote_profiling_state'),
        Type.Literal('sentinelone.scan_status'),
        Type.Literal('sophos.cloud_provider'),
        Type.Literal('sophos.encryption_overall_status'),
        Type.Literal('sophos.health_overall'),
        Type.Literal('sophos.health_services_status'),
        Type.Literal('sophos.health_threats_status'),
        Type.Literal('sophos.isolation_status'),
        Type.Literal('sophos.lockdown_status'),
        Type.Literal('sophos.os_platform'),
        Type.Literal('sophos.type'),
      ],
      { description: 'enum_string field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.Optional(
      Type.Union([
        Type.Null({ description: 'Omit value or use null for this operator' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'enum_string no_value provider comparison', additionalProperties: false },
)

export type EnumStringNoValueProviderComparison = Static<
  typeof EnumStringNoValueProviderComparisonSchema
>

export const SentinelOnePostureProviderListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(SentinelOnePostureProviderSchema)),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  { ref: 'SentinelOnePostureProviderListResponse' },
)

export type SentinelOnePostureProviderListResponse = Static<
  typeof SentinelOnePostureProviderListResponseSchema
>

export const PoolMemberResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object(
        {
          device_ids: Type.Optional(
            Type.Array(Type.String({ format: 'uuid', description: 'Client ID' }), {
              description: 'Client IDs currently in the pool',
              examples: [
                ['4ddfa557-7dfc-484f-894c-2024ec3fe9f7', '89d22f71-939d-442d-b148-897b730adfb4'],
              ],
            }),
          ),
        },
        { description: 'Pool members' },
      ),
    ),
  },
  { ref: 'PoolMemberResponse', description: 'Response schema for Pool Member updates' },
)

export type PoolMemberResponse = Static<typeof PoolMemberResponseSchema>

export const SantaDeviceListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(SantaDeviceSchema)),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  { ref: 'SantaDeviceListResponse' },
)

export type SantaDeviceListResponse = Static<typeof SantaDeviceListResponseSchema>

export const SophosDeviceResponseSchema = Type.Object(
  { data: Type.Optional(SophosDeviceSchema) },
  { ref: 'SophosDeviceResponse' },
)

export type SophosDeviceResponse = Static<typeof SophosDeviceResponseSchema>

export const SophosPostureProviderListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(SophosPostureProviderSchema)),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  { ref: 'SophosPostureProviderListResponse' },
)

export type SophosPostureProviderListResponse = Static<
  typeof SophosPostureProviderListResponseSchema
>

export const StringRegexDeviceComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('firezone.device_serial'),
        Type.Literal('firezone.device_uuid'),
        Type.Literal('firezone.hostname'),
        Type.Literal('firezone.identifier_for_vendor'),
        Type.Literal('firezone.last_attested_cert_fingerprint'),
        Type.Literal('firezone.last_attested_cert_serial'),
        Type.Literal('firezone.last_attested_device_serial'),
        Type.Literal('firezone.last_attested_device_uuid'),
        Type.Literal('firezone.last_attested_mdm_device_id'),
        Type.Literal('firezone.last_seen_remote_ip_location_city'),
        Type.Literal('firezone.last_seen_user_agent'),
        Type.Literal('firezone.name'),
      ],
      { description: 'string field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([Type.Literal('matches'), Type.Literal('does_not_match')]),
    value: Type.String({ maxLength: 256, description: 'Regular expression; at most 256 bytes' }),
  },
  { ref: 'string regex device comparison', additionalProperties: false },
)

export type StringRegexDeviceComparison = Static<typeof StringRegexDeviceComparisonSchema>

export const DefenderDeviceResponseSchema = Type.Object(
  { data: Type.Optional(DefenderDeviceSchema) },
  { ref: 'DefenderDeviceResponse' },
)

export type DefenderDeviceResponse = Static<typeof DefenderDeviceResponseSchema>

export const EmailOTPAuthProviderSchema = Type.Object(
  {
    account_id: Type.String({
      format: 'uuid',
      description: 'Account ID',
      examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'],
    }),
    client_session_lifetime_secs: Type.Union([
      Type.Integer({
        description: 'Client session lifetime in seconds. Null when the account default applies.',
        examples: [604800],
      }),
      Type.Null(),
    ]),
    context: Type.Union(
      [
        Type.Literal('clients_and_portal'),
        Type.Literal('clients_only'),
        Type.Literal('portal_only'),
      ],
      { description: 'Context', examples: ['clients_and_portal'] },
    ),
    id: Type.String({
      format: 'uuid',
      description: 'Provider ID',
      examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      examples: ['2025-01-01T00:00:00Z'],
    }),
    is_disabled: Type.Boolean({ description: 'Whether provider is disabled', examples: [false] }),
    issuer: Type.String({ description: 'Issuer', examples: ['firezone'] }),
    name: Type.String({ description: 'Provider name', examples: ['Email OTP'] }),
    portal_session_lifetime_secs: Type.Union([
      Type.Integer({
        description: 'Portal session lifetime in seconds. Null when the account default applies.',
        examples: [28800],
      }),
      Type.Null(),
    ]),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Update timestamp',
      examples: ['2025-01-15T10:30:00Z'],
    }),
  },
  { ref: 'EmailOTPAuthProvider', description: 'Email OTP Auth Provider' },
)

export type EmailOTPAuthProvider = Static<typeof EmailOTPAuthProviderSchema>

export const EmailOTPAuthProviderResponseSchema = Type.Object(
  { data: Type.Optional(EmailOTPAuthProviderSchema) },
  {
    ref: 'EmailOTPAuthProviderResponse',
    description: 'Response schema for single Email OTP Auth Provider',
  },
)

export type EmailOTPAuthProviderResponse = Static<typeof EmailOTPAuthProviderResponseSchema>

export const EntraDirectoryListResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(EntraDirectorySchema, { description: 'Entra Directory details' }),
    ),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  {
    ref: 'EntraDirectoryListResponse',
    description: 'Response schema for multiple Entra Directories',
  },
)

export type EntraDirectoryListResponse = Static<typeof EntraDirectoryListResponseSchema>

export const PolicyUpdateRequestSchema = Type.Object(
  { policy: PolicyUpdateParamsSchema },
  { ref: 'PolicyUpdateRequest', description: 'PUT/PATCH body for updating a Policy' },
)

export type PolicyUpdateRequest = Static<typeof PolicyUpdateRequestSchema>

export const ValidationErrorsSchema = Type.Cyclic(
  {
    ValidationErrorsSchema: Type.Record(
      Type.String(),
      Type.Union([
        Type.Array(Type.String()),
        Type.Array(Type.Ref('ValidationErrorsSchema')),
        Type.Ref('ValidationErrorsSchema'),
      ]),
      {
        description:
          'Map of field name to its errors: a list of messages, or the errors of a nested object or list of objects under the same shape.',
        examples: [{ name: ["can't be blank"] }],
      },
    ),
  },
  'ValidationErrorsSchema',
  { ref: 'ValidationErrors' },
)

export type ValidationErrors = Static<typeof ValidationErrorsSchema>

export const OIDCAuthProviderListResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(OIDCAuthProviderSchema, { description: 'OIDC Auth Provider details' }),
    ),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  {
    ref: 'OIDCAuthProviderListResponse',
    description: 'Response schema for multiple OIDC Auth Providers',
  },
)

export type OIDCAuthProviderListResponse = Static<typeof OIDCAuthProviderListResponseSchema>

export const PoolMemberPutRequestSchema = Type.Object(
  {
    pool_members: Type.Array(
      Type.Object({ device_id: Type.String({ format: 'uuid', description: 'Client ID' }) }),
      {
        examples: [
          [
            { device_id: '7cb89288-1fb3-433e-a522-2d087e45988d' },
            { device_id: 'cc9f561a-444d-4083-ab38-0abc6cf2314c' },
          ],
        ],
      },
    ),
  },
  {
    ref: 'PoolMemberPutRequest',
    description:
      "PUT body replacing the pool's entire membership. Any Client not named\nhere is removed from the pool.\n",
    deprecated: true,
  },
)

export type PoolMemberPutRequest = Static<typeof PoolMemberPutRequestSchema>

export const SiteIDSchema = Type.Union([
  Type.String({
    ref: 'SiteID',
    format: 'uuid',
    description:
      'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
    examples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'],
  }),
  Type.Null(),
])

export type SiteID = Static<typeof SiteIDSchema>

export const StringNoValueDeviceComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('firezone.device_serial'),
        Type.Literal('firezone.device_uuid'),
        Type.Literal('firezone.hostname'),
        Type.Literal('firezone.identifier_for_vendor'),
        Type.Literal('firezone.last_attested_cert_fingerprint'),
        Type.Literal('firezone.last_attested_cert_serial'),
        Type.Literal('firezone.last_attested_device_serial'),
        Type.Literal('firezone.last_attested_device_uuid'),
        Type.Literal('firezone.last_attested_mdm_device_id'),
        Type.Literal('firezone.last_seen_remote_ip_location_city'),
        Type.Literal('firezone.last_seen_user_agent'),
        Type.Literal('firezone.name'),
      ],
      { description: 'string field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
    value: Type.Optional(
      Type.Union([
        Type.Null({ description: 'Omit value or use null for this operator' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'string no_value device comparison', additionalProperties: false },
)

export type StringNoValueDeviceComparison = Static<typeof StringNoValueDeviceComparisonSchema>

export const JsonNoValueProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.ip_addresses'),
        Type.Literal('sentinelone.cloud_providers'),
        Type.Literal('sentinelone.locations'),
        Type.Literal('sentinelone.network_interfaces'),
        Type.Literal('sentinelone.tags'),
        Type.Literal('sophos.assigned_products'),
        Type.Literal('sophos.device_software'),
        Type.Literal('sophos.encryption_volumes'),
        Type.Literal('sophos.group_hierarchy'),
        Type.Literal('sophos.health_service_details'),
        Type.Literal('sophos.packages'),
        Type.Literal('sophos.tags'),
      ],
      { description: 'json field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([
      Type.Literal('is_empty'),
      Type.Literal('is_not_empty'),
      Type.Literal('exists'),
      Type.Literal('does_not_exist'),
    ]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.Optional(
      Type.Union([
        Type.Null({ description: 'Omit value or use null for this operator' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'json no_value provider comparison', additionalProperties: false },
)

export type JsonNoValueProviderComparison = Static<typeof JsonNoValueProviderComparisonSchema>

export const ProblemDetailsSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: 'Human-readable explanation specific to this occurrence of the problem.',
        examples: ['The requested resource could not be found.'],
      }),
    ),
    status: Type.Integer({ description: 'HTTP status code.', examples: [404] }),
    title: Type.String({
      description: 'Short, human-readable summary of the problem type (the HTTP status phrase).',
      examples: ['Not Found'],
    }),
    type: Type.String({
      description: 'URI identifying the problem type. Always "about:blank" for now.',
      examples: ['about:blank'],
    }),
  },
  {
    ref: 'ProblemDetails',
    description: 'RFC 9457 (Problem Details for HTTP APIs) error response.',
  },
)

export type ProblemDetails = Static<typeof ProblemDetailsSchema>

export const DatetimeDurationDeviceComparisonSchema = Type.Object(
  {
    field: Type.Literal('firezone.last_attested_at', {
      description: 'datetime field; see PolicyPostureNode for platform applicability',
    }),
    op: Type.Union([Type.Literal('within_last'), Type.Literal('not_within_last')]),
    value: Type.String({
      maxLength: 1024,
      description: 'Positive ISO 8601 duration, such as PT24H or P30D',
    }),
  },
  { ref: 'datetime duration device comparison', additionalProperties: false },
)

export type DatetimeDurationDeviceComparison = Static<typeof DatetimeDurationDeviceComparisonSchema>

export const SantaPostureProviderListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(SantaPostureProviderSchema)),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  { ref: 'SantaPostureProviderListResponse' },
)

export type SantaPostureProviderListResponse = Static<typeof SantaPostureProviderListResponseSchema>

export const ResourceUpdateRequestSchema = Type.Object(
  {
    resource: Type.Object({
      address: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
            examples: ['10.0.0.10'],
          }),
          Type.Null(),
        ]),
      ),
      address_description: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Resource address description',
            examples: ['Production Database'],
          }),
          Type.Null(),
        ]),
      ),
      device_membership_criteria: Type.Optional(DeviceMembershipCriteriaSchema),
      filters: Type.Optional(
        Type.Array(ResourceFilterSchema, {
          description: 'Traffic filters restricting the protocols and ports the Resource exposes',
          examples: [[{ ports: ['5432'], protocol: 'tcp' }]],
        }),
      ),
      ip_stack: Type.Optional(
        Type.Union([
          Type.Union([Type.Literal('ipv4_only'), Type.Literal('ipv6_only'), Type.Literal('dual')], {
            description: 'IP stack type. Only supported for DNS resources.',
          }),
          Type.Null(),
        ]),
      ),
      name: Type.Optional(Type.String({ description: 'Resource name', examples: ['Prod DB'] })),
      site_id: Type.Optional(
        Type.Union([
          Type.String({
            format: 'uuid',
            description:
              'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
            examples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'],
          }),
          Type.Null(),
        ]),
      ),
      type: Type.Optional(
        Type.Union(
          [
            Type.Literal('cidr'),
            Type.Literal('ip'),
            Type.Literal('dns'),
            Type.Literal('internet'),
            Type.Literal('device_pool'),
          ],
          {
            description:
              'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
            examples: ['ip'],
          },
        ),
      ),
    }),
  },
  {
    ref: 'ResourceUpdateRequest',
    description:
      'PATCH/PUT body for updating a Resource. All fields are optional; omitted fields keep their current value.',
  },
)

export type ResourceUpdateRequest = Static<typeof ResourceUpdateRequestSchema>

export const ActorCreateRequestSchema = Type.Object(
  {
    actor: Type.Object({
      allow_email_otp_sign_in: Type.Optional(
        Type.Boolean({ description: 'Allow Email OTP Sign In', examples: [false], default: false }),
      ),
      email: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Actor Email. Optional for service accounts.',
            examples: ['joe.user@example.com'],
          }),
          Type.Null(),
        ]),
      ),
      name: Type.String({ description: 'Actor Name', examples: ['Joe User'] }),
      type: Type.Union([Type.Literal('account_user'), Type.Literal('service_account')], {
        description: 'Actor Type. Admins can only be created in the portal.',
        examples: ['account_user'],
      }),
    }),
  },
  { ref: 'ActorCreateRequest', description: 'POST body for creating an Actor' },
)

export type ActorCreateRequest = Static<typeof ActorCreateRequestSchema>

export const Ipv4ListDeviceComparisonSchema = Type.Object(
  {
    field: Type.Literal('firezone.ipv4', {
      description: 'ipv4 field; see PolicyPostureNode for platform applicability',
    }),
    op: Type.Union([Type.Literal('is_in_cidr'), Type.Literal('is_not_in_cidr')]),
    value: Type.Array(Type.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
  },
  { ref: 'ipv4 list device comparison', additionalProperties: false },
)

export type Ipv4ListDeviceComparison = Static<typeof Ipv4ListDeviceComparisonSchema>

export const SantaPostureProviderUpdateRequestSchema = Type.Object(
  {
    santa_posture_provider: Type.Object(
      {
        is_disabled: Type.Optional(
          Type.Boolean({
            description:
              'Whether the provider is disabled. A provider can be enabled only while it is verified.',
            examples: [false],
          }),
        ),
        name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description: "Name shown to admins, unique across the account's posture providers",
            examples: ['Santa'],
          }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  {
    ref: 'SantaPostureProviderUpdateRequest',
    description:
      'PUT/PATCH body for updating a Santa posture provider. All fields are optional; omitted fields keep their current value.',
  },
)

export type SantaPostureProviderUpdateRequest = Static<
  typeof SantaPostureProviderUpdateRequestSchema
>

export const MembershipPatchRequestSchema = Type.Object(
  {
    memberships: Type.Object({
      add: Type.Optional(
        Type.Array(Type.String({ format: 'uuid', description: 'Actor ID' }), {
          description: 'Array of Actor IDs',
          examples: [['4ddfa557-7dfc-484f-894c-2024ec3fe9f7']],
        }),
      ),
      remove: Type.Optional(
        Type.Array(Type.String({ format: 'uuid', description: 'Actor ID' }), {
          description: 'Array of Actor IDs',
          examples: [['89d22f71-939d-442d-b148-897b730adfb4']],
        }),
      ),
    }),
  },
  { ref: 'MembershipPatchRequest', description: 'PATCH body for updating Memberships' },
)

export type MembershipPatchRequest = Static<typeof MembershipPatchRequestSchema>

export const LogResponseSchema = Type.Object(
  { data: Type.Optional(LogSchema) },
  { ref: 'LogResponse', description: 'Response schema for a single Log entry.' },
)

export type LogResponse = Static<typeof LogResponseSchema>

export const SantaPostureProviderResponseSchema = Type.Object(
  { data: Type.Optional(SantaPostureProviderSchema) },
  { ref: 'SantaPostureProviderResponse' },
)

export type SantaPostureProviderResponse = Static<typeof SantaPostureProviderResponseSchema>

export const EnumStringRegexProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.device_value'),
        Type.Literal('defender.exclusion_reason'),
        Type.Literal('defender.exposure_level'),
        Type.Literal('defender.health_status'),
        Type.Literal('defender.managed_by'),
        Type.Literal('defender.managed_by_status'),
        Type.Literal('defender.onboarding_status'),
        Type.Literal('defender.os_architecture'),
        Type.Literal('defender.os_platform'),
        Type.Literal('defender.risk_score'),
        Type.Literal('intune.attestation_status'),
        Type.Literal('intune.compliance_state'),
        Type.Literal('intune.device_enrollment_type'),
        Type.Literal('intune.device_registration_state'),
        Type.Literal('intune.exchange_access_state'),
        Type.Literal('intune.exchange_access_state_reason'),
        Type.Literal('intune.managed_device_owner_type'),
        Type.Literal('intune.management_agent'),
        Type.Literal('intune.management_state'),
        Type.Literal('intune.partner_reported_threat_state'),
        Type.Literal('iru.cellular_technology'),
        Type.Literal('iru.device_family'),
        Type.Literal('iru.external_boot_level'),
        Type.Literal('iru.filevault_key_type'),
        Type.Literal('iru.firewall_logging_option'),
        Type.Literal('iru.lost_mode_status'),
        Type.Literal('iru.platform'),
        Type.Literal('iru.secure_boot_level'),
        Type.Literal('santa.configured_client_mode'),
        Type.Literal('santa.last_seen_client_mode'),
        Type.Literal('santa.os_type'),
        Type.Literal('sentinelone.apps_vulnerability_status'),
        Type.Literal('sentinelone.console_migration_status'),
        Type.Literal('sentinelone.detection_state'),
        Type.Literal('sentinelone.installer_type'),
        Type.Literal('sentinelone.location_type'),
        Type.Literal('sentinelone.machine_type'),
        Type.Literal('sentinelone.mitigation_mode'),
        Type.Literal('sentinelone.mitigation_mode_suspicious'),
        Type.Literal('sentinelone.network_status'),
        Type.Literal('sentinelone.operational_state'),
        Type.Literal('sentinelone.os_arch'),
        Type.Literal('sentinelone.os_type'),
        Type.Literal('sentinelone.proxy_method'),
        Type.Literal('sentinelone.ranger_status'),
        Type.Literal('sentinelone.remote_profiling_state'),
        Type.Literal('sentinelone.scan_status'),
        Type.Literal('sophos.cloud_provider'),
        Type.Literal('sophos.encryption_overall_status'),
        Type.Literal('sophos.health_overall'),
        Type.Literal('sophos.health_services_status'),
        Type.Literal('sophos.health_threats_status'),
        Type.Literal('sophos.isolation_status'),
        Type.Literal('sophos.lockdown_status'),
        Type.Literal('sophos.os_platform'),
        Type.Literal('sophos.type'),
      ],
      { description: 'enum_string field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([Type.Literal('matches'), Type.Literal('does_not_match')]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.String({ maxLength: 256, description: 'Regular expression; at most 256 bytes' }),
  },
  { ref: 'enum_string regex provider comparison', additionalProperties: false },
)

export type EnumStringRegexProviderComparison = Static<
  typeof EnumStringRegexProviderComparisonSchema
>

export const ClientResponseSchema = Type.Object(
  { data: Type.Optional(ClientSchema) },
  { ref: 'ClientResponse', description: 'Response schema for single Client' },
)

export type ClientResponse = Static<typeof ClientResponseSchema>

export const DefenderPostureProviderUpdateRequestSchema = Type.Object(
  {
    defender_posture_provider: Type.Object(
      {
        is_disabled: Type.Optional(
          Type.Boolean({
            description:
              'Whether the provider is disabled. A provider can be enabled only while it is verified.',
            examples: [false],
          }),
        ),
        name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description: "Name shown to admins, unique across the account's posture providers",
            examples: ['Microsoft Defender for Endpoint'],
          }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  {
    ref: 'DefenderPostureProviderUpdateRequest',
    description:
      'PUT/PATCH body for updating a Defender posture provider. All fields are optional; omitted fields keep their current value.',
  },
)

export type DefenderPostureProviderUpdateRequest = Static<
  typeof DefenderPostureProviderUpdateRequestSchema
>

export const DatetimeDurationProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.first_seen_at'),
        Type.Literal('defender.last_seen_at'),
        Type.Literal('intune.android_security_patch_level'),
        Type.Literal('intune.attestation_issued_at'),
        Type.Literal('intune.compliance_grace_period_expiration_at'),
        Type.Literal('intune.eas_activated_at'),
        Type.Literal('intune.enrolled_at'),
        Type.Literal('intune.exchange_last_successful_sync_at'),
        Type.Literal('intune.last_sync_at'),
        Type.Literal('intune.management_certificate_expires_at'),
        Type.Literal('iru.activation_lock_collected_at'),
        Type.Literal('iru.filevault_collected_at'),
        Type.Literal('iru.filevault_key_rotation_scheduled_at'),
        Type.Literal('iru.firewall_collected_at'),
        Type.Literal('iru.first_enrolled_at'),
        Type.Literal('iru.gatekeeper_collected_at'),
        Type.Literal('iru.inventory_collected_at'),
        Type.Literal('iru.last_check_in_at'),
        Type.Literal('iru.last_enrolled_at'),
        Type.Literal('iru.startup_settings_collected_at'),
        Type.Literal('santa.first_seen_at'),
        Type.Literal('santa.last_preflight_at'),
        Type.Literal('santa.last_sync_at'),
        Type.Literal('santa.rule_sync_at'),
        Type.Literal('santa.temporary_admin_mode_ends_at'),
        Type.Literal('santa.temporary_monitor_mode_ends_at'),
        Type.Literal('sentinelone.first_full_mode_at'),
        Type.Literal('sentinelone.full_disk_scan_updated_at'),
        Type.Literal('sentinelone.last_active_at'),
        Type.Literal('sentinelone.last_successful_scan_at'),
        Type.Literal('sentinelone.operational_state_expires_at'),
        Type.Literal('sentinelone.os_start_time'),
        Type.Literal('sentinelone.registered_at'),
        Type.Literal('sentinelone.remote_profiling_state_expires_at'),
        Type.Literal('sentinelone.scan_aborted_at'),
        Type.Literal('sentinelone.scan_finished_at'),
        Type.Literal('sentinelone.scan_started_at'),
        Type.Literal('sophos.last_agent_update_at'),
        Type.Literal('sophos.last_os_update_at'),
        Type.Literal('sophos.last_seen_at'),
      ],
      { description: 'datetime field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([Type.Literal('within_last'), Type.Literal('not_within_last')]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.String({
      maxLength: 1024,
      description: 'Positive ISO 8601 duration, such as PT24H or P30D',
    }),
  },
  { ref: 'datetime duration provider comparison', additionalProperties: false },
)

export type DatetimeDurationProviderComparison = Static<
  typeof DatetimeDurationProviderComparisonSchema
>

export const PoolMemberSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'Client ID',
      examples: ['7cb89288-1fb3-433e-a522-2d087e45988d'],
    }),
    last_seen_at: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'Last time the Client was seen',
        examples: ['2024-01-15T10:30:00Z'],
      }),
      Type.Null(),
    ]),
    name: Type.String({ description: 'Client Name', examples: ['jane-laptop'] }),
  },
  {
    ref: 'PoolMember',
    description: 'A Client a device pool Resource names as a member',
    deprecated: true,
  },
)

export type PoolMember = Static<typeof PoolMemberSchema>

export const IntegerScalarProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.os_build'),
        Type.Literal('defender.rbac_group_id'),
        Type.Literal('intune.attestation_reset_count'),
        Type.Literal('intune.attestation_restart_count'),
        Type.Literal('intune.free_storage_space_bytes'),
        Type.Literal('intune.physical_memory_bytes'),
        Type.Literal('intune.total_storage_space_bytes'),
        Type.Literal('santa.sip_status'),
        Type.Literal('sentinelone.active_threats'),
        Type.Literal('sentinelone.core_count'),
        Type.Literal('sentinelone.cpu_count'),
        Type.Literal('sentinelone.protected_containers_count'),
        Type.Literal('sentinelone.protected_pods_count'),
        Type.Literal('sentinelone.protected_tasks_count'),
        Type.Literal('sentinelone.total_memory'),
        Type.Literal('sophos.os_build'),
        Type.Literal('sophos.os_major_version'),
        Type.Literal('sophos.os_minor_version'),
      ],
      { description: 'integer field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([
      Type.Literal('eq'),
      Type.Literal('ne'),
      Type.Literal('gt'),
      Type.Literal('gte'),
      Type.Literal('lt'),
      Type.Literal('lte'),
    ]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.Integer(),
  },
  { ref: 'integer scalar provider comparison', additionalProperties: false },
)

export type IntegerScalarProviderComparison = Static<typeof IntegerScalarProviderComparisonSchema>

export const AccountLimitSchema = Type.Object(
  {
    available: Type.Integer({ description: 'Remaining available count' }),
    total: Type.Integer({ description: 'Total allowed count' }),
    used: Type.Integer({ description: 'Current usage count' }),
  },
  { ref: 'AccountLimit', description: 'Account limit with usage information' },
)

export type AccountLimit = Static<typeof AccountLimitSchema>

export const AccountLimitsSchema = Type.Object(
  {
    account_admin_users: Type.Optional(AccountLimitSchema),
    adhoc_service_accounts: Type.Optional(AccountLimitSchema),
    monthly_active_users: Type.Optional(AccountLimitSchema),
    service_accounts: Type.Optional(AccountLimitSchema),
    sites: Type.Optional(AccountLimitSchema),
    users: Type.Optional(AccountLimitSchema),
  },
  { ref: 'AccountLimits', description: 'Account limits and usage information' },
)

export type AccountLimits = Static<typeof AccountLimitsSchema>

export const AccountSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Account ID' }),
    key: Type.String({ minLength: 6, maxLength: 6, description: '6-character account key' }),
    legal_name: Type.String({ description: 'Account legal name' }),
    limits: AccountLimitsSchema,
    name: Type.String({ description: 'Account name' }),
    slug: Type.String({ description: 'Account slug' }),
  },
  { ref: 'Account', description: 'Account schema' },
)

export type Account = Static<typeof AccountSchema>

export const AccountResponseSchema = Type.Object(
  { data: AccountSchema },
  { ref: 'AccountResponse', description: 'Response schema for Account' },
)

export type AccountResponse = Static<typeof AccountResponseSchema>

export const IntegerNoValueProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.os_build'),
        Type.Literal('defender.rbac_group_id'),
        Type.Literal('intune.attestation_reset_count'),
        Type.Literal('intune.attestation_restart_count'),
        Type.Literal('intune.free_storage_space_bytes'),
        Type.Literal('intune.physical_memory_bytes'),
        Type.Literal('intune.total_storage_space_bytes'),
        Type.Literal('santa.sip_status'),
        Type.Literal('sentinelone.active_threats'),
        Type.Literal('sentinelone.core_count'),
        Type.Literal('sentinelone.cpu_count'),
        Type.Literal('sentinelone.protected_containers_count'),
        Type.Literal('sentinelone.protected_pods_count'),
        Type.Literal('sentinelone.protected_tasks_count'),
        Type.Literal('sentinelone.total_memory'),
        Type.Literal('sophos.os_build'),
        Type.Literal('sophos.os_major_version'),
        Type.Literal('sophos.os_minor_version'),
      ],
      { description: 'integer field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.Optional(
      Type.Union([
        Type.Null({ description: 'Omit value or use null for this operator' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'integer no_value provider comparison', additionalProperties: false },
)

export type IntegerNoValueProviderComparison = Static<typeof IntegerNoValueProviderComparisonSchema>

export const DeviceMembershipOwnDevicesSchema = Type.Object(
  {
    device: Type.Object(
      {
        field: Type.Literal('actor_id'),
        op: Type.Literal('eq'),
        value: Type.Object({ subject: Type.Literal('actor_id') }, { additionalProperties: false }),
      },
      { additionalProperties: false },
    ),
  },
  {
    ref: 'DeviceMembershipOwnDevices',
    additionalProperties: false,
    description: 'The Clients of the Actor asking for access',
    examples: [{ device: { field: 'actor_id', op: 'eq', value: { subject: 'actor_id' } } }],
  },
)

export type DeviceMembershipOwnDevices = Static<typeof DeviceMembershipOwnDevicesSchema>

export const ValidationProblemDetailsSchema = Type.Object(
  {
    detail: Type.Optional(Type.String({ examples: ['The request body failed validation.'] })),
    status: Type.Integer({ examples: [422] }),
    title: Type.String({ examples: ['Unprocessable Content'] }),
    type: Type.String({ examples: ['about:blank'] }),
    validation_errors: Type.Optional(ValidationErrorsSchema),
  },
  {
    ref: 'ValidationProblemDetails',
    description:
      'RFC 9457 error response for request validation failures. The `validation_errors` member maps each invalid field to a list of human-readable messages. Errors on nested objects and on the items of a list are reported under the same shape, keyed by field name or list index. It is omitted when the failure is not attributable to individual fields.',
  },
)

export type ValidationProblemDetails = Static<typeof ValidationProblemDetailsSchema>

export const SophosPostureProviderUpdateRequestSchema = Type.Object(
  {
    sophos_posture_provider: Type.Object(
      {
        is_disabled: Type.Optional(
          Type.Boolean({
            description:
              'Whether the provider is disabled. A provider can be enabled only while it is verified.',
            examples: [false],
          }),
        ),
        name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description: "Name shown to admins, unique across the account's posture providers",
            examples: ['Sophos XDR'],
          }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  {
    ref: 'SophosPostureProviderUpdateRequest',
    description:
      'PUT/PATCH body for updating a Sophos posture provider. All fields are optional; omitted fields keep their current value.',
  },
)

export type SophosPostureProviderUpdateRequest = Static<
  typeof SophosPostureProviderUpdateRequestSchema
>

export const SentinelOneDeviceListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(SentinelOneDeviceSchema)),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  { ref: 'SentinelOneDeviceListResponse' },
)

export type SentinelOneDeviceListResponse = Static<typeof SentinelOneDeviceListResponseSchema>

export const GroupUpdateRequestSchema = Type.Object(
  {
    group: Type.Object({
      name: Type.Optional(Type.String({ description: 'Group Name', examples: ['Engineering'] })),
    }),
  },
  {
    ref: 'GroupUpdateRequest',
    description:
      'PATCH/PUT body for updating a Group. All fields are optional; omitted fields keep their current value.',
  },
)

export type GroupUpdateRequest = Static<typeof GroupUpdateRequestSchema>

export const GitHubAuthProviderSchema = Type.Object(
  {
    account_id: Type.String({
      format: 'uuid',
      description: 'Account ID',
      examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'],
    }),
    client_session_lifetime_secs: Type.Union([
      Type.Integer({
        description: 'Client session lifetime in seconds. Null when the account default applies.',
        examples: [604800],
      }),
      Type.Null(),
    ]),
    context: Type.Union(
      [
        Type.Literal('clients_and_portal'),
        Type.Literal('clients_only'),
        Type.Literal('portal_only'),
      ],
      { description: 'Context', examples: ['clients_and_portal'] },
    ),
    email_verification_method: Type.Union([Type.Literal('none'), Type.Literal('proof')], {
      description:
        'How a GitHub identity is first linked to an existing user by email: proof emails a one-time code first, none links on a GitHub-verified email',
      examples: ['proof'],
    }),
    id: Type.String({
      format: 'uuid',
      description: 'Provider ID',
      examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
    }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      examples: ['2025-01-01T00:00:00Z'],
    }),
    is_default: Type.Boolean({ description: 'Whether provider is default', examples: [true] }),
    is_disabled: Type.Boolean({ description: 'Whether provider is disabled', examples: [false] }),
    issuer: Type.String({ description: 'Issuer', examples: ['https://github.com/login/oauth'] }),
    name: Type.String({ description: 'Provider name', examples: ['GitHub'] }),
    portal_session_lifetime_secs: Type.Union([
      Type.Integer({
        description: 'Portal session lifetime in seconds. Null when the account default applies.',
        examples: [28800],
      }),
      Type.Null(),
    ]),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Update timestamp',
      examples: ['2025-01-15T10:30:00Z'],
    }),
  },
  { ref: 'GitHubAuthProvider', description: 'GitHub Auth Provider' },
)

export type GitHubAuthProvider = Static<typeof GitHubAuthProviderSchema>

export const GitHubAuthProviderResponseSchema = Type.Object(
  { data: Type.Optional(GitHubAuthProviderSchema) },
  {
    ref: 'GitHubAuthProviderResponse',
    description: 'Response schema for single GitHub Auth Provider',
  },
)

export type GitHubAuthProviderResponse = Static<typeof GitHubAuthProviderResponseSchema>

export const PoolMemberListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(PoolMemberSchema, { description: 'Pool member details' })),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  { ref: 'PoolMemberListResponse', description: 'Response schema for Pool Members' },
)

export type PoolMemberListResponse = Static<typeof PoolMemberListResponseSchema>

export const SophosDeviceListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(SophosDeviceSchema)),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  { ref: 'SophosDeviceListResponse' },
)

export type SophosDeviceListResponse = Static<typeof SophosDeviceListResponseSchema>

export const VersionScalarDeviceComparisonSchema = Type.Object(
  {
    field: Type.Literal('firezone.last_seen_version', {
      description: 'version field; see PolicyPostureNode for platform applicability',
    }),
    op: Type.Union([
      Type.Literal('is'),
      Type.Literal('is_not'),
      Type.Literal('gt'),
      Type.Literal('gte'),
      Type.Literal('lt'),
      Type.Literal('lte'),
    ]),
    value: Type.String({
      maxLength: 1024,
      description: 'Segment-wise version, or @latest for firezone.last_seen_version only',
    }),
  },
  { ref: 'version scalar device comparison', additionalProperties: false },
)

export type VersionScalarDeviceComparison = Static<typeof VersionScalarDeviceComparisonSchema>

export const SiteUpdateRequestSchema = Type.Object(
  {
    site: Type.Object({
      name: Type.Optional(Type.String({ description: 'Site Name', examples: ['vpc-us-east'] })),
    }),
  },
  {
    ref: 'SiteUpdateRequest',
    description:
      'PATCH/PUT body for updating a Site. All fields are optional; omitted fields keep their current value.',
  },
)

export type SiteUpdateRequest = Static<typeof SiteUpdateRequestSchema>

export const PoolMemberPatchRequestSchema = Type.Object(
  {
    pool_members: Type.Object({
      add: Type.Optional(
        Type.Array(Type.String({ format: 'uuid', description: 'Client ID' }), {
          description: 'Client IDs to add to the pool',
          examples: [['7cb89288-1fb3-433e-a522-2d087e45988d']],
        }),
      ),
      remove: Type.Optional(
        Type.Array(Type.String({ format: 'uuid', description: 'Client ID' }), {
          description: 'Client IDs to remove from the pool',
          examples: [['cc9f561a-444d-4083-ab38-0abc6cf2314c']],
        }),
      ),
    }),
  },
  {
    ref: 'PoolMemberPatchRequest',
    description:
      'PATCH body for adding and removing individual pool members. Both\noperations are idempotent, and `remove` is applied before `add`, so a\nClient named in both ends up in the pool.\n',
    deprecated: true,
  },
)

export type PoolMemberPatchRequest = Static<typeof PoolMemberPatchRequestSchema>

export const SiteListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(SiteSchema, { description: 'Site details' })),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  { ref: 'SiteListResponse', description: 'Response schema for multiple Sites' },
)

export type SiteListResponse = Static<typeof SiteListResponseSchema>

export const PolicyListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(PolicySchema, { description: 'Policy details' })),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  { ref: 'PolicyListResponse', description: 'Response schema for multiple Policies' },
)

export type PolicyListResponse = Static<typeof PolicyListResponseSchema>

export const EmailOTPAuthProviderListResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(EmailOTPAuthProviderSchema, { description: 'Email OTP Auth Provider details' }),
    ),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  {
    ref: 'EmailOTPAuthProviderListResponse',
    description: 'Response schema for multiple Email OTP Auth Providers',
  },
)

export type EmailOTPAuthProviderListResponse = Static<typeof EmailOTPAuthProviderListResponseSchema>

export const FloatNoValueProviderComparisonSchema = Type.Object(
  {
    field: Type.Literal('iru.device_capacity_gb', {
      description: 'float field; see PolicyPostureNode for platform applicability',
    }),
    op: Type.Union([Type.Literal('exists'), Type.Literal('does_not_exist')]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.Optional(
      Type.Union([
        Type.Null({ description: 'Omit value or use null for this operator' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'float no_value provider comparison', additionalProperties: false },
)

export type FloatNoValueProviderComparison = Static<typeof FloatNoValueProviderComparisonSchema>

export const SiteCreateRequestSchema = Type.Object(
  {
    site: Type.Object({
      name: Type.String({ description: 'Site Name', examples: ['vpc-us-east'] }),
    }),
  },
  { ref: 'SiteCreateRequest', description: 'POST body for creating a Site' },
)

export type SiteCreateRequest = Static<typeof SiteCreateRequestSchema>

export const ResourceListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ResourceSchema, { description: 'Resource details' })),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  { ref: 'ResourceListResponse', description: 'Response schema for multiple Resources' },
)

export type ResourceListResponse = Static<typeof ResourceListResponseSchema>

export const StringListDeviceComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('firezone.device_serial'),
        Type.Literal('firezone.device_uuid'),
        Type.Literal('firezone.hostname'),
        Type.Literal('firezone.identifier_for_vendor'),
        Type.Literal('firezone.last_attested_cert_fingerprint'),
        Type.Literal('firezone.last_attested_cert_serial'),
        Type.Literal('firezone.last_attested_device_serial'),
        Type.Literal('firezone.last_attested_device_uuid'),
        Type.Literal('firezone.last_attested_mdm_device_id'),
        Type.Literal('firezone.last_seen_remote_ip_location_city'),
        Type.Literal('firezone.last_seen_user_agent'),
        Type.Literal('firezone.name'),
      ],
      { description: 'string field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([Type.Literal('is_in'), Type.Literal('is_not_in')]),
    value: Type.Array(Type.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
  },
  { ref: 'string list device comparison', additionalProperties: false },
)

export type StringListDeviceComparison = Static<typeof StringListDeviceComparisonSchema>

export const StringRegexProviderComparisonSchema = Type.Object(
  {
    field: Type.Union(
      [
        Type.Literal('defender.computer_dns_name'),
        Type.Literal('defender.defender_id'),
        Type.Literal('defender.entra_device_id'),
        Type.Literal('defender.os_processor'),
        Type.Literal('defender.rbac_group_name'),
        Type.Literal('defender.version'),
        Type.Literal('defender.vm_cloud_provider'),
        Type.Literal('defender.vm_id'),
        Type.Literal('defender.vm_resource_id'),
        Type.Literal('defender.vm_subscription_id'),
        Type.Literal('intune.attestation_boot_revision_list_info'),
        Type.Literal('intune.attestation_code_integrity_policy'),
        Type.Literal('intune.attestation_health_status_mismatch_info'),
        Type.Literal('intune.attestation_identity_key'),
        Type.Literal('intune.attestation_operating_system_rev_list_info'),
        Type.Literal('intune.attestation_pcr0'),
        Type.Literal('intune.attestation_pcr_hash_algorithm'),
        Type.Literal('intune.attestation_secure_boot_config_policy_fingerprint'),
        Type.Literal('intune.device_category_display_name'),
        Type.Literal('intune.device_name'),
        Type.Literal('intune.eas_device_id'),
        Type.Literal('intune.email_address'),
        Type.Literal('intune.enrollment_profile_name'),
        Type.Literal('intune.entra_device_id'),
        Type.Literal('intune.ethernet_mac_address'),
        Type.Literal('intune.iccid'),
        Type.Literal('intune.imei'),
        Type.Literal('intune.intune_id'),
        Type.Literal('intune.managed_device_name'),
        Type.Literal('intune.manufacturer'),
        Type.Literal('intune.meid'),
        Type.Literal('intune.model'),
        Type.Literal('intune.notes'),
        Type.Literal('intune.operating_system'),
        Type.Literal('intune.phone_number'),
        Type.Literal('intune.serial_number'),
        Type.Literal('intune.subscriber_carrier'),
        Type.Literal('intune.udid'),
        Type.Literal('intune.user_display_name'),
        Type.Literal('intune.user_id'),
        Type.Literal('intune.user_principal_name'),
        Type.Literal('intune.wifi_mac_address'),
        Type.Literal('iru.asset_tag'),
        Type.Literal('iru.blueprint_id'),
        Type.Literal('iru.blueprint_name'),
        Type.Literal('iru.device_name'),
        Type.Literal('iru.host_name'),
        Type.Literal('iru.iru_id'),
        Type.Literal('iru.local_hostname'),
        Type.Literal('iru.model'),
        Type.Literal('iru.model_identifier'),
        Type.Literal('iru.model_name'),
        Type.Literal('iru.os_build'),
        Type.Literal('iru.os_name'),
        Type.Literal('iru.serial_number'),
        Type.Literal('iru.supplemental_build_version'),
        Type.Literal('iru.user_email'),
        Type.Literal('iru.user_id'),
        Type.Literal('iru.user_name'),
        Type.Literal('santa.hostname'),
        Type.Literal('santa.machine_model'),
        Type.Literal('santa.os_build'),
        Type.Literal('santa.primary_user'),
        Type.Literal('santa.santa_id'),
        Type.Literal('santa.serial_number'),
        Type.Literal('santa.temporary_admin_mode_user'),
        Type.Literal('sentinelone.account_name'),
        Type.Literal('sentinelone.ad_computer_distinguished_name'),
        Type.Literal('sentinelone.ad_last_user_distinguished_name'),
        Type.Literal('sentinelone.ad_mail'),
        Type.Literal('sentinelone.ad_user_principal_name'),
        Type.Literal('sentinelone.computer_name'),
        Type.Literal('sentinelone.cpu_id'),
        Type.Literal('sentinelone.domain'),
        Type.Literal('sentinelone.external_id'),
        Type.Literal('sentinelone.group_id'),
        Type.Literal('sentinelone.group_ip'),
        Type.Literal('sentinelone.group_name'),
        Type.Literal('sentinelone.last_logged_in_user_name'),
        Type.Literal('sentinelone.machine_sid'),
        Type.Literal('sentinelone.model_name'),
        Type.Literal('sentinelone.os_name'),
        Type.Literal('sentinelone.os_username'),
        Type.Literal('sentinelone.sentinelone_account_id'),
        Type.Literal('sentinelone.sentinelone_id'),
        Type.Literal('sentinelone.serial_number'),
        Type.Literal('sentinelone.site_id'),
        Type.Literal('sentinelone.site_name'),
        Type.Literal('sentinelone.storage_name'),
        Type.Literal('sentinelone.storage_type'),
        Type.Literal('sentinelone.uuid'),
        Type.Literal('sophos.associated_person_id'),
        Type.Literal('sophos.associated_person_name'),
        Type.Literal('sophos.associated_person_via_login'),
        Type.Literal('sophos.cloud_instance_id'),
        Type.Literal('sophos.group_id'),
        Type.Literal('sophos.group_name'),
        Type.Literal('sophos.hostname'),
        Type.Literal('sophos.os_name'),
        Type.Literal('sophos.serial_number'),
        Type.Literal('sophos.sophos_id'),
      ],
      { description: 'string field; see PolicyPostureNode for platform applicability' },
    ),
    op: Type.Union([Type.Literal('matches'), Type.Literal('does_not_match')]),
    rows: Type.Optional(
      Type.Union([Type.Literal('any'), Type.Literal('all')], {
        description: 'Match any or every provider row; applies to this leaf independently',
        default: 'any',
      }),
    ),
    value: Type.String({ maxLength: 256, description: 'Regular expression; at most 256 bytes' }),
  },
  { ref: 'string regex provider comparison', additionalProperties: false },
)

export type StringRegexProviderComparison = Static<typeof StringRegexProviderComparisonSchema>

export const Ipv6ListDeviceComparisonSchema = Type.Object(
  {
    field: Type.Literal('firezone.ipv6', {
      description: 'ipv6 field; see PolicyPostureNode for platform applicability',
    }),
    op: Type.Union([Type.Literal('is_in_cidr'), Type.Literal('is_not_in_cidr')]),
    value: Type.Array(Type.String({ maxLength: 1024 }), { minItems: 1, maxItems: 100 }),
  },
  { ref: 'ipv6 list device comparison', additionalProperties: false },
)

export type Ipv6ListDeviceComparison = Static<typeof Ipv6ListDeviceComparisonSchema>

export const PostureFieldListResponseSchema = Type.Object(
  { data: Type.Array(PostureFieldSchema, { description: 'Posture Fields' }) },
  { ref: 'PostureFieldListResponse', description: 'Response schema for every Posture Field' },
)

export type PostureFieldListResponse = Static<typeof PostureFieldListResponseSchema>

export const FlowLogIngestRequestSchema = Type.Object(
  { flow_logs: Type.Array(FlowLogIngestRecordSchema, { maxItems: 10000 }) },
  {
    ref: 'FlowLogIngestRequest',
    additionalProperties: false,
    description: 'A batch of flow-log records for one policy authorization.',
  },
)

export type FlowLogIngestRequest = Static<typeof FlowLogIngestRequestSchema>

export const IruDeviceResponseSchema = Type.Object(
  { data: Type.Optional(IruDeviceSchema) },
  { ref: 'IruDeviceResponse' },
)

export type IruDeviceResponse = Static<typeof IruDeviceResponseSchema>

export const OIDCAuthProviderResponseSchema = Type.Object(
  { data: Type.Optional(OIDCAuthProviderSchema) },
  { ref: 'OIDCAuthProviderResponse', description: 'Response schema for single OIDC Auth Provider' },
)

export type OIDCAuthProviderResponse = Static<typeof OIDCAuthProviderResponseSchema>

export const GitHubAuthProviderListResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(GitHubAuthProviderSchema, { description: 'GitHub Auth Provider details' }),
    ),
    metadata: Type.Optional(PaginationMetadataSchema),
  },
  {
    ref: 'GitHubAuthProviderListResponse',
    description: 'Response schema for multiple GitHub Auth Providers',
  },
)

export type GitHubAuthProviderListResponse = Static<typeof GitHubAuthProviderListResponseSchema>

export const AuthorizationSecurityScheme = { scheme: 'bearer', type: 'http' }
