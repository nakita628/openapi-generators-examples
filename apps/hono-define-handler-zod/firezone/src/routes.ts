import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EntraDirectorySchema = z
  .object({
    account_id: z
      .uuid()
      .meta({ description: 'Account ID', examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'] }),
    disabled_reason: z.string().nullable().meta({ description: 'Reason for disabling' }),
    email_field: z
      .enum(['mail', 'userPrincipalName'])
      .meta({
        description: 'Graph API user field to use as email',
        examples: ['userPrincipalName'],
      }),
    error_message: z.string().nullable().meta({ description: 'Last error message' }),
    errored_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Last error timestamp' }),
    id: z
      .uuid()
      .meta({ description: 'Directory ID', examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation timestamp', examples: ['2025-01-01T00:00:00Z'] }),
    is_disabled: z
      .boolean()
      .meta({ description: 'Whether directory is disabled', examples: [false] }),
    name: z.string().meta({ description: 'Directory name', examples: ['Entra'] }),
    sync_all_groups: z.boolean().meta({ description: 'Sync all groups', examples: [false] }),
    synced_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Last sync timestamp', examples: ['2025-01-15T10:30:00Z'] }),
    tenant_id: z
      .string()
      .meta({
        description: 'Microsoft Entra tenant ID',
        examples: ['12345678-1234-1234-1234-123456789012'],
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Update timestamp', examples: ['2025-01-15T10:30:00Z'] }),
  })
  .meta({ description: 'Entra Directory' })

export type EntraDirectory = z.infer<typeof EntraDirectorySchema>

export const EntraDirectoryResponseSchema = z
  .object({ data: EntraDirectorySchema.exactOptional() })
  .meta({ description: 'Response schema for single Entra Directory' })

export type EntraDirectoryResponse = z.infer<typeof EntraDirectoryResponseSchema>

export const IruDeviceSchema = z
  .object({
    host_name: z.string().nullable(),
    gatekeeper_trusted_developers: z.boolean().nullable(),
    secure_boot_level: z.string().nullable(),
    os_name: z.string().nullable(),
    filevault_key_rotation_scheduled_at: z.iso.datetime({ offset: true }).nullable(),
    firewall_enabled: z.boolean().nullable(),
    model_name: z.string().nullable(),
    firewall_logging_option: z.string().nullable(),
    shared_ipad: z.boolean().nullable(),
    local_hostname: z.string().nullable(),
    activation_lock_allowed_while_supervised: z.boolean().nullable(),
    updated_at: z.iso.datetime({ offset: true }).nullable(),
    device_activation_lock_enabled: z.boolean().nullable(),
    gatekeeper_version: z.string().nullable(),
    bootstrap_token_escrowed: z.boolean().nullable(),
    iru_id: z.string(),
    synced_at: z.iso.datetime({ offset: true }),
    asset_tag: z.string().nullable(),
    blueprint_name: z.string().nullable(),
    inserted_at: z.iso.datetime({ offset: true }).nullable(),
    data_roaming: z.boolean().nullable(),
    is_removed: z.boolean().nullable(),
    ssv_enabled: z.boolean().nullable(),
    filevault_key_type: z.string().nullable(),
    device_capacity_gb: z.float32().nullable(),
    tags: z.array(z.string()).nullable(),
    filevault_key_escrowed: z.boolean().nullable(),
    apple_silicon: z.boolean().nullable(),
    serial_number: z.string().nullable(),
    cellular_technology: z.string().nullable(),
    blueprint_id: z.string().nullable(),
    user_manages_kext: z.boolean().nullable(),
    hotspot: z.boolean().nullable(),
    account_id: z.uuid(),
    mdm_enabled: z.boolean().nullable(),
    user_email: z.string().nullable(),
    gatekeeper_opaque_version: z.string().nullable(),
    external_boot_level: z.string().nullable(),
    firewall_collected_at: z.iso.datetime({ offset: true }).nullable(),
    software_update_requires_bootstrap_token: z.boolean().nullable(),
    xprotect_version: z.string().nullable(),
    agent_installed: z.boolean().nullable(),
    mdm_manages_kext: z.boolean().nullable(),
    display_os_version: z.string().nullable(),
    filevault_regeneration_needed: z.boolean().nullable(),
    is_missing: z.boolean().nullable(),
    last_enrolled_at: z.iso.datetime({ offset: true }).nullable(),
    gatekeeper_enabled: z.boolean().nullable(),
    firewall_version: z.string().nullable(),
    first_enrolled_at: z.iso.datetime({ offset: true }).nullable(),
    firewall_logging: z.boolean().nullable(),
    model_identifier: z.string().nullable(),
    os_build: z.string().nullable(),
    user_activation_lock_enabled: z.boolean().nullable(),
    activation_lock_collected_at: z.iso.datetime({ offset: true }).nullable(),
    lost_mode_status: z.string().nullable(),
    startup_settings_collected_at: z.iso.datetime({ offset: true }).nullable(),
    platform: z.string().nullable(),
    filevault_enabled: z.boolean().nullable(),
    user_is_archived: z.boolean().nullable(),
    activation_lock_supported: z.boolean().nullable(),
    supplemental_build_version: z.string().nullable(),
    sip_enabled: z.boolean().nullable(),
    firewall_allow_signed_applications: z.boolean().nullable(),
    model: z.string().nullable(),
    supplemental_os_version_extra: z.string().nullable(),
    user_id: z.string().nullable(),
    bootstrap_token_auth: z.boolean().nullable(),
    firewall_block_all_incoming: z.boolean().nullable(),
    last_check_in_at: z.iso.datetime({ offset: true }).nullable(),
    firewall_stealth_mode: z.boolean().nullable(),
    kext_requires_bootstrap_token: z.boolean().nullable(),
    agent_version: z.string().nullable(),
    activation_lock_bypass_code_failed: z.boolean().nullable(),
    inventory_collected_at: z.iso.datetime({ offset: true }).nullable(),
    any_signed_os: z.boolean().nullable(),
    filevault_collected_at: z.iso.datetime({ offset: true }).nullable(),
    gatekeeper_collected_at: z.iso.datetime({ offset: true }).nullable(),
    firewall_unloading: z.boolean().nullable(),
    os_version: z.string().nullable(),
    malware_removal_tool_version: z.string().nullable(),
    device_family: z.string().nullable(),
    user_name: z.string().nullable(),
    device_name: z.string().nullable(),
    posture_provider_id: z.uuid(),
  })
  .meta({ description: 'Device synced from Iru (formerly Kandji)' })

export type IruDevice = z.infer<typeof IruDeviceSchema>

export const PaginationMetadataSchema = z
  .object({
    count: z.int().meta({ description: 'Total number of matching records', examples: [1] }),
    limit: z.int().meta({ description: 'Page size', examples: [10] }),
    next_page: z.string().nullable().meta({ description: 'Cursor to fetch the next page' }),
    prev_page: z.string().nullable().meta({ description: 'Cursor to fetch the previous page' }),
  })
  .meta({ description: 'Pagination metadata for paginated responses.' })

export type PaginationMetadata = z.infer<typeof PaginationMetadataSchema>

export const IruDeviceListResponseSchema = z.object({
  data: z.array(IruDeviceSchema).exactOptional(),
  metadata: PaginationMetadataSchema.exactOptional(),
})

export type IruDeviceListResponse = z.infer<typeof IruDeviceListResponseSchema>

export const ActorSchema = z
  .object({
    allow_email_otp_sign_in: z
      .boolean()
      .default(false)
      .meta({ description: 'Allow Email OTP Sign In', examples: [false] }),
    created_by_directory_id: z
      .uuid()
      .nullable()
      .meta({ description: 'Directory ID that created this actor' }),
    disabled_by_directory_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Directory ID that disabled this actor because its user is inactive at the identity provider. The directory re-enables the actor when the user is active again. Null when the actor is enabled or was disabled by an admin.',
        readOnly: true,
      }),
    email: z
      .string()
      .nullable()
      .meta({ description: 'Actor Email', examples: ['john.doe@example.com'] }),
    id: z
      .uuid()
      .meta({ description: 'Actor ID', examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the actor was created', examples: ['2024-01-01T00:00:00Z'] }),
    is_disabled: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the actor is disabled', examples: [false] }),
    last_seen_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Latest time the Actor was active: a Client of theirs connected, they signed in to the admin portal, or one of their API or OAuth tokens was used. Null when none of these was recorded, and always null in a delete response.',
        examples: ['2024-01-15T10:30:00Z'],
      }),
    name: z.string().meta({ description: 'Actor Name', examples: ['John Doe'] }),
    type: z
      .enum(['account_admin_user', 'account_user', 'api_client', 'service_account'])
      .meta({ description: 'Actor Type', examples: ['account_admin_user'] }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the actor was last updated', examples: ['2024-01-15T10:30:00Z'] }),
  })
  .meta({ description: 'Actor' })

export type Actor = z.infer<typeof ActorSchema>

export const ActorResponseSchema = z
  .object({ data: ActorSchema.exactOptional() })
  .meta({ description: 'Response schema for single Actor' })

export type ActorResponse = z.infer<typeof ActorResponseSchema>

export const GoogleAuthProviderSchema = z
  .object({
    account_id: z
      .uuid()
      .meta({ description: 'Account ID', examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'] }),
    client_session_lifetime_secs: z
      .int()
      .nullable()
      .meta({
        description: 'Client session lifetime in seconds. Null when the account default applies.',
        examples: [604800],
      }),
    context: z
      .enum(['clients_and_portal', 'clients_only', 'portal_only'])
      .meta({ description: 'Context', examples: ['clients_and_portal'] }),
    id: z
      .uuid()
      .meta({ description: 'Provider ID', examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation timestamp', examples: ['2025-01-01T00:00:00Z'] }),
    is_default: z.boolean().meta({ description: 'Whether provider is default', examples: [true] }),
    is_disabled: z
      .boolean()
      .meta({ description: 'Whether provider is disabled', examples: [false] }),
    issuer: z.string().meta({ description: 'Issuer', examples: ['https://accounts.google.com'] }),
    name: z.string().meta({ description: 'Provider name', examples: ['Google'] }),
    portal_session_lifetime_secs: z
      .int()
      .nullable()
      .meta({
        description: 'Portal session lifetime in seconds. Null when the account default applies.',
        examples: [28800],
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Update timestamp', examples: ['2025-01-15T10:30:00Z'] }),
    workspace_domains: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'Verified Google Workspace domains allowed to sign in. Empty for personal-only providers and existing unrestricted providers.',
        readOnly: true,
      }),
  })
  .meta({ description: 'Google Auth Provider' })

export type GoogleAuthProvider = z.infer<typeof GoogleAuthProviderSchema>

export const GoogleAuthProviderListResponseSchema = z
  .object({
    data: z
      .array(GoogleAuthProviderSchema)
      .meta({ description: 'Google Auth Provider details' })
      .exactOptional(),
    metadata: PaginationMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for multiple Google Auth Providers' })

export type GoogleAuthProviderListResponse = z.infer<typeof GoogleAuthProviderListResponseSchema>

export const GroupSchema = z
  .object({
    directory_id: z.uuid().nullable().meta({ description: 'Directory ID this group belongs to' }),
    email: z.string().nullable().meta({ description: 'Group email address for synced groups' }),
    entity_type: z
      .enum(['group', 'org_unit'])
      .meta({ description: 'Entity type', examples: ['group'] }),
    id: z
      .uuid()
      .meta({ description: 'Group ID', examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    idp_id: z.string().nullable().meta({ description: 'Identity provider ID for synced groups' }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation timestamp', examples: ['2024-01-15T10:30:00Z'] }),
    name: z.string().meta({ description: 'Group Name', examples: ['Engineering'] }),
    synced_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Last sync timestamp for synced groups' }),
    type: z
      .enum(['managed', 'static'])
      .meta({
        description:
          '`managed` for the built-in Everyone Group, which includes every user and admin Actor implicitly, has no explicit memberships, and cannot be updated or deleted. `static` for every other Group.',
        examples: ['static'],
        readOnly: true,
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last update timestamp', examples: ['2024-01-15T10:30:00Z'] }),
  })
  .meta({ description: 'Group' })

export type Group = z.infer<typeof GroupSchema>

export const GroupResponseSchema = z
  .object({ data: GroupSchema.exactOptional() })
  .meta({ description: 'Response schema for single Group' })

export type GroupResponse = z.infer<typeof GroupResponseSchema>

export const GoogleDirectorySchema = z
  .object({
    account_id: z
      .uuid()
      .meta({ description: 'Account ID', examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'] }),
    disabled_reason: z.string().nullable().meta({ description: 'Reason for disabling' }),
    domain: z.string().meta({ description: 'Google Workspace domain', examples: ['example.com'] }),
    error_message: z.string().nullable().meta({ description: 'Last error message' }),
    errored_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Last error timestamp' }),
    group_sync_mode: z
      .enum(['all', 'filtered', 'disabled'])
      .meta({ description: 'Group sync mode', examples: ['all'] }),
    id: z
      .uuid()
      .meta({ description: 'Directory ID', examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    impersonation_email: z
      .string()
      .meta({ description: 'Impersonation email', examples: ['admin@example.com'] }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation timestamp', examples: ['2025-01-01T00:00:00Z'] }),
    is_disabled: z
      .boolean()
      .meta({ description: 'Whether directory is disabled', examples: [false] }),
    name: z.string().meta({ description: 'Directory name', examples: ['Google'] }),
    orgunit_sync_enabled: z
      .boolean()
      .meta({ description: 'Whether org unit sync is enabled', examples: [true] }),
    synced_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Last sync timestamp', examples: ['2025-01-15T10:30:00Z'] }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Update timestamp', examples: ['2025-01-15T10:30:00Z'] }),
  })
  .meta({ description: 'Google Directory' })

export type GoogleDirectory = z.infer<typeof GoogleDirectorySchema>

export const GoogleDirectoryResponseSchema = z
  .object({ data: GoogleDirectorySchema.exactOptional() })
  .meta({ description: 'Response schema for single Google Directory' })

export type GoogleDirectoryResponse = z.infer<typeof GoogleDirectoryResponseSchema>

export const MembershipPutRequestSchema = z
  .object({
    memberships: z
      .array(z.object({ actor_id: z.uuid().meta({ description: 'Actor ID' }).exactOptional() }))
      .meta({
        examples: [
          [
            { actor_id: '4ddfa557-7dfc-484f-894c-2024ec3fe9f7' },
            { actor_id: '89d22f71-939d-442d-b148-897b730adfb4' },
          ],
        ],
      }),
  })
  .meta({ description: 'PUT body for updating Memberships' })

export type MembershipPutRequest = z.infer<typeof MembershipPutRequestSchema>

export const Ipv6NoValueDeviceComparisonSchema = z.strictObject({
  field: z
    .literal('firezone.ipv6')
    .meta({ description: 'ipv6 field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['exists', 'does_not_exist']),
  value: z
    .literal(null)
    .nullable()
    .meta({ description: 'Omit value or use null for this operator' })
    .exactOptional(),
})

export type Ipv6NoValueDeviceComparison = z.infer<typeof Ipv6NoValueDeviceComparisonSchema>

export const IruPostureProviderSchema = z
  .object({
    account_id: z.uuid(),
    disabled_reason: z.string().nullable(),
    error_message: z.string().nullable(),
    errored_at: z.iso.datetime({ offset: true }).nullable(),
    id: z.uuid(),
    inserted_at: z.iso.datetime({ offset: true }),
    is_disabled: z.boolean(),
    is_verified: z.boolean(),
    name: z.string(),
    region: z.enum(['us', 'eu']),
    subdomain: z.string(),
    synced_at: z.iso.datetime({ offset: true }).nullable(),
    type: z.literal('iru'),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .meta({ description: 'Iru (formerly Kandji) posture provider' })

export type IruPostureProvider = z.infer<typeof IruPostureProviderSchema>

export const Ipv4NoValueDeviceComparisonSchema = z.strictObject({
  field: z
    .literal('firezone.ipv4')
    .meta({ description: 'ipv4 field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['exists', 'does_not_exist']),
  value: z
    .literal(null)
    .nullable()
    .meta({ description: 'Omit value or use null for this operator' })
    .exactOptional(),
})

export type Ipv4NoValueDeviceComparison = z.infer<typeof Ipv4NoValueDeviceComparisonSchema>

export const IpListProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
      'defender.last_external_ip_address',
      'defender.last_ip_address',
      'santa.last_preflight_ip',
      'sentinelone.external_ip',
      'sentinelone.last_ip_to_management',
    ])
    .meta({ description: 'ip field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['is_in_cidr', 'is_not_in_cidr']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z.array(z.string().max(1024)).min(1).max(100),
})

export type IpListProviderComparison = z.infer<typeof IpListProviderComparisonSchema>

export const SentinelOneDeviceSchema = z
  .object({
    last_logged_in_user_name: z.string().nullable(),
    sentinelone_id: z.string().nullable(),
    user_actions_needed: z.array(z.string()).nullable(),
    operational_state: z.string().nullable(),
    os_name: z.string().nullable(),
    os_arch: z.string().nullable(),
    remote_profiling_state: z.string().nullable(),
    has_containerized_workload: z.boolean().nullable(),
    firewall_enabled: z.boolean().nullable(),
    proxy_console: z.boolean().nullable(),
    model_name: z.string().nullable(),
    infected: z.boolean().nullable(),
    proxy_deep_visibility: z.boolean().nullable(),
    console_migration_status: z.string().nullable(),
    is_hyper_automate: z.boolean().nullable(),
    network_quarantine_enabled: z.boolean().nullable(),
    scan_finished_at: z.iso.datetime({ offset: true }).nullable(),
    is_active: z.boolean().nullable(),
    external_id: z.string().nullable(),
    last_successful_scan_at: z.iso.datetime({ offset: true }).nullable(),
    updated_at: z.iso.datetime({ offset: true }).nullable(),
    os_username: z.string().nullable(),
    active_protection: z.array(z.string()).nullable(),
    threat_reboot_required: z.boolean().nullable(),
    synced_at: z.iso.datetime({ offset: true }),
    inserted_at: z.iso.datetime({ offset: true }).nullable(),
    location_enabled: z.boolean().nullable(),
    group_id: z.string().nullable(),
    site_id: z.string().nullable(),
    storage_name: z.string().nullable(),
    machine_sid: z.string().nullable(),
    remote_profiling_state_expires_at: z.iso.datetime({ offset: true }).nullable(),
    group_name: z.string().nullable(),
    allow_remote_shell: z.boolean().nullable(),
    tags: z.array(z.object({})).nullable(),
    protected_pods_count: z.int().nullable(),
    os_type: z.string().nullable(),
    proxy_pac_file_usage: z.boolean().nullable(),
    serial_number: z.string().nullable(),
    ad_computer_member_of: z.array(z.string()).nullable(),
    locations: z.array(z.object({})).nullable(),
    installer_type: z.string().nullable(),
    last_active_at: z.iso.datetime({ offset: true }).nullable(),
    is_ad_connector: z.boolean().nullable(),
    ad_user_principal_name: z.string().nullable(),
    core_count: z.int().nullable(),
    detection_state: z.string().nullable(),
    active_threats: z.int().nullable(),
    is_decommissioned: z.boolean().nullable(),
    account_id: z.uuid(),
    cpu_count: z.int().nullable(),
    group_ip: z.string().nullable(),
    protected_tasks_count: z.int().nullable(),
    storage_type: z.string().nullable(),
    account_name: z.string().nullable(),
    ranger_status: z.string().nullable(),
    scan_status: z.string().nullable(),
    total_memory: z.int().nullable(),
    encrypted_applications: z.boolean().nullable(),
    ad_last_user_distinguished_name: z.string().nullable(),
    missing_permissions: z.array(z.string()).nullable(),
    is_uninstalled: z.boolean().nullable(),
    computer_name: z.string().nullable(),
    scan_aborted_at: z.iso.datetime({ offset: true }).nullable(),
    in_remote_shell_session: z.boolean().nullable(),
    first_full_mode_at: z.iso.datetime({ offset: true }).nullable(),
    ad_last_user_member_of: z.array(z.string()).nullable(),
    ad_mail: z.string().nullable(),
    external_ip: z.string().nullable(),
    is_pending_uninstall: z.boolean().nullable(),
    sentinelone_account_id: z.string().nullable(),
    last_ip_to_management: z.string().nullable(),
    proxy_method: z.string().nullable(),
    network_status: z.string().nullable(),
    os_revision: z.string().nullable(),
    agent_version: z.string().nullable(),
    registered_at: z.iso.datetime({ offset: true }).nullable(),
    is_up_to_date: z.boolean().nullable(),
    site_name: z.string().nullable(),
    apps_vulnerability_status: z.string().nullable(),
    domain: z.string().nullable(),
    ad_computer_distinguished_name: z.string().nullable(),
    os_start_time: z.iso.datetime({ offset: true }).nullable(),
    mitigation_mode_suspicious: z.string().nullable(),
    machine_type: z.string().nullable(),
    uuid: z.string(),
    ranger_version: z.string().nullable(),
    mitigation_mode: z.string().nullable(),
    operational_state_expires_at: z.iso.datetime({ offset: true }).nullable(),
    network_interfaces: z.array(z.object({})).nullable(),
    full_disk_scan_updated_at: z.iso.datetime({ offset: true }).nullable(),
    cloud_providers: z.any().nullable(),
    posture_provider_id: z.uuid(),
    scan_started_at: z.iso.datetime({ offset: true }).nullable(),
    protected_containers_count: z.int().nullable(),
    cpu_id: z.string().nullable(),
    location_type: z.string().nullable(),
  })
  .meta({ description: 'Endpoint agent synced from SentinelOne' })

export type SentinelOneDevice = z.infer<typeof SentinelOneDeviceSchema>

export const SentinelOneDeviceResponseSchema = z.object({
  data: SentinelOneDeviceSchema.exactOptional(),
})

export type SentinelOneDeviceResponse = z.infer<typeof SentinelOneDeviceResponseSchema>

export const BooleanNoValueProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'boolean field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['exists', 'does_not_exist']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z
    .literal(null)
    .nullable()
    .meta({ description: 'Omit value or use null for this operator' })
    .exactOptional(),
})

export type BooleanNoValueProviderComparison = z.infer<
  typeof BooleanNoValueProviderComparisonSchema
>

export const DeviceMembershipAllDevicesSchema = z
  .strictObject({
    device: z.strictObject({
      field: z.literal('account_id'),
      op: z.literal('eq'),
      value: z.strictObject({ subject: z.literal('account_id') }),
    }),
  })
  .meta({
    description: 'Every Client in the Account',
    examples: [{ device: { field: 'account_id', op: 'eq', value: { subject: 'account_id' } } }],
  })

export type DeviceMembershipAllDevices = z.infer<typeof DeviceMembershipAllDevicesSchema>

export const IntuneDeviceSchema = z
  .object({
    device_registration_state: z.string().nullable(),
    attestation_operating_system_rev_list_info: z.string().nullable(),
    entra_registered: z.boolean().nullable(),
    attestation_boot_app_security_version: z.string().nullable(),
    operating_system: z.string().nullable(),
    is_supervised: z.boolean().nullable(),
    notes: z.string().nullable(),
    free_storage_space_bytes: z.int().nullable(),
    attestation_issued_at: z.iso.datetime({ offset: true }).nullable(),
    config_manager_compliance_policy: z.boolean().nullable(),
    user_display_name: z.string().nullable(),
    config_manager_device_configuration: z.boolean().nullable(),
    config_manager_inventory: z.boolean().nullable(),
    updated_at: z.iso.datetime({ offset: true }).nullable(),
    enrolled_at: z.iso.datetime({ offset: true }).nullable(),
    total_storage_space_bytes: z.int().nullable(),
    attestation_operating_system_kernel_debugging: z.boolean().nullable(),
    attestation_data_execution_policy_enabled: z.boolean().nullable(),
    ethernet_mac_address: z.string().nullable(),
    synced_at: z.iso.datetime({ offset: true }),
    inserted_at: z.iso.datetime({ offset: true }).nullable(),
    attestation_health_status_mismatch_info: z.string().nullable(),
    intune_id: z.string(),
    management_certificate_expires_at: z.iso.datetime({ offset: true }).nullable(),
    compliance_state: z.string().nullable(),
    require_user_enrollment_approval: z.boolean().nullable(),
    attestation_code_integrity_check_version: z.string().nullable(),
    attestation_pcr0: z.string().nullable(),
    attestation_boot_revision_list_info: z.string().nullable(),
    attestation_reset_count: z.int().nullable(),
    attestation_safe_mode: z.boolean().nullable(),
    managed_device_owner_type: z.string().nullable(),
    serial_number: z.string().nullable(),
    attestation_secure_boot: z.boolean().nullable(),
    device_category_display_name: z.string().nullable(),
    attestation_code_integrity_policy: z.string().nullable(),
    attestation_virtual_secure_mode: z.boolean().nullable(),
    last_sync_at: z.iso.datetime({ offset: true }).nullable(),
    is_encrypted: z.boolean().nullable(),
    eas_activated: z.boolean().nullable(),
    manufacturer: z.string().nullable(),
    eas_activated_at: z.iso.datetime({ offset: true }).nullable(),
    account_id: z.uuid(),
    attestation_early_launch_anti_malware_driver_protection: z.boolean().nullable(),
    management_agent: z.string().nullable(),
    attestation_tpm_version: z.string().nullable(),
    management_state: z.string().nullable(),
    wifi_mac_address: z.string().nullable(),
    attestation_code_integrity: z.boolean().nullable(),
    user_principal_name: z.string().nullable(),
    entra_device_id: z.string().nullable(),
    android_security_patch_level: z.iso.date().nullable(),
    attestation_pcr_hash_algorithm: z.string().nullable(),
    device_enrollment_type: z.string().nullable(),
    subscriber_carrier: z.string().nullable(),
    enrollment_profile_name: z.string().nullable(),
    model: z.string().nullable(),
    attestation_boot_manager_version: z.string().nullable(),
    partner_reported_threat_state: z.string().nullable(),
    config_manager_modern_apps: z.boolean().nullable(),
    user_id: z.string().nullable(),
    jail_broken: z.boolean().nullable(),
    eas_device_id: z.string().nullable(),
    exchange_last_successful_sync_at: z.iso.datetime({ offset: true }).nullable(),
    attestation_bit_locker_enabled: z.boolean().nullable(),
    attestation_content_version: z.string().nullable(),
    exchange_access_state: z.string().nullable(),
    managed_device_name: z.string().nullable(),
    udid: z.string().nullable(),
    attestation_secure_boot_config_policy_fingerprint: z.string().nullable(),
    attestation_identity_key: z.string().nullable(),
    attestation_boot_manager_security_version: z.string().nullable(),
    compliance_grace_period_expiration_at: z.iso.datetime({ offset: true }).nullable(),
    exchange_access_state_reason: z.string().nullable(),
    attestation_windows_pe: z.boolean().nullable(),
    attestation_status: z.string().nullable(),
    iccid: z.string().nullable(),
    meid: z.string().nullable(),
    attestation_supported: z.boolean().nullable(),
    attestation_test_signing: z.boolean().nullable(),
    attestation_boot_debugging: z.boolean().nullable(),
    phone_number: z.string().nullable(),
    attestation_restart_count: z.int().nullable(),
    imei: z.string().nullable(),
    os_version: z.string().nullable(),
    physical_memory_bytes: z.int().nullable(),
    config_manager_windows_update_for_business: z.boolean().nullable(),
    email_address: z.string().nullable(),
    device_name: z.string().nullable(),
    posture_provider_id: z.uuid(),
    config_manager_resource_access: z.boolean().nullable(),
  })
  .meta({ description: 'Device synced from Microsoft Intune' })

export type IntuneDevice = z.infer<typeof IntuneDeviceSchema>

export const IntuneDeviceListResponseSchema = z.object({
  data: z.array(IntuneDeviceSchema).exactOptional(),
  metadata: PaginationMetadataSchema.exactOptional(),
})

export type IntuneDeviceListResponse = z.infer<typeof IntuneDeviceListResponseSchema>

export const DeviceMembershipActorGroupSchema = z
  .strictObject({
    actor_group: z.strictObject({
      field: z.literal('id'),
      op: z.literal('eq'),
      value: z.uuid().meta({ description: 'Group ID' }),
    }),
  })
  .meta({
    description: 'The Clients of every Actor in one Group',
    examples: [
      { actor_group: { field: 'id', op: 'eq', value: 'b3a1c6e2-5f4d-4e7a-9c8b-1d2e3f4a5b6c' } },
    ],
  })

export type DeviceMembershipActorGroup = z.infer<typeof DeviceMembershipActorGroupSchema>

export const PolicyConditionSchema = z
  .object({
    operator: z
      .enum([
        'is_in',
        'is_not_in',
        'is_in_cidr',
        'is_not_in_cidr',
        'is_in_day_of_week_time_ranges',
        'is',
      ])
      .meta({
        description: 'How the values are compared against the property',
        examples: ['is_in'],
      }),
    property: z
      .enum([
        'remote_ip_location_region',
        'remote_ip',
        'auth_provider_id',
        'current_utc_datetime',
        'client_verified',
      ])
      .meta({
        description: 'The attribute of the connection being matched against',
        examples: ['remote_ip_location_region'],
      }),
    values: z
      .array(z.string())
      .meta({
        description: 'The values to compare against, interpreted per the property',
        examples: [['US', 'CA']],
      }),
  })
  .meta({
    description:
      'A condition that must be satisfied for the Policy to grant access.\n\nAll conditions on a Policy must evaluate to true for access to be\ngranted. A condition is made up of a `property`, an `operator`, and a\nlist of `values`. The valid operators and the meaning of `values`\ndepend on the `property`:\n\n* `remote_ip_location_region` with `is_in` / `is_not_in`: `values` are\n  ISO 3166-1 alpha-2 country codes, e.g. `["US", "CA"]`.\n* `remote_ip` with `is_in_cidr` / `is_not_in_cidr`: `values` are CIDR\n  ranges (IPv4 or IPv6), e.g. `["10.0.0.0/8", "2607:f8b0::/32"]`.\n* `auth_provider_id` with `is_in` / `is_not_in`: `values` are\n  authentication provider IDs (UUIDs).\n* `current_utc_datetime` with `is_in_day_of_week_time_ranges`: each\n  value is a `DAY/TIME_RANGES/TIMEZONE` string where `DAY` is one of\n  `M T W R F S U` (Monday through Sunday), `TIME_RANGES` is a\n  comma-separated list of `HH:MM-HH:MM` ranges, and `TIMEZONE` is an\n  IANA timezone name, e.g. `"M/09:00-17:00/America/New_York"`.\n* `client_verified` with `is`: `values` must be `["true"]`.\n',
  })

export type PolicyCondition = z.infer<typeof PolicyConditionSchema>

export const PolicyPostureLeafSchema = z
  .xor([
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({ description: 'boolean field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['exists', 'does_not_exist']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z
        .literal(null)
        .nullable()
        .meta({ description: 'Omit value or use null for this operator' })
        .exactOptional(),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({ description: 'boolean field; see PolicyPostureNode for platform applicability' }),
      op: z.literal('is'),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z.boolean(),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({ description: 'datetime field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['within_last', 'not_within_last']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z
        .string()
        .max(1024)
        .meta({ description: 'Positive ISO 8601 duration, such as PT24H or P30D' }),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({ description: 'datetime field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['exists', 'does_not_exist']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z
        .literal(null)
        .nullable()
        .meta({ description: 'Omit value or use null for this operator' })
        .exactOptional(),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({ description: 'datetime field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['before', 'after']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z.iso.datetime({ offset: true }).max(1024),
    }),
    z.strictObject({
      field: z
        .literal('firezone.last_attested_at')
        .meta({ description: 'datetime field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['within_last', 'not_within_last']),
      value: z
        .string()
        .max(1024)
        .meta({ description: 'Positive ISO 8601 duration, such as PT24H or P30D' }),
    }),
    z.strictObject({
      field: z
        .literal('firezone.last_attested_at')
        .meta({ description: 'datetime field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['exists', 'does_not_exist']),
      value: z
        .literal(null)
        .nullable()
        .meta({ description: 'Omit value or use null for this operator' })
        .exactOptional(),
    }),
    z.strictObject({
      field: z
        .literal('firezone.last_attested_at')
        .meta({ description: 'datetime field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['before', 'after']),
      value: z.iso.datetime({ offset: true }).max(1024),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({
          description: 'enum_string field; see PolicyPostureNode for platform applicability',
        }),
      op: z.enum(['is_in', 'is_not_in']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z.array(z.string().max(1024)).min(1).max(100),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({
          description: 'enum_string field; see PolicyPostureNode for platform applicability',
        }),
      op: z.enum(['exists', 'does_not_exist']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z
        .literal(null)
        .nullable()
        .meta({ description: 'Omit value or use null for this operator' })
        .exactOptional(),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({
          description: 'enum_string field; see PolicyPostureNode for platform applicability',
        }),
      op: z.enum(['matches', 'does_not_match']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z.string().max(256).meta({ description: 'Regular expression; at most 256 bytes' }),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({
          description: 'enum_string field; see PolicyPostureNode for platform applicability',
        }),
      op: z.enum(['is', 'is_not', 'contains', 'does_not_contain', 'starts_with', 'ends_with']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z.string().max(1024),
    }),
    z.strictObject({
      field: z
        .literal('iru.device_capacity_gb')
        .meta({ description: 'float field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['exists', 'does_not_exist']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z
        .literal(null)
        .nullable()
        .meta({ description: 'Omit value or use null for this operator' })
        .exactOptional(),
    }),
    z.strictObject({
      field: z
        .literal('iru.device_capacity_gb')
        .meta({ description: 'float field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['eq', 'ne', 'gt', 'gte', 'lt', 'lte']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z.number(),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({ description: 'integer field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['exists', 'does_not_exist']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z
        .literal(null)
        .nullable()
        .meta({ description: 'Omit value or use null for this operator' })
        .exactOptional(),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({ description: 'integer field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['eq', 'ne', 'gt', 'gte', 'lt', 'lte']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z.int(),
    }),
    z.strictObject({
      field: z
        .enum([
          'defender.last_external_ip_address',
          'defender.last_ip_address',
          'santa.last_preflight_ip',
          'sentinelone.external_ip',
          'sentinelone.last_ip_to_management',
        ])
        .meta({ description: 'ip field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['is_in_cidr', 'is_not_in_cidr']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z.array(z.string().max(1024)).min(1).max(100),
    }),
    z.strictObject({
      field: z
        .enum([
          'defender.last_external_ip_address',
          'defender.last_ip_address',
          'santa.last_preflight_ip',
          'sentinelone.external_ip',
          'sentinelone.last_ip_to_management',
        ])
        .meta({ description: 'ip field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['exists', 'does_not_exist']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z
        .literal(null)
        .nullable()
        .meta({ description: 'Omit value or use null for this operator' })
        .exactOptional(),
    }),
    z.strictObject({
      field: z
        .literal('firezone.ipv4')
        .meta({ description: 'ipv4 field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['is_in_cidr', 'is_not_in_cidr']),
      value: z.array(z.string().max(1024)).min(1).max(100),
    }),
    z.strictObject({
      field: z
        .literal('firezone.ipv4')
        .meta({ description: 'ipv4 field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['exists', 'does_not_exist']),
      value: z
        .literal(null)
        .nullable()
        .meta({ description: 'Omit value or use null for this operator' })
        .exactOptional(),
    }),
    z.strictObject({
      field: z
        .literal('firezone.ipv6')
        .meta({ description: 'ipv6 field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['is_in_cidr', 'is_not_in_cidr']),
      value: z.array(z.string().max(1024)).min(1).max(100),
    }),
    z.strictObject({
      field: z
        .literal('firezone.ipv6')
        .meta({ description: 'ipv6 field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['exists', 'does_not_exist']),
      value: z
        .literal(null)
        .nullable()
        .meta({ description: 'Omit value or use null for this operator' })
        .exactOptional(),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({ description: 'json field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['is_empty', 'is_not_empty', 'exists', 'does_not_exist']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z
        .literal(null)
        .nullable()
        .meta({ description: 'Omit value or use null for this operator' })
        .exactOptional(),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({ description: 'string field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['is_in', 'is_not_in']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z.array(z.string().max(1024)).min(1).max(100),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({ description: 'string field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['exists', 'does_not_exist']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z
        .literal(null)
        .nullable()
        .meta({ description: 'Omit value or use null for this operator' })
        .exactOptional(),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({ description: 'string field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['matches', 'does_not_match']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z.string().max(256).meta({ description: 'Regular expression; at most 256 bytes' }),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({ description: 'string field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['is', 'is_not', 'contains', 'does_not_contain', 'starts_with', 'ends_with']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z.string().max(1024),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({ description: 'string field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['is_in', 'is_not_in']),
      value: z.array(z.string().max(1024)).min(1).max(100),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({ description: 'string field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['exists', 'does_not_exist']),
      value: z
        .literal(null)
        .nullable()
        .meta({ description: 'Omit value or use null for this operator' })
        .exactOptional(),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({ description: 'string field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['matches', 'does_not_match']),
      value: z.string().max(256).meta({ description: 'Regular expression; at most 256 bytes' }),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({ description: 'string field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['is', 'is_not', 'contains', 'does_not_contain', 'starts_with', 'ends_with']),
      value: z.string().max(1024),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({
          description: 'string_array field; see PolicyPostureNode for platform applicability',
        }),
      op: z.enum(['contains_any_of', 'contains_all_of']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z.array(z.string().max(1024)).min(1).max(100),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({
          description: 'string_array field; see PolicyPostureNode for platform applicability',
        }),
      op: z.enum(['is_empty', 'is_not_empty', 'exists', 'does_not_exist']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z
        .literal(null)
        .nullable()
        .meta({ description: 'Omit value or use null for this operator' })
        .exactOptional(),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({
          description: 'string_array field; see PolicyPostureNode for platform applicability',
        }),
      op: z.enum(['contains', 'does_not_contain']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z.string().max(1024),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({ description: 'version field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['exists', 'does_not_exist']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z
        .literal(null)
        .nullable()
        .meta({ description: 'Omit value or use null for this operator' })
        .exactOptional(),
    }),
    z.strictObject({
      field: z
        .enum([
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
        ])
        .meta({ description: 'version field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['is', 'is_not', 'gt', 'gte', 'lt', 'lte']),
      rows: z
        .enum(['any', 'all'])
        .default('any')
        .meta({
          description: 'Match any or every provider row; applies to this leaf independently',
        })
        .exactOptional(),
      value: z
        .string()
        .max(1024)
        .meta({
          description: 'Segment-wise version, or @latest for firezone.last_seen_version only',
        }),
    }),
    z.strictObject({
      field: z
        .literal('firezone.last_seen_version')
        .meta({ description: 'version field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['exists', 'does_not_exist']),
      value: z
        .literal(null)
        .nullable()
        .meta({ description: 'Omit value or use null for this operator' })
        .exactOptional(),
    }),
    z.strictObject({
      field: z
        .literal('firezone.last_seen_version')
        .meta({ description: 'version field; see PolicyPostureNode for platform applicability' }),
      op: z.enum(['is', 'is_not', 'gt', 'gte', 'lt', 'lte']),
      value: z
        .string()
        .max(1024)
        .meta({
          description: 'Segment-wise version, or @latest for firezone.last_seen_version only',
        }),
    }),
  ])
  .meta({
    description:
      'One typed comparison. Each alternative enumerates valid fields, their\noperators, and the corresponding value type. All keys are explicit;\nunknown keys are rejected. Provider comparisons optionally accept `rows`;\nFirezone device comparisons do not.\n\nValue length limits are enforced in bytes by the policy parser, including\neach string in a list. The parser additionally checks regex syntax,\nversions, CIDR address families, positive durations, and the `@latest`\nmacro. See PolicyPostureNode for platform and missing-data semantics.\n',
    examples: [{ field: 'intune.compliance_state', op: 'is', rows: 'all', value: 'compliant' }],
  })

export type PolicyPostureLeaf = z.infer<typeof PolicyPostureLeafSchema>

type PolicyPostureNodeType =
  | z.infer<typeof PolicyPostureAndSchema>
  | z.infer<typeof PolicyPostureOrSchema>
  | z.infer<typeof PolicyPostureNotSchema>
  | z.infer<typeof PolicyPostureLeafSchema>

export const PolicyPostureNodeSchema: z.ZodType<PolicyPostureNodeType> = z
  .xor([
    z.lazy(() => PolicyPostureAndSchema),
    z.lazy(() => PolicyPostureOrSchema),
    z.lazy(() => PolicyPostureNotSchema),
    PolicyPostureLeafSchema,
  ])
  .meta({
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
  })

export type PolicyPostureNode = z.infer<typeof PolicyPostureNodeSchema>

type PolicyPostureAndType = { and: z.infer<typeof PolicyPostureNodeSchema>[] }

export const PolicyPostureAndSchema: z.ZodType<PolicyPostureAndType> = z
  .strictObject({
    and: z
      .array(z.lazy(() => PolicyPostureNodeSchema))
      .min(1)
      .max(100),
  })
  .meta({ description: 'Every applicable child expression must hold. Contains no other keys.' })

export type PolicyPostureAnd = z.infer<typeof PolicyPostureAndSchema>

type PolicyPostureOrType = { or: z.infer<typeof PolicyPostureNodeSchema>[] }

export const PolicyPostureOrSchema: z.ZodType<PolicyPostureOrType> = z
  .strictObject({
    or: z
      .array(z.lazy(() => PolicyPostureNodeSchema))
      .min(1)
      .max(100),
  })
  .meta({
    description: 'At least one applicable child expression must hold. Contains no other keys.',
  })

export type PolicyPostureOr = z.infer<typeof PolicyPostureOrSchema>

type PolicyPostureNotType = { not: z.infer<typeof PolicyPostureNodeSchema> }

export const PolicyPostureNotSchema: z.ZodType<PolicyPostureNotType> = z
  .strictObject({ not: z.lazy(() => PolicyPostureNodeSchema) })
  .meta({ description: 'Negates one applicable expression. Contains no other keys.' })

export type PolicyPostureNot = z.infer<typeof PolicyPostureNotSchema>

export const PolicyCreateParamsSchema = z
  .object({
    conditions: z
      .array(PolicyConditionSchema)
      .meta({
        description: 'Conditions that must be satisfied for the Policy to grant access',
        examples: [
          [{ operator: 'is_in', property: 'remote_ip_location_region', values: ['US', 'CA'] }],
        ],
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Policy Description', examples: ['Policy to allow something'] })
      .exactOptional(),
    device_trust: z
      .enum(['none', 'organization'])
      .default('none')
      .meta({
        description:
          "The certificate the Client must present on its current connection. `none` asks for none. `organization` asks for one that chains to one of the account's trust anchors, and returns 422 when the account has no trust anchors.",
        examples: ['none'],
      })
      .exactOptional(),
    flow_log_uploads_enabled: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether flow logs are reported for connections authorized by this Policy. Defaults to true. Always false for Internet Resource policies.',
        examples: [true],
      })
      .exactOptional(),
    group_id: z
      .uuid()
      .meta({ description: 'Group ID', examples: ['88eae9ce-9179-48c6-8430-770e38dd4775'] }),
    is_disabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the Policy is disabled. A disabled Policy grants no access but is otherwise retained. Defaults to false.',
        examples: [false],
      })
      .exactOptional(),
    postures: z
      .union([PolicyPostureNodeSchema, z.literal(null).nullable()])
      .nullable()
      .meta({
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
      })
      .exactOptional(),
    require_attestation: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Deprecated: use `device_trust`. `true` is `organization` and `false` is `none`. Ignored when `device_trust` is also given.',
        examples: [false],
        deprecated: true,
      })
      .exactOptional(),
    resource_id: z
      .uuid()
      .meta({ description: 'Resource ID', examples: ['a9f60587-793c-46ae-8525-597f43ab2fb1'] }),
  })
  .meta({ description: 'Policy attributes accepted when creating a Policy' })

export type PolicyCreateParams = z.infer<typeof PolicyCreateParamsSchema>

export const StringListProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'string field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['is_in', 'is_not_in']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z.array(z.string().max(1024)).min(1).max(100),
})

export type StringListProviderComparison = z.infer<typeof StringListProviderComparisonSchema>

export const SantaDeviceSchema = z
  .object({
    account_id: z.uuid(),
    configured_client_mode: z.string().nullable(),
    first_seen_at: z.iso.datetime({ offset: true }).nullable(),
    hostname: z.string().nullable(),
    id: z.uuid(),
    inserted_at: z.iso.datetime({ offset: true }).nullable(),
    last_preflight_at: z.iso.datetime({ offset: true }).nullable(),
    last_preflight_ip: z.string().nullable(),
    last_seen_client_mode: z.string().nullable(),
    last_sync_at: z.iso.datetime({ offset: true }).nullable(),
    machine_model: z.string().nullable(),
    os_build: z.string().nullable(),
    os_type: z.string().nullable(),
    os_version: z.string().nullable(),
    posture_provider_id: z.uuid(),
    primary_user: z.string().nullable(),
    primary_user_groups: z.array(z.string()).nullable(),
    rule_sync_at: z.iso.datetime({ offset: true }).nullable(),
    santa_id: z.string(),
    santa_version: z.string().nullable(),
    santanetd_version: z.string().nullable(),
    serial_number: z.string().nullable(),
    sip_status: z.int().nullable(),
    synced_at: z.iso.datetime({ offset: true }),
    tags: z.array(z.string()).nullable(),
    temporary_admin_mode_ends_at: z.iso.datetime({ offset: true }).nullable(),
    temporary_admin_mode_user: z.string().nullable(),
    temporary_monitor_mode_ends_at: z.iso.datetime({ offset: true }).nullable(),
    updated_at: z.iso.datetime({ offset: true }).nullable(),
  })
  .meta({ description: 'Santa host synced from North Pole Security Workshop' })

export type SantaDevice = z.infer<typeof SantaDeviceSchema>

export const IntunePostureProviderSchema = z
  .object({
    account_id: z.uuid(),
    disabled_reason: z.string().nullable(),
    error_message: z.string().nullable(),
    errored_at: z.iso.datetime({ offset: true }).nullable(),
    id: z.uuid(),
    inserted_at: z.iso.datetime({ offset: true }),
    is_disabled: z.boolean(),
    is_verified: z.boolean(),
    name: z.string(),
    synced_at: z.iso.datetime({ offset: true }).nullable(),
    tenant_id: z.string(),
    type: z.literal('intune'),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .meta({ description: 'Microsoft Intune posture provider' })

export type IntunePostureProvider = z.infer<typeof IntunePostureProviderSchema>

export const IntunePostureProviderListResponseSchema = z.object({
  data: z.array(IntunePostureProviderSchema).exactOptional(),
  metadata: PaginationMetadataSchema.exactOptional(),
})

export type IntunePostureProviderListResponse = z.infer<
  typeof IntunePostureProviderListResponseSchema
>

export const DatetimeScalarProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'datetime field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['before', 'after']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z.iso.datetime({ offset: true }).max(1024),
})

export type DatetimeScalarProviderComparison = z.infer<
  typeof DatetimeScalarProviderComparisonSchema
>

export const SantaPostureProviderSchema = z
  .object({
    account_id: z.uuid(),
    api_url: z.url(),
    disabled_reason: z.string().nullable(),
    error_message: z.string().nullable(),
    errored_at: z.iso.datetime({ offset: true }).nullable(),
    id: z.uuid(),
    inserted_at: z.iso.datetime({ offset: true }),
    is_disabled: z.boolean(),
    is_verified: z.boolean(),
    name: z.string(),
    synced_at: z.iso.datetime({ offset: true }).nullable(),
    type: z.literal('santa'),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .meta({ description: 'Santa posture provider backed by North Pole Security Workshop' })

export type SantaPostureProvider = z.infer<typeof SantaPostureProviderSchema>

export const VersionScalarProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'version field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['is', 'is_not', 'gt', 'gte', 'lt', 'lte']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z
    .string()
    .max(1024)
    .meta({ description: 'Segment-wise version, or @latest for firezone.last_seen_version only' }),
})

export type VersionScalarProviderComparison = z.infer<typeof VersionScalarProviderComparisonSchema>

export const BooleanScalarProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'boolean field; see PolicyPostureNode for platform applicability' }),
  op: z.literal('is'),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z.boolean(),
})

export type BooleanScalarProviderComparison = z.infer<typeof BooleanScalarProviderComparisonSchema>

export const StringArrayScalarProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'string_array field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['contains', 'does_not_contain']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z.string().max(1024),
})

export type StringArrayScalarProviderComparison = z.infer<
  typeof StringArrayScalarProviderComparisonSchema
>

export const OktaAuthProviderSchema = z
  .object({
    account_id: z
      .uuid()
      .meta({ description: 'Account ID', examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'] }),
    client_id: z.string().meta({ description: 'Client ID', examples: ['0oa1b2c3d4e5EXAMPLE'] }),
    client_session_lifetime_secs: z
      .int()
      .nullable()
      .meta({
        description: 'Client session lifetime in seconds. Null when the account default applies.',
        examples: [604800],
      }),
    context: z
      .enum(['clients_and_portal', 'clients_only', 'portal_only'])
      .meta({ description: 'Context', examples: ['clients_and_portal'] }),
    id: z
      .uuid()
      .meta({ description: 'Provider ID', examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation timestamp', examples: ['2025-01-01T00:00:00Z'] }),
    is_default: z.boolean().meta({ description: 'Whether provider is default', examples: [false] }),
    is_disabled: z
      .boolean()
      .meta({ description: 'Whether provider is disabled', examples: [false] }),
    issuer: z.string().meta({ description: 'Issuer', examples: ['https://example.okta.com'] }),
    name: z.string().meta({ description: 'Provider name', examples: ['Okta'] }),
    okta_domain: z.string().meta({ description: 'Okta domain', examples: ['example.okta.com'] }),
    portal_session_lifetime_secs: z
      .int()
      .nullable()
      .meta({
        description: 'Portal session lifetime in seconds. Null when the account default applies.',
        examples: [28800],
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Update timestamp', examples: ['2025-01-15T10:30:00Z'] }),
  })
  .meta({ description: 'Okta Auth Provider' })

export type OktaAuthProvider = z.infer<typeof OktaAuthProviderSchema>

export const GatewaySchema = z
  .object({
    gateway_token_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'ID of the token this Gateway last connected with. Null until the Gateway connects for the first time.',
        examples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'],
      }),
    id: z
      .uuid()
      .meta({ description: 'Gateway ID', examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ipv4: z
      .string()
      .meta({
        description: 'Tunnel IPv4 address (see last_seen_remote_ip for the public IP)',
        examples: ['100.64.0.1'],
      }),
    ipv6: z
      .string()
      .meta({
        description: 'Tunnel IPv6 address (see last_seen_remote_ip for the public IP)',
        examples: ['fd00:2021:1111::1'],
      }),
    last_seen_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'Timestamp of the latest connection',
        examples: ['2025-01-01T00:00:00Z'],
      }),
    last_seen_remote_ip: z
      .string()
      .nullable()
      .meta({ description: 'Remote IP from the latest session', examples: ['198.51.100.10'] }),
    last_seen_remote_ip_location_city: z
      .string()
      .nullable()
      .meta({ description: 'Remote IP city from the latest session', examples: ['San Francisco'] }),
    last_seen_remote_ip_location_lat: z
      .number()
      .nullable()
      .meta({ description: 'Remote IP latitude from the latest session', examples: [37.7749] }),
    last_seen_remote_ip_location_lon: z
      .number()
      .nullable()
      .meta({ description: 'Remote IP longitude from the latest session', examples: [-122.4194] }),
    last_seen_remote_ip_location_region: z
      .string()
      .nullable()
      .meta({ description: 'Remote IP region from the latest session', examples: ['US-CA'] }),
    last_seen_user_agent: z
      .string()
      .nullable()
      .meta({
        description: 'User agent from the latest session',
        examples: ['Linux/6.1.0 connlib/1.5.0'],
      }),
    last_seen_version: z
      .string()
      .nullable()
      .meta({ description: 'Gateway version from the latest session', examples: ['1.5.0'] }),
    name: z.string().meta({ description: 'Gateway Name', examples: ['vpc-us-east'] }),
    online: z.boolean().meta({ description: 'Online status of Gateway', examples: [true] }),
    public_key: z
      .string()
      .nullable()
      .meta({
        description: 'WireGuard public key from the latest session',
        examples: ['WdKAyoA45xJllRUYnFhI5+Y4EjSTs50MzYYHfrIhVAc='],
      }),
    rotated_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'When the token identified by `gateway_token_id` was rotated out. Null in the normal case. When set, a replacement token has been minted and this one stays valid only until the Gateway connects with the replacement or 4 hours elapse from this timestamp, whichever comes first - so a non-null value means a rotation is pending and the Gateway has not picked it up yet.',
      }),
  })
  .meta({ description: 'Gateway' })

export type Gateway = z.infer<typeof GatewaySchema>

export const GatewayResponseSchema = z
  .object({ data: GatewaySchema.exactOptional() })
  .meta({ description: 'Response schema for single Gateway' })

export type GatewayResponse = z.infer<typeof GatewayResponseSchema>

export const DeviceMembershipCriteriaSchema = z
  .xor([
    z
      .strictObject({
        device: z.strictObject({
          field: z.literal('id'),
          op: z.literal('in'),
          value: z.array(z.uuid()).meta({ description: 'Client IDs' }),
        }),
      })
      .meta({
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
      }),
    z
      .strictObject({
        device: z.strictObject({
          field: z.literal('actor_id'),
          op: z.literal('eq'),
          value: z.strictObject({ subject: z.literal('actor_id') }),
        }),
      })
      .meta({
        description: 'The Clients of the Actor asking for access',
        examples: [{ device: { field: 'actor_id', op: 'eq', value: { subject: 'actor_id' } } }],
      }),
    z
      .strictObject({
        device: z.strictObject({
          field: z.literal('account_id'),
          op: z.literal('eq'),
          value: z.strictObject({ subject: z.literal('account_id') }),
        }),
      })
      .meta({
        description: 'Every Client in the Account',
        examples: [{ device: { field: 'account_id', op: 'eq', value: { subject: 'account_id' } } }],
      }),
    z
      .strictObject({
        actor_group: z.strictObject({
          field: z.literal('id'),
          op: z.literal('eq'),
          value: z.uuid().meta({ description: 'Group ID' }),
        }),
      })
      .meta({
        description: 'The Clients of every Actor in one Group',
        examples: [
          { actor_group: { field: 'id', op: 'eq', value: 'b3a1c6e2-5f4d-4e7a-9c8b-1d2e3f4a5b6c' } },
        ],
      }),
  ])
  .meta({
    description:
      'Who a `device_pool` Resource holds. Required for a device pool, absent for every\nother Resource type.\n\nThe object has exactly one key, naming where the field lives: `device` is the\nClient row itself, and `actor_group` is a group the Client\'s owner belongs to.\nThe value is one rule comparing a field against either a literal or an attribute\nof the Actor asking for access. More sources can be added later without changing\nthe rules already stored.\n\nThe four rules the API accepts, and who each one holds:\n\n    {"device": {"field": "id", "op": "in", "value": ["<client id>", ...]}}\n    {"device": {"field": "actor_id", "op": "eq", "value": {"subject": "actor_id"}}}\n    {"device": {"field": "account_id", "op": "eq", "value": {"subject": "account_id"}}}\n    {"actor_group": {"field": "id", "op": "eq", "value": "<group id>"}}\n\nIn order: exactly the Clients named, the asking Actor\'s own Clients, every Client\nin the Account, and the Clients of every Actor in one Group.\n\nEditing the list of Clients the first rule names drops the connections to the\nClients removed and leaves every other connection through the pool alone.\n\nEvery other change to this field is a breaking update, because any Client can move\nin or out of the pool: every active connection through the pool is dropped, and\nClients reconnect to the members they may still reach.\n\nClients older than the device-pool protocol only understand a pool that names its\nmembers, so they are sent the first rule and never the other three.\n',
    examples: [{ device: { field: 'actor_id', op: 'eq', value: { subject: 'actor_id' } } }],
  })

export type DeviceMembershipCriteria = z.infer<typeof DeviceMembershipCriteriaSchema>

export const ResourceFilterSchema = z
  .object({
    ports: z
      .array(z.string())
      .meta({
        description:
          'Port numbers or ranges (e.g. `80` or `8000 - 9000`) the filter allows. Not applicable to `icmp`.',
        examples: [['80', '443', '8000 - 9000']],
      })
      .exactOptional(),
    protocol: z
      .enum(['tcp', 'udp', 'icmp'])
      .meta({ description: 'Transport protocol the filter applies to', examples: ['tcp'] }),
  })
  .meta({ description: 'Traffic filter restricting the protocols and ports the Resource exposes' })

export type ResourceFilter = z.infer<typeof ResourceFilterSchema>

export const ResourceCreateRequestSchema = z
  .object({
    resource: z.object({
      address: z
        .string()
        .nullable()
        .meta({
          description:
            'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
          examples: ['10.0.0.10'],
        })
        .exactOptional(),
      address_description: z
        .string()
        .nullable()
        .meta({ description: 'Resource address description', examples: ['Production Database'] })
        .exactOptional(),
      device_membership_criteria: DeviceMembershipCriteriaSchema.exactOptional(),
      filters: z
        .array(ResourceFilterSchema)
        .meta({
          description: 'Traffic filters restricting the protocols and ports the Resource exposes',
          examples: [[{ ports: ['5432'], protocol: 'tcp' }]],
        })
        .exactOptional(),
      ip_stack: z
        .enum(['ipv4_only', 'ipv6_only', 'dual'])
        .nullable()
        .meta({ description: 'IP stack type. Only supported for DNS resources.' })
        .exactOptional(),
      name: z.string().meta({ description: 'Resource name', examples: ['Prod DB'] }),
      site_id: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
          examples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'],
        })
        .exactOptional(),
      type: z
        .enum(['cidr', 'ip', 'dns', 'internet', 'device_pool'])
        .meta({
          description:
            'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
          examples: ['ip'],
        }),
    }),
  })
  .meta({
    description:
      'POST body for creating a Resource. `site_id` is required for every type except `device_pool`, which needs `device_membership_criteria` instead.',
  })

export type ResourceCreateRequest = z.infer<typeof ResourceCreateRequestSchema>

export const ClientTokenWithSecretSchema = z
  .object({
    actor_id: z
      .uuid()
      .meta({ description: 'Actor ID', examples: ['43a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration', examples: ['2025-01-15T12:34:56.789Z'] }),
    id: z
      .uuid()
      .meta({ description: 'Client Token ID', examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation timestamp', examples: ['2025-01-15T12:34:56.789Z'] }),
    token: z
      .string()
      .meta({ description: 'Encoded token secret', examples: ['secret-token-here'] }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Update timestamp', examples: ['2025-01-15T12:34:56.789Z'] }),
  })
  .meta({
    description:
      'Client Token as returned when it is created, including the encoded secret. The secret is shown once and cannot be retrieved later.',
  })

export type ClientTokenWithSecret = z.infer<typeof ClientTokenWithSecretSchema>

export const ClientTokenCreateResponseSchema = z
  .object({ data: ClientTokenWithSecretSchema.exactOptional() })
  .meta({ description: 'Response schema for a new Client Token' })

export type ClientTokenCreateResponse = z.infer<typeof ClientTokenCreateResponseSchema>

export const PostureFieldSchema = z
  .object({
    field: z
      .string()
      .meta({
        description: "Value for a leaf's `field`, as `<provider>.<attribute>`",
        examples: ['intune.compliance_state'],
      }),
    operators: z
      .array(
        z.enum([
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
        ]),
      )
      .meta({
        description: "Values for a leaf's `op` that this field accepts",
        examples: [['is', 'is_not', 'exists', 'does_not_exist']],
      }),
    platforms: z
      .array(z.enum(['windows', 'macos', 'linux', 'ios', 'android']))
      .meta({
        description:
          "Platforms the field applies to. A leaf on this field is skipped when the device's provider records place it on any other platform.",
        examples: [['windows', 'macos', 'ios', 'android']],
      }),
    provider: z
      .enum(['firezone', 'intune', 'iru', 'defender', 'santa', 'sentinelone', 'sophos'])
      .meta({ description: 'Provider the field comes from', examples: ['intune'] }),
    rows_supported: z
      .boolean()
      .meta({
        description:
          'Whether a leaf on this field accepts `rows`. False for `firezone` fields, which describe exactly one connecting device.',
        examples: [true],
      }),
    type: z
      .enum([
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
      ])
      .meta({
        description: 'Type of the field, which decides the operators and the value',
        examples: ['enum_string'],
      }),
  })
  .meta({ description: "A field a Policy's `postures` expression can test" })

export type PostureField = z.infer<typeof PostureFieldSchema>

export const DefenderPostureProviderSchema = z
  .object({
    account_id: z.uuid(),
    disabled_reason: z.string().nullable(),
    error_message: z.string().nullable(),
    errored_at: z.iso.datetime({ offset: true }).nullable(),
    id: z.uuid(),
    inserted_at: z.iso.datetime({ offset: true }),
    is_disabled: z.boolean(),
    is_verified: z.boolean(),
    name: z.string(),
    synced_at: z.iso.datetime({ offset: true }).nullable(),
    tenant_id: z.string(),
    type: z.literal('defender'),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .meta({ description: 'Microsoft Defender for Endpoint posture provider' })

export type DefenderPostureProvider = z.infer<typeof DefenderPostureProviderSchema>

export const GatewayCreateSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Gateway Name. Randomly generated when omitted.',
        examples: ['vpc-us-east'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Create schema for a single Gateway' })

export type GatewayCreate = z.infer<typeof GatewayCreateSchema>

export const GatewayCreateRequestSchema = z
  .object({
    gateway: GatewayCreateSchema.exactOptional(),
    issue_token: z
      .boolean()
      .default(true)
      .meta({
        description:
          "Whether to mint the Gateway's token and return it in the response. Requires the `gateway_tokens:write` scope when true.\n",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request body for provisioning a Gateway' })

export type GatewayCreateRequest = z.infer<typeof GatewayCreateRequestSchema>

export const ClientTokenSchema = z
  .object({
    actor_id: z
      .uuid()
      .meta({ description: 'Actor ID', examples: ['43a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration', examples: ['2025-01-15T12:34:56.789Z'] }),
    id: z
      .uuid()
      .meta({ description: 'Client Token ID', examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation timestamp', examples: ['2025-01-15T12:34:56.789Z'] }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Update timestamp', examples: ['2025-01-15T12:34:56.789Z'] }),
  })
  .meta({ description: 'Client Token metadata' })

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const EntraAuthProviderSchema = z
  .object({
    account_id: z
      .uuid()
      .meta({ description: 'Account ID', examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'] }),
    client_session_lifetime_secs: z
      .int()
      .nullable()
      .meta({
        description: 'Client session lifetime in seconds. Null when the account default applies.',
        examples: [604800],
      }),
    context: z
      .enum(['clients_and_portal', 'clients_only', 'portal_only'])
      .meta({ description: 'Context', examples: ['clients_and_portal'] }),
    email_claim: z
      .enum(['email', 'upn', 'preferred_username'])
      .meta({ description: 'OIDC claim to use as email', examples: ['upn'] }),
    id: z
      .uuid()
      .meta({ description: 'Provider ID', examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation timestamp', examples: ['2025-01-01T00:00:00Z'] }),
    is_default: z.boolean().meta({ description: 'Whether provider is default', examples: [false] }),
    is_disabled: z
      .boolean()
      .meta({ description: 'Whether provider is disabled', examples: [false] }),
    name: z.string().meta({ description: 'Provider name', examples: ['Entra'] }),
    portal_session_lifetime_secs: z
      .int()
      .nullable()
      .meta({
        description: 'Portal session lifetime in seconds. Null when the account default applies.',
        examples: [28800],
      }),
    sign_in_tenant_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Verified tenant ID whose sign-in endpoint users authenticate through, so that B2B guest users of that tenant can sign in. Null when users authenticate through their home tenant.',
        examples: ['12345678-1234-1234-1234-123456789012'],
        readOnly: true,
      }),
    tenant_ids: z
      .array(z.uuid())
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'Verified Entra tenant IDs allowed to authenticate through this provider',
        examples: [['12345678-1234-1234-1234-123456789012']],
        readOnly: true,
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Update timestamp', examples: ['2025-01-15T10:30:00Z'] }),
  })
  .meta({ description: 'Entra Auth Provider' })

export type EntraAuthProvider = z.infer<typeof EntraAuthProviderSchema>

export const StringArrayListProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'string_array field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['contains_any_of', 'contains_all_of']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z.array(z.string().max(1024)).min(1).max(100),
})

export type StringArrayListProviderComparison = z.infer<
  typeof StringArrayListProviderComparisonSchema
>

export const StringNoValueProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'string field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['exists', 'does_not_exist']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z
    .literal(null)
    .nullable()
    .meta({ description: 'Omit value or use null for this operator' })
    .exactOptional(),
})

export type StringNoValueProviderComparison = z.infer<typeof StringNoValueProviderComparisonSchema>

export const EntraAuthProviderResponseSchema = z
  .object({ data: EntraAuthProviderSchema.exactOptional() })
  .meta({ description: 'Response schema for single Entra Auth Provider' })

export type EntraAuthProviderResponse = z.infer<typeof EntraAuthProviderResponseSchema>

export const ClientTokenCreateSchema = z
  .object({
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration', examples: ['2025-01-15T12:34:56.789Z'] }),
  })
  .meta({ description: 'Client Token attributes' })

export type ClientTokenCreate = z.infer<typeof ClientTokenCreateSchema>

export const ClientTokenRequestSchema = z
  .object({ client_token: ClientTokenCreateSchema })
  .meta({ description: 'POST body for creating a Client Token' })

export type ClientTokenRequest = z.infer<typeof ClientTokenRequestSchema>

export const DatetimeNoValueDeviceComparisonSchema = z.strictObject({
  field: z
    .literal('firezone.last_attested_at')
    .meta({ description: 'datetime field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['exists', 'does_not_exist']),
  value: z
    .literal(null)
    .nullable()
    .meta({ description: 'Omit value or use null for this operator' })
    .exactOptional(),
})

export type DatetimeNoValueDeviceComparison = z.infer<typeof DatetimeNoValueDeviceComparisonSchema>

export const ExternalIdentitySchema = z
  .object({
    account_id: z
      .uuid()
      .meta({ description: 'Account ID', examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'] }),
    actor_id: z
      .uuid()
      .meta({ description: 'Actor ID', examples: ['cdfa97e6-cca1-41db-8fc7-864daedb46df'] }),
    directory_id: z
      .uuid()
      .nullable()
      .meta({
        description: 'Directory UUID reference',
        examples: ['9f8e7d6c-5b4a-3c2b-1a0e-9f8e7d6c5b4a'],
      }),
    email: z
      .string()
      .meta({
        description: 'Email address, falling back to the IdP identifier when unset',
        examples: ['john.doe@example.com'],
      }),
    family_name: z
      .string()
      .nullable()
      .meta({ description: 'Family name', examples: ['Doe'] }),
    firezone_avatar_url: z
      .string()
      .nullable()
      .meta({
        description: 'Firezone-hosted avatar URL',
        examples: ['https://avatars.firezone.dev/u/2551705710219359.png'],
      }),
    given_name: z
      .string()
      .nullable()
      .meta({ description: 'Given name', examples: ['John'] }),
    id: z
      .uuid()
      .meta({
        description: 'External Identity ID',
        examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
      }),
    idp_id: z
      .string()
      .meta({
        description: 'IDP-specific identifier for this identity',
        examples: ['2551705710219359'],
      }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation timestamp', examples: ['2025-01-01T00:00:00Z'] }),
    issuer: z
      .string()
      .meta({
        description:
          "Identity issuer URL (e.g., 'https://accounts.google.com', 'https://company.okta.com')",
        examples: ['https://accounts.google.com'],
      }),
    middle_name: z.string().nullable().meta({ description: 'Middle name' }),
    name: z
      .string()
      .nullable()
      .meta({ description: 'Full name', examples: ['John Doe'] }),
    nickname: z.string().nullable().meta({ description: 'Nickname' }),
    picture: z
      .string()
      .nullable()
      .meta({
        description:
          'Profile picture URL, from the identity provider at sign-in or else from directory sync',
        examples: ['https://example.com/avatar.jpg'],
      }),
    preferred_username: z
      .string()
      .nullable()
      .meta({ description: 'Preferred username', examples: ['jdoe'] }),
    profile: z.string().nullable().meta({ description: 'Profile URL' }),
    synced_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Last sync timestamp', examples: ['2025-01-15T10:30:00Z'] }),
  })
  .meta({ description: 'External Identity' })

export type ExternalIdentity = z.infer<typeof ExternalIdentitySchema>

export const IntuneDeviceResponseSchema = z.object({ data: IntuneDeviceSchema.exactOptional() })

export type IntuneDeviceResponse = z.infer<typeof IntuneDeviceResponseSchema>

export const ClientPutSchema = z
  .object({
    name: z.string().meta({ description: 'Client Name', examples: ["John's Macbook Air"] }),
    slug: z
      .string()
      .meta({
        description:
          'DNS label the Client is reached at under `firezone.network`, unique within the Account. One to 63 lowercase letters, digits or hyphens, starting and ending with a letter or digit. Left as it is when omitted.',
        examples: ['johns-macbook-air'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Put schema for updating a single Client' })

export type ClientPut = z.infer<typeof ClientPutSchema>

export const ClientPutRequestSchema = z
  .object({ client: ClientPutSchema })
  .meta({ description: 'PUT body for updating a Client' })

export type ClientPutRequest = z.infer<typeof ClientPutRequestSchema>

export const OktaDirectorySchema = z
  .object({
    account_id: z
      .uuid()
      .meta({ description: 'Account ID', examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'] }),
    client_id: z.string().meta({ description: 'Client ID', examples: ['0oa1b2c3d4e5EXAMPLE'] }),
    disabled_reason: z.string().nullable().meta({ description: 'Reason for disabling' }),
    error_message: z.string().nullable().meta({ description: 'Last error message' }),
    errored_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Last error timestamp' }),
    id: z
      .uuid()
      .meta({ description: 'Directory ID', examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation timestamp', examples: ['2025-01-01T00:00:00Z'] }),
    is_disabled: z
      .boolean()
      .meta({ description: 'Whether directory is disabled', examples: [false] }),
    kid: z.string().meta({ description: 'Key ID', examples: ['kid-2f8a1c9e'] }),
    name: z.string().meta({ description: 'Directory name', examples: ['Okta'] }),
    okta_domain: z.string().meta({ description: 'Okta domain', examples: ['example.okta.com'] }),
    synced_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Last sync timestamp', examples: ['2025-01-15T10:30:00Z'] }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Update timestamp', examples: ['2025-01-15T10:30:00Z'] }),
  })
  .meta({ description: 'Okta Directory' })

export type OktaDirectory = z.infer<typeof OktaDirectorySchema>

export const OktaDirectoryResponseSchema = z
  .object({ data: OktaDirectorySchema.exactOptional() })
  .meta({ description: 'Response schema for single Okta Directory' })

export type OktaDirectoryResponse = z.infer<typeof OktaDirectoryResponseSchema>

export const GatewaySessionSubjectSchema = z
  .object({
    gateway_id: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier of the Gateway the session was established from.' }),
    ip: z.string().nullable().meta({ description: 'IP address the session came from.' }),
    ip_city: z.string().nullable().meta({ description: 'Geo-located city for `ip`, if known.' }),
    ip_lat: z.number().nullable().meta({ description: 'Geo-located latitude for `ip`, if known.' }),
    ip_lon: z
      .number()
      .nullable()
      .meta({ description: 'Geo-located longitude for `ip`, if known.' }),
    ip_region: z
      .string()
      .nullable()
      .meta({ description: 'Geo-located region for `ip`, if known.' }),
    token_id: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier of the Gateway token the session was established with.' }),
    user_agent: z.string().nullable().meta({ description: 'User agent reported by the Gateway.' }),
  })
  .meta({
    description:
      'Subject of a session created by a Gateway (`context: "gateway"`).\n\nA Gateway authenticates with a token rather than as an actor, so no actor\nfields are recorded.\n',
  })

export type GatewaySessionSubject = z.infer<typeof GatewaySessionSubjectSchema>

export const GatewayTokenSchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description: 'Gateway Token ID',
        examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
      }),
    token: z.string().meta({ description: 'Gateway Token', examples: ['secret-token-here'] }),
  })
  .meta({ description: 'Gateway Token' })

export type GatewayToken = z.infer<typeof GatewayTokenSchema>

export const GatewayTokenResponseSchema = z
  .object({ data: GatewayTokenSchema.exactOptional() })
  .meta({ description: 'Response schema for a new Gateway Token' })

export type GatewayTokenResponse = z.infer<typeof GatewayTokenResponseSchema>

export const GatewayUpdateSchema = z
  .object({ name: z.string().meta({ description: 'Gateway Name', examples: ['vpc-us-east'] }) })
  .meta({ description: 'Update schema for a single Gateway' })

export type GatewayUpdate = z.infer<typeof GatewayUpdateSchema>

export const GatewayUpdateRequestSchema = z
  .object({ gateway: GatewayUpdateSchema })
  .meta({ description: 'Request body for updating a Gateway' })

export type GatewayUpdateRequest = z.infer<typeof GatewayUpdateRequestSchema>

export const SophosPostureProviderSchema = z
  .object({
    account_id: z.uuid(),
    client_id: z.string(),
    data_region_url: z.url(),
    disabled_reason: z.string().nullable(),
    error_message: z.string().nullable(),
    errored_at: z.iso.datetime({ offset: true }).nullable(),
    id: z.uuid(),
    inserted_at: z.iso.datetime({ offset: true }),
    is_disabled: z.boolean(),
    is_verified: z.boolean(),
    name: z.string(),
    synced_at: z.iso.datetime({ offset: true }).nullable(),
    tenant_id: z.string(),
    type: z.literal('sophos'),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .meta({ description: 'Sophos XDR posture provider' })

export type SophosPostureProvider = z.infer<typeof SophosPostureProviderSchema>

export const GroupCreateRequestSchema = z
  .object({
    group: z.object({
      name: z.string().meta({ description: 'Group Name', examples: ['Engineering'] }),
    }),
  })
  .meta({ description: 'POST body for creating a Group' })

export type GroupCreateRequest = z.infer<typeof GroupCreateRequestSchema>

export const SubjectSchema = z
  .object({
    actor_email: z
      .string()
      .nullable()
      .meta({ description: 'Email address of the actor, if any.', examples: ['admin@example.com'] })
      .exactOptional(),
    actor_id: z
      .uuid()
      .meta({
        description: 'Identifier of the actor that initiated the action.',
        examples: ['84e7f82f-831a-4a9d-8f17-c66c2bb6e205'],
      })
      .exactOptional(),
    actor_name: z
      .string()
      .meta({ description: 'Display name of the actor.', examples: ['Admin User'] })
      .exactOptional(),
    actor_type: z
      .enum(['account_user', 'account_admin_user', 'service_account', 'api_client'])
      .meta({ description: 'Type of the actor.', examples: ['account_admin_user'] })
      .exactOptional(),
    attested_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the device last attested, snapshotted for this subject. Does not imply the current connection attested. Omitted when absent.',
      })
      .exactOptional(),
    attested_cert_fingerprint: z
      .string()
      .meta({
        description:
          "Certificate fingerprint from the device's last attestation. Omitted when absent.",
      })
      .exactOptional(),
    attested_cert_issuer: z
      .string()
      .meta({
        description:
          "Base64-encoded DER X.509 issuer Name from the device's last attestation. Omitted when absent.",
      })
      .exactOptional(),
    attested_cert_serial: z
      .string()
      .meta({
        description: "Certificate serial from the device's last attestation. Omitted when absent.",
      })
      .exactOptional(),
    attested_device_serial: z
      .string()
      .meta({
        description: "Device serial from the device's last attestation. Omitted when absent.",
      })
      .exactOptional(),
    attested_device_uuid: z
      .string()
      .meta({ description: "Device UUID from the device's last attestation. Omitted when absent." })
      .exactOptional(),
    attested_mdm_device_id: z
      .string()
      .meta({
        description: "MDM device ID from the device's last attestation. Omitted when absent.",
      })
      .exactOptional(),
    auth_provider_id: z
      .uuid()
      .nullable()
      .meta({
        description: 'Identifier of the authentication provider that authenticated the actor.',
        examples: ['98776234-1234-5678-9012-345678901234'],
      })
      .exactOptional(),
    ip: z
      .string()
      .nullable()
      .meta({ description: 'IP address the action originated from.', examples: ['1.2.3.4'] })
      .exactOptional(),
    ip_city: z
      .string()
      .nullable()
      .meta({ description: 'Geo-located city for `ip`, if known.', examples: ['San Francisco'] })
      .exactOptional(),
    ip_lat: z
      .number()
      .nullable()
      .meta({ description: 'Geo-located latitude for `ip`, if known.', examples: [37.7749] })
      .exactOptional(),
    ip_lon: z
      .number()
      .nullable()
      .meta({ description: 'Geo-located longitude for `ip`, if known.', examples: [-122.4194] })
      .exactOptional(),
    ip_region: z
      .string()
      .nullable()
      .meta({ description: 'Geo-located region for `ip`, if known.', examples: ['California'] })
      .exactOptional(),
    user_agent: z
      .string()
      .nullable()
      .meta({
        description: 'User agent of the client that initiated the action.',
        examples: ['Mozilla/5.0'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Identifies the actor and request context that initiated an action.\n\nUsed to describe the principal behind an audit log entry, an authorized\nflow, or any other event surfaced through the API. May be `null` when\nthe action originated outside the context of a Firezone session.\n',
  })

export type Subject = z.infer<typeof SubjectSchema>

export const ChangeLogSchema = z
  .object({
    after: z
      .any()
      .nullable()
      .meta({
        description:
          'The state of the object after the change. `null` for `delete`\nevents. Sensitive fields such as tokens, secrets, and password\nhashes are replaced with the literal string `"[redacted]"`.\n',
        examples: [{ name: 'Jane Smith' }],
      }),
    before: z
      .any()
      .nullable()
      .meta({
        description:
          'The state of the object before the change. `null` for `insert`\nevents. Sensitive fields such as tokens, secrets, and password\nhashes are replaced with the literal string `"[redacted]"`.\n',
        examples: [{ name: 'Jane Doe' }],
      }),
    log_id: z
      .string()
      .meta({
        description:
          'Opaque identifier for the audit log entry. A 24-character lowercase\nhexadecimal string starting with `c`, lexicographically sortable\nwithin an account and aligned with the order changes were committed.\n',
        examples: ['c00060db0c2c8eb400000000'],
      }),
    object: z
      .string()
      .meta({ description: 'The kind of object that was changed.', examples: ['actors'] }),
    operation: z
      .enum(['insert', 'update', 'delete'])
      .meta({ description: 'The kind of change that was applied.', examples: ['update'] }),
    subject: SubjectSchema,
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'RFC 3339 timestamp identifying when the change was committed.',
        examples: ['2026-05-26T12:34:56.789Z'],
      }),
    type: z.literal('change').meta({ examples: ['change'] }),
  })
  .meta({
    description:
      'A single entry from the account audit log.\n\nEach entry records one create, update, or delete event against an\naccount-scoped object.\n',
  })

export type ChangeLog = z.infer<typeof ChangeLogSchema>

export const ClientSessionSubjectSchema = z
  .object({
    actor_email: z
      .string()
      .nullable()
      .meta({
        description: 'Email address of the actor, if any.',
        examples: ['admin@example.com'],
      }),
    actor_id: z
      .uuid()
      .meta({
        description: 'Identifier of the actor that initiated the action.',
        examples: ['84e7f82f-831a-4a9d-8f17-c66c2bb6e205'],
      }),
    actor_name: z
      .string()
      .meta({ description: 'Display name of the actor.', examples: ['Admin User'] }),
    actor_type: z
      .enum(['account_user', 'account_admin_user', 'service_account', 'api_client'])
      .meta({ description: 'Type of the actor.', examples: ['account_admin_user'] }),
    attested_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the device last attested, snapshotted for this subject. Does not imply the current connection attested. Omitted when absent.',
      })
      .exactOptional(),
    attested_cert_fingerprint: z
      .string()
      .meta({
        description:
          "Certificate fingerprint from the device's last attestation. Omitted when absent.",
      })
      .exactOptional(),
    attested_cert_issuer: z
      .string()
      .meta({
        description:
          "Base64-encoded DER X.509 issuer Name from the device's last attestation. Omitted when absent.",
      })
      .exactOptional(),
    attested_cert_serial: z
      .string()
      .meta({
        description: "Certificate serial from the device's last attestation. Omitted when absent.",
      })
      .exactOptional(),
    attested_device_serial: z
      .string()
      .meta({
        description: "Device serial from the device's last attestation. Omitted when absent.",
      })
      .exactOptional(),
    attested_device_uuid: z
      .string()
      .meta({ description: "Device UUID from the device's last attestation. Omitted when absent." })
      .exactOptional(),
    attested_mdm_device_id: z
      .string()
      .meta({
        description: "MDM device ID from the device's last attestation. Omitted when absent.",
      })
      .exactOptional(),
    auth_provider_id: z
      .uuid()
      .nullable()
      .meta({
        description: 'Identifier of the authentication provider that authenticated the actor.',
        examples: ['98776234-1234-5678-9012-345678901234'],
      }),
    device_id: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier of the Client the session was established from.' }),
    ip: z
      .string()
      .nullable()
      .meta({ description: 'IP address the action originated from.', examples: ['1.2.3.4'] }),
    ip_city: z
      .string()
      .nullable()
      .meta({ description: 'Geo-located city for `ip`, if known.', examples: ['San Francisco'] }),
    ip_lat: z
      .number()
      .nullable()
      .meta({ description: 'Geo-located latitude for `ip`, if known.', examples: [37.7749] }),
    ip_lon: z
      .number()
      .nullable()
      .meta({ description: 'Geo-located longitude for `ip`, if known.', examples: [-122.4194] }),
    ip_region: z
      .string()
      .nullable()
      .meta({ description: 'Geo-located region for `ip`, if known.', examples: ['California'] }),
    token_id: z
      .uuid()
      .nullable()
      .meta({ description: 'Identifier of the Client token the session was established with.' }),
    user_agent: z
      .string()
      .nullable()
      .meta({
        description: 'User agent of the client that initiated the action.',
        examples: ['Mozilla/5.0'],
      }),
  })
  .meta({
    description:
      'Subject of a session created by a Client (`context: "client"`).\n\nA `Subject` plus the Client and token the session was established with.\n',
  })

export type ClientSessionSubject = z.infer<typeof ClientSessionSubjectSchema>

export const SessionLogSchema = z
  .object({
    context: z
      .enum(['client', 'gateway', 'portal'])
      .meta({ description: 'The kind of session that was created.', examples: ['client'] }),
    log_id: z
      .string()
      .meta({
        description:
          'Opaque identifier for the Session Log entry. A 24-character\nlowercase hexadecimal string starting with `5`.\n',
        examples: ['500060db0c2c8eb400000000'],
      }),
    subject: z
      .xor([ClientSessionSubjectSchema, GatewaySessionSubjectSchema, SubjectSchema])
      .meta({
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
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'RFC 3339 timestamp identifying when the session was created.',
        examples: ['2026-05-26T12:34:56.789Z'],
      }),
    type: z.literal('session').meta({ examples: ['session'] }),
  })
  .meta({
    description:
      'A single Session Log entry, recording one Client, Gateway, or Portal\nsession that was created, along with the auth context it was created\nwith.\n',
  })

export type SessionLog = z.infer<typeof SessionLogSchema>

export const FlowLogSchema = z
  .object({
    log_id: z
      .string()
      .meta({
        description:
          'Opaque identifier for the Flow Log entry. A 24-character lowercase\nhexadecimal string starting with `f`.\n',
        examples: ['f00060db0c2c8eb400000000'],
      }),
    initiator_device_id: z
      .uuid()
      .meta({
        description: 'ID of the Client that opened the flow. Always a Client.',
        examples: ['11e7f82f-831a-4a9d-8f17-c66c2bb6e205'],
      }),
    last_packet: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When the last packet was seen. Null while the flow is open.',
        examples: ['2026-05-26T12:33:58.000Z'],
      }),
    inner_dst_ip: z
      .string()
      .meta({
        description: 'Tunnel IP of the responder, on both entries of the flow.',
        examples: ['10.0.0.5'],
      }),
    initiator_auth_provider_id: z
      .uuid()
      .nullable()
      .meta({
        description: 'ID of the Auth Provider the initiating Client authenticated with.\n',
        examples: ['7b2c1e40-9f3a-4d21-8c5e-1a2b3c4d5e6f'],
      }),
    initiator_device_uuid: z
      .string()
      .nullable()
      .meta({
        description: 'Device UUID reported by the initiating Client.',
        examples: ['0C4A8D24-FA9F-4E56-9B57-40D0D46A245E'],
      }),
    flow_end: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'RFC 3339 timestamp of when the flow ended. Null while the flow is open.',
        examples: ['2026-05-26T12:34:00.000Z'],
      }),
    initiator_device_identifier_for_vendor: z
      .string()
      .nullable()
      .meta({ description: 'Vendor identifier reported by the initiating Client.' }),
    policy_authorization_id: z
      .uuid()
      .meta({
        description: 'ID of the Policy Authorization that permitted the flow.',
        examples: ['6fa1d58f-0289-42e6-a3ba-7edfa46ee2d5'],
      }),
    tx_bytes: z
      .int()
      .nullable()
      .meta({
        description:
          'Bytes sent initiator-to-responder, as counted by the reporting side. Null while the flow is open.',
        examples: [20480],
      }),
    initiator_client_version: z
      .string()
      .nullable()
      .meta({
        description: 'Firezone Client version reported by the initiating Client.',
        examples: ['1.5.1'],
      }),
    type: z.literal('flow').meta({ examples: ['flow'] }),
    rx_packets: z
      .int()
      .nullable()
      .meta({
        description:
          'Packets sent responder-to-initiator, as counted by the reporting side. Null while the flow is open.',
        examples: [100],
      }),
    initiator_device_os_name: z
      .string()
      .nullable()
      .meta({
        description: 'Operating system reported by the initiating Client.',
        examples: ['macOS'],
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'RFC 3339 timestamp identifying when the flow was ingested.',
        examples: ['2026-05-26T12:34:56.789Z'],
      }),
    role: z
      .enum(['initiator', 'responder'])
      .meta({
        description:
          'Which of the two endpoints reported this entry: `initiator` means\n`initiator_device_id` wrote it, `responder` means\n`responder_device_id` did. Gateways always report `responder`;\n  Clients report either role.\n',
        examples: ['responder'],
      }),
    tx_packets: z
      .int()
      .nullable()
      .meta({
        description:
          'Packets sent initiator-to-responder, as counted by the reporting side. Null while the flow is open.',
        examples: [80],
      }),
    inner_dst_port: z.int().meta({ examples: [443] }),
    initiator_device_firebase_installation_id: z
      .string()
      .nullable()
      .meta({ description: 'Firebase installation ID reported by the initiating Client.' }),
    inner_src_ip: z
      .string()
      .meta({
        description: 'Tunnel IP of the initiator, on both entries of the flow.',
        examples: ['100.64.0.1'],
      }),
    responder_device_id: z
      .uuid()
      .meta({
        description:
          'ID of the device the flow was opened to: the Gateway serving the\nResource, or the receiving Client for device-to-device flows.\n',
        examples: ['9d3a1c40-5f2b-4c8e-9a71-0b6d4e2f8c13'],
      }),
    initiator_actor_email: z
      .string()
      .nullable()
      .meta({ examples: ['user@example.com'] }),
    protocol: z
      .enum(['tcp', 'udp'])
      .meta({ description: 'Transport protocol of the flow.', examples: ['tcp'] }),
    authorization_expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the Policy Authorization expires.',
        examples: ['2026-05-26T20:29:00.000Z'],
      }),
    outers: z
      .array(
        z.object({
          dst_ip: z.string(),
          dst_port: z.int(),
          path_activated_at: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'RFC 3339 timestamp of when the path was selected.' })
            .exactOptional(),
          src_ip: z.string().nullable().exactOptional(),
          src_port: z.int().nullable().exactOptional(),
        }),
      )
      .min(1)
      .nullable()
      .meta({
        description:
          'Outer network paths in observation order. Null while the flow is open;\nthe close report replaces it with the complete array. Source IP and\nport must either both be populated or both be absent/null. The two\nentries of a flow can disagree whenever NAT or a relay sits between\nthe peers.\n',
        examples: [
          [{ dst_ip: '198.51.100.5', dst_port: 51820, src_ip: '203.0.113.10', src_port: 51820 }],
        ],
      }),
    resource_id: z
      .uuid()
      .meta({
        description: 'ID of the Resource accessed.',
        examples: ['44e7f82f-831a-4a9d-8f17-c66c2bb6e205'],
      }),
    inner_src_port: z.int().meta({ examples: [54321] }),
    rx_bytes: z
      .int()
      .nullable()
      .meta({
        description:
          'Bytes sent responder-to-initiator, as counted by the reporting side. Null while the flow is open.',
        examples: [102400],
      }),
    authorized_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When access to the Resource was authorized.',
        examples: ['2026-05-26T12:29:00.000Z'],
      }),
    flow_start: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'RFC 3339 timestamp of when the flow began. The `begin`/`end`\nwindow matches flows whose [`flow_start`, `flow_end`) range\noverlaps it.\n',
        examples: ['2026-05-26T12:30:00.000Z'],
      }),
    initiator_device_os_version: z
      .string()
      .nullable()
      .meta({
        description: 'Operating system version reported by the initiating Client.',
        examples: ['15.5'],
      }),
    inner_domain: z
      .string()
      .nullable()
      .meta({
        description: 'Domain name for flows to DNS Resources.',
        examples: ['gitlab.company.com'],
      }),
    initiator_actor_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          "ID of the Actor who opened the flow. This is always the initiating\nClient's Actor. A Gateway has no Actor, and for device-to-device\nflows the receiving Client's own Actor is not recorded here.\n",
        examples: ['84e7f82f-831a-4a9d-8f17-c66c2bb6e205'],
      }),
    initiator_actor_name: z
      .string()
      .nullable()
      .meta({ examples: ['John Doe'] }),
    resource_address: z
      .string()
      .nullable()
      .meta({
        description: 'Resource address, when the Resource type has one.',
        examples: ['gitlab.company.com'],
      }),
    initiator_device_serial: z
      .string()
      .nullable()
      .meta({
        description: 'Device serial number reported by the initiating Client.',
        examples: ['C02ABC123'],
      }),
    resource_name: z.string().meta({ examples: ['GitLab'] }),
    policy_id: z
      .uuid()
      .meta({
        description: 'ID of the Policy that permitted the flow.',
        examples: ['46f997d1-77c8-4936-8655-8f050dffbfa4'],
      }),
  })
  .meta({
    description:
      'A single Flow Log entry, recording one network flow as accounted by one\nof its two endpoints.\n\nBoth endpoints of a flow report it independently, so a flow yields up to\ntwo entries that differ only in `role` and in the counters each side\nobserved. Every other field is oriented from the initiator regardless of\nwhich side reported the entry: `inner_src_*` is always the initiator,\n`inner_dst_*` always the responder, and `tx_*` always counts\ninitiator-to-responder traffic. `outers` records each outer network path\nin the order it was observed. Comparing the two entries of a flow is how\nreported traffic is cross-checked.\n',
  })

export type FlowLog = z.infer<typeof FlowLogSchema>

export const APIRequestLogSchema = z
  .object({
    actor_id: z
      .uuid()
      .meta({
        description: 'ID of the actor making the API or MCP request.',
        examples: ['84e7f82f-831a-4a9d-8f17-c66c2bb6e205'],
      }),
    api_token_id: z
      .uuid()
      .meta({
        description: 'ID of the API token or MCP OAuth access token used.',
        examples: ['44e7f82f-831a-4a9d-8f17-c66c2bb6e205'],
      }),
    content_length: z
      .int()
      .nullable()
      .meta({ description: 'Value of the Content-Length request header, when present.' }),
    ip: z.string().meta({ examples: ['189.172.73.1'] }),
    ip_city: z
      .string()
      .nullable()
      .meta({ examples: ['Mexico City'] }),
    ip_lat: z
      .number()
      .nullable()
      .meta({ examples: [19.4326] }),
    ip_lon: z
      .number()
      .nullable()
      .meta({ examples: [-99.1332] }),
    ip_region: z
      .string()
      .nullable()
      .meta({ examples: ['MX'] }),
    log_id: z
      .string()
      .meta({
        description:
          'Opaque identifier for the API Request Log entry. A 24-character\nlowercase hexadecimal string starting with `a`.\n',
        examples: ['a00060db0c2c8eb400000000'],
      }),
    mcp: z
      .any()
      .nullable()
      .meta({
        description:
          'MCP execution metadata, null for REST requests. tool_name is the\nrequested tool, not proof of execution. outcome is received, rejected,\nignored, protocol_response, dispatched, succeeded, or failed. A\ndispatched outcome without completion has an unknown result. method\nand path identify the dispatched REST operation; rest_status is its\nstatus and http_status is the outer response status. No arguments or\nresponse bodies are logged. A succeeded result means the REST handler\nreturned 2xx, not necessarily that it changed data.\n',
      }),
    method: z.string().meta({ description: 'HTTP request method.', examples: ['GET'] }),
    path: z.string().meta({ description: 'HTTP request path.', examples: ['/clients'] }),
    request_id: z
      .string()
      .meta({
        description: 'Request ID assigned by the server, for correlating with server logs.',
        examples: ['GBKkV1jUWuW2sJoAACkB'],
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'RFC 3339 timestamp identifying when the request was received.',
        examples: ['2026-05-26T12:34:56.789Z'],
      }),
    type: z.literal('api_request').meta({ examples: ['api_request'] }),
    user_agent: z
      .string()
      .nullable()
      .meta({ examples: ['curl/8.7.1'] }),
  })
  .meta({
    description: 'A single API Request Log entry, recording one authenticated REST API\nrequest.\n',
  })

export type APIRequestLog = z.infer<typeof APIRequestLogSchema>

export const LogSchema = z
  .xor([ChangeLogSchema, SessionLogSchema, FlowLogSchema, APIRequestLogSchema])
  .meta({
    description:
      'A single Log entry. The `type` field identifies the log stream the\nentry belongs to, which is also encoded in the first character of its\n`log_id` (`c` change, `5` session, `f` flow, `a` api_request).\n',
  })

export type Log = z.infer<typeof LogSchema>

export const DeletedClientTokenResponseSchema = z
  .object({
    data: z
      .object({
        id: z
          .uuid()
          .meta({
            description: 'Client Token ID',
            examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
          }),
      })
      .exactOptional(),
  })
  .meta({ description: 'Response schema for a deleted Client Token' })

export type DeletedClientTokenResponse = z.infer<typeof DeletedClientTokenResponseSchema>

export const EnumStringScalarProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'enum_string field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['is', 'is_not', 'contains', 'does_not_contain', 'starts_with', 'ends_with']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z.string().max(1024),
})

export type EnumStringScalarProviderComparison = z.infer<
  typeof EnumStringScalarProviderComparisonSchema
>

export const FlowLogIngestRecordSchema = z
  .xor([
    z
      .any()
      .refine(
        (val) =>
          !z.union([z.any(), z.any(), z.any(), z.any(), z.any(), z.any()]).safeParse(val).success,
      )
      .meta({
        description:
          'An open report may include paths known so far, but omits its end time and counters.',
      }),
    z
      .any()
      .meta({
        description: 'A close report includes outer paths, its end time, and all counters.',
      }),
  ])
  .meta({
    description:
      "One flow-log record reported by connlib. Attribution is supplied by the\nrequest's ingest token rather than by each record.\n",
  })

export type FlowLogIngestRecord = z.infer<typeof FlowLogIngestRecordSchema>

export const SiteSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Site ID', examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    name: z.string().meta({ description: 'Site Name', examples: ['vpc-us-east'] }),
  })
  .meta({ description: 'Site' })

export type Site = z.infer<typeof SiteSchema>

export const SiteResponseSchema = z
  .object({ data: SiteSchema.exactOptional() })
  .meta({ description: 'Response schema for single Site' })

export type SiteResponse = z.infer<typeof SiteResponseSchema>

export const ClientTokenListResponseSchema = z
  .object({
    data: z
      .array(ClientTokenSchema)
      .meta({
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
      })
      .exactOptional(),
    metadata: PaginationMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for multiple Client Tokens' })

export type ClientTokenListResponse = z.infer<typeof ClientTokenListResponseSchema>

export const IntunePostureProviderUpdateRequestSchema = z
  .object({
    intune_posture_provider: z.strictObject({
      is_disabled: z
        .boolean()
        .meta({
          description:
            'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          examples: [false],
        })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description: "Name shown to admins, unique across the account's posture providers",
          examples: ['Microsoft Intune'],
        })
        .exactOptional(),
    }),
  })
  .meta({
    description:
      'PUT/PATCH body for updating an Intune posture provider. All fields are optional; omitted fields keep their current value.',
  })

export type IntunePostureProviderUpdateRequest = z.infer<
  typeof IntunePostureProviderUpdateRequestSchema
>

export const IruPostureProviderListResponseSchema = z.object({
  data: z.array(IruPostureProviderSchema).exactOptional(),
  metadata: PaginationMetadataSchema.exactOptional(),
})

export type IruPostureProviderListResponse = z.infer<typeof IruPostureProviderListResponseSchema>

export const EnumStringListProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'enum_string field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['is_in', 'is_not_in']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z.array(z.string().max(1024)).min(1).max(100),
})

export type EnumStringListProviderComparison = z.infer<
  typeof EnumStringListProviderComparisonSchema
>

export const IruPostureProviderUpdateRequestSchema = z
  .object({
    iru_posture_provider: z.strictObject({
      is_disabled: z
        .boolean()
        .meta({
          description:
            'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          examples: [false],
        })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description: "Name shown to admins, unique across the account's posture providers",
          examples: ['Iru'],
        })
        .exactOptional(),
    }),
  })
  .meta({
    description:
      'PUT/PATCH body for updating an Iru posture provider. All fields are optional; omitted fields keep their current value.',
  })

export type IruPostureProviderUpdateRequest = z.infer<typeof IruPostureProviderUpdateRequestSchema>

export const PolicySchema = z
  .object({
    conditions: z
      .array(PolicyConditionSchema)
      .meta({
        description: 'Conditions that must be satisfied for the Policy to grant access',
        examples: [
          [{ operator: 'is_in', property: 'remote_ip_location_region', values: ['US', 'CA'] }],
        ],
      }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Policy Description', examples: ['Policy to allow something'] }),
    device_trust: z
      .enum(['none', 'organization'])
      .meta({
        description: 'The certificate the Client must present on its current connection',
        examples: ['none'],
      }),
    flow_log_uploads_enabled: z
      .boolean()
      .meta({
        description: 'Whether flow logs are reported for connections authorized by this Policy',
        examples: [true],
      }),
    group_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Group ID. Null if the Group was deleted during directory sync; it is relinked automatically if the Group reappears on a subsequent sync.',
        examples: ['88eae9ce-9179-48c6-8430-770e38dd4775'],
      }),
    id: z
      .uuid()
      .meta({ description: 'Policy ID', examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    is_disabled: z
      .boolean()
      .meta({
        description:
          'Whether the Policy is disabled. A disabled Policy grants no access but is otherwise retained.',
        examples: [false],
      }),
    postures: z
      .union([PolicyPostureNodeSchema, z.literal(null).nullable()])
      .nullable()
      .meta({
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
    require_attestation: z
      .boolean()
      .meta({
        description: 'Deprecated: use `device_trust`. True when `device_trust` is `organization`.',
        examples: [false],
        deprecated: true,
      }),
    resource_id: z
      .uuid()
      .meta({ description: 'Resource ID', examples: ['a9f60587-793c-46ae-8525-597f43ab2fb1'] }),
  })
  .meta({ description: 'Policy' })

export type Policy = z.infer<typeof PolicySchema>

export const PolicyResponseSchema = z
  .object({ data: PolicySchema.exactOptional() })
  .meta({ description: 'Response schema for single Policy' })

export type PolicyResponse = z.infer<typeof PolicyResponseSchema>

export const DeletedClientTokensResponseSchema = z
  .object({
    data: z
      .object({
        deleted_count: z
          .int()
          .meta({ description: 'Number of tokens that were deleted', examples: [3] }),
      })
      .exactOptional(),
  })
  .meta({ description: 'Response schema for deleted Client Tokens' })

export type DeletedClientTokensResponse = z.infer<typeof DeletedClientTokensResponseSchema>

export const GroupListResponseSchema = z
  .object({
    data: z.array(GroupSchema).meta({ description: 'Group details' }).exactOptional(),
    metadata: PaginationMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for multiple Groups' })

export type GroupListResponse = z.infer<typeof GroupListResponseSchema>

export const IntunePostureProviderResponseSchema = z.object({
  data: IntunePostureProviderSchema.exactOptional(),
})

export type IntunePostureProviderResponse = z.infer<typeof IntunePostureProviderResponseSchema>

export const OktaAuthProviderListResponseSchema = z
  .object({
    data: z
      .array(OktaAuthProviderSchema)
      .meta({ description: 'Okta Auth Provider details' })
      .exactOptional(),
    metadata: PaginationMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for multiple Okta Auth Providers' })

export type OktaAuthProviderListResponse = z.infer<typeof OktaAuthProviderListResponseSchema>

export const DeletedGatewayTokenResponseSchema = z
  .object({
    data: z
      .object({
        id: z
          .uuid()
          .meta({
            description: 'Gateway Token ID',
            examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
          }),
      })
      .exactOptional(),
  })
  .meta({ description: 'Response schema for a deleted Gateway Token' })

export type DeletedGatewayTokenResponse = z.infer<typeof DeletedGatewayTokenResponseSchema>

export const VersionNoValueDeviceComparisonSchema = z.strictObject({
  field: z
    .literal('firezone.last_seen_version')
    .meta({ description: 'version field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['exists', 'does_not_exist']),
  value: z
    .literal(null)
    .nullable()
    .meta({ description: 'Omit value or use null for this operator' })
    .exactOptional(),
})

export type VersionNoValueDeviceComparison = z.infer<typeof VersionNoValueDeviceComparisonSchema>

export const EntraAuthProviderListResponseSchema = z
  .object({
    data: z
      .array(EntraAuthProviderSchema)
      .meta({ description: 'Entra Auth Provider details' })
      .exactOptional(),
    metadata: PaginationMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for multiple Entra Auth Providers' })

export type EntraAuthProviderListResponse = z.infer<typeof EntraAuthProviderListResponseSchema>

export const MembershipSchema = z
  .object({
    email: z
      .string()
      .nullable()
      .meta({ description: 'Actor Email', examples: ['john.doe@example.com'] }),
    id: z
      .uuid()
      .meta({ description: 'Actor ID', examples: ['7cb89288-1fb3-433e-a522-2d087e45988d'] }),
    name: z.string().meta({ description: 'Actor Name', examples: ['John Doe'] }),
    type: z
      .enum(['account_admin_user', 'account_user', 'api_client', 'service_account'])
      .meta({ description: 'Actor Type', examples: ['account_user'] }),
  })
  .meta({ description: 'Membership' })

export type Membership = z.infer<typeof MembershipSchema>

export const OIDCAuthProviderSchema = z
  .object({
    account_id: z
      .uuid()
      .meta({ description: 'Account ID', examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'] }),
    client_id: z.string().meta({ description: 'Client ID', examples: ['my-client-id'] }),
    client_session_lifetime_secs: z
      .int()
      .nullable()
      .meta({
        description: 'Client session lifetime in seconds. Null when the account default applies.',
        examples: [604800],
      }),
    context: z
      .enum(['clients_and_portal', 'clients_only', 'portal_only'])
      .meta({ description: 'Context', examples: ['clients_and_portal'] }),
    discovery_document_uri: z
      .string()
      .meta({
        description: 'Discovery document URI',
        examples: ['https://idp.example.com/.well-known/openid-configuration'],
      }),
    email_verification_method: z
      .enum(['none', 'claim', 'proof'])
      .meta({ description: 'How sign-in verifies the email claim', examples: ['claim'] }),
    id: z
      .uuid()
      .meta({ description: 'Provider ID', examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation timestamp', examples: ['2025-01-01T00:00:00Z'] }),
    is_default: z.boolean().meta({ description: 'Whether provider is default', examples: [false] }),
    is_disabled: z
      .boolean()
      .meta({ description: 'Whether provider is disabled', examples: [false] }),
    issuer: z.string().meta({ description: 'Issuer', examples: ['https://idp.example.com'] }),
    name: z.string().meta({ description: 'Provider name', examples: ['OIDC Provider'] }),
    portal_session_lifetime_secs: z
      .int()
      .nullable()
      .meta({
        description: 'Portal session lifetime in seconds. Null when the account default applies.',
        examples: [28800],
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Update timestamp', examples: ['2025-01-15T10:30:00Z'] }),
  })
  .meta({ description: 'OIDC Auth Provider' })

export type OIDCAuthProvider = z.infer<typeof OIDCAuthProviderSchema>

export const DefenderDeviceSchema = z
  .object({
    last_seen_at: z.iso.datetime({ offset: true }).nullable(),
    machine_tags: z.array(z.string()).nullable(),
    managed_by: z.string().nullable(),
    vm_resource_id: z.string().nullable(),
    updated_at: z.iso.datetime({ offset: true }).nullable(),
    os_platform: z.string().nullable(),
    synced_at: z.iso.datetime({ offset: true }),
    last_ip_address: z.string().nullable(),
    device_value: z.string().nullable(),
    inserted_at: z.iso.datetime({ offset: true }).nullable(),
    os_architecture: z.string().nullable(),
    rbac_group_name: z.string().nullable(),
    exposure_level: z.string().nullable(),
    defender_id: z.string(),
    entra_joined: z.boolean().nullable(),
    exclusion_reason: z.string().nullable(),
    vm_id: z.string().nullable(),
    vm_cloud_provider: z.string().nullable(),
    os_processor: z.string().nullable(),
    account_id: z.uuid(),
    entra_device_id: z.string().nullable(),
    os_build: z.int().nullable(),
    managed_by_status: z.string().nullable(),
    is_excluded: z.boolean().nullable(),
    vm_subscription_id: z.string().nullable(),
    last_external_ip_address: z.string().nullable(),
    health_status: z.string().nullable(),
    risk_score: z.string().nullable(),
    is_potential_duplication: z.boolean().nullable(),
    agent_version: z.string().nullable(),
    rbac_group_id: z.int().nullable(),
    version: z.string().nullable(),
    ip_addresses: z.array(z.object({})).nullable(),
    onboarding_status: z.string().nullable(),
    computer_dns_name: z.string().nullable(),
    first_seen_at: z.iso.datetime({ offset: true }).nullable(),
    posture_provider_id: z.uuid(),
  })
  .meta({ description: 'Device synced from Microsoft Defender for Endpoint' })

export type DefenderDevice = z.infer<typeof DefenderDeviceSchema>

export const DefenderDeviceListResponseSchema = z.object({
  data: z.array(DefenderDeviceSchema).exactOptional(),
  metadata: PaginationMetadataSchema.exactOptional(),
})

export type DefenderDeviceListResponse = z.infer<typeof DefenderDeviceListResponseSchema>

export const ExternalIdentityListResponseSchema = z
  .object({
    data: z
      .array(ExternalIdentitySchema)
      .meta({ description: 'External Identity details' })
      .exactOptional(),
    metadata: PaginationMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for multiple External Identities' })

export type ExternalIdentityListResponse = z.infer<typeof ExternalIdentityListResponseSchema>

export const ClientSchema = z
  .object({
    actor_id: z
      .uuid()
      .meta({
        description:
          'ID of the Actor who connected from this Client most recently. `00000000-0000-0000-0000-000000000000` when none of its Actors remain.',
        examples: ['6ecc106b-75c1-48a5-846c-14782180c1ff'],
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Client creation timestamp', examples: ['2025-01-01T00:00:00Z'] }),
    device_serial: z
      .string()
      .nullable()
      .meta({
        description: 'Device manufacturer serial number (unavailable for mobile devices)',
        examples: ['GCCFX0DBQ6L5'],
      }),
    device_uuid: z
      .string()
      .nullable()
      .meta({
        description: 'Device manufacturer UUID (unavailable for mobile devices)',
        examples: ['7A461FF9-0BE2-64A9-A418-539D9A21827B'],
      }),
    firebase_installation_id: z
      .string()
      .nullable()
      .meta({ description: 'Firebase installation ID (Android only)' }),
    firezone_id: z
      .string()
      .nullable()
      .meta({
        description:
          "Identifier the Client reports for itself. Null for a Client whose identity comes from an MDM-issued certificate, since a self-reported value could otherwise be used to claim another Client's record.",
        examples: ['b5bb9d8014a0f9b1d61e21e796d78dccdf1352f23cd32812f4850b878ae4944c'],
      }),
    hostname: z
      .string()
      .nullable()
      .meta({ description: 'Client hostname', examples: ['johns-macbook.example.com'] }),
    id: z
      .uuid()
      .meta({ description: 'Client ID', examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    identifier_for_vendor: z
      .string()
      .nullable()
      .meta({ description: 'App installation ID (iOS only)' }),
    ipv4: z
      .string()
      .meta({ description: 'Tunnel IPv4 Address of Client', examples: ['100.64.0.1'] }),
    ipv6: z
      .string()
      .meta({ description: 'Tunnel IPv6 Address of Client', examples: ['fd00:2021:1111::1'] }),
    last_attested_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'When the device last proved possession of an MDM-provisioned client certificate',
        examples: ['2025-01-01T00:00:00Z'],
        readOnly: true,
      }),
    last_attested_cert_fingerprint: z
      .string()
      .nullable()
      .meta({
        description: 'SHA-256 fingerprint of the client certificate used for device verification',
        examples: ['9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08'],
        readOnly: true,
      }),
    last_attested_cert_serial: z
      .string()
      .nullable()
      .meta({
        description: 'Serial number of the client certificate used for device verification',
        examples: ['4A:2F:00:8C:11:03:9E:5B'],
        readOnly: true,
      }),
    last_attested_device_serial: z
      .string()
      .nullable()
      .meta({
        description: 'Device serial number attested by an MDM-provisioned client certificate',
        examples: ['GCCFX0DBQ6L5'],
        readOnly: true,
      }),
    last_attested_device_uuid: z
      .string()
      .nullable()
      .meta({
        description: 'Device UUID attested by an MDM-provisioned client certificate',
        examples: ['7A461FF9-0BE2-64A9-A418-539D9A21827B'],
        readOnly: true,
      }),
    last_attested_mdm_device_id: z
      .string()
      .nullable()
      .meta({
        description: 'MDM device ID attested by an MDM-provisioned client certificate',
        examples: ['5f2e7b7a-9d54-4bd2-9d4f-8f6c2a01f9d3'],
        readOnly: true,
      }),
    last_seen_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'When the latest connection started. It is not updated while the Client stays connected, so check `online` too. Every Client has connected at least once, when it was created. Null when the Client has not connected since this field started to be recorded in February 2026.',
        examples: ['2025-01-01T00:00:00Z'],
      }),
    last_seen_remote_ip: z
      .string()
      .nullable()
      .meta({ description: 'Remote IP from the latest session', examples: ['203.0.113.10'] }),
    last_seen_remote_ip_location_city: z
      .string()
      .nullable()
      .meta({ description: 'Remote IP city from the latest session', examples: ['New York'] }),
    last_seen_remote_ip_location_lat: z
      .number()
      .nullable()
      .meta({ description: 'Remote IP latitude from the latest session', examples: [40.7128] }),
    last_seen_remote_ip_location_lon: z
      .number()
      .nullable()
      .meta({ description: 'Remote IP longitude from the latest session', examples: [-74.006] }),
    last_seen_remote_ip_location_region: z
      .string()
      .nullable()
      .meta({ description: 'Remote IP region from the latest session', examples: ['US'] }),
    last_seen_user_agent: z
      .string()
      .nullable()
      .meta({
        description: 'User agent from the latest session',
        examples: ['macOS/14.0 apple-client/1.5.0'],
      }),
    last_seen_version: z
      .string()
      .nullable()
      .meta({ description: 'Client version from the latest session', examples: ['1.5.0'] }),
    name: z.string().meta({ description: 'Client Name', examples: ["John's Macbook Air"] }),
    online: z.boolean().meta({ description: 'Online status of Client', examples: [true] }),
    public_key: z
      .string()
      .nullable()
      .meta({
        description: 'WireGuard public key from the latest session',
        examples: ['WdKAyoA45xJllRUYnFhI5+Y4EjSTs50MzYYHfrIhVAc='],
      }),
    slug: z
      .string()
      .nullable()
      .meta({
        description:
          'DNS label the Client is reached at under `firezone.network`, unique within the Account. Null until the Client connects once.',
        examples: ['johns-macbook-air'],
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Client update timestamp', examples: ['2025-01-01T00:00:00Z'] }),
    verified_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Client verification timestamp', examples: ['2025-01-01T00:00:00Z'] }),
  })
  .meta({ description: 'Client' })

export type Client = z.infer<typeof ClientSchema>

export const ClientsResponseSchema = z
  .object({
    data: z.array(ClientSchema).meta({ description: 'Clients details' }).exactOptional(),
    metadata: PaginationMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for multiple Clients' })

export type ClientsResponse = z.infer<typeof ClientsResponseSchema>

export const GoogleDirectoryListResponseSchema = z
  .object({
    data: z
      .array(GoogleDirectorySchema)
      .meta({ description: 'Google Directory details' })
      .exactOptional(),
    metadata: PaginationMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for multiple Google Directories' })

export type GoogleDirectoryListResponse = z.infer<typeof GoogleDirectoryListResponseSchema>

export const GatewaysResponseSchema = z
  .object({
    data: z.array(GatewaySchema).meta({ description: 'Gateways details' }).exactOptional(),
    metadata: PaginationMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for multiple Gateways' })

export type GatewaysResponse = z.infer<typeof GatewaysResponseSchema>

export const PolicyCreateRequestSchema = z
  .object({ policy: PolicyCreateParamsSchema })
  .meta({ description: 'POST body for creating a Policy' })

export type PolicyCreateRequest = z.infer<typeof PolicyCreateRequestSchema>

export const ResourceSchema = z
  .object({
    address: z
      .string()
      .nullable()
      .meta({
        description: 'Resource address. Null for `device_pool` Resources.',
        examples: ['10.0.0.10'],
      }),
    address_description: z
      .string()
      .nullable()
      .meta({ description: 'Resource address description', examples: ['Production Database'] }),
    device_membership_criteria: DeviceMembershipCriteriaSchema.exactOptional(),
    filters: z
      .array(ResourceFilterSchema)
      .meta({
        description: 'Traffic filters restricting the protocols and ports the Resource exposes',
        examples: [[{ ports: ['5432'], protocol: 'tcp' }]],
      }),
    id: z
      .uuid()
      .meta({ description: 'Resource ID', examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ip_stack: z
      .enum(['ipv4_only', 'ipv6_only', 'dual'])
      .meta({ description: 'IP stack type. Only supported for DNS resources.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Resource name', examples: ['Prod DB'] }),
    site_id: z
      .uuid()
      .meta({
        description: 'Site to connect the Resource to. Required for all types except device pools.',
        examples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'],
      })
      .exactOptional(),
    type: z
      .enum(['cidr', 'ip', 'dns', 'internet', 'device_pool'])
      .meta({
        description:
          'Resource type. A `device_pool` has no `address` and no `site_id`; who it holds is `device_membership_criteria`.',
        examples: ['ip'],
      }),
  })
  .meta({ description: 'Resource' })

export type Resource = z.infer<typeof ResourceSchema>

export const ResourceResponseSchema = z
  .object({ data: ResourceSchema.exactOptional() })
  .meta({ description: 'Response schema for single Resource' })

export type ResourceResponse = z.infer<typeof ResourceResponseSchema>

export const VersionNoValueProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'version field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['exists', 'does_not_exist']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z
    .literal(null)
    .nullable()
    .meta({ description: 'Omit value or use null for this operator' })
    .exactOptional(),
})

export type VersionNoValueProviderComparison = z.infer<
  typeof VersionNoValueProviderComparisonSchema
>

export const ExternalIdentityResponseSchema = z
  .object({ data: ExternalIdentitySchema.exactOptional() })
  .meta({ description: 'Response schema for single External Identity' })

export type ExternalIdentityResponse = z.infer<typeof ExternalIdentityResponseSchema>

export const SantaDeviceResponseSchema = z.object({ data: SantaDeviceSchema.exactOptional() })

export type SantaDeviceResponse = z.infer<typeof SantaDeviceResponseSchema>

export const SentinelOnePostureProviderUpdateRequestSchema = z
  .object({
    sentinelone_posture_provider: z.strictObject({
      is_disabled: z
        .boolean()
        .meta({
          description:
            'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          examples: [false],
        })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description: "Name shown to admins, unique across the account's posture providers",
          examples: ['SentinelOne'],
        })
        .exactOptional(),
    }),
  })
  .meta({
    description:
      'PUT/PATCH body for updating a SentinelOne posture provider. All fields are optional; omitted fields keep their current value.',
  })

export type SentinelOnePostureProviderUpdateRequest = z.infer<
  typeof SentinelOnePostureProviderUpdateRequestSchema
>

export const OktaDirectoryListResponseSchema = z
  .object({
    data: z
      .array(OktaDirectorySchema)
      .meta({ description: 'Okta Directory details' })
      .exactOptional(),
    metadata: PaginationMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for multiple Okta Directories' })

export type OktaDirectoryListResponse = z.infer<typeof OktaDirectoryListResponseSchema>

export const SophosDeviceSchema = z
  .object({
    mac_addresses: z.array(z.string()).nullable(),
    os_name: z.string().nullable(),
    last_seen_at: z.iso.datetime({ offset: true }).nullable(),
    tamper_protection_supported: z.boolean().nullable(),
    last_agent_update_at: z.iso.datetime({ offset: true }).nullable(),
    os_minor_version: z.int().nullable(),
    associated_person_via_login: z.string().nullable(),
    updated_at: z.iso.datetime({ offset: true }).nullable(),
    os_platform: z.string().nullable(),
    synced_at: z.iso.datetime({ offset: true }),
    inserted_at: z.iso.datetime({ offset: true }).nullable(),
    ipv6_addresses: z.array(z.string()).nullable(),
    sophos_tenant_id: z.string().nullable(),
    group_id: z.string().nullable(),
    group_name: z.string().nullable(),
    tags: z.array(z.object({})).nullable(),
    serial_number: z.string().nullable(),
    isolation_admin_isolated: z.boolean().nullable(),
    group_hierarchy: z.array(z.object({})).nullable(),
    health_threats_status: z.string().nullable(),
    account_id: z.uuid(),
    encryption_volumes: z.array(z.object({})).nullable(),
    type: z.string().nullable(),
    cloud_instance_id: z.string().nullable(),
    associated_person_id: z.string().nullable(),
    last_os_update_at: z.iso.datetime({ offset: true }).nullable(),
    encryption_overall_status: z.string().nullable(),
    associated_person_name: z.string().nullable(),
    health_overall: z.string().nullable(),
    assigned_products: z.array(z.object({})).nullable(),
    cloud_provider: z.string().nullable(),
    packages: z.any().nullable(),
    os_build: z.int().nullable(),
    os_is_server: z.boolean().nullable(),
    health_services_status: z.string().nullable(),
    isolation_status: z.string().nullable(),
    device_software: z.any().nullable(),
    cloned: z.boolean().nullable(),
    lockdown_status: z.string().nullable(),
    ipv4_addresses: z.array(z.string()).nullable(),
    health_service_details: z.array(z.object({})).nullable(),
    tamper_protection_enabled: z.boolean().nullable(),
    online: z.boolean().nullable(),
    sophos_id: z.string(),
    isolation_self_isolated: z.boolean().nullable(),
    os_major_version: z.int().nullable(),
    posture_provider_id: z.uuid(),
    hostname: z.string().nullable(),
  })
  .meta({ description: 'Endpoint synced from Sophos Central' })

export type SophosDevice = z.infer<typeof SophosDeviceSchema>

export const DefenderPostureProviderResponseSchema = z.object({
  data: DefenderPostureProviderSchema.exactOptional(),
})

export type DefenderPostureProviderResponse = z.infer<typeof DefenderPostureProviderResponseSchema>

export const SentinelOnePostureProviderSchema = z
  .object({
    account_id: z.uuid(),
    disabled_reason: z.string().nullable(),
    error_message: z.string().nullable(),
    errored_at: z.iso.datetime({ offset: true }).nullable(),
    id: z.uuid(),
    inserted_at: z.iso.datetime({ offset: true }),
    is_disabled: z.boolean(),
    is_verified: z.boolean(),
    management_url: z.url(),
    name: z.string(),
    synced_at: z.iso.datetime({ offset: true }).nullable(),
    type: z.literal('sentinelone'),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .meta({ description: 'SentinelOne posture provider' })

export type SentinelOnePostureProvider = z.infer<typeof SentinelOnePostureProviderSchema>

export const SentinelOnePostureProviderResponseSchema = z.object({
  data: SentinelOnePostureProviderSchema.exactOptional(),
})

export type SentinelOnePostureProviderResponse = z.infer<
  typeof SentinelOnePostureProviderResponseSchema
>

export const OktaAuthProviderResponseSchema = z
  .object({ data: OktaAuthProviderSchema.exactOptional() })
  .meta({ description: 'Response schema for single Okta Auth Provider' })

export type OktaAuthProviderResponse = z.infer<typeof OktaAuthProviderResponseSchema>

export const SophosPostureProviderResponseSchema = z.object({
  data: SophosPostureProviderSchema.exactOptional(),
})

export type SophosPostureProviderResponse = z.infer<typeof SophosPostureProviderResponseSchema>

export const StringArrayNoValueProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'string_array field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['is_empty', 'is_not_empty', 'exists', 'does_not_exist']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z
    .literal(null)
    .nullable()
    .meta({ description: 'Omit value or use null for this operator' })
    .exactOptional(),
})

export type StringArrayNoValueProviderComparison = z.infer<
  typeof StringArrayNoValueProviderComparisonSchema
>

export const IruPostureProviderResponseSchema = z.object({
  data: IruPostureProviderSchema.exactOptional(),
})

export type IruPostureProviderResponse = z.infer<typeof IruPostureProviderResponseSchema>

export const GatewayProvisionResponseSchema = z
  .object({
    data: z
      .intersection(
        GatewaySchema,
        z.object({
          token: z
            .string()
            .meta({
              description: 'One-time Gateway token secret. Omitted when `issue_token` is false.',
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Response schema for a newly provisioned Gateway. Includes the one-time token secret - it is not shown again - unless the request set `issue_token` to false.\n',
  })

export type GatewayProvisionResponse = z.infer<typeof GatewayProvisionResponseSchema>

export const StringScalarProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'string field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['is', 'is_not', 'contains', 'does_not_contain', 'starts_with', 'ends_with']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z.string().max(1024),
})

export type StringScalarProviderComparison = z.infer<typeof StringScalarProviderComparisonSchema>

export const X509AuthProviderSchema = z
  .object({
    account_id: z
      .uuid()
      .meta({ description: 'Account ID', examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'] }),
    context: z.literal('clients_only').meta({ description: 'Context', examples: ['clients_only'] }),
    id: z
      .uuid()
      .meta({ description: 'Provider ID', examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation timestamp', examples: ['2025-01-01T00:00:00Z'] }),
    is_disabled: z
      .boolean()
      .meta({ description: 'Whether provider is disabled', examples: [true] }),
    name: z.string().meta({ description: 'Provider name', examples: ['X.509'] }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Update timestamp', examples: ['2025-01-15T10:30:00Z'] }),
  })
  .meta({ description: 'X.509 Auth Provider' })

export type X509AuthProvider = z.infer<typeof X509AuthProviderSchema>

export const ActorsResponseSchema = z
  .object({
    data: z.array(ActorSchema).meta({ description: 'Actors details' }).exactOptional(),
    metadata: PaginationMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for multiple Actors' })

export type ActorsResponse = z.infer<typeof ActorsResponseSchema>

export const GoogleAuthProviderResponseSchema = z
  .object({ data: GoogleAuthProviderSchema.exactOptional() })
  .meta({ description: 'Response schema for single Google Auth Provider' })

export type GoogleAuthProviderResponse = z.infer<typeof GoogleAuthProviderResponseSchema>

export const ActorUpdateRequestSchema = z
  .object({
    actor: z.object({
      allow_email_otp_sign_in: z
        .boolean()
        .default(false)
        .meta({ description: 'Allow Email OTP Sign In', examples: [false] })
        .exactOptional(),
      email: z
        .string()
        .nullable()
        .meta({
          description: 'Actor Email. Optional for service accounts.',
          examples: ['joe.user@example.com'],
        })
        .exactOptional(),
      is_disabled: z
        .boolean()
        .default(false)
        .meta({
          description:
            "Whether the Actor is disabled. Setting this to `true` immediately revokes the Actor's active Client tokens and portal sessions. An Actor cannot disable itself.",
          examples: [false],
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Actor Name', examples: ['Joe User'] })
        .exactOptional(),
      type: z
        .enum(['account_user', 'service_account'])
        .meta({
          description: 'Actor Type. Users can only be promoted to admin in the portal.',
          examples: ['account_user'],
        })
        .exactOptional(),
    }),
  })
  .meta({
    description:
      'PATCH/PUT body for updating an Actor. All fields are optional; omitted fields keep their current value.',
  })

export type ActorUpdateRequest = z.infer<typeof ActorUpdateRequestSchema>

export const FloatScalarProviderComparisonSchema = z.strictObject({
  field: z
    .literal('iru.device_capacity_gb')
    .meta({ description: 'float field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['eq', 'ne', 'gt', 'gte', 'lt', 'lte']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z.number(),
})

export type FloatScalarProviderComparison = z.infer<typeof FloatScalarProviderComparisonSchema>

export const StringScalarDeviceComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'string field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['is', 'is_not', 'contains', 'does_not_contain', 'starts_with', 'ends_with']),
  value: z.string().max(1024),
})

export type StringScalarDeviceComparison = z.infer<typeof StringScalarDeviceComparisonSchema>

export const MembershipResponseSchema = z
  .object({
    data: z
      .object({
        actor_ids: z
          .array(z.uuid().meta({ description: 'Actor ID' }))
          .meta({
            description: 'Actor IDs',
            examples: [
              ['4ddfa557-7dfc-484f-894c-2024ec3fe9f7', '89d22f71-939d-442d-b148-897b730adfb4'],
            ],
          })
          .exactOptional(),
      })
      .meta({ description: 'Memberships' })
      .exactOptional(),
  })
  .meta({ description: 'Response schema for Membership Updates' })

export type MembershipResponse = z.infer<typeof MembershipResponseSchema>

export const IpNoValueProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
      'defender.last_external_ip_address',
      'defender.last_ip_address',
      'santa.last_preflight_ip',
      'sentinelone.external_ip',
      'sentinelone.last_ip_to_management',
    ])
    .meta({ description: 'ip field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['exists', 'does_not_exist']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z
    .literal(null)
    .nullable()
    .meta({ description: 'Omit value or use null for this operator' })
    .exactOptional(),
})

export type IpNoValueProviderComparison = z.infer<typeof IpNoValueProviderComparisonSchema>

export const DatetimeNoValueProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'datetime field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['exists', 'does_not_exist']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z
    .literal(null)
    .nullable()
    .meta({ description: 'Omit value or use null for this operator' })
    .exactOptional(),
})

export type DatetimeNoValueProviderComparison = z.infer<
  typeof DatetimeNoValueProviderComparisonSchema
>

export const MembershipListResponseSchema = z
  .object({
    data: z.array(MembershipSchema).meta({ description: 'Membership details' }).exactOptional(),
    metadata: PaginationMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for Memberships' })

export type MembershipListResponse = z.infer<typeof MembershipListResponseSchema>

export const DeletedGatewayTokensResponseSchema = z
  .object({
    data: z
      .object({
        deleted_count: z
          .int()
          .meta({ description: 'Number of tokens that were deleted', examples: [5] }),
      })
      .exactOptional(),
  })
  .meta({ description: 'Response schema for deleted Gateway Tokens' })

export type DeletedGatewayTokensResponse = z.infer<typeof DeletedGatewayTokensResponseSchema>

export const PolicyUpdateParamsSchema = z
  .object({
    conditions: z
      .array(PolicyConditionSchema)
      .meta({
        description: 'Conditions that must be satisfied for the Policy to grant access',
        examples: [[{ operator: 'is_in_cidr', property: 'remote_ip', values: ['10.0.0.0/8'] }]],
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Policy Description', examples: ['Updated description'] })
      .exactOptional(),
    device_trust: z
      .enum(['none', 'organization'])
      .meta({
        description:
          "The certificate the Client must present on its current connection. `none` asks for none. `organization` asks for one that chains to one of the account's trust anchors, and returns 422 when the account has no trust anchors.",
      })
      .exactOptional(),
    flow_log_uploads_enabled: z
      .boolean()
      .meta({
        description:
          'Whether flow logs are reported for connections authorized by this Policy. Always false for Internet Resource policies.',
      })
      .exactOptional(),
    group_id: z.uuid().meta({ description: 'Group ID' }).exactOptional(),
    is_disabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the Policy is disabled. A disabled Policy grants no access but is otherwise retained.',
        examples: [false],
      })
      .exactOptional(),
    postures: z
      .union([PolicyPostureNodeSchema, z.literal(null).nullable()])
      .nullable()
      .meta({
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
      })
      .exactOptional(),
    require_attestation: z
      .boolean()
      .meta({
        description:
          'Deprecated: use `device_trust`. `true` is `organization` and `false` is `none`. Ignored when `device_trust` is also given.',
        deprecated: true,
      })
      .exactOptional(),
    resource_id: z.uuid().meta({ description: 'Resource ID' }).exactOptional(),
  })
  .meta({
    description:
      'Policy attributes accepted when updating a Policy. All fields are optional; omitted fields keep their current value.',
  })

export type PolicyUpdateParams = z.infer<typeof PolicyUpdateParamsSchema>

export const ClientTokenShowResponseSchema = z
  .object({ data: ClientTokenSchema.exactOptional() })
  .meta({ description: 'Response schema for Client Token metadata' })

export type ClientTokenShowResponse = z.infer<typeof ClientTokenShowResponseSchema>

export const DatetimeScalarDeviceComparisonSchema = z.strictObject({
  field: z
    .literal('firezone.last_attested_at')
    .meta({ description: 'datetime field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['before', 'after']),
  value: z.iso.datetime({ offset: true }).max(1024),
})

export type DatetimeScalarDeviceComparison = z.infer<typeof DatetimeScalarDeviceComparisonSchema>

export const X509AuthProviderResponseSchema = z
  .object({ data: X509AuthProviderSchema.exactOptional() })
  .meta({ description: 'Response schema for a single X.509 Auth Provider' })

export type X509AuthProviderResponse = z.infer<typeof X509AuthProviderResponseSchema>

export const DefenderPostureProviderListResponseSchema = z.object({
  data: z.array(DefenderPostureProviderSchema).exactOptional(),
  metadata: PaginationMetadataSchema.exactOptional(),
})

export type DefenderPostureProviderListResponse = z.infer<
  typeof DefenderPostureProviderListResponseSchema
>

export const DeviceMembershipListedDevicesSchema = z
  .strictObject({
    device: z.strictObject({
      field: z.literal('id'),
      op: z.literal('in'),
      value: z.array(z.uuid()).meta({ description: 'Client IDs' }),
    }),
  })
  .meta({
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
  })

export type DeviceMembershipListedDevices = z.infer<typeof DeviceMembershipListedDevicesSchema>

export const LogsResponseSchema = z
  .object({
    data: z
      .array(LogSchema)
      .meta({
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
      })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description: 'Pagination metadata',
        examples: [{ count: 1, limit: 50, next_page: null, prev_page: null }],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response schema for a page of Log entries.\n\nEntries are returned most recent first. Each page contains at most 100\nentries (50 by default); use the `metadata.next_page` cursor to fetch\nthe following page.\n',
  })

export type LogsResponse = z.infer<typeof LogsResponseSchema>

export const EnumStringNoValueProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'enum_string field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['exists', 'does_not_exist']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z
    .literal(null)
    .nullable()
    .meta({ description: 'Omit value or use null for this operator' })
    .exactOptional(),
})

export type EnumStringNoValueProviderComparison = z.infer<
  typeof EnumStringNoValueProviderComparisonSchema
>

export const SentinelOnePostureProviderListResponseSchema = z.object({
  data: z.array(SentinelOnePostureProviderSchema).exactOptional(),
  metadata: PaginationMetadataSchema.exactOptional(),
})

export type SentinelOnePostureProviderListResponse = z.infer<
  typeof SentinelOnePostureProviderListResponseSchema
>

export const PoolMemberResponseSchema = z
  .object({
    data: z
      .object({
        device_ids: z
          .array(z.uuid().meta({ description: 'Client ID' }))
          .meta({
            description: 'Client IDs currently in the pool',
            examples: [
              ['4ddfa557-7dfc-484f-894c-2024ec3fe9f7', '89d22f71-939d-442d-b148-897b730adfb4'],
            ],
          })
          .exactOptional(),
      })
      .meta({ description: 'Pool members' })
      .exactOptional(),
  })
  .meta({ description: 'Response schema for Pool Member updates' })

export type PoolMemberResponse = z.infer<typeof PoolMemberResponseSchema>

export const SantaDeviceListResponseSchema = z.object({
  data: z.array(SantaDeviceSchema).exactOptional(),
  metadata: PaginationMetadataSchema.exactOptional(),
})

export type SantaDeviceListResponse = z.infer<typeof SantaDeviceListResponseSchema>

export const SophosDeviceResponseSchema = z.object({ data: SophosDeviceSchema.exactOptional() })

export type SophosDeviceResponse = z.infer<typeof SophosDeviceResponseSchema>

export const SophosPostureProviderListResponseSchema = z.object({
  data: z.array(SophosPostureProviderSchema).exactOptional(),
  metadata: PaginationMetadataSchema.exactOptional(),
})

export type SophosPostureProviderListResponse = z.infer<
  typeof SophosPostureProviderListResponseSchema
>

export const StringRegexDeviceComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'string field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['matches', 'does_not_match']),
  value: z.string().max(256).meta({ description: 'Regular expression; at most 256 bytes' }),
})

export type StringRegexDeviceComparison = z.infer<typeof StringRegexDeviceComparisonSchema>

export const DefenderDeviceResponseSchema = z.object({ data: DefenderDeviceSchema.exactOptional() })

export type DefenderDeviceResponse = z.infer<typeof DefenderDeviceResponseSchema>

export const EmailOTPAuthProviderSchema = z
  .object({
    account_id: z
      .uuid()
      .meta({ description: 'Account ID', examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'] }),
    client_session_lifetime_secs: z
      .int()
      .nullable()
      .meta({
        description: 'Client session lifetime in seconds. Null when the account default applies.',
        examples: [604800],
      }),
    context: z
      .enum(['clients_and_portal', 'clients_only', 'portal_only'])
      .meta({ description: 'Context', examples: ['clients_and_portal'] }),
    id: z
      .uuid()
      .meta({ description: 'Provider ID', examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation timestamp', examples: ['2025-01-01T00:00:00Z'] }),
    is_disabled: z
      .boolean()
      .meta({ description: 'Whether provider is disabled', examples: [false] }),
    issuer: z.string().meta({ description: 'Issuer', examples: ['firezone'] }),
    name: z.string().meta({ description: 'Provider name', examples: ['Email OTP'] }),
    portal_session_lifetime_secs: z
      .int()
      .nullable()
      .meta({
        description: 'Portal session lifetime in seconds. Null when the account default applies.',
        examples: [28800],
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Update timestamp', examples: ['2025-01-15T10:30:00Z'] }),
  })
  .meta({ description: 'Email OTP Auth Provider' })

export type EmailOTPAuthProvider = z.infer<typeof EmailOTPAuthProviderSchema>

export const EmailOTPAuthProviderResponseSchema = z
  .object({ data: EmailOTPAuthProviderSchema.exactOptional() })
  .meta({ description: 'Response schema for single Email OTP Auth Provider' })

export type EmailOTPAuthProviderResponse = z.infer<typeof EmailOTPAuthProviderResponseSchema>

export const EntraDirectoryListResponseSchema = z
  .object({
    data: z
      .array(EntraDirectorySchema)
      .meta({ description: 'Entra Directory details' })
      .exactOptional(),
    metadata: PaginationMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for multiple Entra Directories' })

export type EntraDirectoryListResponse = z.infer<typeof EntraDirectoryListResponseSchema>

export const PolicyUpdateRequestSchema = z
  .object({ policy: PolicyUpdateParamsSchema })
  .meta({ description: 'PUT/PATCH body for updating a Policy' })

export type PolicyUpdateRequest = z.infer<typeof PolicyUpdateRequestSchema>

type ValidationErrorsType = {
  [key: string]: string[] | ValidationErrorsType[] | ValidationErrorsType
}

export const ValidationErrorsSchema: z.ZodType<ValidationErrorsType> = z
  .record(
    z.string(),
    z.union([
      z.array(z.string()),
      z.array(z.lazy(() => ValidationErrorsSchema)),
      z.lazy(() => ValidationErrorsSchema),
    ]),
  )
  .meta({
    description:
      'Map of field name to its errors: a list of messages, or the errors of a nested object or list of objects under the same shape.',
    examples: [{ name: ["can't be blank"] }],
  })

export type ValidationErrors = z.infer<typeof ValidationErrorsSchema>

export const OIDCAuthProviderListResponseSchema = z
  .object({
    data: z
      .array(OIDCAuthProviderSchema)
      .meta({ description: 'OIDC Auth Provider details' })
      .exactOptional(),
    metadata: PaginationMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for multiple OIDC Auth Providers' })

export type OIDCAuthProviderListResponse = z.infer<typeof OIDCAuthProviderListResponseSchema>

export const PoolMemberPutRequestSchema = z
  .object({
    pool_members: z
      .array(z.object({ device_id: z.uuid().meta({ description: 'Client ID' }) }))
      .meta({
        examples: [
          [
            { device_id: '7cb89288-1fb3-433e-a522-2d087e45988d' },
            { device_id: 'cc9f561a-444d-4083-ab38-0abc6cf2314c' },
          ],
        ],
      }),
  })
  .meta({
    description:
      "PUT body replacing the pool's entire membership. Any Client not named\nhere is removed from the pool.\n",
    deprecated: true,
  })

export type PoolMemberPutRequest = z.infer<typeof PoolMemberPutRequestSchema>

export const SiteIDSchema = z
  .uuid()
  .nullable()
  .meta({
    description:
      'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
    examples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'],
  })

export type SiteID = z.infer<typeof SiteIDSchema>

export const StringNoValueDeviceComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'string field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['exists', 'does_not_exist']),
  value: z
    .literal(null)
    .nullable()
    .meta({ description: 'Omit value or use null for this operator' })
    .exactOptional(),
})

export type StringNoValueDeviceComparison = z.infer<typeof StringNoValueDeviceComparisonSchema>

export const JsonNoValueProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'json field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['is_empty', 'is_not_empty', 'exists', 'does_not_exist']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z
    .literal(null)
    .nullable()
    .meta({ description: 'Omit value or use null for this operator' })
    .exactOptional(),
})

export type JsonNoValueProviderComparison = z.infer<typeof JsonNoValueProviderComparisonSchema>

export const ProblemDetailsSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'Human-readable explanation specific to this occurrence of the problem.',
        examples: ['The requested resource could not be found.'],
      })
      .exactOptional(),
    status: z.int().meta({ description: 'HTTP status code.', examples: [404] }),
    title: z
      .string()
      .meta({
        description: 'Short, human-readable summary of the problem type (the HTTP status phrase).',
        examples: ['Not Found'],
      }),
    type: z
      .string()
      .meta({
        description: 'URI identifying the problem type. Always "about:blank" for now.',
        examples: ['about:blank'],
      }),
  })
  .meta({ description: 'RFC 9457 (Problem Details for HTTP APIs) error response.' })

export type ProblemDetails = z.infer<typeof ProblemDetailsSchema>

export const DatetimeDurationDeviceComparisonSchema = z.strictObject({
  field: z
    .literal('firezone.last_attested_at')
    .meta({ description: 'datetime field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['within_last', 'not_within_last']),
  value: z
    .string()
    .max(1024)
    .meta({ description: 'Positive ISO 8601 duration, such as PT24H or P30D' }),
})

export type DatetimeDurationDeviceComparison = z.infer<
  typeof DatetimeDurationDeviceComparisonSchema
>

export const SantaPostureProviderListResponseSchema = z.object({
  data: z.array(SantaPostureProviderSchema).exactOptional(),
  metadata: PaginationMetadataSchema.exactOptional(),
})

export type SantaPostureProviderListResponse = z.infer<
  typeof SantaPostureProviderListResponseSchema
>

export const ResourceUpdateRequestSchema = z
  .object({
    resource: z.object({
      address: z
        .string()
        .nullable()
        .meta({
          description:
            'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
          examples: ['10.0.0.10'],
        })
        .exactOptional(),
      address_description: z
        .string()
        .nullable()
        .meta({ description: 'Resource address description', examples: ['Production Database'] })
        .exactOptional(),
      device_membership_criteria: DeviceMembershipCriteriaSchema.exactOptional(),
      filters: z
        .array(ResourceFilterSchema)
        .meta({
          description: 'Traffic filters restricting the protocols and ports the Resource exposes',
          examples: [[{ ports: ['5432'], protocol: 'tcp' }]],
        })
        .exactOptional(),
      ip_stack: z
        .enum(['ipv4_only', 'ipv6_only', 'dual'])
        .nullable()
        .meta({ description: 'IP stack type. Only supported for DNS resources.' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Resource name', examples: ['Prod DB'] })
        .exactOptional(),
      site_id: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
          examples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'],
        })
        .exactOptional(),
      type: z
        .enum(['cidr', 'ip', 'dns', 'internet', 'device_pool'])
        .meta({
          description:
            'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
          examples: ['ip'],
        })
        .exactOptional(),
    }),
  })
  .meta({
    description:
      'PATCH/PUT body for updating a Resource. All fields are optional; omitted fields keep their current value.',
  })

export type ResourceUpdateRequest = z.infer<typeof ResourceUpdateRequestSchema>

export const ActorCreateRequestSchema = z
  .object({
    actor: z.object({
      allow_email_otp_sign_in: z
        .boolean()
        .default(false)
        .meta({ description: 'Allow Email OTP Sign In', examples: [false] })
        .exactOptional(),
      email: z
        .string()
        .nullable()
        .meta({
          description: 'Actor Email. Optional for service accounts.',
          examples: ['joe.user@example.com'],
        })
        .exactOptional(),
      name: z.string().meta({ description: 'Actor Name', examples: ['Joe User'] }),
      type: z
        .enum(['account_user', 'service_account'])
        .meta({
          description: 'Actor Type. Admins can only be created in the portal.',
          examples: ['account_user'],
        }),
    }),
  })
  .meta({ description: 'POST body for creating an Actor' })

export type ActorCreateRequest = z.infer<typeof ActorCreateRequestSchema>

export const Ipv4ListDeviceComparisonSchema = z.strictObject({
  field: z
    .literal('firezone.ipv4')
    .meta({ description: 'ipv4 field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['is_in_cidr', 'is_not_in_cidr']),
  value: z.array(z.string().max(1024)).min(1).max(100),
})

export type Ipv4ListDeviceComparison = z.infer<typeof Ipv4ListDeviceComparisonSchema>

export const SantaPostureProviderUpdateRequestSchema = z
  .object({
    santa_posture_provider: z.strictObject({
      is_disabled: z
        .boolean()
        .meta({
          description:
            'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          examples: [false],
        })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description: "Name shown to admins, unique across the account's posture providers",
          examples: ['Santa'],
        })
        .exactOptional(),
    }),
  })
  .meta({
    description:
      'PUT/PATCH body for updating a Santa posture provider. All fields are optional; omitted fields keep their current value.',
  })

export type SantaPostureProviderUpdateRequest = z.infer<
  typeof SantaPostureProviderUpdateRequestSchema
>

export const MembershipPatchRequestSchema = z
  .object({
    memberships: z.object({
      add: z
        .array(z.uuid().meta({ description: 'Actor ID' }))
        .meta({
          description: 'Array of Actor IDs',
          examples: [['4ddfa557-7dfc-484f-894c-2024ec3fe9f7']],
        })
        .exactOptional(),
      remove: z
        .array(z.uuid().meta({ description: 'Actor ID' }))
        .meta({
          description: 'Array of Actor IDs',
          examples: [['89d22f71-939d-442d-b148-897b730adfb4']],
        })
        .exactOptional(),
    }),
  })
  .meta({ description: 'PATCH body for updating Memberships' })

export type MembershipPatchRequest = z.infer<typeof MembershipPatchRequestSchema>

export const LogResponseSchema = z
  .object({ data: LogSchema.exactOptional() })
  .meta({ description: 'Response schema for a single Log entry.' })

export type LogResponse = z.infer<typeof LogResponseSchema>

export const SantaPostureProviderResponseSchema = z.object({
  data: SantaPostureProviderSchema.exactOptional(),
})

export type SantaPostureProviderResponse = z.infer<typeof SantaPostureProviderResponseSchema>

export const EnumStringRegexProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'enum_string field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['matches', 'does_not_match']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z.string().max(256).meta({ description: 'Regular expression; at most 256 bytes' }),
})

export type EnumStringRegexProviderComparison = z.infer<
  typeof EnumStringRegexProviderComparisonSchema
>

export const ClientResponseSchema = z
  .object({ data: ClientSchema.exactOptional() })
  .meta({ description: 'Response schema for single Client' })

export type ClientResponse = z.infer<typeof ClientResponseSchema>

export const DefenderPostureProviderUpdateRequestSchema = z
  .object({
    defender_posture_provider: z.strictObject({
      is_disabled: z
        .boolean()
        .meta({
          description:
            'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          examples: [false],
        })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description: "Name shown to admins, unique across the account's posture providers",
          examples: ['Microsoft Defender for Endpoint'],
        })
        .exactOptional(),
    }),
  })
  .meta({
    description:
      'PUT/PATCH body for updating a Defender posture provider. All fields are optional; omitted fields keep their current value.',
  })

export type DefenderPostureProviderUpdateRequest = z.infer<
  typeof DefenderPostureProviderUpdateRequestSchema
>

export const DatetimeDurationProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'datetime field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['within_last', 'not_within_last']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z
    .string()
    .max(1024)
    .meta({ description: 'Positive ISO 8601 duration, such as PT24H or P30D' }),
})

export type DatetimeDurationProviderComparison = z.infer<
  typeof DatetimeDurationProviderComparisonSchema
>

export const PoolMemberSchema = z
  .object({
    id: z
      .uuid()
      .meta({ description: 'Client ID', examples: ['7cb89288-1fb3-433e-a522-2d087e45988d'] }),
    last_seen_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Last time the Client was seen', examples: ['2024-01-15T10:30:00Z'] }),
    name: z.string().meta({ description: 'Client Name', examples: ['jane-laptop'] }),
  })
  .meta({ description: 'A Client a device pool Resource names as a member', deprecated: true })

export type PoolMember = z.infer<typeof PoolMemberSchema>

export const IntegerScalarProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'integer field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['eq', 'ne', 'gt', 'gte', 'lt', 'lte']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z.int(),
})

export type IntegerScalarProviderComparison = z.infer<typeof IntegerScalarProviderComparisonSchema>

export const AccountLimitSchema = z
  .object({
    available: z.int().meta({ description: 'Remaining available count' }),
    total: z.int().meta({ description: 'Total allowed count' }),
    used: z.int().meta({ description: 'Current usage count' }),
  })
  .meta({ description: 'Account limit with usage information' })

export type AccountLimit = z.infer<typeof AccountLimitSchema>

export const AccountLimitsSchema = z
  .object({
    account_admin_users: AccountLimitSchema.exactOptional(),
    adhoc_service_accounts: AccountLimitSchema.exactOptional(),
    monthly_active_users: AccountLimitSchema.exactOptional(),
    service_accounts: AccountLimitSchema.exactOptional(),
    sites: AccountLimitSchema.exactOptional(),
    users: AccountLimitSchema.exactOptional(),
  })
  .meta({ description: 'Account limits and usage information' })

export type AccountLimits = z.infer<typeof AccountLimitsSchema>

export const AccountSchema = z
  .object({
    id: z.uuid().meta({ description: 'Account ID' }),
    key: z.string().length(6).meta({ description: '6-character account key' }),
    legal_name: z.string().meta({ description: 'Account legal name' }),
    limits: AccountLimitsSchema,
    name: z.string().meta({ description: 'Account name' }),
    slug: z.string().meta({ description: 'Account slug' }),
  })
  .meta({ description: 'Account schema' })

export type Account = z.infer<typeof AccountSchema>

export const AccountResponseSchema = z
  .object({ data: AccountSchema })
  .meta({ description: 'Response schema for Account' })

export type AccountResponse = z.infer<typeof AccountResponseSchema>

export const IntegerNoValueProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'integer field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['exists', 'does_not_exist']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z
    .literal(null)
    .nullable()
    .meta({ description: 'Omit value or use null for this operator' })
    .exactOptional(),
})

export type IntegerNoValueProviderComparison = z.infer<
  typeof IntegerNoValueProviderComparisonSchema
>

export const DeviceMembershipOwnDevicesSchema = z
  .strictObject({
    device: z.strictObject({
      field: z.literal('actor_id'),
      op: z.literal('eq'),
      value: z.strictObject({ subject: z.literal('actor_id') }),
    }),
  })
  .meta({
    description: 'The Clients of the Actor asking for access',
    examples: [{ device: { field: 'actor_id', op: 'eq', value: { subject: 'actor_id' } } }],
  })

export type DeviceMembershipOwnDevices = z.infer<typeof DeviceMembershipOwnDevicesSchema>

export const ValidationProblemDetailsSchema = z
  .object({
    detail: z
      .string()
      .meta({ examples: ['The request body failed validation.'] })
      .exactOptional(),
    status: z.int().meta({ examples: [422] }),
    title: z.string().meta({ examples: ['Unprocessable Content'] }),
    type: z.string().meta({ examples: ['about:blank'] }),
    validation_errors: ValidationErrorsSchema.exactOptional(),
  })
  .meta({
    description:
      'RFC 9457 error response for request validation failures. The `validation_errors` member maps each invalid field to a list of human-readable messages. Errors on nested objects and on the items of a list are reported under the same shape, keyed by field name or list index. It is omitted when the failure is not attributable to individual fields.',
  })

export type ValidationProblemDetails = z.infer<typeof ValidationProblemDetailsSchema>

export const SophosPostureProviderUpdateRequestSchema = z
  .object({
    sophos_posture_provider: z.strictObject({
      is_disabled: z
        .boolean()
        .meta({
          description:
            'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          examples: [false],
        })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description: "Name shown to admins, unique across the account's posture providers",
          examples: ['Sophos XDR'],
        })
        .exactOptional(),
    }),
  })
  .meta({
    description:
      'PUT/PATCH body for updating a Sophos posture provider. All fields are optional; omitted fields keep their current value.',
  })

export type SophosPostureProviderUpdateRequest = z.infer<
  typeof SophosPostureProviderUpdateRequestSchema
>

export const SentinelOneDeviceListResponseSchema = z.object({
  data: z.array(SentinelOneDeviceSchema).exactOptional(),
  metadata: PaginationMetadataSchema.exactOptional(),
})

export type SentinelOneDeviceListResponse = z.infer<typeof SentinelOneDeviceListResponseSchema>

export const GroupUpdateRequestSchema = z
  .object({
    group: z.object({
      name: z
        .string()
        .meta({ description: 'Group Name', examples: ['Engineering'] })
        .exactOptional(),
    }),
  })
  .meta({
    description:
      'PATCH/PUT body for updating a Group. All fields are optional; omitted fields keep their current value.',
  })

export type GroupUpdateRequest = z.infer<typeof GroupUpdateRequestSchema>

export const GitHubAuthProviderSchema = z
  .object({
    account_id: z
      .uuid()
      .meta({ description: 'Account ID', examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'] }),
    client_session_lifetime_secs: z
      .int()
      .nullable()
      .meta({
        description: 'Client session lifetime in seconds. Null when the account default applies.',
        examples: [604800],
      }),
    context: z
      .enum(['clients_and_portal', 'clients_only', 'portal_only'])
      .meta({ description: 'Context', examples: ['clients_and_portal'] }),
    email_verification_method: z
      .enum(['none', 'proof'])
      .meta({
        description:
          'How a GitHub identity is first linked to an existing user by email: proof emails a one-time code first, none links on a GitHub-verified email',
        examples: ['proof'],
      }),
    id: z
      .uuid()
      .meta({ description: 'Provider ID', examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation timestamp', examples: ['2025-01-01T00:00:00Z'] }),
    is_default: z.boolean().meta({ description: 'Whether provider is default', examples: [true] }),
    is_disabled: z
      .boolean()
      .meta({ description: 'Whether provider is disabled', examples: [false] }),
    issuer: z
      .string()
      .meta({ description: 'Issuer', examples: ['https://github.com/login/oauth'] }),
    name: z.string().meta({ description: 'Provider name', examples: ['GitHub'] }),
    portal_session_lifetime_secs: z
      .int()
      .nullable()
      .meta({
        description: 'Portal session lifetime in seconds. Null when the account default applies.',
        examples: [28800],
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Update timestamp', examples: ['2025-01-15T10:30:00Z'] }),
  })
  .meta({ description: 'GitHub Auth Provider' })

export type GitHubAuthProvider = z.infer<typeof GitHubAuthProviderSchema>

export const GitHubAuthProviderResponseSchema = z
  .object({ data: GitHubAuthProviderSchema.exactOptional() })
  .meta({ description: 'Response schema for single GitHub Auth Provider' })

export type GitHubAuthProviderResponse = z.infer<typeof GitHubAuthProviderResponseSchema>

export const PoolMemberListResponseSchema = z
  .object({
    data: z.array(PoolMemberSchema).meta({ description: 'Pool member details' }).exactOptional(),
    metadata: PaginationMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for Pool Members' })

export type PoolMemberListResponse = z.infer<typeof PoolMemberListResponseSchema>

export const SophosDeviceListResponseSchema = z.object({
  data: z.array(SophosDeviceSchema).exactOptional(),
  metadata: PaginationMetadataSchema.exactOptional(),
})

export type SophosDeviceListResponse = z.infer<typeof SophosDeviceListResponseSchema>

export const VersionScalarDeviceComparisonSchema = z.strictObject({
  field: z
    .literal('firezone.last_seen_version')
    .meta({ description: 'version field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['is', 'is_not', 'gt', 'gte', 'lt', 'lte']),
  value: z
    .string()
    .max(1024)
    .meta({ description: 'Segment-wise version, or @latest for firezone.last_seen_version only' }),
})

export type VersionScalarDeviceComparison = z.infer<typeof VersionScalarDeviceComparisonSchema>

export const SiteUpdateRequestSchema = z
  .object({
    site: z.object({
      name: z
        .string()
        .meta({ description: 'Site Name', examples: ['vpc-us-east'] })
        .exactOptional(),
    }),
  })
  .meta({
    description:
      'PATCH/PUT body for updating a Site. All fields are optional; omitted fields keep their current value.',
  })

export type SiteUpdateRequest = z.infer<typeof SiteUpdateRequestSchema>

export const PoolMemberPatchRequestSchema = z
  .object({
    pool_members: z.object({
      add: z
        .array(z.uuid().meta({ description: 'Client ID' }))
        .meta({
          description: 'Client IDs to add to the pool',
          examples: [['7cb89288-1fb3-433e-a522-2d087e45988d']],
        })
        .exactOptional(),
      remove: z
        .array(z.uuid().meta({ description: 'Client ID' }))
        .meta({
          description: 'Client IDs to remove from the pool',
          examples: [['cc9f561a-444d-4083-ab38-0abc6cf2314c']],
        })
        .exactOptional(),
    }),
  })
  .meta({
    description:
      'PATCH body for adding and removing individual pool members. Both\noperations are idempotent, and `remove` is applied before `add`, so a\nClient named in both ends up in the pool.\n',
    deprecated: true,
  })

export type PoolMemberPatchRequest = z.infer<typeof PoolMemberPatchRequestSchema>

export const SiteListResponseSchema = z
  .object({
    data: z.array(SiteSchema).meta({ description: 'Site details' }).exactOptional(),
    metadata: PaginationMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for multiple Sites' })

export type SiteListResponse = z.infer<typeof SiteListResponseSchema>

export const PolicyListResponseSchema = z
  .object({
    data: z.array(PolicySchema).meta({ description: 'Policy details' }).exactOptional(),
    metadata: PaginationMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for multiple Policies' })

export type PolicyListResponse = z.infer<typeof PolicyListResponseSchema>

export const EmailOTPAuthProviderListResponseSchema = z
  .object({
    data: z
      .array(EmailOTPAuthProviderSchema)
      .meta({ description: 'Email OTP Auth Provider details' })
      .exactOptional(),
    metadata: PaginationMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for multiple Email OTP Auth Providers' })

export type EmailOTPAuthProviderListResponse = z.infer<
  typeof EmailOTPAuthProviderListResponseSchema
>

export const FloatNoValueProviderComparisonSchema = z.strictObject({
  field: z
    .literal('iru.device_capacity_gb')
    .meta({ description: 'float field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['exists', 'does_not_exist']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z
    .literal(null)
    .nullable()
    .meta({ description: 'Omit value or use null for this operator' })
    .exactOptional(),
})

export type FloatNoValueProviderComparison = z.infer<typeof FloatNoValueProviderComparisonSchema>

export const SiteCreateRequestSchema = z
  .object({
    site: z.object({
      name: z.string().meta({ description: 'Site Name', examples: ['vpc-us-east'] }),
    }),
  })
  .meta({ description: 'POST body for creating a Site' })

export type SiteCreateRequest = z.infer<typeof SiteCreateRequestSchema>

export const ResourceListResponseSchema = z
  .object({
    data: z.array(ResourceSchema).meta({ description: 'Resource details' }).exactOptional(),
    metadata: PaginationMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for multiple Resources' })

export type ResourceListResponse = z.infer<typeof ResourceListResponseSchema>

export const StringListDeviceComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'string field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['is_in', 'is_not_in']),
  value: z.array(z.string().max(1024)).min(1).max(100),
})

export type StringListDeviceComparison = z.infer<typeof StringListDeviceComparisonSchema>

export const StringRegexProviderComparisonSchema = z.strictObject({
  field: z
    .enum([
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
    ])
    .meta({ description: 'string field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['matches', 'does_not_match']),
  rows: z
    .enum(['any', 'all'])
    .default('any')
    .meta({ description: 'Match any or every provider row; applies to this leaf independently' })
    .exactOptional(),
  value: z.string().max(256).meta({ description: 'Regular expression; at most 256 bytes' }),
})

export type StringRegexProviderComparison = z.infer<typeof StringRegexProviderComparisonSchema>

export const Ipv6ListDeviceComparisonSchema = z.strictObject({
  field: z
    .literal('firezone.ipv6')
    .meta({ description: 'ipv6 field; see PolicyPostureNode for platform applicability' }),
  op: z.enum(['is_in_cidr', 'is_not_in_cidr']),
  value: z.array(z.string().max(1024)).min(1).max(100),
})

export type Ipv6ListDeviceComparison = z.infer<typeof Ipv6ListDeviceComparisonSchema>

export const PostureFieldListResponseSchema = z
  .object({ data: z.array(PostureFieldSchema).meta({ description: 'Posture Fields' }) })
  .meta({ description: 'Response schema for every Posture Field' })

export type PostureFieldListResponse = z.infer<typeof PostureFieldListResponseSchema>

export const FlowLogIngestRequestSchema = z
  .strictObject({ flow_logs: z.array(FlowLogIngestRecordSchema).max(10000) })
  .meta({ description: 'A batch of flow-log records for one policy authorization.' })

export type FlowLogIngestRequest = z.infer<typeof FlowLogIngestRequestSchema>

export const IruDeviceResponseSchema = z.object({ data: IruDeviceSchema.exactOptional() })

export type IruDeviceResponse = z.infer<typeof IruDeviceResponseSchema>

export const OIDCAuthProviderResponseSchema = z
  .object({ data: OIDCAuthProviderSchema.exactOptional() })
  .meta({ description: 'Response schema for single OIDC Auth Provider' })

export type OIDCAuthProviderResponse = z.infer<typeof OIDCAuthProviderResponseSchema>

export const GitHubAuthProviderListResponseSchema = z
  .object({
    data: z
      .array(GitHubAuthProviderSchema)
      .meta({ description: 'GitHub Auth Provider details' })
      .exactOptional(),
    metadata: PaginationMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for multiple GitHub Auth Providers' })

export type GitHubAuthProviderListResponse = z.infer<typeof GitHubAuthProviderListResponseSchema>

export const AuthorizationSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getGroupsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    name: z.string().exactOptional(),
    directory_id: z.string().exactOptional(),
    entity_type: z.string().exactOptional(),
  }),
  response: GroupListResponseSchema,
})

export const postGroupsHandler = defineHandler({
  json: GroupCreateRequestSchema,
  response: GroupResponseSchema,
})

export const getGroupsGroupIdMembershipsHandler = defineHandler({
  param: z.object({ group_id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
  }),
  response: MembershipListResponseSchema,
})

export const putGroupsGroupIdMembershipsHandler = defineHandler({
  param: z.object({ group_id: z.string() }),
  json: MembershipPutRequestSchema,
  response: MembershipResponseSchema,
})

export const patchGroupsGroupIdMembershipsHandler = defineHandler({
  param: z.object({ group_id: z.string() }),
  json: MembershipPatchRequestSchema,
  response: MembershipResponseSchema,
})

export const getGroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GroupResponseSchema,
})

export const putGroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: GroupUpdateRequestSchema,
  response: GroupResponseSchema,
})

export const deleteGroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GroupResponseSchema,
})

export const patchGroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: GroupUpdateRequestSchema,
  response: GroupResponseSchema,
})

export const getActorsActorIdExternalIdentitiesHandler = defineHandler({
  param: z.object({ actor_id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
  }),
  response: ExternalIdentityListResponseSchema,
})

export const getActorsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ActorResponseSchema,
})

export const putActorsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ActorUpdateRequestSchema,
  response: ActorResponseSchema,
})

export const deleteActorsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ActorResponseSchema,
})

export const patchActorsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ActorUpdateRequestSchema,
  response: ActorResponseSchema,
})

export const getActorsActorIdClientTokensHandler = defineHandler({
  param: z.object({ actor_id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
  }),
  response: ClientTokenListResponseSchema,
})

export const postActorsActorIdClientTokensHandler = defineHandler({
  param: z.object({ actor_id: z.string() }),
  json: ClientTokenRequestSchema,
  response: ClientTokenCreateResponseSchema,
})

export const deleteActorsActorIdClientTokensHandler = defineHandler({
  param: z.object({ actor_id: z.string() }),
  response: DeletedClientTokensResponseSchema,
})

export const getActorsActorIdClientTokensIdHandler = defineHandler({
  param: z.object({ actor_id: z.string(), id: z.string() }),
  response: ClientTokenShowResponseSchema,
})

export const deleteActorsActorIdClientTokensIdHandler = defineHandler({
  param: z.object({ actor_id: z.string(), id: z.string() }),
  response: DeletedClientTokenResponseSchema,
})

export const getActorsActorIdExternalIdentitiesIdHandler = defineHandler({
  param: z.object({ actor_id: z.string(), id: z.string() }),
  response: ExternalIdentityResponseSchema,
})

export const deleteActorsActorIdExternalIdentitiesIdHandler = defineHandler({
  param: z.object({ actor_id: z.string(), id: z.string() }),
  response: ExternalIdentityResponseSchema,
})

export const getActorsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    name: z.string().exactOptional(),
    email: z.string().exactOptional(),
    type: z.string().exactOptional(),
  }),
  response: ActorsResponseSchema,
})

export const postActorsHandler = defineHandler({
  json: ActorCreateRequestSchema,
  response: ActorResponseSchema,
})

export const getClientsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ClientResponseSchema,
})

export const putClientsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ClientPutRequestSchema,
  response: ClientResponseSchema,
})

export const deleteClientsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ClientResponseSchema,
})

export const patchClientsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ClientPutRequestSchema,
  response: ClientResponseSchema,
})

export const putClientsIdVerifyHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ClientResponseSchema,
})

export const putClientsIdUnverifyHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ClientResponseSchema,
})

export const getClientsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    name: z.string().exactOptional(),
    firezone_id: z.string().exactOptional(),
    actor_id: z.uuid().exactOptional(),
    online: z.stringbool().exactOptional(),
    last_seen_before: z.iso.datetime({ offset: true }).exactOptional(),
    last_seen_after: z.iso.datetime({ offset: true }).exactOptional(),
    client_type: z.enum(['headless', 'gui', 'apple', 'android']).exactOptional(),
  }),
  response: ClientsResponseSchema,
})

export const getSitesSiteIdGatewaysIdHandler = defineHandler({
  param: z.object({ site_id: z.string(), id: z.string() }),
  response: GatewayResponseSchema,
})

export const putSitesSiteIdGatewaysIdHandler = defineHandler({
  param: z.object({ site_id: z.string(), id: z.string() }),
  json: GatewayUpdateRequestSchema,
  response: GatewayResponseSchema,
})

export const deleteSitesSiteIdGatewaysIdHandler = defineHandler({
  param: z.object({ site_id: z.string(), id: z.string() }),
  response: GatewayResponseSchema,
})

export const patchSitesSiteIdGatewaysIdHandler = defineHandler({
  param: z.object({ site_id: z.string(), id: z.string() }),
  json: GatewayUpdateRequestSchema,
  response: GatewayResponseSchema,
})

export const deleteSitesSiteIdGatewayTokensIdHandler = defineHandler({
  param: z.object({ site_id: z.string(), id: z.string() }),
  response: DeletedGatewayTokenResponseSchema,
})

export const getSitesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    name: z.string().exactOptional(),
  }),
  response: SiteListResponseSchema,
})

export const postSitesHandler = defineHandler({
  json: SiteCreateRequestSchema,
  response: SiteResponseSchema,
})

export const getSitesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SiteResponseSchema,
})

export const putSitesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SiteUpdateRequestSchema,
  response: SiteResponseSchema,
})

export const deleteSitesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SiteResponseSchema,
})

export const patchSitesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SiteUpdateRequestSchema,
  response: SiteResponseSchema,
})

export const postSitesSiteIdGatewayTokensHandler = defineHandler({
  param: z.object({ site_id: z.string() }),
  response: GatewayTokenResponseSchema,
})

export const deleteSitesSiteIdGatewayTokensHandler = defineHandler({
  param: z.object({ site_id: z.string() }),
  response: DeletedGatewayTokensResponseSchema,
})

export const getSitesSiteIdGatewaysHandler = defineHandler({
  param: z.object({ site_id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    name: z.string().exactOptional(),
    ipv4: z.string().exactOptional(),
    ipv6: z.string().exactOptional(),
  }),
  response: GatewaysResponseSchema,
})

export const postSitesSiteIdGatewaysHandler = defineHandler({
  param: z.object({ site_id: z.string() }),
  json: GatewayCreateRequestSchema,
  response: GatewayProvisionResponseSchema,
})

export const postSitesSiteIdGatewaysGatewayIdTokenRotateHandler = defineHandler({
  param: z.object({ site_id: z.string(), gateway_id: z.string() }),
  response: GatewayTokenResponseSchema,
})

export const postSitesSiteIdGatewaysGatewayIdTokenHandler = defineHandler({
  param: z.object({ site_id: z.string(), gateway_id: z.string() }),
  response: GatewayTokenResponseSchema,
})

export const getSantaPostureProvidersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
  }),
  response: SantaPostureProviderListResponseSchema,
})

export const getSantaPostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SantaPostureProviderResponseSchema,
})

export const putSantaPostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SantaPostureProviderUpdateRequestSchema,
  response: SantaPostureProviderResponseSchema,
})

export const deleteSantaPostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SantaPostureProviderResponseSchema,
})

export const patchSantaPostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SantaPostureProviderUpdateRequestSchema,
  response: SantaPostureProviderResponseSchema,
})

export const getGithubAuthProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GitHubAuthProviderResponseSchema,
})

export const getGithubAuthProvidersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    name: z.string().exactOptional(),
  }),
  response: GitHubAuthProviderListResponseSchema,
})

export const getPostureFieldsHandler = defineHandler({
  query: z.object({
    provider: z
      .enum(['firezone', 'intune', 'iru', 'defender', 'santa', 'sentinelone', 'sophos'])
      .exactOptional(),
  }),
  response: PostureFieldListResponseSchema,
})

export const getOidcAuthProvidersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    name: z.string().exactOptional(),
  }),
  response: OIDCAuthProviderListResponseSchema,
})

export const getOidcAuthProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: OIDCAuthProviderResponseSchema,
})

export const getSentinelonePostureProvidersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
  }),
  response: SentinelOnePostureProviderListResponseSchema,
})

export const getSentinelonePostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SentinelOnePostureProviderResponseSchema,
})

export const putSentinelonePostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SentinelOnePostureProviderUpdateRequestSchema,
  response: SentinelOnePostureProviderResponseSchema,
})

export const deleteSentinelonePostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SentinelOnePostureProviderResponseSchema,
})

export const patchSentinelonePostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SentinelOnePostureProviderUpdateRequestSchema,
  response: SentinelOnePostureProviderResponseSchema,
})

export const getEmailOtpAuthProvidersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    name: z.string().exactOptional(),
  }),
  response: EmailOTPAuthProviderListResponseSchema,
})

export const getEmailOtpAuthProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EmailOTPAuthProviderResponseSchema,
})

export const getEntraAuthProvidersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    name: z.string().exactOptional(),
  }),
  response: EntraAuthProviderListResponseSchema,
})

export const getEntraAuthProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EntraAuthProviderResponseSchema,
})

export const getIruPostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: IruPostureProviderResponseSchema,
})

export const putIruPostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: IruPostureProviderUpdateRequestSchema,
  response: IruPostureProviderResponseSchema,
})

export const deleteIruPostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: IruPostureProviderResponseSchema,
})

export const patchIruPostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: IruPostureProviderUpdateRequestSchema,
  response: IruPostureProviderResponseSchema,
})

export const getIruPostureProvidersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
  }),
  response: IruPostureProviderListResponseSchema,
})

export const getGoogleAuthProvidersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    name: z.string().exactOptional(),
  }),
  response: GoogleAuthProviderListResponseSchema,
})

export const getGoogleAuthProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GoogleAuthProviderResponseSchema,
})

export const getPoliciesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: PolicyResponseSchema,
})

export const putPoliciesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: PolicyUpdateRequestSchema,
  response: PolicyResponseSchema,
})

export const deletePoliciesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: PolicyResponseSchema,
})

export const patchPoliciesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: PolicyUpdateRequestSchema,
  response: PolicyResponseSchema,
})

export const getPoliciesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    group_id: z.string().exactOptional(),
    resource_id: z.string().exactOptional(),
  }),
  response: PolicyListResponseSchema,
})

export const postPoliciesHandler = defineHandler({
  json: PolicyCreateRequestSchema,
  response: PolicyResponseSchema,
})

export const getIntunePostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: IntunePostureProviderResponseSchema,
})

export const putIntunePostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: IntunePostureProviderUpdateRequestSchema,
  response: IntunePostureProviderResponseSchema,
})

export const deleteIntunePostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: IntunePostureProviderResponseSchema,
})

export const patchIntunePostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: IntunePostureProviderUpdateRequestSchema,
  response: IntunePostureProviderResponseSchema,
})

export const getIntunePostureProvidersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
  }),
  response: IntunePostureProviderListResponseSchema,
})

export const getX509AuthProviderHandler = defineHandler({
  response: X509AuthProviderResponseSchema,
})

export const getResourcesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    name: z.string().exactOptional(),
    type: z.string().exactOptional(),
    site_id: z.string().exactOptional(),
    address: z.string().exactOptional(),
    ip_stack: z.string().exactOptional(),
  }),
  response: ResourceListResponseSchema,
})

export const postResourcesHandler = defineHandler({
  json: ResourceCreateRequestSchema,
  response: ResourceResponseSchema,
})

export const getResourcesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResourceResponseSchema,
})

export const putResourcesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ResourceUpdateRequestSchema,
  response: ResourceResponseSchema,
})

export const deleteResourcesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResourceResponseSchema,
})

export const patchResourcesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ResourceUpdateRequestSchema,
  response: ResourceResponseSchema,
})

export const getResourcesResourceIdPoolMembersHandler = defineHandler({
  param: z.object({ resource_id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
  }),
  response: PoolMemberListResponseSchema,
})

export const putResourcesResourceIdPoolMembersHandler = defineHandler({
  param: z.object({ resource_id: z.string() }),
  json: PoolMemberPutRequestSchema,
  response: PoolMemberResponseSchema,
})

export const patchResourcesResourceIdPoolMembersHandler = defineHandler({
  param: z.object({ resource_id: z.string() }),
  json: PoolMemberPatchRequestSchema,
  response: PoolMemberResponseSchema,
})

export const getSentineloneDevicesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
  }),
  response: SentinelOneDeviceListResponseSchema,
})

export const getSentineloneDevicesSentineloneAgentHandler = defineHandler({
  param: z.object({ sentinelone_agent: z.string() }),
  response: SentinelOneDeviceResponseSchema,
})

export const getOktaAuthProvidersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    name: z.string().exactOptional(),
  }),
  response: OktaAuthProviderListResponseSchema,
})

export const getOktaAuthProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: OktaAuthProviderResponseSchema,
})

export const getIntuneDevicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: IntuneDeviceResponseSchema,
})

export const getIntuneDevicesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
  }),
  response: IntuneDeviceListResponseSchema,
})

export const getSophosPostureProvidersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
  }),
  response: SophosPostureProviderListResponseSchema,
})

export const getSophosPostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SophosPostureProviderResponseSchema,
})

export const putSophosPostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SophosPostureProviderUpdateRequestSchema,
  response: SophosPostureProviderResponseSchema,
})

export const deleteSophosPostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SophosPostureProviderResponseSchema,
})

export const patchSophosPostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SophosPostureProviderUpdateRequestSchema,
  response: SophosPostureProviderResponseSchema,
})

export const getDefenderPostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DefenderPostureProviderResponseSchema,
})

export const putDefenderPostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: DefenderPostureProviderUpdateRequestSchema,
  response: DefenderPostureProviderResponseSchema,
})

export const deleteDefenderPostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DefenderPostureProviderResponseSchema,
})

export const patchDefenderPostureProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: DefenderPostureProviderUpdateRequestSchema,
  response: DefenderPostureProviderResponseSchema,
})

export const getDefenderPostureProvidersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
  }),
  response: DefenderPostureProviderListResponseSchema,
})

export const getGoogleDirectoriesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    name: z.string().exactOptional(),
  }),
  response: GoogleDirectoryListResponseSchema,
})

export const getGoogleDirectoriesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GoogleDirectoryResponseSchema,
})

export const getSantaDevicesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
  }),
  response: SantaDeviceListResponseSchema,
})

export const getSantaDevicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SantaDeviceResponseSchema,
})

export const getEntraDirectoriesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    name: z.string().exactOptional(),
  }),
  response: EntraDirectoryListResponseSchema,
})

export const getEntraDirectoriesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EntraDirectoryResponseSchema,
})

export const getAccountHandler = defineHandler({ response: AccountResponseSchema })

export const getSophosDevicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SophosDeviceResponseSchema,
})

export const getSophosDevicesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
  }),
  response: SophosDeviceListResponseSchema,
})

export const getIruDevicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: IruDeviceResponseSchema,
})

export const getIruDevicesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
  }),
  response: IruDeviceListResponseSchema,
})

export const getOktaDirectoriesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: OktaDirectoryResponseSchema,
})

export const getOktaDirectoriesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    name: z.string().exactOptional(),
  }),
  response: OktaDirectoryListResponseSchema,
})

export const getLogsLogIdHandler = defineHandler({
  param: z.object({ log_id: z.string() }),
  response: LogResponseSchema,
})

export const getLogsHandler = defineHandler({
  query: z.object({
    type: z.string(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    begin: z.string().exactOptional(),
    end: z.string().exactOptional(),
    actor_id: z.string().exactOptional(),
    actor_email: z.string().exactOptional(),
  }),
  response: LogsResponseSchema,
})

export const getDefenderDevicesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
  }),
  response: DefenderDeviceListResponseSchema,
})

export const getDefenderDevicesDefenderDeviceHandler = defineHandler({
  param: z.object({ defender_device: z.string() }),
  response: DefenderDeviceResponseSchema,
})
