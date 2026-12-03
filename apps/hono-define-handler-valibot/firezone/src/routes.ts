import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EntraDirectorySchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Account ID'),
      v.metadata({ examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'] }),
    ),
    disabled_reason: v.pipe(v.nullable(v.string()), v.description('Reason for disabling')),
    email_field: v.pipe(
      v.picklist(['mail', 'userPrincipalName']),
      v.description('Graph API user field to use as email'),
      v.metadata({ examples: ['userPrincipalName'] }),
    ),
    error_message: v.pipe(v.nullable(v.string()), v.description('Last error message')),
    errored_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Last error timestamp'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Directory ID'),
      v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
      v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
    ),
    is_disabled: v.pipe(
      v.boolean(),
      v.description('Whether directory is disabled'),
      v.metadata({ examples: [false] }),
    ),
    name: v.pipe(v.string(), v.description('Directory name'), v.metadata({ examples: ['Entra'] })),
    sync_all_groups: v.pipe(
      v.boolean(),
      v.description('Sync all groups'),
      v.metadata({ examples: [false] }),
    ),
    synced_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Last sync timestamp'),
      v.metadata({ examples: ['2025-01-15T10:30:00Z'] }),
    ),
    tenant_id: v.pipe(
      v.string(),
      v.description('Microsoft Entra tenant ID'),
      v.metadata({ examples: ['12345678-1234-1234-1234-123456789012'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Update timestamp'),
      v.metadata({ examples: ['2025-01-15T10:30:00Z'] }),
    ),
  }),
  v.description('Entra Directory'),
)

export type EntraDirectory = v.InferOutput<typeof EntraDirectorySchema>

export const EntraDirectoryResponseSchema = v.pipe(
  v.partial(v.object({ data: EntraDirectorySchema })),
  v.description('Response schema for single Entra Directory'),
)

export type EntraDirectoryResponse = v.InferOutput<typeof EntraDirectoryResponseSchema>

export const IruDeviceSchema = v.pipe(
  v.object({
    host_name: v.nullable(v.string()),
    gatekeeper_trusted_developers: v.nullable(v.boolean()),
    secure_boot_level: v.nullable(v.string()),
    os_name: v.nullable(v.string()),
    filevault_key_rotation_scheduled_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    firewall_enabled: v.nullable(v.boolean()),
    model_name: v.nullable(v.string()),
    firewall_logging_option: v.nullable(v.string()),
    shared_ipad: v.nullable(v.boolean()),
    local_hostname: v.nullable(v.string()),
    activation_lock_allowed_while_supervised: v.nullable(v.boolean()),
    updated_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    device_activation_lock_enabled: v.nullable(v.boolean()),
    gatekeeper_version: v.nullable(v.string()),
    bootstrap_token_escrowed: v.nullable(v.boolean()),
    iru_id: v.string(),
    synced_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    asset_tag: v.nullable(v.string()),
    blueprint_name: v.nullable(v.string()),
    inserted_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    data_roaming: v.nullable(v.boolean()),
    is_removed: v.nullable(v.boolean()),
    ssv_enabled: v.nullable(v.boolean()),
    filevault_key_type: v.nullable(v.string()),
    device_capacity_gb: v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    tags: v.nullable(v.array(v.string())),
    filevault_key_escrowed: v.nullable(v.boolean()),
    apple_silicon: v.nullable(v.boolean()),
    serial_number: v.nullable(v.string()),
    cellular_technology: v.nullable(v.string()),
    blueprint_id: v.nullable(v.string()),
    user_manages_kext: v.nullable(v.boolean()),
    hotspot: v.nullable(v.boolean()),
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    mdm_enabled: v.nullable(v.boolean()),
    user_email: v.nullable(v.string()),
    gatekeeper_opaque_version: v.nullable(v.string()),
    external_boot_level: v.nullable(v.string()),
    firewall_collected_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    software_update_requires_bootstrap_token: v.nullable(v.boolean()),
    xprotect_version: v.nullable(v.string()),
    agent_installed: v.nullable(v.boolean()),
    mdm_manages_kext: v.nullable(v.boolean()),
    display_os_version: v.nullable(v.string()),
    filevault_regeneration_needed: v.nullable(v.boolean()),
    is_missing: v.nullable(v.boolean()),
    last_enrolled_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    gatekeeper_enabled: v.nullable(v.boolean()),
    firewall_version: v.nullable(v.string()),
    first_enrolled_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    firewall_logging: v.nullable(v.boolean()),
    model_identifier: v.nullable(v.string()),
    os_build: v.nullable(v.string()),
    user_activation_lock_enabled: v.nullable(v.boolean()),
    activation_lock_collected_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lost_mode_status: v.nullable(v.string()),
    startup_settings_collected_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    platform: v.nullable(v.string()),
    filevault_enabled: v.nullable(v.boolean()),
    user_is_archived: v.nullable(v.boolean()),
    activation_lock_supported: v.nullable(v.boolean()),
    supplemental_build_version: v.nullable(v.string()),
    sip_enabled: v.nullable(v.boolean()),
    firewall_allow_signed_applications: v.nullable(v.boolean()),
    model: v.nullable(v.string()),
    supplemental_os_version_extra: v.nullable(v.string()),
    user_id: v.nullable(v.string()),
    bootstrap_token_auth: v.nullable(v.boolean()),
    firewall_block_all_incoming: v.nullable(v.boolean()),
    last_check_in_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    firewall_stealth_mode: v.nullable(v.boolean()),
    kext_requires_bootstrap_token: v.nullable(v.boolean()),
    agent_version: v.nullable(v.string()),
    activation_lock_bypass_code_failed: v.nullable(v.boolean()),
    inventory_collected_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    any_signed_os: v.nullable(v.boolean()),
    filevault_collected_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    gatekeeper_collected_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    firewall_unloading: v.nullable(v.boolean()),
    os_version: v.nullable(v.string()),
    malware_removal_tool_version: v.nullable(v.string()),
    device_family: v.nullable(v.string()),
    user_name: v.nullable(v.string()),
    device_name: v.nullable(v.string()),
    posture_provider_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.description('Device synced from Iru (formerly Kandji)'),
)

export type IruDevice = v.InferOutput<typeof IruDeviceSchema>

export const PaginationMetadataSchema = v.pipe(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of matching records'),
      v.metadata({ examples: [1] }),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Page size'),
      v.metadata({ examples: [10] }),
    ),
    next_page: v.pipe(v.nullable(v.string()), v.description('Cursor to fetch the next page')),
    prev_page: v.pipe(v.nullable(v.string()), v.description('Cursor to fetch the previous page')),
  }),
  v.description('Pagination metadata for paginated responses.'),
)

export type PaginationMetadata = v.InferOutput<typeof PaginationMetadataSchema>

export const IruDeviceListResponseSchema = v.partial(
  v.object({ data: v.array(IruDeviceSchema), metadata: PaginationMetadataSchema }),
)

export type IruDeviceListResponse = v.InferOutput<typeof IruDeviceListResponseSchema>

export const ActorSchema = v.pipe(
  v.object({
    allow_email_otp_sign_in: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Allow Email OTP Sign In'),
      v.metadata({ examples: [false] }),
    ),
    created_by_directory_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Directory ID that created this actor'),
    ),
    disabled_by_directory_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'Directory ID that disabled this actor because its user is inactive at the identity provider. The directory re-enables the actor when the user is active again. Null when the actor is enabled or was disabled by an admin.',
      ),
      v.metadata({ readOnly: true }),
    ),
    email: v.pipe(
      v.nullable(v.string()),
      v.description('Actor Email'),
      v.metadata({ examples: ['john.doe@example.com'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Actor ID'),
      v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the actor was created'),
      v.metadata({ examples: ['2024-01-01T00:00:00Z'] }),
    ),
    is_disabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the actor is disabled'),
      v.metadata({ examples: [false] }),
    ),
    last_seen_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Latest time the Actor was active: a Client of theirs connected, they signed in to the admin portal, or one of their API or OAuth tokens was used. Null when none of these was recorded, and always null in a delete response.',
      ),
      v.metadata({ examples: ['2024-01-15T10:30:00Z'] }),
    ),
    name: v.pipe(v.string(), v.description('Actor Name'), v.metadata({ examples: ['John Doe'] })),
    type: v.pipe(
      v.picklist(['account_admin_user', 'account_user', 'api_client', 'service_account']),
      v.description('Actor Type'),
      v.metadata({ examples: ['account_admin_user'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the actor was last updated'),
      v.metadata({ examples: ['2024-01-15T10:30:00Z'] }),
    ),
  }),
  v.description('Actor'),
)

export type Actor = v.InferOutput<typeof ActorSchema>

export const ActorResponseSchema = v.pipe(
  v.partial(v.object({ data: ActorSchema })),
  v.description('Response schema for single Actor'),
)

export type ActorResponse = v.InferOutput<typeof ActorResponseSchema>

export const GoogleAuthProviderSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Account ID'),
      v.metadata({ examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'] }),
    ),
    client_session_lifetime_secs: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Client session lifetime in seconds. Null when the account default applies.'),
      v.metadata({ examples: [604800] }),
    ),
    context: v.pipe(
      v.picklist(['clients_and_portal', 'clients_only', 'portal_only']),
      v.description('Context'),
      v.metadata({ examples: ['clients_and_portal'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Provider ID'),
      v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
      v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
    ),
    is_default: v.pipe(
      v.boolean(),
      v.description('Whether provider is default'),
      v.metadata({ examples: [true] }),
    ),
    is_disabled: v.pipe(
      v.boolean(),
      v.description('Whether provider is disabled'),
      v.metadata({ examples: [false] }),
    ),
    issuer: v.pipe(
      v.string(),
      v.description('Issuer'),
      v.metadata({ examples: ['https://accounts.google.com'] }),
    ),
    name: v.pipe(v.string(), v.description('Provider name'), v.metadata({ examples: ['Google'] })),
    portal_session_lifetime_secs: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Portal session lifetime in seconds. Null when the account default applies.'),
      v.metadata({ examples: [28800] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Update timestamp'),
      v.metadata({ examples: ['2025-01-15T10:30:00Z'] }),
    ),
    workspace_domains: v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'Verified Google Workspace domains allowed to sign in. Empty for personal-only providers and existing unrestricted providers.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Google Auth Provider'),
)

export type GoogleAuthProvider = v.InferOutput<typeof GoogleAuthProviderSchema>

export const GoogleAuthProviderListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(GoogleAuthProviderSchema),
        v.description('Google Auth Provider details'),
      ),
      metadata: PaginationMetadataSchema,
    }),
  ),
  v.description('Response schema for multiple Google Auth Providers'),
)

export type GoogleAuthProviderListResponse = v.InferOutput<
  typeof GoogleAuthProviderListResponseSchema
>

export const GroupSchema = v.pipe(
  v.object({
    directory_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Directory ID this group belongs to'),
    ),
    email: v.pipe(v.nullable(v.string()), v.description('Group email address for synced groups')),
    entity_type: v.pipe(
      v.picklist(['group', 'org_unit']),
      v.description('Entity type'),
      v.metadata({ examples: ['group'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Group ID'),
      v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    idp_id: v.pipe(v.nullable(v.string()), v.description('Identity provider ID for synced groups')),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
      v.metadata({ examples: ['2024-01-15T10:30:00Z'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Group Name'),
      v.metadata({ examples: ['Engineering'] }),
    ),
    synced_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Last sync timestamp for synced groups'),
    ),
    type: v.pipe(
      v.picklist(['managed', 'static']),
      v.description(
        '`managed` for the built-in Everyone Group, which includes every user and admin Actor implicitly, has no explicit memberships, and cannot be updated or deleted. `static` for every other Group.',
      ),
      v.metadata({ examples: ['static'], readOnly: true }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Last update timestamp'),
      v.metadata({ examples: ['2024-01-15T10:30:00Z'] }),
    ),
  }),
  v.description('Group'),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const GroupResponseSchema = v.pipe(
  v.partial(v.object({ data: GroupSchema })),
  v.description('Response schema for single Group'),
)

export type GroupResponse = v.InferOutput<typeof GroupResponseSchema>

export const GoogleDirectorySchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Account ID'),
      v.metadata({ examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'] }),
    ),
    disabled_reason: v.pipe(v.nullable(v.string()), v.description('Reason for disabling')),
    domain: v.pipe(
      v.string(),
      v.description('Google Workspace domain'),
      v.metadata({ examples: ['example.com'] }),
    ),
    error_message: v.pipe(v.nullable(v.string()), v.description('Last error message')),
    errored_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Last error timestamp'),
    ),
    group_sync_mode: v.pipe(
      v.picklist(['all', 'filtered', 'disabled']),
      v.description('Group sync mode'),
      v.metadata({ examples: ['all'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Directory ID'),
      v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    impersonation_email: v.pipe(
      v.string(),
      v.description('Impersonation email'),
      v.metadata({ examples: ['admin@example.com'] }),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
      v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
    ),
    is_disabled: v.pipe(
      v.boolean(),
      v.description('Whether directory is disabled'),
      v.metadata({ examples: [false] }),
    ),
    name: v.pipe(v.string(), v.description('Directory name'), v.metadata({ examples: ['Google'] })),
    orgunit_sync_enabled: v.pipe(
      v.boolean(),
      v.description('Whether org unit sync is enabled'),
      v.metadata({ examples: [true] }),
    ),
    synced_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Last sync timestamp'),
      v.metadata({ examples: ['2025-01-15T10:30:00Z'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Update timestamp'),
      v.metadata({ examples: ['2025-01-15T10:30:00Z'] }),
    ),
  }),
  v.description('Google Directory'),
)

export type GoogleDirectory = v.InferOutput<typeof GoogleDirectorySchema>

export const GoogleDirectoryResponseSchema = v.pipe(
  v.partial(v.object({ data: GoogleDirectorySchema })),
  v.description('Response schema for single Google Directory'),
)

export type GoogleDirectoryResponse = v.InferOutput<typeof GoogleDirectoryResponseSchema>

export const MembershipPutRequestSchema = v.pipe(
  v.object({
    memberships: v.pipe(
      v.array(
        v.partial(
          v.object({
            actor_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Actor ID'),
            ),
          }),
        ),
      ),
      v.metadata({
        examples: [
          [
            { actor_id: '4ddfa557-7dfc-484f-894c-2024ec3fe9f7' },
            { actor_id: '89d22f71-939d-442d-b148-897b730adfb4' },
          ],
        ],
      }),
    ),
  }),
  v.description('PUT body for updating Memberships'),
)

export type MembershipPutRequest = v.InferOutput<typeof MembershipPutRequestSchema>

export const Ipv6NoValueDeviceComparisonSchema = v.strictObject({
  field: v.pipe(
    v.literal('firezone.ipv6'),
    v.description('ipv6 field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['exists', 'does_not_exist']),
  value: v.optional(
    v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
  ),
})

export type Ipv6NoValueDeviceComparison = v.InferOutput<typeof Ipv6NoValueDeviceComparisonSchema>

export const IruPostureProviderSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    disabled_reason: v.nullable(v.string()),
    error_message: v.nullable(v.string()),
    errored_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    inserted_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    is_disabled: v.boolean(),
    is_verified: v.boolean(),
    name: v.string(),
    region: v.picklist(['us', 'eu']),
    subdomain: v.string(),
    synced_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    type: v.literal('iru'),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description('Iru (formerly Kandji) posture provider'),
)

export type IruPostureProvider = v.InferOutput<typeof IruPostureProviderSchema>

export const Ipv4NoValueDeviceComparisonSchema = v.strictObject({
  field: v.pipe(
    v.literal('firezone.ipv4'),
    v.description('ipv4 field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['exists', 'does_not_exist']),
  value: v.optional(
    v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
  ),
})

export type Ipv4NoValueDeviceComparison = v.InferOutput<typeof Ipv4NoValueDeviceComparisonSchema>

export const IpListProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
      'defender.last_external_ip_address',
      'defender.last_ip_address',
      'santa.last_preflight_ip',
      'sentinelone.external_ip',
      'sentinelone.last_ip_to_management',
    ]),
    v.description('ip field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['is_in_cidr', 'is_not_in_cidr']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.pipe(
    v.array(v.pipe(v.string(), v.maxCodePoints(1024))),
    v.minLength(1),
    v.maxLength(100),
  ),
})

export type IpListProviderComparison = v.InferOutput<typeof IpListProviderComparisonSchema>

export const SentinelOneDeviceSchema = v.pipe(
  v.object({
    last_logged_in_user_name: v.nullable(v.string()),
    sentinelone_id: v.nullable(v.string()),
    user_actions_needed: v.nullable(v.array(v.string())),
    operational_state: v.nullable(v.string()),
    os_name: v.nullable(v.string()),
    os_arch: v.nullable(v.string()),
    remote_profiling_state: v.nullable(v.string()),
    has_containerized_workload: v.nullable(v.boolean()),
    firewall_enabled: v.nullable(v.boolean()),
    proxy_console: v.nullable(v.boolean()),
    model_name: v.nullable(v.string()),
    infected: v.nullable(v.boolean()),
    proxy_deep_visibility: v.nullable(v.boolean()),
    console_migration_status: v.nullable(v.string()),
    is_hyper_automate: v.nullable(v.boolean()),
    network_quarantine_enabled: v.nullable(v.boolean()),
    scan_finished_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    is_active: v.nullable(v.boolean()),
    external_id: v.nullable(v.string()),
    last_successful_scan_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updated_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    os_username: v.nullable(v.string()),
    active_protection: v.nullable(v.array(v.string())),
    threat_reboot_required: v.nullable(v.boolean()),
    synced_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    inserted_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    location_enabled: v.nullable(v.boolean()),
    group_id: v.nullable(v.string()),
    site_id: v.nullable(v.string()),
    storage_name: v.nullable(v.string()),
    machine_sid: v.nullable(v.string()),
    remote_profiling_state_expires_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    group_name: v.nullable(v.string()),
    allow_remote_shell: v.nullable(v.boolean()),
    tags: v.nullable(v.array(v.object({}))),
    protected_pods_count: v.nullable(v.pipe(v.number(), v.integer())),
    os_type: v.nullable(v.string()),
    proxy_pac_file_usage: v.nullable(v.boolean()),
    serial_number: v.nullable(v.string()),
    ad_computer_member_of: v.nullable(v.array(v.string())),
    locations: v.nullable(v.array(v.object({}))),
    installer_type: v.nullable(v.string()),
    last_active_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    is_ad_connector: v.nullable(v.boolean()),
    ad_user_principal_name: v.nullable(v.string()),
    core_count: v.nullable(v.pipe(v.number(), v.integer())),
    detection_state: v.nullable(v.string()),
    active_threats: v.nullable(v.pipe(v.number(), v.integer())),
    is_decommissioned: v.nullable(v.boolean()),
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    cpu_count: v.nullable(v.pipe(v.number(), v.integer())),
    group_ip: v.nullable(v.string()),
    protected_tasks_count: v.nullable(v.pipe(v.number(), v.integer())),
    storage_type: v.nullable(v.string()),
    account_name: v.nullable(v.string()),
    ranger_status: v.nullable(v.string()),
    scan_status: v.nullable(v.string()),
    total_memory: v.nullable(v.pipe(v.number(), v.integer())),
    encrypted_applications: v.nullable(v.boolean()),
    ad_last_user_distinguished_name: v.nullable(v.string()),
    missing_permissions: v.nullable(v.array(v.string())),
    is_uninstalled: v.nullable(v.boolean()),
    computer_name: v.nullable(v.string()),
    scan_aborted_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    in_remote_shell_session: v.nullable(v.boolean()),
    first_full_mode_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ad_last_user_member_of: v.nullable(v.array(v.string())),
    ad_mail: v.nullable(v.string()),
    external_ip: v.nullable(v.string()),
    is_pending_uninstall: v.nullable(v.boolean()),
    sentinelone_account_id: v.nullable(v.string()),
    last_ip_to_management: v.nullable(v.string()),
    proxy_method: v.nullable(v.string()),
    network_status: v.nullable(v.string()),
    os_revision: v.nullable(v.string()),
    agent_version: v.nullable(v.string()),
    registered_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    is_up_to_date: v.nullable(v.boolean()),
    site_name: v.nullable(v.string()),
    apps_vulnerability_status: v.nullable(v.string()),
    domain: v.nullable(v.string()),
    ad_computer_distinguished_name: v.nullable(v.string()),
    os_start_time: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    mitigation_mode_suspicious: v.nullable(v.string()),
    machine_type: v.nullable(v.string()),
    uuid: v.string(),
    ranger_version: v.nullable(v.string()),
    mitigation_mode: v.nullable(v.string()),
    operational_state_expires_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    network_interfaces: v.nullable(v.array(v.object({}))),
    full_disk_scan_updated_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    cloud_providers: v.nullable(v.any()),
    posture_provider_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    scan_started_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    protected_containers_count: v.nullable(v.pipe(v.number(), v.integer())),
    cpu_id: v.nullable(v.string()),
    location_type: v.nullable(v.string()),
  }),
  v.description('Endpoint agent synced from SentinelOne'),
)

export type SentinelOneDevice = v.InferOutput<typeof SentinelOneDeviceSchema>

export const SentinelOneDeviceResponseSchema = v.partial(
  v.object({ data: SentinelOneDeviceSchema }),
)

export type SentinelOneDeviceResponse = v.InferOutput<typeof SentinelOneDeviceResponseSchema>

export const BooleanNoValueProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('boolean field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['exists', 'does_not_exist']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.optional(
    v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
  ),
})

export type BooleanNoValueProviderComparison = v.InferOutput<
  typeof BooleanNoValueProviderComparisonSchema
>

export const DeviceMembershipAllDevicesSchema = v.pipe(
  v.strictObject({
    device: v.strictObject({
      field: v.literal('account_id'),
      op: v.literal('eq'),
      value: v.strictObject({ subject: v.literal('account_id') }),
    }),
  }),
  v.description('Every Client in the Account'),
  v.metadata({
    examples: [{ device: { field: 'account_id', op: 'eq', value: { subject: 'account_id' } } }],
  }),
)

export type DeviceMembershipAllDevices = v.InferOutput<typeof DeviceMembershipAllDevicesSchema>

export const IntuneDeviceSchema = v.pipe(
  v.object({
    device_registration_state: v.nullable(v.string()),
    attestation_operating_system_rev_list_info: v.nullable(v.string()),
    entra_registered: v.nullable(v.boolean()),
    attestation_boot_app_security_version: v.nullable(v.string()),
    operating_system: v.nullable(v.string()),
    is_supervised: v.nullable(v.boolean()),
    notes: v.nullable(v.string()),
    free_storage_space_bytes: v.nullable(v.pipe(v.number(), v.integer())),
    attestation_issued_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    config_manager_compliance_policy: v.nullable(v.boolean()),
    user_display_name: v.nullable(v.string()),
    config_manager_device_configuration: v.nullable(v.boolean()),
    config_manager_inventory: v.nullable(v.boolean()),
    updated_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    enrolled_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    total_storage_space_bytes: v.nullable(v.pipe(v.number(), v.integer())),
    attestation_operating_system_kernel_debugging: v.nullable(v.boolean()),
    attestation_data_execution_policy_enabled: v.nullable(v.boolean()),
    ethernet_mac_address: v.nullable(v.string()),
    synced_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    inserted_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    attestation_health_status_mismatch_info: v.nullable(v.string()),
    intune_id: v.string(),
    management_certificate_expires_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    compliance_state: v.nullable(v.string()),
    require_user_enrollment_approval: v.nullable(v.boolean()),
    attestation_code_integrity_check_version: v.nullable(v.string()),
    attestation_pcr0: v.nullable(v.string()),
    attestation_boot_revision_list_info: v.nullable(v.string()),
    attestation_reset_count: v.nullable(v.pipe(v.number(), v.integer())),
    attestation_safe_mode: v.nullable(v.boolean()),
    managed_device_owner_type: v.nullable(v.string()),
    serial_number: v.nullable(v.string()),
    attestation_secure_boot: v.nullable(v.boolean()),
    device_category_display_name: v.nullable(v.string()),
    attestation_code_integrity_policy: v.nullable(v.string()),
    attestation_virtual_secure_mode: v.nullable(v.boolean()),
    last_sync_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    is_encrypted: v.nullable(v.boolean()),
    eas_activated: v.nullable(v.boolean()),
    manufacturer: v.nullable(v.string()),
    eas_activated_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    attestation_early_launch_anti_malware_driver_protection: v.nullable(v.boolean()),
    management_agent: v.nullable(v.string()),
    attestation_tpm_version: v.nullable(v.string()),
    management_state: v.nullable(v.string()),
    wifi_mac_address: v.nullable(v.string()),
    attestation_code_integrity: v.nullable(v.boolean()),
    user_principal_name: v.nullable(v.string()),
    entra_device_id: v.nullable(v.string()),
    android_security_patch_level: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    attestation_pcr_hash_algorithm: v.nullable(v.string()),
    device_enrollment_type: v.nullable(v.string()),
    subscriber_carrier: v.nullable(v.string()),
    enrollment_profile_name: v.nullable(v.string()),
    model: v.nullable(v.string()),
    attestation_boot_manager_version: v.nullable(v.string()),
    partner_reported_threat_state: v.nullable(v.string()),
    config_manager_modern_apps: v.nullable(v.boolean()),
    user_id: v.nullable(v.string()),
    jail_broken: v.nullable(v.boolean()),
    eas_device_id: v.nullable(v.string()),
    exchange_last_successful_sync_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    attestation_bit_locker_enabled: v.nullable(v.boolean()),
    attestation_content_version: v.nullable(v.string()),
    exchange_access_state: v.nullable(v.string()),
    managed_device_name: v.nullable(v.string()),
    udid: v.nullable(v.string()),
    attestation_secure_boot_config_policy_fingerprint: v.nullable(v.string()),
    attestation_identity_key: v.nullable(v.string()),
    attestation_boot_manager_security_version: v.nullable(v.string()),
    compliance_grace_period_expiration_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    exchange_access_state_reason: v.nullable(v.string()),
    attestation_windows_pe: v.nullable(v.boolean()),
    attestation_status: v.nullable(v.string()),
    iccid: v.nullable(v.string()),
    meid: v.nullable(v.string()),
    attestation_supported: v.nullable(v.boolean()),
    attestation_test_signing: v.nullable(v.boolean()),
    attestation_boot_debugging: v.nullable(v.boolean()),
    phone_number: v.nullable(v.string()),
    attestation_restart_count: v.nullable(v.pipe(v.number(), v.integer())),
    imei: v.nullable(v.string()),
    os_version: v.nullable(v.string()),
    physical_memory_bytes: v.nullable(v.pipe(v.number(), v.integer())),
    config_manager_windows_update_for_business: v.nullable(v.boolean()),
    email_address: v.nullable(v.string()),
    device_name: v.nullable(v.string()),
    posture_provider_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    config_manager_resource_access: v.nullable(v.boolean()),
  }),
  v.description('Device synced from Microsoft Intune'),
)

export type IntuneDevice = v.InferOutput<typeof IntuneDeviceSchema>

export const IntuneDeviceListResponseSchema = v.partial(
  v.object({ data: v.array(IntuneDeviceSchema), metadata: PaginationMetadataSchema }),
)

export type IntuneDeviceListResponse = v.InferOutput<typeof IntuneDeviceListResponseSchema>

export const DeviceMembershipActorGroupSchema = v.pipe(
  v.strictObject({
    actor_group: v.strictObject({
      field: v.literal('id'),
      op: v.literal('eq'),
      value: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Group ID'),
      ),
    }),
  }),
  v.description('The Clients of every Actor in one Group'),
  v.metadata({
    examples: [
      { actor_group: { field: 'id', op: 'eq', value: 'b3a1c6e2-5f4d-4e7a-9c8b-1d2e3f4a5b6c' } },
    ],
  }),
)

export type DeviceMembershipActorGroup = v.InferOutput<typeof DeviceMembershipActorGroupSchema>

export const PolicyConditionSchema = v.pipe(
  v.object({
    operator: v.pipe(
      v.picklist([
        'is_in',
        'is_not_in',
        'is_in_cidr',
        'is_not_in_cidr',
        'is_in_day_of_week_time_ranges',
        'is',
      ]),
      v.description('How the values are compared against the property'),
      v.metadata({ examples: ['is_in'] }),
    ),
    property: v.pipe(
      v.picklist([
        'remote_ip_location_region',
        'remote_ip',
        'auth_provider_id',
        'current_utc_datetime',
        'client_verified',
      ]),
      v.description('The attribute of the connection being matched against'),
      v.metadata({ examples: ['remote_ip_location_region'] }),
    ),
    values: v.pipe(
      v.array(v.string()),
      v.description('The values to compare against, interpreted per the property'),
      v.metadata({ examples: [['US', 'CA']] }),
    ),
  }),
  v.description(
    'A condition that must be satisfied for the Policy to grant access.\n\nAll conditions on a Policy must evaluate to true for access to be\ngranted. A condition is made up of a `property`, an `operator`, and a\nlist of `values`. The valid operators and the meaning of `values`\ndepend on the `property`:\n\n* `remote_ip_location_region` with `is_in` / `is_not_in`: `values` are\n  ISO 3166-1 alpha-2 country codes, e.g. `["US", "CA"]`.\n* `remote_ip` with `is_in_cidr` / `is_not_in_cidr`: `values` are CIDR\n  ranges (IPv4 or IPv6), e.g. `["10.0.0.0/8", "2607:f8b0::/32"]`.\n* `auth_provider_id` with `is_in` / `is_not_in`: `values` are\n  authentication provider IDs (UUIDs).\n* `current_utc_datetime` with `is_in_day_of_week_time_ranges`: each\n  value is a `DAY/TIME_RANGES/TIMEZONE` string where `DAY` is one of\n  `M T W R F S U` (Monday through Sunday), `TIME_RANGES` is a\n  comma-separated list of `HH:MM-HH:MM` ranges, and `TIMEZONE` is an\n  IANA timezone name, e.g. `"M/09:00-17:00/America/New_York"`.\n* `client_verified` with `is`: `values` must be `["true"]`.\n',
  ),
)

export type PolicyCondition = v.InferOutput<typeof PolicyConditionSchema>

export const PolicyPostureLeafSchema = v.pipe(
  v.union([
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('boolean field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['exists', 'does_not_exist']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.optional(
        v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('boolean field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.literal('is'),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.boolean(),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('datetime field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['within_last', 'not_within_last']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Positive ISO 8601 duration, such as PT24H or P30D'),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('datetime field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['exists', 'does_not_exist']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.optional(
        v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('datetime field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['before', 'after']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.maxCodePoints(1024),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.literal('firezone.last_attested_at'),
        v.description('datetime field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['within_last', 'not_within_last']),
      value: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Positive ISO 8601 duration, such as PT24H or P30D'),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.literal('firezone.last_attested_at'),
        v.description('datetime field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['exists', 'does_not_exist']),
      value: v.optional(
        v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.literal('firezone.last_attested_at'),
        v.description('datetime field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['before', 'after']),
      value: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.maxCodePoints(1024),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('enum_string field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['is_in', 'is_not_in']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.pipe(
        v.array(v.pipe(v.string(), v.maxCodePoints(1024))),
        v.minLength(1),
        v.maxLength(100),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('enum_string field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['exists', 'does_not_exist']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.optional(
        v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('enum_string field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['matches', 'does_not_match']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('Regular expression; at most 256 bytes'),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('enum_string field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['is', 'is_not', 'contains', 'does_not_contain', 'starts_with', 'ends_with']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.pipe(v.string(), v.maxCodePoints(1024)),
    }),
    v.strictObject({
      field: v.pipe(
        v.literal('iru.device_capacity_gb'),
        v.description('float field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['exists', 'does_not_exist']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.optional(
        v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.literal('iru.device_capacity_gb'),
        v.description('float field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['eq', 'ne', 'gt', 'gte', 'lt', 'lte']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.number(),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('integer field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['exists', 'does_not_exist']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.optional(
        v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('integer field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['eq', 'ne', 'gt', 'gte', 'lt', 'lte']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.pipe(v.number(), v.integer()),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
          'defender.last_external_ip_address',
          'defender.last_ip_address',
          'santa.last_preflight_ip',
          'sentinelone.external_ip',
          'sentinelone.last_ip_to_management',
        ]),
        v.description('ip field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['is_in_cidr', 'is_not_in_cidr']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.pipe(
        v.array(v.pipe(v.string(), v.maxCodePoints(1024))),
        v.minLength(1),
        v.maxLength(100),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
          'defender.last_external_ip_address',
          'defender.last_ip_address',
          'santa.last_preflight_ip',
          'sentinelone.external_ip',
          'sentinelone.last_ip_to_management',
        ]),
        v.description('ip field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['exists', 'does_not_exist']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.optional(
        v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.literal('firezone.ipv4'),
        v.description('ipv4 field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['is_in_cidr', 'is_not_in_cidr']),
      value: v.pipe(
        v.array(v.pipe(v.string(), v.maxCodePoints(1024))),
        v.minLength(1),
        v.maxLength(100),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.literal('firezone.ipv4'),
        v.description('ipv4 field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['exists', 'does_not_exist']),
      value: v.optional(
        v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.literal('firezone.ipv6'),
        v.description('ipv6 field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['is_in_cidr', 'is_not_in_cidr']),
      value: v.pipe(
        v.array(v.pipe(v.string(), v.maxCodePoints(1024))),
        v.minLength(1),
        v.maxLength(100),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.literal('firezone.ipv6'),
        v.description('ipv6 field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['exists', 'does_not_exist']),
      value: v.optional(
        v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('json field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['is_empty', 'is_not_empty', 'exists', 'does_not_exist']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.optional(
        v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('string field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['is_in', 'is_not_in']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.pipe(
        v.array(v.pipe(v.string(), v.maxCodePoints(1024))),
        v.minLength(1),
        v.maxLength(100),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('string field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['exists', 'does_not_exist']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.optional(
        v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('string field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['matches', 'does_not_match']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('Regular expression; at most 256 bytes'),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('string field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['is', 'is_not', 'contains', 'does_not_contain', 'starts_with', 'ends_with']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.pipe(v.string(), v.maxCodePoints(1024)),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('string field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['is_in', 'is_not_in']),
      value: v.pipe(
        v.array(v.pipe(v.string(), v.maxCodePoints(1024))),
        v.minLength(1),
        v.maxLength(100),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('string field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['exists', 'does_not_exist']),
      value: v.optional(
        v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('string field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['matches', 'does_not_match']),
      value: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('Regular expression; at most 256 bytes'),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('string field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['is', 'is_not', 'contains', 'does_not_contain', 'starts_with', 'ends_with']),
      value: v.pipe(v.string(), v.maxCodePoints(1024)),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('string_array field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['contains_any_of', 'contains_all_of']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.pipe(
        v.array(v.pipe(v.string(), v.maxCodePoints(1024))),
        v.minLength(1),
        v.maxLength(100),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('string_array field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['is_empty', 'is_not_empty', 'exists', 'does_not_exist']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.optional(
        v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('string_array field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['contains', 'does_not_contain']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.pipe(v.string(), v.maxCodePoints(1024)),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('version field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['exists', 'does_not_exist']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.optional(
        v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.picklist([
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
        ]),
        v.description('version field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['is', 'is_not', 'gt', 'gte', 'lt', 'lte']),
      rows: v.pipe(
        v.optional(v.picklist(['any', 'all']), 'any'),
        v.description('Match any or every provider row; applies to this leaf independently'),
      ),
      value: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Segment-wise version, or @latest for firezone.last_seen_version only'),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.literal('firezone.last_seen_version'),
        v.description('version field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['exists', 'does_not_exist']),
      value: v.optional(
        v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
      ),
    }),
    v.strictObject({
      field: v.pipe(
        v.literal('firezone.last_seen_version'),
        v.description('version field; see PolicyPostureNode for platform applicability'),
      ),
      op: v.picklist(['is', 'is_not', 'gt', 'gte', 'lt', 'lte']),
      value: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Segment-wise version, or @latest for firezone.last_seen_version only'),
      ),
    }),
  ]),
  v.description(
    'One typed comparison. Each alternative enumerates valid fields, their\noperators, and the corresponding value type. All keys are explicit;\nunknown keys are rejected. Provider comparisons optionally accept `rows`;\nFirezone device comparisons do not.\n\nValue length limits are enforced in bytes by the policy parser, including\neach string in a list. The parser additionally checks regex syntax,\nversions, CIDR address families, positive durations, and the `@latest`\nmacro. See PolicyPostureNode for platform and missing-data semantics.\n',
  ),
  v.metadata({
    examples: [{ field: 'intune.compliance_state', op: 'is', rows: 'all', value: 'compliant' }],
  }),
)

export type PolicyPostureLeaf = v.InferOutput<typeof PolicyPostureLeafSchema>

type PolicyPostureNodeType =
  | v.InferOutput<typeof PolicyPostureAndSchema>
  | v.InferOutput<typeof PolicyPostureOrSchema>
  | v.InferOutput<typeof PolicyPostureNotSchema>
  | v.InferOutput<typeof PolicyPostureLeafSchema>

export const PolicyPostureNodeSchema: v.GenericSchema<PolicyPostureNodeType> = v.pipe(
  v.union([
    v.lazy(() => PolicyPostureAndSchema),
    v.lazy(() => PolicyPostureOrSchema),
    v.lazy(() => PolicyPostureNotSchema),
    PolicyPostureLeafSchema,
  ]),
  v.description(
    "One node of a Policy's device posture expression. A node has exactly one\nof these shapes:\n\n* `and`: a non-empty list of nodes that must all hold.\n* `or`: a non-empty list of nodes of which at least one must hold.\n* `not`: a node that must not hold.\n* a leaf: a `field`, an `op`, and for most operators a `value`.\n\nA leaf's `field` is `<provider>.<attribute>`, such as\n`intune.compliance_state` or `firezone.last_seen_version`. The provider\nis one of `firezone` (the connecting device's own record), `intune`,\n`iru`, `defender`, `santa`, `sentinelone` or `sophos`. The attribute is\none of that provider's synced device attributes. Every synced provider also has a\nboolean `enrolled` that is true when the provider knows the device.\n\nThe attribute's type decides which operators apply and what `value`\nmust be:\n\n* strings: `is`, `is_not`, `is_in`, `is_not_in`, `contains`,\n  `does_not_contain`, `starts_with`, `ends_with`, `matches`,\n  `does_not_match`. Comparisons ignore case. `is_in` and `is_not_in`\n  take a list of strings. `matches` and `does_not_match` take a regular\n  expression.\n* booleans: `is` with `true` or `false`.\n* numbers: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`.\n* versions: `is`, `is_not`, `gt`, `gte`, `lt`, `lte`, compared segment\n  by segment, so `14.4` equals `14.4.0`.\n* timestamps: `before` and `after` with an ISO 8601 datetime such as\n  `2026-01-01T00:00:00Z`; `within_last` and `not_within_last` with an\n  ISO 8601 duration such as `PT24H` or `P30D`. A date-only attribute\n  counts as the start of that day in UTC.\n* IP addresses: `is_in_cidr` and `is_not_in_cidr` with a list of CIDRs.\n  `firezone.ipv4` takes IPv4 CIDRs only and `firezone.ipv6` IPv6 only.\n* lists of strings: `contains`, `does_not_contain`, `contains_any_of`,\n  `contains_all_of`, `is_empty`, `is_not_empty`.\n* JSON attributes: `is_empty`, `is_not_empty`.\n\nThe value `@latest` on `firezone.last_seen_version` stands for the newest\nClient release for the device's platform.\n\n`enum_string` uses the string operators; `integer` and `float` use the\nnumeric operators. `string_array` values use a single string for `contains`\nand `does_not_contain`, or a non-empty string list for `contains_any_of`\nand `contains_all_of`.\n\nEvery attribute also accepts `exists` and `does_not_exist`. These and\n`is_empty` / `is_not_empty` take no value: omit `value` or set it to null.\nMissing attributes fail every operator except `does_not_exist`, including\nnegative operators such as `is_not`. A missing provider is evaluated as\none empty row. Its synthetic `enrolled` field is false, so `enrolled is\nfalse` can explicitly match an unenrolled device. `not` negates the\nresult and can also match missing data; use a positive `enrolled is true`\ncheck when enrollment is required.\n\nThe device's platform comes from its matched provider records, such as\nthe operating system an MDM or EDR reports. Leaves that do not apply to\nthat platform are removed before evaluation, including inside `or` and\n`not`. An expression with no applicable leaves passes. A provider with a\nmatched record keeps its leaves, except leaves on fields narrower than\nthe provider. If no record names a platform, no leaves are removed. Each\nfield lists the platforms it applies to.\nProvider `os_up_to_date` fields are computed from known OS releases;\nthey are not raw provider attributes.\n\nWhen a device matches more than one record of a provider, a leaf holds\nwhen any record satisfies it. Set `rows` to `all` to require every\nrecord. Different leaves may match different provider rows; `and` does\nnot require one row to satisfy all leaves. `rows` is not allowed for\n`firezone`, which always describes exactly one connecting device.\n\nExpressions allow at most 10 nested boolean levels and 100 leaves.\nList values contain 1–100 items; strings are at most 1024 bytes and\nregular expressions at most 256 bytes. Unknown fields, incompatible\noperators, invalid values, and exceeded limits return HTTP 422 with\na path in `validation_errors.postures`.\n\n`GET /posture_fields` lists the same fields as structured data.\n\nSupported fields (generated from the same registry used for validation):\n\n### defender fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `defender.agent_version` | version | windows, macos, linux |\n| `defender.computer_dns_name` | string | windows, macos, linux |\n| `defender.defender_id` | string | windows, macos, linux |\n| `defender.device_value` | enum_string | windows, macos, linux |\n| `defender.enrolled` | boolean | windows, macos, linux |\n| `defender.entra_device_id` | string | windows, macos, linux |\n| `defender.entra_joined` | boolean | windows, macos, linux |\n| `defender.exclusion_reason` | enum_string | windows, macos, linux |\n| `defender.exposure_level` | enum_string | windows, macos, linux |\n| `defender.first_seen_at` | datetime | windows, macos, linux |\n| `defender.health_status` | enum_string | windows, macos, linux |\n| `defender.ip_addresses` | json | windows, macos, linux |\n| `defender.is_excluded` | boolean | windows, macos, linux |\n| `defender.is_potential_duplication` | boolean | windows, macos, linux |\n| `defender.last_external_ip_address` | ip | windows, macos, linux |\n| `defender.last_ip_address` | ip | windows, macos, linux |\n| `defender.last_seen_at` | datetime | windows, macos, linux |\n| `defender.machine_tags` | string_array | windows, macos, linux |\n| `defender.managed_by` | enum_string | windows, macos, linux |\n| `defender.managed_by_status` | enum_string | windows, macos, linux |\n| `defender.onboarding_status` | enum_string | windows, macos, linux |\n| `defender.os_architecture` | enum_string | windows, macos, linux |\n| `defender.os_build` | integer | windows, macos, linux |\n| `defender.os_platform` | enum_string | windows, macos, linux |\n| `defender.os_processor` | string | windows, macos, linux |\n| `defender.os_up_to_date` | boolean | macos |\n| `defender.rbac_group_id` | integer | windows, macos, linux |\n| `defender.rbac_group_name` | string | windows, macos, linux |\n| `defender.risk_score` | enum_string | windows, macos, linux |\n| `defender.version` | string | windows, macos, linux |\n| `defender.vm_cloud_provider` | string | windows, macos, linux |\n| `defender.vm_id` | string | windows, macos, linux |\n| `defender.vm_resource_id` | string | windows, macos, linux |\n| `defender.vm_subscription_id` | string | windows, macos, linux |\n\n### firezone fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `firezone.device_serial` | string | windows, macos, linux, ios, android |\n| `firezone.device_uuid` | string | windows, macos, linux, ios, android |\n| `firezone.hostname` | string | windows, macos, linux, ios, android |\n| `firezone.identifier_for_vendor` | string | windows, macos, linux, ios, android |\n| `firezone.ipv4` | ipv4 | windows, macos, linux, ios, android |\n| `firezone.ipv6` | ipv6 | windows, macos, linux, ios, android |\n| `firezone.last_attested_at` | datetime | windows, macos, linux, ios, android |\n| `firezone.last_attested_cert_fingerprint` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_cert_serial` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_device_serial` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_device_uuid` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_mdm_device_id` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_remote_ip_location_city` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_user_agent` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_version` | version | windows, macos, linux, ios, android |\n| `firezone.name` | string | windows, macos, linux, ios, android |\n\n### intune fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `intune.android_security_patch_level` | datetime | windows, macos, ios, android |\n| `intune.attestation_bit_locker_enabled` | boolean | windows |\n| `intune.attestation_boot_app_security_version` | version | windows |\n| `intune.attestation_boot_debugging` | boolean | windows |\n| `intune.attestation_boot_manager_security_version` | version | windows |\n| `intune.attestation_boot_manager_version` | version | windows |\n| `intune.attestation_boot_revision_list_info` | string | windows |\n| `intune.attestation_code_integrity` | boolean | windows |\n| `intune.attestation_code_integrity_check_version` | version | windows |\n| `intune.attestation_code_integrity_policy` | string | windows |\n| `intune.attestation_content_version` | version | windows |\n| `intune.attestation_data_execution_policy_enabled` | boolean | windows |\n| `intune.attestation_early_launch_anti_malware_driver_protection` | boolean | windows |\n| `intune.attestation_health_status_mismatch_info` | string | windows |\n| `intune.attestation_identity_key` | string | windows |\n| `intune.attestation_issued_at` | datetime | windows |\n| `intune.attestation_operating_system_kernel_debugging` | boolean | windows |\n| `intune.attestation_operating_system_rev_list_info` | string | windows |\n| `intune.attestation_pcr0` | string | windows |\n| `intune.attestation_pcr_hash_algorithm` | string | windows |\n| `intune.attestation_reset_count` | integer | windows |\n| `intune.attestation_restart_count` | integer | windows |\n| `intune.attestation_safe_mode` | boolean | windows |\n| `intune.attestation_secure_boot` | boolean | windows |\n| `intune.attestation_secure_boot_config_policy_fingerprint` | string | windows |\n| `intune.attestation_status` | enum_string | windows |\n| `intune.attestation_supported` | boolean | windows |\n| `intune.attestation_test_signing` | boolean | windows |\n| `intune.attestation_tpm_version` | version | windows |\n| `intune.attestation_virtual_secure_mode` | boolean | windows |\n| `intune.attestation_windows_pe` | boolean | windows |\n| `intune.compliance_grace_period_expiration_at` | datetime | windows, macos, ios, android |\n| `intune.compliance_state` | enum_string | windows, macos, ios, android |\n| `intune.config_manager_compliance_policy` | boolean | windows, macos, ios, android |\n| `intune.config_manager_device_configuration` | boolean | windows, macos, ios, android |\n| `intune.config_manager_inventory` | boolean | windows, macos, ios, android |\n| `intune.config_manager_modern_apps` | boolean | windows, macos, ios, android |\n| `intune.config_manager_resource_access` | boolean | windows, macos, ios, android |\n| `intune.config_manager_windows_update_for_business` | boolean | windows, macos, ios, android |\n| `intune.device_category_display_name` | string | windows, macos, ios, android |\n| `intune.device_enrollment_type` | enum_string | windows, macos, ios, android |\n| `intune.device_name` | string | windows, macos, ios, android |\n| `intune.device_registration_state` | enum_string | windows, macos, ios, android |\n| `intune.eas_activated` | boolean | windows, macos, ios, android |\n| `intune.eas_activated_at` | datetime | windows, macos, ios, android |\n| `intune.eas_device_id` | string | windows, macos, ios, android |\n| `intune.email_address` | string | windows, macos, ios, android |\n| `intune.enrolled` | boolean | windows, macos, ios, android |\n| `intune.enrolled_at` | datetime | windows, macos, ios, android |\n| `intune.enrollment_profile_name` | string | windows, macos, ios, android |\n| `intune.entra_device_id` | string | windows, macos, ios, android |\n| `intune.entra_registered` | boolean | windows, macos, ios, android |\n| `intune.ethernet_mac_address` | string | windows, macos, ios, android |\n| `intune.exchange_access_state` | enum_string | windows, macos, ios, android |\n| `intune.exchange_access_state_reason` | enum_string | windows, macos, ios, android |\n| `intune.exchange_last_successful_sync_at` | datetime | windows, macos, ios, android |\n| `intune.free_storage_space_bytes` | integer | windows, macos, ios, android |\n| `intune.iccid` | string | windows, macos, ios, android |\n| `intune.imei` | string | windows, macos, ios, android |\n| `intune.intune_id` | string | windows, macos, ios, android |\n| `intune.is_encrypted` | boolean | windows, macos, ios, android |\n| `intune.is_supervised` | boolean | macos, ios |\n| `intune.jail_broken` | boolean | ios, android |\n| `intune.last_sync_at` | datetime | windows, macos, ios, android |\n| `intune.managed_device_name` | string | windows, macos, ios, android |\n| `intune.managed_device_owner_type` | enum_string | windows, macos, ios, android |\n| `intune.management_agent` | enum_string | windows, macos, ios, android |\n| `intune.management_certificate_expires_at` | datetime | windows, macos, ios, android |\n| `intune.management_state` | enum_string | windows, macos, ios, android |\n| `intune.manufacturer` | string | windows, macos, ios, android |\n| `intune.meid` | string | windows, macos, ios, android |\n| `intune.model` | string | windows, macos, ios, android |\n| `intune.notes` | string | windows, macos, ios, android |\n| `intune.operating_system` | string | windows, macos, ios, android |\n| `intune.os_up_to_date` | boolean | windows, macos, ios, android |\n| `intune.os_version` | version | windows, macos, ios, android |\n| `intune.partner_reported_threat_state` | enum_string | windows, macos, ios, android |\n| `intune.phone_number` | string | windows, macos, ios, android |\n| `intune.physical_memory_bytes` | integer | windows, macos, ios, android |\n| `intune.require_user_enrollment_approval` | boolean | windows, macos, ios, android |\n| `intune.serial_number` | string | windows, macos, ios, android |\n| `intune.subscriber_carrier` | string | windows, macos, ios, android |\n| `intune.total_storage_space_bytes` | integer | windows, macos, ios, android |\n| `intune.udid` | string | windows, macos, ios, android |\n| `intune.user_display_name` | string | windows, macos, ios, android |\n| `intune.user_id` | string | windows, macos, ios, android |\n| `intune.user_principal_name` | string | windows, macos, ios, android |\n| `intune.wifi_mac_address` | string | windows, macos, ios, android |\n\n### iru fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `iru.activation_lock_allowed_while_supervised` | boolean | macos, ios |\n| `iru.activation_lock_bypass_code_failed` | boolean | macos, ios |\n| `iru.activation_lock_collected_at` | datetime | macos, ios |\n| `iru.activation_lock_supported` | boolean | macos, ios |\n| `iru.agent_installed` | boolean | macos, ios |\n| `iru.agent_version` | version | macos, ios |\n| `iru.any_signed_os` | boolean | macos, ios |\n| `iru.apple_silicon` | boolean | macos, ios |\n| `iru.asset_tag` | string | macos, ios |\n| `iru.blueprint_id` | string | macos, ios |\n| `iru.blueprint_name` | string | macos, ios |\n| `iru.bootstrap_token_auth` | boolean | macos, ios |\n| `iru.bootstrap_token_escrowed` | boolean | macos, ios |\n| `iru.cellular_technology` | enum_string | macos, ios |\n| `iru.data_roaming` | boolean | macos, ios |\n| `iru.device_activation_lock_enabled` | boolean | macos, ios |\n| `iru.device_capacity_gb` | float | macos, ios |\n| `iru.device_family` | enum_string | macos, ios |\n| `iru.device_name` | string | macos, ios |\n| `iru.display_os_version` | version | macos, ios |\n| `iru.enrolled` | boolean | macos, ios |\n| `iru.external_boot_level` | enum_string | macos |\n| `iru.filevault_collected_at` | datetime | macos, ios |\n| `iru.filevault_enabled` | boolean | macos |\n| `iru.filevault_key_escrowed` | boolean | macos, ios |\n| `iru.filevault_key_rotation_scheduled_at` | datetime | macos, ios |\n| `iru.filevault_key_type` | enum_string | macos |\n| `iru.filevault_regeneration_needed` | boolean | macos, ios |\n| `iru.firewall_allow_signed_applications` | boolean | macos, ios |\n| `iru.firewall_block_all_incoming` | boolean | macos, ios |\n| `iru.firewall_collected_at` | datetime | macos, ios |\n| `iru.firewall_enabled` | boolean | macos |\n| `iru.firewall_logging` | boolean | macos, ios |\n| `iru.firewall_logging_option` | enum_string | macos |\n| `iru.firewall_stealth_mode` | boolean | macos, ios |\n| `iru.firewall_unloading` | boolean | macos, ios |\n| `iru.firewall_version` | version | macos |\n| `iru.first_enrolled_at` | datetime | macos, ios |\n| `iru.gatekeeper_collected_at` | datetime | macos, ios |\n| `iru.gatekeeper_enabled` | boolean | macos |\n| `iru.gatekeeper_opaque_version` | version | macos |\n| `iru.gatekeeper_trusted_developers` | boolean | macos, ios |\n| `iru.gatekeeper_version` | version | macos |\n| `iru.host_name` | string | macos, ios |\n| `iru.hotspot` | boolean | macos, ios |\n| `iru.inventory_collected_at` | datetime | macos, ios |\n| `iru.iru_id` | string | macos, ios |\n| `iru.is_missing` | boolean | macos, ios |\n| `iru.is_removed` | boolean | macos, ios |\n| `iru.kext_requires_bootstrap_token` | boolean | macos, ios |\n| `iru.last_check_in_at` | datetime | macos, ios |\n| `iru.last_enrolled_at` | datetime | macos, ios |\n| `iru.local_hostname` | string | macos, ios |\n| `iru.lost_mode_status` | enum_string | macos, ios |\n| `iru.malware_removal_tool_version` | version | macos |\n| `iru.mdm_enabled` | boolean | macos, ios |\n| `iru.mdm_manages_kext` | boolean | macos, ios |\n| `iru.model` | string | macos, ios |\n| `iru.model_identifier` | string | macos, ios |\n| `iru.model_name` | string | macos, ios |\n| `iru.os_build` | string | macos, ios |\n| `iru.os_name` | string | macos, ios |\n| `iru.os_up_to_date` | boolean | macos, ios |\n| `iru.os_version` | version | macos, ios |\n| `iru.platform` | enum_string | macos, ios |\n| `iru.secure_boot_level` | enum_string | macos |\n| `iru.serial_number` | string | macos, ios |\n| `iru.shared_ipad` | boolean | macos, ios |\n| `iru.sip_enabled` | boolean | macos |\n| `iru.software_update_requires_bootstrap_token` | boolean | macos, ios |\n| `iru.ssv_enabled` | boolean | macos |\n| `iru.startup_settings_collected_at` | datetime | macos, ios |\n| `iru.supplemental_build_version` | string | macos, ios |\n| `iru.supplemental_os_version_extra` | version | macos, ios |\n| `iru.tags` | string_array | macos, ios |\n| `iru.user_activation_lock_enabled` | boolean | macos, ios |\n| `iru.user_email` | string | macos, ios |\n| `iru.user_id` | string | macos, ios |\n| `iru.user_is_archived` | boolean | macos, ios |\n| `iru.user_manages_kext` | boolean | macos, ios |\n| `iru.user_name` | string | macos, ios |\n| `iru.xprotect_version` | version | macos |\n\n### santa fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `santa.configured_client_mode` | enum_string | macos |\n| `santa.enrolled` | boolean | macos |\n| `santa.first_seen_at` | datetime | macos |\n| `santa.hostname` | string | macos |\n| `santa.last_preflight_at` | datetime | macos |\n| `santa.last_preflight_ip` | ip | macos |\n| `santa.last_seen_client_mode` | enum_string | macos |\n| `santa.last_sync_at` | datetime | macos |\n| `santa.machine_model` | string | macos |\n| `santa.os_build` | string | macos |\n| `santa.os_type` | enum_string | macos |\n| `santa.os_up_to_date` | boolean | macos |\n| `santa.os_version` | version | macos |\n| `santa.primary_user` | string | macos |\n| `santa.primary_user_groups` | string_array | macos |\n| `santa.rule_sync_at` | datetime | macos |\n| `santa.santa_id` | string | macos |\n| `santa.santa_version` | version | macos |\n| `santa.santanetd_version` | version | macos |\n| `santa.serial_number` | string | macos |\n| `santa.sip_status` | integer | macos |\n| `santa.tags` | string_array | macos |\n| `santa.temporary_admin_mode_ends_at` | datetime | macos |\n| `santa.temporary_admin_mode_user` | string | macos |\n| `santa.temporary_monitor_mode_ends_at` | datetime | macos |\n\n### sentinelone fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `sentinelone.account_name` | string | windows, macos, linux |\n| `sentinelone.active_protection` | string_array | windows, macos, linux |\n| `sentinelone.active_threats` | integer | windows, macos, linux |\n| `sentinelone.ad_computer_distinguished_name` | string | windows, macos, linux |\n| `sentinelone.ad_computer_member_of` | string_array | windows, macos, linux |\n| `sentinelone.ad_last_user_distinguished_name` | string | windows, macos, linux |\n| `sentinelone.ad_last_user_member_of` | string_array | windows, macos, linux |\n| `sentinelone.ad_mail` | string | windows, macos, linux |\n| `sentinelone.ad_user_principal_name` | string | windows, macos, linux |\n| `sentinelone.agent_version` | version | windows, macos, linux |\n| `sentinelone.allow_remote_shell` | boolean | windows, macos, linux |\n| `sentinelone.apps_vulnerability_status` | enum_string | windows, macos, linux |\n| `sentinelone.cloud_providers` | json | windows, macos, linux |\n| `sentinelone.computer_name` | string | windows, macos, linux |\n| `sentinelone.console_migration_status` | enum_string | windows, macos, linux |\n| `sentinelone.core_count` | integer | windows, macos, linux |\n| `sentinelone.cpu_count` | integer | windows, macos, linux |\n| `sentinelone.cpu_id` | string | windows, macos, linux |\n| `sentinelone.detection_state` | enum_string | windows, macos, linux |\n| `sentinelone.domain` | string | windows, macos, linux |\n| `sentinelone.encrypted_applications` | boolean | windows, macos, linux |\n| `sentinelone.enrolled` | boolean | windows, macos, linux |\n| `sentinelone.external_id` | string | windows, macos, linux |\n| `sentinelone.external_ip` | ip | windows, macos, linux |\n| `sentinelone.firewall_enabled` | boolean | windows, macos, linux |\n| `sentinelone.first_full_mode_at` | datetime | windows, macos, linux |\n| `sentinelone.full_disk_scan_updated_at` | datetime | windows, macos, linux |\n| `sentinelone.group_id` | string | windows, macos, linux |\n| `sentinelone.group_ip` | string | windows, macos, linux |\n| `sentinelone.group_name` | string | windows, macos, linux |\n| `sentinelone.has_containerized_workload` | boolean | windows, macos, linux |\n| `sentinelone.in_remote_shell_session` | boolean | windows, macos, linux |\n| `sentinelone.infected` | boolean | windows, macos, linux |\n| `sentinelone.installer_type` | enum_string | windows, macos, linux |\n| `sentinelone.is_active` | boolean | windows, macos, linux |\n| `sentinelone.is_ad_connector` | boolean | windows, macos, linux |\n| `sentinelone.is_decommissioned` | boolean | windows, macos, linux |\n| `sentinelone.is_hyper_automate` | boolean | windows, macos, linux |\n| `sentinelone.is_pending_uninstall` | boolean | windows, macos, linux |\n| `sentinelone.is_uninstalled` | boolean | windows, macos, linux |\n| `sentinelone.is_up_to_date` | boolean | windows, macos, linux |\n| `sentinelone.last_active_at` | datetime | windows, macos, linux |\n| `sentinelone.last_ip_to_management` | ip | windows, macos, linux |\n| `sentinelone.last_logged_in_user_name` | string | windows, macos, linux |\n| `sentinelone.last_successful_scan_at` | datetime | windows, macos, linux |\n| `sentinelone.location_enabled` | boolean | windows, macos, linux |\n| `sentinelone.location_type` | enum_string | windows, macos, linux |\n| `sentinelone.locations` | json | windows, macos, linux |\n| `sentinelone.machine_sid` | string | windows, macos, linux |\n| `sentinelone.machine_type` | enum_string | windows, macos, linux |\n| `sentinelone.missing_permissions` | string_array | windows, macos, linux |\n| `sentinelone.mitigation_mode` | enum_string | windows, macos, linux |\n| `sentinelone.mitigation_mode_suspicious` | enum_string | windows, macos, linux |\n| `sentinelone.model_name` | string | windows, macos, linux |\n| `sentinelone.network_interfaces` | json | windows, macos, linux |\n| `sentinelone.network_quarantine_enabled` | boolean | windows, macos, linux |\n| `sentinelone.network_status` | enum_string | windows, macos, linux |\n| `sentinelone.operational_state` | enum_string | windows, macos, linux |\n| `sentinelone.operational_state_expires_at` | datetime | windows, macos, linux |\n| `sentinelone.os_arch` | enum_string | windows, macos, linux |\n| `sentinelone.os_name` | string | windows, macos, linux |\n| `sentinelone.os_revision` | version | windows, macos, linux |\n| `sentinelone.os_start_time` | datetime | windows, macos, linux |\n| `sentinelone.os_type` | enum_string | windows, macos, linux |\n| `sentinelone.os_up_to_date` | boolean | windows, macos |\n| `sentinelone.os_username` | string | windows, macos, linux |\n| `sentinelone.protected_containers_count` | integer | windows, macos, linux |\n| `sentinelone.protected_pods_count` | integer | windows, macos, linux |\n| `sentinelone.protected_tasks_count` | integer | windows, macos, linux |\n| `sentinelone.proxy_console` | boolean | windows, macos, linux |\n| `sentinelone.proxy_deep_visibility` | boolean | windows, macos, linux |\n| `sentinelone.proxy_method` | enum_string | windows, macos, linux |\n| `sentinelone.proxy_pac_file_usage` | boolean | windows, macos, linux |\n| `sentinelone.ranger_status` | enum_string | windows, macos, linux |\n| `sentinelone.ranger_version` | version | windows, macos, linux |\n| `sentinelone.registered_at` | datetime | windows, macos, linux |\n| `sentinelone.remote_profiling_state` | enum_string | windows, macos, linux |\n| `sentinelone.remote_profiling_state_expires_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_aborted_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_finished_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_started_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_status` | enum_string | windows, macos, linux |\n| `sentinelone.sentinelone_account_id` | string | windows, macos, linux |\n| `sentinelone.sentinelone_id` | string | windows, macos, linux |\n| `sentinelone.serial_number` | string | windows, macos, linux |\n| `sentinelone.site_id` | string | windows, macos, linux |\n| `sentinelone.site_name` | string | windows, macos, linux |\n| `sentinelone.storage_name` | string | windows, macos, linux |\n| `sentinelone.storage_type` | string | windows, macos, linux |\n| `sentinelone.tags` | json | windows, macos, linux |\n| `sentinelone.threat_reboot_required` | boolean | windows, macos, linux |\n| `sentinelone.total_memory` | integer | windows, macos, linux |\n| `sentinelone.user_actions_needed` | string_array | windows, macos, linux |\n| `sentinelone.uuid` | string | windows, macos, linux |\n\n### sophos fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `sophos.assigned_products` | json | windows, macos, linux |\n| `sophos.associated_person_id` | string | windows, macos, linux |\n| `sophos.associated_person_name` | string | windows, macos, linux |\n| `sophos.associated_person_via_login` | string | windows, macos, linux |\n| `sophos.cloned` | boolean | windows, macos, linux |\n| `sophos.cloud_instance_id` | string | windows, macos, linux |\n| `sophos.cloud_provider` | enum_string | windows, macos, linux |\n| `sophos.device_software` | json | windows, macos, linux |\n| `sophos.encryption_overall_status` | enum_string | windows, macos, linux |\n| `sophos.encryption_volumes` | json | windows, macos, linux |\n| `sophos.enrolled` | boolean | windows, macos, linux |\n| `sophos.group_hierarchy` | json | windows, macos, linux |\n| `sophos.group_id` | string | windows, macos, linux |\n| `sophos.group_name` | string | windows, macos, linux |\n| `sophos.health_overall` | enum_string | windows, macos, linux |\n| `sophos.health_service_details` | json | windows, macos, linux |\n| `sophos.health_services_status` | enum_string | windows, macos, linux |\n| `sophos.health_threats_status` | enum_string | windows, macos, linux |\n| `sophos.hostname` | string | windows, macos, linux |\n| `sophos.ipv4_addresses` | string_array | windows, macos, linux |\n| `sophos.ipv6_addresses` | string_array | windows, macos, linux |\n| `sophos.isolation_admin_isolated` | boolean | windows, macos, linux |\n| `sophos.isolation_self_isolated` | boolean | windows, macos, linux |\n| `sophos.isolation_status` | enum_string | windows, macos, linux |\n| `sophos.last_agent_update_at` | datetime | windows, macos, linux |\n| `sophos.last_os_update_at` | datetime | windows, macos, linux |\n| `sophos.last_seen_at` | datetime | windows, macos, linux |\n| `sophos.lockdown_status` | enum_string | windows, macos, linux |\n| `sophos.mac_addresses` | string_array | windows, macos, linux |\n| `sophos.online` | boolean | windows, macos, linux |\n| `sophos.os_build` | integer | windows, macos, linux |\n| `sophos.os_is_server` | boolean | windows, macos, linux |\n| `sophos.os_major_version` | integer | windows, macos, linux |\n| `sophos.os_minor_version` | integer | windows, macos, linux |\n| `sophos.os_name` | string | windows, macos, linux |\n| `sophos.os_platform` | enum_string | windows, macos, linux |\n| `sophos.os_up_to_date` | boolean | macos |\n| `sophos.packages` | json | windows, macos, linux |\n| `sophos.serial_number` | string | windows, macos, linux |\n| `sophos.sophos_id` | string | windows, macos, linux |\n| `sophos.tags` | json | windows, macos, linux |\n| `sophos.tamper_protection_enabled` | boolean | windows, macos, linux |\n| `sophos.tamper_protection_supported` | boolean | windows, macos, linux |\n| `sophos.type` | enum_string | windows, macos, linux |",
  ),
  v.metadata({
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
)

export type PolicyPostureNode = v.InferOutput<typeof PolicyPostureNodeSchema>

type PolicyPostureAndType = { and: v.InferOutput<typeof PolicyPostureNodeSchema>[] }

export const PolicyPostureAndSchema: v.GenericSchema<PolicyPostureAndType> = v.pipe(
  v.strictObject({
    and: v.pipe(v.array(v.lazy(() => PolicyPostureNodeSchema)), v.minLength(1), v.maxLength(100)),
  }),
  v.description('Every applicable child expression must hold. Contains no other keys.'),
)

export type PolicyPostureAnd = v.InferOutput<typeof PolicyPostureAndSchema>

type PolicyPostureOrType = { or: v.InferOutput<typeof PolicyPostureNodeSchema>[] }

export const PolicyPostureOrSchema: v.GenericSchema<PolicyPostureOrType> = v.pipe(
  v.strictObject({
    or: v.pipe(v.array(v.lazy(() => PolicyPostureNodeSchema)), v.minLength(1), v.maxLength(100)),
  }),
  v.description('At least one applicable child expression must hold. Contains no other keys.'),
)

export type PolicyPostureOr = v.InferOutput<typeof PolicyPostureOrSchema>

type PolicyPostureNotType = { not: v.InferOutput<typeof PolicyPostureNodeSchema> }

export const PolicyPostureNotSchema: v.GenericSchema<PolicyPostureNotType> = v.pipe(
  v.strictObject({ not: v.lazy(() => PolicyPostureNodeSchema) }),
  v.description('Negates one applicable expression. Contains no other keys.'),
)

export type PolicyPostureNot = v.InferOutput<typeof PolicyPostureNotSchema>

export const PolicyCreateParamsSchema = v.pipe(
  v.object({
    conditions: v.optional(
      v.pipe(
        v.array(PolicyConditionSchema),
        v.description('Conditions that must be satisfied for the Policy to grant access'),
        v.metadata({
          examples: [
            [{ operator: 'is_in', property: 'remote_ip_location_region', values: ['US', 'CA'] }],
          ],
        }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Policy Description'),
        v.metadata({ examples: ['Policy to allow something'] }),
      ),
    ),
    device_trust: v.pipe(
      v.optional(v.picklist(['none', 'organization']), 'none'),
      v.description(
        "The certificate the Client must present on its current connection. `none` asks for none. `organization` asks for one that chains to one of the account's trust anchors, and returns 422 when the account has no trust anchors.",
      ),
      v.metadata({ examples: ['none'] }),
    ),
    flow_log_uploads_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Whether flow logs are reported for connections authorized by this Policy. Defaults to true. Always false for Internet Resource policies.',
      ),
      v.metadata({ examples: [true] }),
    ),
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Group ID'),
      v.metadata({ examples: ['88eae9ce-9179-48c6-8430-770e38dd4775'] }),
    ),
    is_disabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether the Policy is disabled. A disabled Policy grants no access but is otherwise retained. Defaults to false.',
      ),
      v.metadata({ examples: [false] }),
    ),
    postures: v.optional(
      v.pipe(
        v.nullable(v.union([PolicyPostureNodeSchema, v.nullable(v.null())])),
        v.description(
          "Device posture expression required in addition to every entry in conditions. Omit or set to null for no posture requirement. A non-null expression requires the account's device_posture entitlement (Enterprise); otherwise returns HTTP 403. See PolicyPostureNode for fields, operators, platform behavior, and limits.",
        ),
        v.metadata({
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
      ),
    ),
    require_attestation: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Deprecated: use `device_trust`. `true` is `organization` and `false` is `none`. Ignored when `device_trust` is also given.',
      ),
      v.metadata({ examples: [false], deprecated: true }),
    ),
    resource_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Resource ID'),
      v.metadata({ examples: ['a9f60587-793c-46ae-8525-597f43ab2fb1'] }),
    ),
  }),
  v.description('Policy attributes accepted when creating a Policy'),
)

export type PolicyCreateParams = v.InferOutput<typeof PolicyCreateParamsSchema>

export const StringListProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('string field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['is_in', 'is_not_in']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.pipe(
    v.array(v.pipe(v.string(), v.maxCodePoints(1024))),
    v.minLength(1),
    v.maxLength(100),
  ),
})

export type StringListProviderComparison = v.InferOutput<typeof StringListProviderComparisonSchema>

export const SantaDeviceSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    configured_client_mode: v.nullable(v.string()),
    first_seen_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    hostname: v.nullable(v.string()),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    inserted_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    last_preflight_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    last_preflight_ip: v.nullable(v.string()),
    last_seen_client_mode: v.nullable(v.string()),
    last_sync_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    machine_model: v.nullable(v.string()),
    os_build: v.nullable(v.string()),
    os_type: v.nullable(v.string()),
    os_version: v.nullable(v.string()),
    posture_provider_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    primary_user: v.nullable(v.string()),
    primary_user_groups: v.nullable(v.array(v.string())),
    rule_sync_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    santa_id: v.string(),
    santa_version: v.nullable(v.string()),
    santanetd_version: v.nullable(v.string()),
    serial_number: v.nullable(v.string()),
    sip_status: v.nullable(v.pipe(v.number(), v.integer())),
    synced_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    tags: v.nullable(v.array(v.string())),
    temporary_admin_mode_ends_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    temporary_admin_mode_user: v.nullable(v.string()),
    temporary_monitor_mode_ends_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updated_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  v.description('Santa host synced from North Pole Security Workshop'),
)

export type SantaDevice = v.InferOutput<typeof SantaDeviceSchema>

export const IntunePostureProviderSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    disabled_reason: v.nullable(v.string()),
    error_message: v.nullable(v.string()),
    errored_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    inserted_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    is_disabled: v.boolean(),
    is_verified: v.boolean(),
    name: v.string(),
    synced_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    tenant_id: v.string(),
    type: v.literal('intune'),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description('Microsoft Intune posture provider'),
)

export type IntunePostureProvider = v.InferOutput<typeof IntunePostureProviderSchema>

export const IntunePostureProviderListResponseSchema = v.partial(
  v.object({ data: v.array(IntunePostureProviderSchema), metadata: PaginationMetadataSchema }),
)

export type IntunePostureProviderListResponse = v.InferOutput<
  typeof IntunePostureProviderListResponseSchema
>

export const DatetimeScalarProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('datetime field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['before', 'after']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    v.maxCodePoints(1024),
  ),
})

export type DatetimeScalarProviderComparison = v.InferOutput<
  typeof DatetimeScalarProviderComparisonSchema
>

export const SantaPostureProviderSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    api_url: v.pipe(v.string(), v.url()),
    disabled_reason: v.nullable(v.string()),
    error_message: v.nullable(v.string()),
    errored_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    inserted_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    is_disabled: v.boolean(),
    is_verified: v.boolean(),
    name: v.string(),
    synced_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    type: v.literal('santa'),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description('Santa posture provider backed by North Pole Security Workshop'),
)

export type SantaPostureProvider = v.InferOutput<typeof SantaPostureProviderSchema>

export const VersionScalarProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('version field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['is', 'is_not', 'gt', 'gte', 'lt', 'lte']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(1024)),
    v.description('Segment-wise version, or @latest for firezone.last_seen_version only'),
  ),
})

export type VersionScalarProviderComparison = v.InferOutput<
  typeof VersionScalarProviderComparisonSchema
>

export const BooleanScalarProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('boolean field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.literal('is'),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.boolean(),
})

export type BooleanScalarProviderComparison = v.InferOutput<
  typeof BooleanScalarProviderComparisonSchema
>

export const StringArrayScalarProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('string_array field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['contains', 'does_not_contain']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.pipe(v.string(), v.maxCodePoints(1024)),
})

export type StringArrayScalarProviderComparison = v.InferOutput<
  typeof StringArrayScalarProviderComparisonSchema
>

export const OktaAuthProviderSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Account ID'),
      v.metadata({ examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'] }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('Client ID'),
      v.metadata({ examples: ['0oa1b2c3d4e5EXAMPLE'] }),
    ),
    client_session_lifetime_secs: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Client session lifetime in seconds. Null when the account default applies.'),
      v.metadata({ examples: [604800] }),
    ),
    context: v.pipe(
      v.picklist(['clients_and_portal', 'clients_only', 'portal_only']),
      v.description('Context'),
      v.metadata({ examples: ['clients_and_portal'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Provider ID'),
      v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
      v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
    ),
    is_default: v.pipe(
      v.boolean(),
      v.description('Whether provider is default'),
      v.metadata({ examples: [false] }),
    ),
    is_disabled: v.pipe(
      v.boolean(),
      v.description('Whether provider is disabled'),
      v.metadata({ examples: [false] }),
    ),
    issuer: v.pipe(
      v.string(),
      v.description('Issuer'),
      v.metadata({ examples: ['https://example.okta.com'] }),
    ),
    name: v.pipe(v.string(), v.description('Provider name'), v.metadata({ examples: ['Okta'] })),
    okta_domain: v.pipe(
      v.string(),
      v.description('Okta domain'),
      v.metadata({ examples: ['example.okta.com'] }),
    ),
    portal_session_lifetime_secs: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Portal session lifetime in seconds. Null when the account default applies.'),
      v.metadata({ examples: [28800] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Update timestamp'),
      v.metadata({ examples: ['2025-01-15T10:30:00Z'] }),
    ),
  }),
  v.description('Okta Auth Provider'),
)

export type OktaAuthProvider = v.InferOutput<typeof OktaAuthProviderSchema>

export const GatewaySchema = v.pipe(
  v.object({
    gateway_token_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'ID of the token this Gateway last connected with. Null until the Gateway connects for the first time.',
      ),
      v.metadata({ examples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Gateway ID'),
      v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    ipv4: v.pipe(
      v.string(),
      v.description('Tunnel IPv4 address (see last_seen_remote_ip for the public IP)'),
      v.metadata({ examples: ['100.64.0.1'] }),
    ),
    ipv6: v.pipe(
      v.string(),
      v.description('Tunnel IPv6 address (see last_seen_remote_ip for the public IP)'),
      v.metadata({ examples: ['fd00:2021:1111::1'] }),
    ),
    last_seen_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Timestamp of the latest connection'),
      v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
    ),
    last_seen_remote_ip: v.pipe(
      v.nullable(v.string()),
      v.description('Remote IP from the latest session'),
      v.metadata({ examples: ['198.51.100.10'] }),
    ),
    last_seen_remote_ip_location_city: v.pipe(
      v.nullable(v.string()),
      v.description('Remote IP city from the latest session'),
      v.metadata({ examples: ['San Francisco'] }),
    ),
    last_seen_remote_ip_location_lat: v.pipe(
      v.nullable(v.number()),
      v.description('Remote IP latitude from the latest session'),
      v.metadata({ examples: [37.7749] }),
    ),
    last_seen_remote_ip_location_lon: v.pipe(
      v.nullable(v.number()),
      v.description('Remote IP longitude from the latest session'),
      v.metadata({ examples: [-122.4194] }),
    ),
    last_seen_remote_ip_location_region: v.pipe(
      v.nullable(v.string()),
      v.description('Remote IP region from the latest session'),
      v.metadata({ examples: ['US-CA'] }),
    ),
    last_seen_user_agent: v.pipe(
      v.nullable(v.string()),
      v.description('User agent from the latest session'),
      v.metadata({ examples: ['Linux/6.1.0 connlib/1.5.0'] }),
    ),
    last_seen_version: v.pipe(
      v.nullable(v.string()),
      v.description('Gateway version from the latest session'),
      v.metadata({ examples: ['1.5.0'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Gateway Name'),
      v.metadata({ examples: ['vpc-us-east'] }),
    ),
    online: v.pipe(
      v.boolean(),
      v.description('Online status of Gateway'),
      v.metadata({ examples: [true] }),
    ),
    public_key: v.pipe(
      v.nullable(v.string()),
      v.description('WireGuard public key from the latest session'),
      v.metadata({ examples: ['WdKAyoA45xJllRUYnFhI5+Y4EjSTs50MzYYHfrIhVAc='] }),
    ),
    rotated_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'When the token identified by `gateway_token_id` was rotated out. Null in the normal case. When set, a replacement token has been minted and this one stays valid only until the Gateway connects with the replacement or 4 hours elapse from this timestamp, whichever comes first - so a non-null value means a rotation is pending and the Gateway has not picked it up yet.',
      ),
    ),
  }),
  v.description('Gateway'),
)

export type Gateway = v.InferOutput<typeof GatewaySchema>

export const GatewayResponseSchema = v.pipe(
  v.partial(v.object({ data: GatewaySchema })),
  v.description('Response schema for single Gateway'),
)

export type GatewayResponse = v.InferOutput<typeof GatewayResponseSchema>

export const DeviceMembershipCriteriaSchema = v.pipe(
  v.union([
    v.pipe(
      v.strictObject({
        device: v.strictObject({
          field: v.literal('id'),
          op: v.literal('in'),
          value: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Client IDs'),
          ),
        }),
      }),
      v.description('Exactly the Clients named'),
      v.metadata({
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
    ),
    v.pipe(
      v.strictObject({
        device: v.strictObject({
          field: v.literal('actor_id'),
          op: v.literal('eq'),
          value: v.strictObject({ subject: v.literal('actor_id') }),
        }),
      }),
      v.description('The Clients of the Actor asking for access'),
      v.metadata({
        examples: [{ device: { field: 'actor_id', op: 'eq', value: { subject: 'actor_id' } } }],
      }),
    ),
    v.pipe(
      v.strictObject({
        device: v.strictObject({
          field: v.literal('account_id'),
          op: v.literal('eq'),
          value: v.strictObject({ subject: v.literal('account_id') }),
        }),
      }),
      v.description('Every Client in the Account'),
      v.metadata({
        examples: [{ device: { field: 'account_id', op: 'eq', value: { subject: 'account_id' } } }],
      }),
    ),
    v.pipe(
      v.strictObject({
        actor_group: v.strictObject({
          field: v.literal('id'),
          op: v.literal('eq'),
          value: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Group ID'),
          ),
        }),
      }),
      v.description('The Clients of every Actor in one Group'),
      v.metadata({
        examples: [
          { actor_group: { field: 'id', op: 'eq', value: 'b3a1c6e2-5f4d-4e7a-9c8b-1d2e3f4a5b6c' } },
        ],
      }),
    ),
  ]),
  v.description(
    'Who a `device_pool` Resource holds. Required for a device pool, absent for every\nother Resource type.\n\nThe object has exactly one key, naming where the field lives: `device` is the\nClient row itself, and `actor_group` is a group the Client\'s owner belongs to.\nThe value is one rule comparing a field against either a literal or an attribute\nof the Actor asking for access. More sources can be added later without changing\nthe rules already stored.\n\nThe four rules the API accepts, and who each one holds:\n\n    {"device": {"field": "id", "op": "in", "value": ["<client id>", ...]}}\n    {"device": {"field": "actor_id", "op": "eq", "value": {"subject": "actor_id"}}}\n    {"device": {"field": "account_id", "op": "eq", "value": {"subject": "account_id"}}}\n    {"actor_group": {"field": "id", "op": "eq", "value": "<group id>"}}\n\nIn order: exactly the Clients named, the asking Actor\'s own Clients, every Client\nin the Account, and the Clients of every Actor in one Group.\n\nEditing the list of Clients the first rule names drops the connections to the\nClients removed and leaves every other connection through the pool alone.\n\nEvery other change to this field is a breaking update, because any Client can move\nin or out of the pool: every active connection through the pool is dropped, and\nClients reconnect to the members they may still reach.\n\nClients older than the device-pool protocol only understand a pool that names its\nmembers, so they are sent the first rule and never the other three.\n',
  ),
  v.metadata({
    examples: [{ device: { field: 'actor_id', op: 'eq', value: { subject: 'actor_id' } } }],
  }),
)

export type DeviceMembershipCriteria = v.InferOutput<typeof DeviceMembershipCriteriaSchema>

export const ResourceFilterSchema = v.pipe(
  v.object({
    ports: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Port numbers or ranges (e.g. `80` or `8000 - 9000`) the filter allows. Not applicable to `icmp`.',
        ),
        v.metadata({ examples: [['80', '443', '8000 - 9000']] }),
      ),
    ),
    protocol: v.pipe(
      v.picklist(['tcp', 'udp', 'icmp']),
      v.description('Transport protocol the filter applies to'),
      v.metadata({ examples: ['tcp'] }),
    ),
  }),
  v.description('Traffic filter restricting the protocols and ports the Resource exposes'),
)

export type ResourceFilter = v.InferOutput<typeof ResourceFilterSchema>

export const ResourceCreateRequestSchema = v.pipe(
  v.object({
    resource: v.object({
      address: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
          ),
          v.metadata({ examples: ['10.0.0.10'] }),
        ),
      ),
      address_description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Resource address description'),
          v.metadata({ examples: ['Production Database'] }),
        ),
      ),
      device_membership_criteria: v.optional(DeviceMembershipCriteriaSchema),
      filters: v.optional(
        v.pipe(
          v.array(ResourceFilterSchema),
          v.description('Traffic filters restricting the protocols and ports the Resource exposes'),
          v.metadata({ examples: [[{ ports: ['5432'], protocol: 'tcp' }]] }),
        ),
      ),
      ip_stack: v.optional(
        v.pipe(
          v.nullable(v.picklist(['ipv4_only', 'ipv6_only', 'dual'])),
          v.description('IP stack type. Only supported for DNS resources.'),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Resource name'),
        v.metadata({ examples: ['Prod DB'] }),
      ),
      site_id: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
          ),
          v.metadata({ examples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'] }),
        ),
      ),
      type: v.pipe(
        v.picklist(['cidr', 'ip', 'dns', 'internet', 'device_pool']),
        v.description(
          'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
        ),
        v.metadata({ examples: ['ip'] }),
      ),
    }),
  }),
  v.description(
    'POST body for creating a Resource. `site_id` is required for every type except `device_pool`, which needs `device_membership_criteria` instead.',
  ),
)

export type ResourceCreateRequest = v.InferOutput<typeof ResourceCreateRequestSchema>

export const ClientTokenWithSecretSchema = v.pipe(
  v.object({
    actor_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Actor ID'),
      v.metadata({ examples: ['43a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    expires_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Expiration'),
      v.metadata({ examples: ['2025-01-15T12:34:56.789Z'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Client Token ID'),
      v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
      v.metadata({ examples: ['2025-01-15T12:34:56.789Z'] }),
    ),
    token: v.pipe(
      v.string(),
      v.description('Encoded token secret'),
      v.metadata({ examples: ['secret-token-here'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Update timestamp'),
      v.metadata({ examples: ['2025-01-15T12:34:56.789Z'] }),
    ),
  }),
  v.description(
    'Client Token as returned when it is created, including the encoded secret. The secret is shown once and cannot be retrieved later.',
  ),
)

export type ClientTokenWithSecret = v.InferOutput<typeof ClientTokenWithSecretSchema>

export const ClientTokenCreateResponseSchema = v.pipe(
  v.partial(v.object({ data: ClientTokenWithSecretSchema })),
  v.description('Response schema for a new Client Token'),
)

export type ClientTokenCreateResponse = v.InferOutput<typeof ClientTokenCreateResponseSchema>

export const PostureFieldSchema = v.pipe(
  v.object({
    field: v.pipe(
      v.string(),
      v.description("Value for a leaf's `field`, as `<provider>.<attribute>`"),
      v.metadata({ examples: ['intune.compliance_state'] }),
    ),
    operators: v.pipe(
      v.array(
        v.picklist([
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
      ),
      v.description("Values for a leaf's `op` that this field accepts"),
      v.metadata({ examples: [['is', 'is_not', 'exists', 'does_not_exist']] }),
    ),
    platforms: v.pipe(
      v.array(v.picklist(['windows', 'macos', 'linux', 'ios', 'android'])),
      v.description(
        "Platforms the field applies to. A leaf on this field is skipped when the device's provider records place it on any other platform.",
      ),
      v.metadata({ examples: [['windows', 'macos', 'ios', 'android']] }),
    ),
    provider: v.pipe(
      v.picklist(['firezone', 'intune', 'iru', 'defender', 'santa', 'sentinelone', 'sophos']),
      v.description('Provider the field comes from'),
      v.metadata({ examples: ['intune'] }),
    ),
    rows_supported: v.pipe(
      v.boolean(),
      v.description(
        'Whether a leaf on this field accepts `rows`. False for `firezone` fields, which describe exactly one connecting device.',
      ),
      v.metadata({ examples: [true] }),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description('Type of the field, which decides the operators and the value'),
      v.metadata({ examples: ['enum_string'] }),
    ),
  }),
  v.description("A field a Policy's `postures` expression can test"),
)

export type PostureField = v.InferOutput<typeof PostureFieldSchema>

export const DefenderPostureProviderSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    disabled_reason: v.nullable(v.string()),
    error_message: v.nullable(v.string()),
    errored_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    inserted_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    is_disabled: v.boolean(),
    is_verified: v.boolean(),
    name: v.string(),
    synced_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    tenant_id: v.string(),
    type: v.literal('defender'),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description('Microsoft Defender for Endpoint posture provider'),
)

export type DefenderPostureProvider = v.InferOutput<typeof DefenderPostureProviderSchema>

export const GatewayCreateSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Gateway Name. Randomly generated when omitted.'),
        v.metadata({ examples: ['vpc-us-east'] }),
      ),
    }),
  ),
  v.description('Create schema for a single Gateway'),
)

export type GatewayCreate = v.InferOutput<typeof GatewayCreateSchema>

export const GatewayCreateRequestSchema = v.pipe(
  v.object({
    gateway: v.optional(GatewayCreateSchema),
    issue_token: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        "Whether to mint the Gateway's token and return it in the response. Requires the `gateway_tokens:write` scope when true.\n",
      ),
    ),
  }),
  v.description('Request body for provisioning a Gateway'),
)

export type GatewayCreateRequest = v.InferOutput<typeof GatewayCreateRequestSchema>

export const ClientTokenSchema = v.pipe(
  v.object({
    actor_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Actor ID'),
      v.metadata({ examples: ['43a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    expires_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Expiration'),
      v.metadata({ examples: ['2025-01-15T12:34:56.789Z'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Client Token ID'),
      v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
      v.metadata({ examples: ['2025-01-15T12:34:56.789Z'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Update timestamp'),
      v.metadata({ examples: ['2025-01-15T12:34:56.789Z'] }),
    ),
  }),
  v.description('Client Token metadata'),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const EntraAuthProviderSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Account ID'),
      v.metadata({ examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'] }),
    ),
    client_session_lifetime_secs: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Client session lifetime in seconds. Null when the account default applies.'),
      v.metadata({ examples: [604800] }),
    ),
    context: v.pipe(
      v.picklist(['clients_and_portal', 'clients_only', 'portal_only']),
      v.description('Context'),
      v.metadata({ examples: ['clients_and_portal'] }),
    ),
    email_claim: v.pipe(
      v.picklist(['email', 'upn', 'preferred_username']),
      v.description('OIDC claim to use as email'),
      v.metadata({ examples: ['upn'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Provider ID'),
      v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
      v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
    ),
    is_default: v.pipe(
      v.boolean(),
      v.description('Whether provider is default'),
      v.metadata({ examples: [false] }),
    ),
    is_disabled: v.pipe(
      v.boolean(),
      v.description('Whether provider is disabled'),
      v.metadata({ examples: [false] }),
    ),
    name: v.pipe(v.string(), v.description('Provider name'), v.metadata({ examples: ['Entra'] })),
    portal_session_lifetime_secs: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Portal session lifetime in seconds. Null when the account default applies.'),
      v.metadata({ examples: [28800] }),
    ),
    sign_in_tenant_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'Verified tenant ID whose sign-in endpoint users authenticate through, so that B2B guest users of that tenant can sign in. Null when users authenticate through their home tenant.',
      ),
      v.metadata({ examples: ['12345678-1234-1234-1234-123456789012'], readOnly: true }),
    ),
    tenant_ids: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Verified Entra tenant IDs allowed to authenticate through this provider'),
      v.metadata({ examples: [['12345678-1234-1234-1234-123456789012']], readOnly: true }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Update timestamp'),
      v.metadata({ examples: ['2025-01-15T10:30:00Z'] }),
    ),
  }),
  v.description('Entra Auth Provider'),
)

export type EntraAuthProvider = v.InferOutput<typeof EntraAuthProviderSchema>

export const StringArrayListProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('string_array field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['contains_any_of', 'contains_all_of']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.pipe(
    v.array(v.pipe(v.string(), v.maxCodePoints(1024))),
    v.minLength(1),
    v.maxLength(100),
  ),
})

export type StringArrayListProviderComparison = v.InferOutput<
  typeof StringArrayListProviderComparisonSchema
>

export const StringNoValueProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('string field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['exists', 'does_not_exist']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.optional(
    v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
  ),
})

export type StringNoValueProviderComparison = v.InferOutput<
  typeof StringNoValueProviderComparisonSchema
>

export const EntraAuthProviderResponseSchema = v.pipe(
  v.partial(v.object({ data: EntraAuthProviderSchema })),
  v.description('Response schema for single Entra Auth Provider'),
)

export type EntraAuthProviderResponse = v.InferOutput<typeof EntraAuthProviderResponseSchema>

export const ClientTokenCreateSchema = v.pipe(
  v.object({
    expires_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Expiration'),
      v.metadata({ examples: ['2025-01-15T12:34:56.789Z'] }),
    ),
  }),
  v.description('Client Token attributes'),
)

export type ClientTokenCreate = v.InferOutput<typeof ClientTokenCreateSchema>

export const ClientTokenRequestSchema = v.pipe(
  v.object({ client_token: ClientTokenCreateSchema }),
  v.description('POST body for creating a Client Token'),
)

export type ClientTokenRequest = v.InferOutput<typeof ClientTokenRequestSchema>

export const DatetimeNoValueDeviceComparisonSchema = v.strictObject({
  field: v.pipe(
    v.literal('firezone.last_attested_at'),
    v.description('datetime field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['exists', 'does_not_exist']),
  value: v.optional(
    v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
  ),
})

export type DatetimeNoValueDeviceComparison = v.InferOutput<
  typeof DatetimeNoValueDeviceComparisonSchema
>

export const ExternalIdentitySchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Account ID'),
      v.metadata({ examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'] }),
    ),
    actor_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Actor ID'),
      v.metadata({ examples: ['cdfa97e6-cca1-41db-8fc7-864daedb46df'] }),
    ),
    directory_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Directory UUID reference'),
      v.metadata({ examples: ['9f8e7d6c-5b4a-3c2b-1a0e-9f8e7d6c5b4a'] }),
    ),
    email: v.pipe(
      v.string(),
      v.description('Email address, falling back to the IdP identifier when unset'),
      v.metadata({ examples: ['john.doe@example.com'] }),
    ),
    family_name: v.pipe(
      v.nullable(v.string()),
      v.description('Family name'),
      v.metadata({ examples: ['Doe'] }),
    ),
    firezone_avatar_url: v.pipe(
      v.nullable(v.string()),
      v.description('Firezone-hosted avatar URL'),
      v.metadata({ examples: ['https://avatars.firezone.dev/u/2551705710219359.png'] }),
    ),
    given_name: v.pipe(
      v.nullable(v.string()),
      v.description('Given name'),
      v.metadata({ examples: ['John'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('External Identity ID'),
      v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    idp_id: v.pipe(
      v.string(),
      v.description('IDP-specific identifier for this identity'),
      v.metadata({ examples: ['2551705710219359'] }),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
      v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
    ),
    issuer: v.pipe(
      v.string(),
      v.description(
        "Identity issuer URL (e.g., 'https://accounts.google.com', 'https://company.okta.com')",
      ),
      v.metadata({ examples: ['https://accounts.google.com'] }),
    ),
    middle_name: v.pipe(v.nullable(v.string()), v.description('Middle name')),
    name: v.pipe(
      v.nullable(v.string()),
      v.description('Full name'),
      v.metadata({ examples: ['John Doe'] }),
    ),
    nickname: v.pipe(v.nullable(v.string()), v.description('Nickname')),
    picture: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Profile picture URL, from the identity provider at sign-in or else from directory sync',
      ),
      v.metadata({ examples: ['https://example.com/avatar.jpg'] }),
    ),
    preferred_username: v.pipe(
      v.nullable(v.string()),
      v.description('Preferred username'),
      v.metadata({ examples: ['jdoe'] }),
    ),
    profile: v.pipe(v.nullable(v.string()), v.description('Profile URL')),
    synced_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Last sync timestamp'),
      v.metadata({ examples: ['2025-01-15T10:30:00Z'] }),
    ),
  }),
  v.description('External Identity'),
)

export type ExternalIdentity = v.InferOutput<typeof ExternalIdentitySchema>

export const IntuneDeviceResponseSchema = v.partial(v.object({ data: IntuneDeviceSchema }))

export type IntuneDeviceResponse = v.InferOutput<typeof IntuneDeviceResponseSchema>

export const ClientPutSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Client Name'),
      v.metadata({ examples: ["John's Macbook Air"] }),
    ),
    slug: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'DNS label the Client is reached at under `firezone.network`, unique within the Account. One to 63 lowercase letters, digits or hyphens, starting and ending with a letter or digit. Left as it is when omitted.',
        ),
        v.metadata({ examples: ['johns-macbook-air'] }),
      ),
    ),
  }),
  v.description('Put schema for updating a single Client'),
)

export type ClientPut = v.InferOutput<typeof ClientPutSchema>

export const ClientPutRequestSchema = v.pipe(
  v.object({ client: ClientPutSchema }),
  v.description('PUT body for updating a Client'),
)

export type ClientPutRequest = v.InferOutput<typeof ClientPutRequestSchema>

export const OktaDirectorySchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Account ID'),
      v.metadata({ examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'] }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('Client ID'),
      v.metadata({ examples: ['0oa1b2c3d4e5EXAMPLE'] }),
    ),
    disabled_reason: v.pipe(v.nullable(v.string()), v.description('Reason for disabling')),
    error_message: v.pipe(v.nullable(v.string()), v.description('Last error message')),
    errored_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Last error timestamp'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Directory ID'),
      v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
      v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
    ),
    is_disabled: v.pipe(
      v.boolean(),
      v.description('Whether directory is disabled'),
      v.metadata({ examples: [false] }),
    ),
    kid: v.pipe(v.string(), v.description('Key ID'), v.metadata({ examples: ['kid-2f8a1c9e'] })),
    name: v.pipe(v.string(), v.description('Directory name'), v.metadata({ examples: ['Okta'] })),
    okta_domain: v.pipe(
      v.string(),
      v.description('Okta domain'),
      v.metadata({ examples: ['example.okta.com'] }),
    ),
    synced_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Last sync timestamp'),
      v.metadata({ examples: ['2025-01-15T10:30:00Z'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Update timestamp'),
      v.metadata({ examples: ['2025-01-15T10:30:00Z'] }),
    ),
  }),
  v.description('Okta Directory'),
)

export type OktaDirectory = v.InferOutput<typeof OktaDirectorySchema>

export const OktaDirectoryResponseSchema = v.pipe(
  v.partial(v.object({ data: OktaDirectorySchema })),
  v.description('Response schema for single Okta Directory'),
)

export type OktaDirectoryResponse = v.InferOutput<typeof OktaDirectoryResponseSchema>

export const GatewaySessionSubjectSchema = v.pipe(
  v.object({
    gateway_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier of the Gateway the session was established from.'),
    ),
    ip: v.pipe(v.nullable(v.string()), v.description('IP address the session came from.')),
    ip_city: v.pipe(v.nullable(v.string()), v.description('Geo-located city for `ip`, if known.')),
    ip_lat: v.pipe(
      v.nullable(v.number()),
      v.description('Geo-located latitude for `ip`, if known.'),
    ),
    ip_lon: v.pipe(
      v.nullable(v.number()),
      v.description('Geo-located longitude for `ip`, if known.'),
    ),
    ip_region: v.pipe(
      v.nullable(v.string()),
      v.description('Geo-located region for `ip`, if known.'),
    ),
    token_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier of the Gateway token the session was established with.'),
    ),
    user_agent: v.pipe(
      v.nullable(v.string()),
      v.description('User agent reported by the Gateway.'),
    ),
  }),
  v.description(
    'Subject of a session created by a Gateway (`context: "gateway"`).\n\nA Gateway authenticates with a token rather than as an actor, so no actor\nfields are recorded.\n',
  ),
)

export type GatewaySessionSubject = v.InferOutput<typeof GatewaySessionSubjectSchema>

export const GatewayTokenSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Gateway Token ID'),
      v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    token: v.pipe(
      v.string(),
      v.description('Gateway Token'),
      v.metadata({ examples: ['secret-token-here'] }),
    ),
  }),
  v.description('Gateway Token'),
)

export type GatewayToken = v.InferOutput<typeof GatewayTokenSchema>

export const GatewayTokenResponseSchema = v.pipe(
  v.partial(v.object({ data: GatewayTokenSchema })),
  v.description('Response schema for a new Gateway Token'),
)

export type GatewayTokenResponse = v.InferOutput<typeof GatewayTokenResponseSchema>

export const GatewayUpdateSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Gateway Name'),
      v.metadata({ examples: ['vpc-us-east'] }),
    ),
  }),
  v.description('Update schema for a single Gateway'),
)

export type GatewayUpdate = v.InferOutput<typeof GatewayUpdateSchema>

export const GatewayUpdateRequestSchema = v.pipe(
  v.object({ gateway: GatewayUpdateSchema }),
  v.description('Request body for updating a Gateway'),
)

export type GatewayUpdateRequest = v.InferOutput<typeof GatewayUpdateRequestSchema>

export const SophosPostureProviderSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    client_id: v.string(),
    data_region_url: v.pipe(v.string(), v.url()),
    disabled_reason: v.nullable(v.string()),
    error_message: v.nullable(v.string()),
    errored_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    inserted_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    is_disabled: v.boolean(),
    is_verified: v.boolean(),
    name: v.string(),
    synced_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    tenant_id: v.string(),
    type: v.literal('sophos'),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description('Sophos XDR posture provider'),
)

export type SophosPostureProvider = v.InferOutput<typeof SophosPostureProviderSchema>

export const GroupCreateRequestSchema = v.pipe(
  v.object({
    group: v.object({
      name: v.pipe(
        v.string(),
        v.description('Group Name'),
        v.metadata({ examples: ['Engineering'] }),
      ),
    }),
  }),
  v.description('POST body for creating a Group'),
)

export type GroupCreateRequest = v.InferOutput<typeof GroupCreateRequestSchema>

export const SubjectSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        actor_email: v.pipe(
          v.nullable(v.string()),
          v.description('Email address of the actor, if any.'),
          v.metadata({ examples: ['admin@example.com'] }),
        ),
        actor_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier of the actor that initiated the action.'),
          v.metadata({ examples: ['84e7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
        ),
        actor_name: v.pipe(
          v.string(),
          v.description('Display name of the actor.'),
          v.metadata({ examples: ['Admin User'] }),
        ),
        actor_type: v.pipe(
          v.picklist(['account_user', 'account_admin_user', 'service_account', 'api_client']),
          v.description('Type of the actor.'),
          v.metadata({ examples: ['account_admin_user'] }),
        ),
        attested_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'When the device last attested, snapshotted for this subject. Does not imply the current connection attested. Omitted when absent.',
          ),
        ),
        attested_cert_fingerprint: v.pipe(
          v.string(),
          v.description(
            "Certificate fingerprint from the device's last attestation. Omitted when absent.",
          ),
        ),
        attested_cert_issuer: v.pipe(
          v.string(),
          v.description(
            "Base64-encoded DER X.509 issuer Name from the device's last attestation. Omitted when absent.",
          ),
        ),
        attested_cert_serial: v.pipe(
          v.string(),
          v.description(
            "Certificate serial from the device's last attestation. Omitted when absent.",
          ),
        ),
        attested_device_serial: v.pipe(
          v.string(),
          v.description("Device serial from the device's last attestation. Omitted when absent."),
        ),
        attested_device_uuid: v.pipe(
          v.string(),
          v.description("Device UUID from the device's last attestation. Omitted when absent."),
        ),
        attested_mdm_device_id: v.pipe(
          v.string(),
          v.description("MDM device ID from the device's last attestation. Omitted when absent."),
        ),
        auth_provider_id: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Identifier of the authentication provider that authenticated the actor.'),
          v.metadata({ examples: ['98776234-1234-5678-9012-345678901234'] }),
        ),
        ip: v.pipe(
          v.nullable(v.string()),
          v.description('IP address the action originated from.'),
          v.metadata({ examples: ['1.2.3.4'] }),
        ),
        ip_city: v.pipe(
          v.nullable(v.string()),
          v.description('Geo-located city for `ip`, if known.'),
          v.metadata({ examples: ['San Francisco'] }),
        ),
        ip_lat: v.pipe(
          v.nullable(v.number()),
          v.description('Geo-located latitude for `ip`, if known.'),
          v.metadata({ examples: [37.7749] }),
        ),
        ip_lon: v.pipe(
          v.nullable(v.number()),
          v.description('Geo-located longitude for `ip`, if known.'),
          v.metadata({ examples: [-122.4194] }),
        ),
        ip_region: v.pipe(
          v.nullable(v.string()),
          v.description('Geo-located region for `ip`, if known.'),
          v.metadata({ examples: ['California'] }),
        ),
        user_agent: v.pipe(
          v.nullable(v.string()),
          v.description('User agent of the client that initiated the action.'),
          v.metadata({ examples: ['Mozilla/5.0'] }),
        ),
      }),
    ),
  ),
  v.description(
    'Identifies the actor and request context that initiated an action.\n\nUsed to describe the principal behind an audit log entry, an authorized\nflow, or any other event surfaced through the API. May be `null` when\nthe action originated outside the context of a Firezone session.\n',
  ),
)

export type Subject = v.InferOutput<typeof SubjectSchema>

export const ChangeLogSchema = v.pipe(
  v.object({
    after: v.pipe(
      v.nullable(v.any()),
      v.description(
        'The state of the object after the change. `null` for `delete`\nevents. Sensitive fields such as tokens, secrets, and password\nhashes are replaced with the literal string `"[redacted]"`.\n',
      ),
      v.metadata({ examples: [{ name: 'Jane Smith' }] }),
    ),
    before: v.pipe(
      v.nullable(v.any()),
      v.description(
        'The state of the object before the change. `null` for `insert`\nevents. Sensitive fields such as tokens, secrets, and password\nhashes are replaced with the literal string `"[redacted]"`.\n',
      ),
      v.metadata({ examples: [{ name: 'Jane Doe' }] }),
    ),
    log_id: v.pipe(
      v.string(),
      v.description(
        'Opaque identifier for the audit log entry. A 24-character lowercase\nhexadecimal string starting with `c`, lexicographically sortable\nwithin an account and aligned with the order changes were committed.\n',
      ),
      v.metadata({ examples: ['c00060db0c2c8eb400000000'] }),
    ),
    object: v.pipe(
      v.string(),
      v.description('The kind of object that was changed.'),
      v.metadata({ examples: ['actors'] }),
    ),
    operation: v.pipe(
      v.picklist(['insert', 'update', 'delete']),
      v.description('The kind of change that was applied.'),
      v.metadata({ examples: ['update'] }),
    ),
    subject: SubjectSchema,
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('RFC 3339 timestamp identifying when the change was committed.'),
      v.metadata({ examples: ['2026-05-26T12:34:56.789Z'] }),
    ),
    type: v.pipe(v.literal('change'), v.metadata({ examples: ['change'] })),
  }),
  v.description(
    'A single entry from the account audit log.\n\nEach entry records one create, update, or delete event against an\naccount-scoped object.\n',
  ),
)

export type ChangeLog = v.InferOutput<typeof ChangeLogSchema>

export const ClientSessionSubjectSchema = v.pipe(
  v.object({
    actor_email: v.pipe(
      v.nullable(v.string()),
      v.description('Email address of the actor, if any.'),
      v.metadata({ examples: ['admin@example.com'] }),
    ),
    actor_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier of the actor that initiated the action.'),
      v.metadata({ examples: ['84e7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    actor_name: v.pipe(
      v.string(),
      v.description('Display name of the actor.'),
      v.metadata({ examples: ['Admin User'] }),
    ),
    actor_type: v.pipe(
      v.picklist(['account_user', 'account_admin_user', 'service_account', 'api_client']),
      v.description('Type of the actor.'),
      v.metadata({ examples: ['account_admin_user'] }),
    ),
    attested_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When the device last attested, snapshotted for this subject. Does not imply the current connection attested. Omitted when absent.',
        ),
      ),
    ),
    attested_cert_fingerprint: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Certificate fingerprint from the device's last attestation. Omitted when absent.",
        ),
      ),
    ),
    attested_cert_issuer: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Base64-encoded DER X.509 issuer Name from the device's last attestation. Omitted when absent.",
        ),
      ),
    ),
    attested_cert_serial: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Certificate serial from the device's last attestation. Omitted when absent.",
        ),
      ),
    ),
    attested_device_serial: v.optional(
      v.pipe(
        v.string(),
        v.description("Device serial from the device's last attestation. Omitted when absent."),
      ),
    ),
    attested_device_uuid: v.optional(
      v.pipe(
        v.string(),
        v.description("Device UUID from the device's last attestation. Omitted when absent."),
      ),
    ),
    attested_mdm_device_id: v.optional(
      v.pipe(
        v.string(),
        v.description("MDM device ID from the device's last attestation. Omitted when absent."),
      ),
    ),
    auth_provider_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier of the authentication provider that authenticated the actor.'),
      v.metadata({ examples: ['98776234-1234-5678-9012-345678901234'] }),
    ),
    device_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier of the Client the session was established from.'),
    ),
    ip: v.pipe(
      v.nullable(v.string()),
      v.description('IP address the action originated from.'),
      v.metadata({ examples: ['1.2.3.4'] }),
    ),
    ip_city: v.pipe(
      v.nullable(v.string()),
      v.description('Geo-located city for `ip`, if known.'),
      v.metadata({ examples: ['San Francisco'] }),
    ),
    ip_lat: v.pipe(
      v.nullable(v.number()),
      v.description('Geo-located latitude for `ip`, if known.'),
      v.metadata({ examples: [37.7749] }),
    ),
    ip_lon: v.pipe(
      v.nullable(v.number()),
      v.description('Geo-located longitude for `ip`, if known.'),
      v.metadata({ examples: [-122.4194] }),
    ),
    ip_region: v.pipe(
      v.nullable(v.string()),
      v.description('Geo-located region for `ip`, if known.'),
      v.metadata({ examples: ['California'] }),
    ),
    token_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Identifier of the Client token the session was established with.'),
    ),
    user_agent: v.pipe(
      v.nullable(v.string()),
      v.description('User agent of the client that initiated the action.'),
      v.metadata({ examples: ['Mozilla/5.0'] }),
    ),
  }),
  v.description(
    'Subject of a session created by a Client (`context: "client"`).\n\nA `Subject` plus the Client and token the session was established with.\n',
  ),
)

export type ClientSessionSubject = v.InferOutput<typeof ClientSessionSubjectSchema>

export const SessionLogSchema = v.pipe(
  v.object({
    context: v.pipe(
      v.picklist(['client', 'gateway', 'portal']),
      v.description('The kind of session that was created.'),
      v.metadata({ examples: ['client'] }),
    ),
    log_id: v.pipe(
      v.string(),
      v.description(
        'Opaque identifier for the Session Log entry. A 24-character\nlowercase hexadecimal string starting with `5`.\n',
      ),
      v.metadata({ examples: ['500060db0c2c8eb400000000'] }),
    ),
    subject: v.pipe(
      v.union([ClientSessionSubjectSchema, GatewaySessionSubjectSchema, SubjectSchema]),
      v.description(
        'Who established the session and from where. The shape depends on\n`context`:\n\n- `client`: a `ClientSessionSubject`, the actor plus the Client and\n  token the session was established with.\n- `gateway`: a `GatewaySessionSubject`, the Gateway and its token. A\n  Gateway authenticates as itself, so no actor fields are recorded.\n- `portal`: a plain `Subject`.\n',
      ),
      v.metadata({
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
    ),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('RFC 3339 timestamp identifying when the session was created.'),
      v.metadata({ examples: ['2026-05-26T12:34:56.789Z'] }),
    ),
    type: v.pipe(v.literal('session'), v.metadata({ examples: ['session'] })),
  }),
  v.description(
    'A single Session Log entry, recording one Client, Gateway, or Portal\nsession that was created, along with the auth context it was created\nwith.\n',
  ),
)

export type SessionLog = v.InferOutput<typeof SessionLogSchema>

export const FlowLogSchema = v.pipe(
  v.object({
    log_id: v.pipe(
      v.string(),
      v.description(
        'Opaque identifier for the Flow Log entry. A 24-character lowercase\nhexadecimal string starting with `f`.\n',
      ),
      v.metadata({ examples: ['f00060db0c2c8eb400000000'] }),
    ),
    initiator_device_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the Client that opened the flow. Always a Client.'),
      v.metadata({ examples: ['11e7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    last_packet: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('When the last packet was seen. Null while the flow is open.'),
      v.metadata({ examples: ['2026-05-26T12:33:58.000Z'] }),
    ),
    inner_dst_ip: v.pipe(
      v.string(),
      v.description('Tunnel IP of the responder, on both entries of the flow.'),
      v.metadata({ examples: ['10.0.0.5'] }),
    ),
    initiator_auth_provider_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('ID of the Auth Provider the initiating Client authenticated with.\n'),
      v.metadata({ examples: ['7b2c1e40-9f3a-4d21-8c5e-1a2b3c4d5e6f'] }),
    ),
    initiator_device_uuid: v.pipe(
      v.nullable(v.string()),
      v.description('Device UUID reported by the initiating Client.'),
      v.metadata({ examples: ['0C4A8D24-FA9F-4E56-9B57-40D0D46A245E'] }),
    ),
    flow_end: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('RFC 3339 timestamp of when the flow ended. Null while the flow is open.'),
      v.metadata({ examples: ['2026-05-26T12:34:00.000Z'] }),
    ),
    initiator_device_identifier_for_vendor: v.pipe(
      v.nullable(v.string()),
      v.description('Vendor identifier reported by the initiating Client.'),
    ),
    policy_authorization_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the Policy Authorization that permitted the flow.'),
      v.metadata({ examples: ['6fa1d58f-0289-42e6-a3ba-7edfa46ee2d5'] }),
    ),
    tx_bytes: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Bytes sent initiator-to-responder, as counted by the reporting side. Null while the flow is open.',
      ),
      v.metadata({ examples: [20480] }),
    ),
    initiator_client_version: v.pipe(
      v.nullable(v.string()),
      v.description('Firezone Client version reported by the initiating Client.'),
      v.metadata({ examples: ['1.5.1'] }),
    ),
    type: v.pipe(v.literal('flow'), v.metadata({ examples: ['flow'] })),
    rx_packets: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Packets sent responder-to-initiator, as counted by the reporting side. Null while the flow is open.',
      ),
      v.metadata({ examples: [100] }),
    ),
    initiator_device_os_name: v.pipe(
      v.nullable(v.string()),
      v.description('Operating system reported by the initiating Client.'),
      v.metadata({ examples: ['macOS'] }),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('RFC 3339 timestamp identifying when the flow was ingested.'),
      v.metadata({ examples: ['2026-05-26T12:34:56.789Z'] }),
    ),
    role: v.pipe(
      v.picklist(['initiator', 'responder']),
      v.description(
        'Which of the two endpoints reported this entry: `initiator` means\n`initiator_device_id` wrote it, `responder` means\n`responder_device_id` did. Gateways always report `responder`;\n  Clients report either role.\n',
      ),
      v.metadata({ examples: ['responder'] }),
    ),
    tx_packets: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Packets sent initiator-to-responder, as counted by the reporting side. Null while the flow is open.',
      ),
      v.metadata({ examples: [80] }),
    ),
    inner_dst_port: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [443] })),
    initiator_device_firebase_installation_id: v.pipe(
      v.nullable(v.string()),
      v.description('Firebase installation ID reported by the initiating Client.'),
    ),
    inner_src_ip: v.pipe(
      v.string(),
      v.description('Tunnel IP of the initiator, on both entries of the flow.'),
      v.metadata({ examples: ['100.64.0.1'] }),
    ),
    responder_device_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'ID of the device the flow was opened to: the Gateway serving the\nResource, or the receiving Client for device-to-device flows.\n',
      ),
      v.metadata({ examples: ['9d3a1c40-5f2b-4c8e-9a71-0b6d4e2f8c13'] }),
    ),
    initiator_actor_email: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['user@example.com'] }),
    ),
    protocol: v.pipe(
      v.picklist(['tcp', 'udp']),
      v.description('Transport protocol of the flow.'),
      v.metadata({ examples: ['tcp'] }),
    ),
    authorization_expires_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the Policy Authorization expires.'),
      v.metadata({ examples: ['2026-05-26T20:29:00.000Z'] }),
    ),
    outers: v.pipe(
      v.nullable(
        v.pipe(
          v.array(
            v.object({
              dst_ip: v.string(),
              dst_port: v.pipe(v.number(), v.integer()),
              path_activated_at: v.optional(
                v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description('RFC 3339 timestamp of when the path was selected.'),
                ),
              ),
              src_ip: v.optional(v.nullable(v.string())),
              src_port: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
            }),
          ),
          v.minLength(1),
        ),
      ),
      v.description(
        'Outer network paths in observation order. Null while the flow is open;\nthe close report replaces it with the complete array. Source IP and\nport must either both be populated or both be absent/null. The two\nentries of a flow can disagree whenever NAT or a relay sits between\nthe peers.\n',
      ),
      v.metadata({
        examples: [
          [{ dst_ip: '198.51.100.5', dst_port: 51820, src_ip: '203.0.113.10', src_port: 51820 }],
        ],
      }),
    ),
    resource_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the Resource accessed.'),
      v.metadata({ examples: ['44e7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    inner_src_port: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [54321] })),
    rx_bytes: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Bytes sent responder-to-initiator, as counted by the reporting side. Null while the flow is open.',
      ),
      v.metadata({ examples: [102400] }),
    ),
    authorized_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When access to the Resource was authorized.'),
      v.metadata({ examples: ['2026-05-26T12:29:00.000Z'] }),
    ),
    flow_start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'RFC 3339 timestamp of when the flow began. The `begin`/`end`\nwindow matches flows whose [`flow_start`, `flow_end`) range\noverlaps it.\n',
      ),
      v.metadata({ examples: ['2026-05-26T12:30:00.000Z'] }),
    ),
    initiator_device_os_version: v.pipe(
      v.nullable(v.string()),
      v.description('Operating system version reported by the initiating Client.'),
      v.metadata({ examples: ['15.5'] }),
    ),
    inner_domain: v.pipe(
      v.nullable(v.string()),
      v.description('Domain name for flows to DNS Resources.'),
      v.metadata({ examples: ['gitlab.company.com'] }),
    ),
    initiator_actor_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        "ID of the Actor who opened the flow. This is always the initiating\nClient's Actor. A Gateway has no Actor, and for device-to-device\nflows the receiving Client's own Actor is not recorded here.\n",
      ),
      v.metadata({ examples: ['84e7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    initiator_actor_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['John Doe'] })),
    resource_address: v.pipe(
      v.nullable(v.string()),
      v.description('Resource address, when the Resource type has one.'),
      v.metadata({ examples: ['gitlab.company.com'] }),
    ),
    initiator_device_serial: v.pipe(
      v.nullable(v.string()),
      v.description('Device serial number reported by the initiating Client.'),
      v.metadata({ examples: ['C02ABC123'] }),
    ),
    resource_name: v.pipe(v.string(), v.metadata({ examples: ['GitLab'] })),
    policy_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the Policy that permitted the flow.'),
      v.metadata({ examples: ['46f997d1-77c8-4936-8655-8f050dffbfa4'] }),
    ),
  }),
  v.description(
    'A single Flow Log entry, recording one network flow as accounted by one\nof its two endpoints.\n\nBoth endpoints of a flow report it independently, so a flow yields up to\ntwo entries that differ only in `role` and in the counters each side\nobserved. Every other field is oriented from the initiator regardless of\nwhich side reported the entry: `inner_src_*` is always the initiator,\n`inner_dst_*` always the responder, and `tx_*` always counts\ninitiator-to-responder traffic. `outers` records each outer network path\nin the order it was observed. Comparing the two entries of a flow is how\nreported traffic is cross-checked.\n',
  ),
)

export type FlowLog = v.InferOutput<typeof FlowLogSchema>

export const APIRequestLogSchema = v.pipe(
  v.object({
    actor_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the actor making the API or MCP request.'),
      v.metadata({ examples: ['84e7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    api_token_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the API token or MCP OAuth access token used.'),
      v.metadata({ examples: ['44e7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    content_length: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Value of the Content-Length request header, when present.'),
    ),
    ip: v.pipe(v.string(), v.metadata({ examples: ['189.172.73.1'] })),
    ip_city: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Mexico City'] })),
    ip_lat: v.pipe(v.nullable(v.number()), v.metadata({ examples: [19.4326] })),
    ip_lon: v.pipe(v.nullable(v.number()), v.metadata({ examples: [-99.1332] })),
    ip_region: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['MX'] })),
    log_id: v.pipe(
      v.string(),
      v.description(
        'Opaque identifier for the API Request Log entry. A 24-character\nlowercase hexadecimal string starting with `a`.\n',
      ),
      v.metadata({ examples: ['a00060db0c2c8eb400000000'] }),
    ),
    mcp: v.pipe(
      v.nullable(v.any()),
      v.description(
        'MCP execution metadata, null for REST requests. tool_name is the\nrequested tool, not proof of execution. outcome is received, rejected,\nignored, protocol_response, dispatched, succeeded, or failed. A\ndispatched outcome without completion has an unknown result. method\nand path identify the dispatched REST operation; rest_status is its\nstatus and http_status is the outer response status. No arguments or\nresponse bodies are logged. A succeeded result means the REST handler\nreturned 2xx, not necessarily that it changed data.\n',
      ),
    ),
    method: v.pipe(
      v.string(),
      v.description('HTTP request method.'),
      v.metadata({ examples: ['GET'] }),
    ),
    path: v.pipe(
      v.string(),
      v.description('HTTP request path.'),
      v.metadata({ examples: ['/clients'] }),
    ),
    request_id: v.pipe(
      v.string(),
      v.description('Request ID assigned by the server, for correlating with server logs.'),
      v.metadata({ examples: ['GBKkV1jUWuW2sJoAACkB'] }),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('RFC 3339 timestamp identifying when the request was received.'),
      v.metadata({ examples: ['2026-05-26T12:34:56.789Z'] }),
    ),
    type: v.pipe(v.literal('api_request'), v.metadata({ examples: ['api_request'] })),
    user_agent: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['curl/8.7.1'] })),
  }),
  v.description('A single API Request Log entry, recording one authenticated REST API\nrequest.\n'),
)

export type APIRequestLog = v.InferOutput<typeof APIRequestLogSchema>

export const LogSchema = v.pipe(
  v.union([ChangeLogSchema, SessionLogSchema, FlowLogSchema, APIRequestLogSchema]),
  v.description(
    'A single Log entry. The `type` field identifies the log stream the\nentry belongs to, which is also encoded in the first character of its\n`log_id` (`c` change, `5` session, `f` flow, `a` api_request).\n',
  ),
)

export type Log = v.InferOutput<typeof LogSchema>

export const DeletedClientTokenResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Client Token ID'),
          v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
        ),
      }),
    }),
  ),
  v.description('Response schema for a deleted Client Token'),
)

export type DeletedClientTokenResponse = v.InferOutput<typeof DeletedClientTokenResponseSchema>

export const EnumStringScalarProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('enum_string field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['is', 'is_not', 'contains', 'does_not_contain', 'starts_with', 'ends_with']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.pipe(v.string(), v.maxCodePoints(1024)),
})

export type EnumStringScalarProviderComparison = v.InferOutput<
  typeof EnumStringScalarProviderComparisonSchema
>

export const FlowLogIngestRecordSchema = v.pipe(
  v.union([
    v.pipe(
      v.custom<unknown>(
        (input) =>
          !v.safeParse(v.union([v.any(), v.any(), v.any(), v.any(), v.any(), v.any()]), input)
            .success,
      ),
      v.description(
        'An open report may include paths known so far, but omits its end time and counters.',
      ),
    ),
    v.pipe(
      v.any(),
      v.description('A close report includes outer paths, its end time, and all counters.'),
    ),
  ]),
  v.description(
    "One flow-log record reported by connlib. Attribution is supplied by the\nrequest's ingest token rather than by each record.\n",
  ),
)

export type FlowLogIngestRecord = v.InferOutput<typeof FlowLogIngestRecordSchema>

export const SiteSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Site ID'),
      v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    name: v.pipe(v.string(), v.description('Site Name'), v.metadata({ examples: ['vpc-us-east'] })),
  }),
  v.description('Site'),
)

export type Site = v.InferOutput<typeof SiteSchema>

export const SiteResponseSchema = v.pipe(
  v.partial(v.object({ data: SiteSchema })),
  v.description('Response schema for single Site'),
)

export type SiteResponse = v.InferOutput<typeof SiteResponseSchema>

export const ClientTokenListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(ClientTokenSchema),
        v.description('Client Token metadata'),
        v.metadata({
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
      metadata: PaginationMetadataSchema,
    }),
  ),
  v.description('Response schema for multiple Client Tokens'),
)

export type ClientTokenListResponse = v.InferOutput<typeof ClientTokenListResponseSchema>

export const IntunePostureProviderUpdateRequestSchema = v.pipe(
  v.object({
    intune_posture_provider: v.partial(
      v.strictObject({
        is_disabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          ),
          v.metadata({ examples: [false] }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description("Name shown to admins, unique across the account's posture providers"),
          v.metadata({ examples: ['Microsoft Intune'] }),
        ),
      }),
    ),
  }),
  v.description(
    'PUT/PATCH body for updating an Intune posture provider. All fields are optional; omitted fields keep their current value.',
  ),
)

export type IntunePostureProviderUpdateRequest = v.InferOutput<
  typeof IntunePostureProviderUpdateRequestSchema
>

export const IruPostureProviderListResponseSchema = v.partial(
  v.object({ data: v.array(IruPostureProviderSchema), metadata: PaginationMetadataSchema }),
)

export type IruPostureProviderListResponse = v.InferOutput<
  typeof IruPostureProviderListResponseSchema
>

export const EnumStringListProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('enum_string field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['is_in', 'is_not_in']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.pipe(
    v.array(v.pipe(v.string(), v.maxCodePoints(1024))),
    v.minLength(1),
    v.maxLength(100),
  ),
})

export type EnumStringListProviderComparison = v.InferOutput<
  typeof EnumStringListProviderComparisonSchema
>

export const IruPostureProviderUpdateRequestSchema = v.pipe(
  v.object({
    iru_posture_provider: v.partial(
      v.strictObject({
        is_disabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          ),
          v.metadata({ examples: [false] }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description("Name shown to admins, unique across the account's posture providers"),
          v.metadata({ examples: ['Iru'] }),
        ),
      }),
    ),
  }),
  v.description(
    'PUT/PATCH body for updating an Iru posture provider. All fields are optional; omitted fields keep their current value.',
  ),
)

export type IruPostureProviderUpdateRequest = v.InferOutput<
  typeof IruPostureProviderUpdateRequestSchema
>

export const PolicySchema = v.pipe(
  v.object({
    conditions: v.pipe(
      v.array(PolicyConditionSchema),
      v.description('Conditions that must be satisfied for the Policy to grant access'),
      v.metadata({
        examples: [
          [{ operator: 'is_in', property: 'remote_ip_location_region', values: ['US', 'CA'] }],
        ],
      }),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('Policy Description'),
      v.metadata({ examples: ['Policy to allow something'] }),
    ),
    device_trust: v.pipe(
      v.picklist(['none', 'organization']),
      v.description('The certificate the Client must present on its current connection'),
      v.metadata({ examples: ['none'] }),
    ),
    flow_log_uploads_enabled: v.pipe(
      v.boolean(),
      v.description('Whether flow logs are reported for connections authorized by this Policy'),
      v.metadata({ examples: [true] }),
    ),
    group_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'Group ID. Null if the Group was deleted during directory sync; it is relinked automatically if the Group reappears on a subsequent sync.',
      ),
      v.metadata({ examples: ['88eae9ce-9179-48c6-8430-770e38dd4775'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Policy ID'),
      v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    is_disabled: v.pipe(
      v.boolean(),
      v.description(
        'Whether the Policy is disabled. A disabled Policy grants no access but is otherwise retained.',
      ),
      v.metadata({ examples: [false] }),
    ),
    postures: v.pipe(
      v.nullable(v.union([PolicyPostureNodeSchema, v.nullable(v.null())])),
      v.description(
        'The stored device posture expression, or null when none is required. The connecting device must satisfy this expression and every entry in conditions. Returned on create, update, show, and list, including after an account downgrade.',
      ),
      v.metadata({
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
    ),
    require_attestation: v.pipe(
      v.boolean(),
      v.description('Deprecated: use `device_trust`. True when `device_trust` is `organization`.'),
      v.metadata({ examples: [false], deprecated: true }),
    ),
    resource_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Resource ID'),
      v.metadata({ examples: ['a9f60587-793c-46ae-8525-597f43ab2fb1'] }),
    ),
  }),
  v.description('Policy'),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const PolicyResponseSchema = v.pipe(
  v.partial(v.object({ data: PolicySchema })),
  v.description('Response schema for single Policy'),
)

export type PolicyResponse = v.InferOutput<typeof PolicyResponseSchema>

export const DeletedClientTokensResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.object({
        deleted_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of tokens that were deleted'),
          v.metadata({ examples: [3] }),
        ),
      }),
    }),
  ),
  v.description('Response schema for deleted Client Tokens'),
)

export type DeletedClientTokensResponse = v.InferOutput<typeof DeletedClientTokensResponseSchema>

export const GroupListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(GroupSchema), v.description('Group details')),
      metadata: PaginationMetadataSchema,
    }),
  ),
  v.description('Response schema for multiple Groups'),
)

export type GroupListResponse = v.InferOutput<typeof GroupListResponseSchema>

export const IntunePostureProviderResponseSchema = v.partial(
  v.object({ data: IntunePostureProviderSchema }),
)

export type IntunePostureProviderResponse = v.InferOutput<
  typeof IntunePostureProviderResponseSchema
>

export const OktaAuthProviderListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(OktaAuthProviderSchema), v.description('Okta Auth Provider details')),
      metadata: PaginationMetadataSchema,
    }),
  ),
  v.description('Response schema for multiple Okta Auth Providers'),
)

export type OktaAuthProviderListResponse = v.InferOutput<typeof OktaAuthProviderListResponseSchema>

export const DeletedGatewayTokenResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Gateway Token ID'),
          v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
        ),
      }),
    }),
  ),
  v.description('Response schema for a deleted Gateway Token'),
)

export type DeletedGatewayTokenResponse = v.InferOutput<typeof DeletedGatewayTokenResponseSchema>

export const VersionNoValueDeviceComparisonSchema = v.strictObject({
  field: v.pipe(
    v.literal('firezone.last_seen_version'),
    v.description('version field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['exists', 'does_not_exist']),
  value: v.optional(
    v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
  ),
})

export type VersionNoValueDeviceComparison = v.InferOutput<
  typeof VersionNoValueDeviceComparisonSchema
>

export const EntraAuthProviderListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(EntraAuthProviderSchema), v.description('Entra Auth Provider details')),
      metadata: PaginationMetadataSchema,
    }),
  ),
  v.description('Response schema for multiple Entra Auth Providers'),
)

export type EntraAuthProviderListResponse = v.InferOutput<
  typeof EntraAuthProviderListResponseSchema
>

export const MembershipSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.nullable(v.string()),
      v.description('Actor Email'),
      v.metadata({ examples: ['john.doe@example.com'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Actor ID'),
      v.metadata({ examples: ['7cb89288-1fb3-433e-a522-2d087e45988d'] }),
    ),
    name: v.pipe(v.string(), v.description('Actor Name'), v.metadata({ examples: ['John Doe'] })),
    type: v.pipe(
      v.picklist(['account_admin_user', 'account_user', 'api_client', 'service_account']),
      v.description('Actor Type'),
      v.metadata({ examples: ['account_user'] }),
    ),
  }),
  v.description('Membership'),
)

export type Membership = v.InferOutput<typeof MembershipSchema>

export const OIDCAuthProviderSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Account ID'),
      v.metadata({ examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'] }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('Client ID'),
      v.metadata({ examples: ['my-client-id'] }),
    ),
    client_session_lifetime_secs: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Client session lifetime in seconds. Null when the account default applies.'),
      v.metadata({ examples: [604800] }),
    ),
    context: v.pipe(
      v.picklist(['clients_and_portal', 'clients_only', 'portal_only']),
      v.description('Context'),
      v.metadata({ examples: ['clients_and_portal'] }),
    ),
    discovery_document_uri: v.pipe(
      v.string(),
      v.description('Discovery document URI'),
      v.metadata({ examples: ['https://idp.example.com/.well-known/openid-configuration'] }),
    ),
    email_verification_method: v.pipe(
      v.picklist(['none', 'claim', 'proof']),
      v.description('How sign-in verifies the email claim'),
      v.metadata({ examples: ['claim'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Provider ID'),
      v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
      v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
    ),
    is_default: v.pipe(
      v.boolean(),
      v.description('Whether provider is default'),
      v.metadata({ examples: [false] }),
    ),
    is_disabled: v.pipe(
      v.boolean(),
      v.description('Whether provider is disabled'),
      v.metadata({ examples: [false] }),
    ),
    issuer: v.pipe(
      v.string(),
      v.description('Issuer'),
      v.metadata({ examples: ['https://idp.example.com'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Provider name'),
      v.metadata({ examples: ['OIDC Provider'] }),
    ),
    portal_session_lifetime_secs: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Portal session lifetime in seconds. Null when the account default applies.'),
      v.metadata({ examples: [28800] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Update timestamp'),
      v.metadata({ examples: ['2025-01-15T10:30:00Z'] }),
    ),
  }),
  v.description('OIDC Auth Provider'),
)

export type OIDCAuthProvider = v.InferOutput<typeof OIDCAuthProviderSchema>

export const DefenderDeviceSchema = v.pipe(
  v.object({
    last_seen_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    machine_tags: v.nullable(v.array(v.string())),
    managed_by: v.nullable(v.string()),
    vm_resource_id: v.nullable(v.string()),
    updated_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    os_platform: v.nullable(v.string()),
    synced_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    last_ip_address: v.nullable(v.string()),
    device_value: v.nullable(v.string()),
    inserted_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    os_architecture: v.nullable(v.string()),
    rbac_group_name: v.nullable(v.string()),
    exposure_level: v.nullable(v.string()),
    defender_id: v.string(),
    entra_joined: v.nullable(v.boolean()),
    exclusion_reason: v.nullable(v.string()),
    vm_id: v.nullable(v.string()),
    vm_cloud_provider: v.nullable(v.string()),
    os_processor: v.nullable(v.string()),
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    entra_device_id: v.nullable(v.string()),
    os_build: v.nullable(v.pipe(v.number(), v.integer())),
    managed_by_status: v.nullable(v.string()),
    is_excluded: v.nullable(v.boolean()),
    vm_subscription_id: v.nullable(v.string()),
    last_external_ip_address: v.nullable(v.string()),
    health_status: v.nullable(v.string()),
    risk_score: v.nullable(v.string()),
    is_potential_duplication: v.nullable(v.boolean()),
    agent_version: v.nullable(v.string()),
    rbac_group_id: v.nullable(v.pipe(v.number(), v.integer())),
    version: v.nullable(v.string()),
    ip_addresses: v.nullable(v.array(v.object({}))),
    onboarding_status: v.nullable(v.string()),
    computer_dns_name: v.nullable(v.string()),
    first_seen_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    posture_provider_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.description('Device synced from Microsoft Defender for Endpoint'),
)

export type DefenderDevice = v.InferOutput<typeof DefenderDeviceSchema>

export const DefenderDeviceListResponseSchema = v.partial(
  v.object({ data: v.array(DefenderDeviceSchema), metadata: PaginationMetadataSchema }),
)

export type DefenderDeviceListResponse = v.InferOutput<typeof DefenderDeviceListResponseSchema>

export const ExternalIdentityListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(ExternalIdentitySchema), v.description('External Identity details')),
      metadata: PaginationMetadataSchema,
    }),
  ),
  v.description('Response schema for multiple External Identities'),
)

export type ExternalIdentityListResponse = v.InferOutput<typeof ExternalIdentityListResponseSchema>

export const ClientSchema = v.pipe(
  v.object({
    actor_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'ID of the Actor who connected from this Client most recently. `00000000-0000-0000-0000-000000000000` when none of its Actors remain.',
      ),
      v.metadata({ examples: ['6ecc106b-75c1-48a5-846c-14782180c1ff'] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Client creation timestamp'),
      v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
    ),
    device_serial: v.pipe(
      v.nullable(v.string()),
      v.description('Device manufacturer serial number (unavailable for mobile devices)'),
      v.metadata({ examples: ['GCCFX0DBQ6L5'] }),
    ),
    device_uuid: v.pipe(
      v.nullable(v.string()),
      v.description('Device manufacturer UUID (unavailable for mobile devices)'),
      v.metadata({ examples: ['7A461FF9-0BE2-64A9-A418-539D9A21827B'] }),
    ),
    firebase_installation_id: v.pipe(
      v.nullable(v.string()),
      v.description('Firebase installation ID (Android only)'),
    ),
    firezone_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        "Identifier the Client reports for itself. Null for a Client whose identity comes from an MDM-issued certificate, since a self-reported value could otherwise be used to claim another Client's record.",
      ),
      v.metadata({
        examples: ['b5bb9d8014a0f9b1d61e21e796d78dccdf1352f23cd32812f4850b878ae4944c'],
      }),
    ),
    hostname: v.pipe(
      v.nullable(v.string()),
      v.description('Client hostname'),
      v.metadata({ examples: ['johns-macbook.example.com'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Client ID'),
      v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    identifier_for_vendor: v.pipe(
      v.nullable(v.string()),
      v.description('App installation ID (iOS only)'),
    ),
    ipv4: v.pipe(
      v.string(),
      v.description('Tunnel IPv4 Address of Client'),
      v.metadata({ examples: ['100.64.0.1'] }),
    ),
    ipv6: v.pipe(
      v.string(),
      v.description('Tunnel IPv6 Address of Client'),
      v.metadata({ examples: ['fd00:2021:1111::1'] }),
    ),
    last_attested_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'When the device last proved possession of an MDM-provisioned client certificate',
      ),
      v.metadata({ examples: ['2025-01-01T00:00:00Z'], readOnly: true }),
    ),
    last_attested_cert_fingerprint: v.pipe(
      v.nullable(v.string()),
      v.description('SHA-256 fingerprint of the client certificate used for device verification'),
      v.metadata({
        examples: ['9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08'],
        readOnly: true,
      }),
    ),
    last_attested_cert_serial: v.pipe(
      v.nullable(v.string()),
      v.description('Serial number of the client certificate used for device verification'),
      v.metadata({ examples: ['4A:2F:00:8C:11:03:9E:5B'], readOnly: true }),
    ),
    last_attested_device_serial: v.pipe(
      v.nullable(v.string()),
      v.description('Device serial number attested by an MDM-provisioned client certificate'),
      v.metadata({ examples: ['GCCFX0DBQ6L5'], readOnly: true }),
    ),
    last_attested_device_uuid: v.pipe(
      v.nullable(v.string()),
      v.description('Device UUID attested by an MDM-provisioned client certificate'),
      v.metadata({ examples: ['7A461FF9-0BE2-64A9-A418-539D9A21827B'], readOnly: true }),
    ),
    last_attested_mdm_device_id: v.pipe(
      v.nullable(v.string()),
      v.description('MDM device ID attested by an MDM-provisioned client certificate'),
      v.metadata({ examples: ['5f2e7b7a-9d54-4bd2-9d4f-8f6c2a01f9d3'], readOnly: true }),
    ),
    last_seen_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'When the latest connection started. It is not updated while the Client stays connected, so check `online` too. Every Client has connected at least once, when it was created. Null when the Client has not connected since this field started to be recorded in February 2026.',
      ),
      v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
    ),
    last_seen_remote_ip: v.pipe(
      v.nullable(v.string()),
      v.description('Remote IP from the latest session'),
      v.metadata({ examples: ['203.0.113.10'] }),
    ),
    last_seen_remote_ip_location_city: v.pipe(
      v.nullable(v.string()),
      v.description('Remote IP city from the latest session'),
      v.metadata({ examples: ['New York'] }),
    ),
    last_seen_remote_ip_location_lat: v.pipe(
      v.nullable(v.number()),
      v.description('Remote IP latitude from the latest session'),
      v.metadata({ examples: [40.7128] }),
    ),
    last_seen_remote_ip_location_lon: v.pipe(
      v.nullable(v.number()),
      v.description('Remote IP longitude from the latest session'),
      v.metadata({ examples: [-74.006] }),
    ),
    last_seen_remote_ip_location_region: v.pipe(
      v.nullable(v.string()),
      v.description('Remote IP region from the latest session'),
      v.metadata({ examples: ['US'] }),
    ),
    last_seen_user_agent: v.pipe(
      v.nullable(v.string()),
      v.description('User agent from the latest session'),
      v.metadata({ examples: ['macOS/14.0 apple-client/1.5.0'] }),
    ),
    last_seen_version: v.pipe(
      v.nullable(v.string()),
      v.description('Client version from the latest session'),
      v.metadata({ examples: ['1.5.0'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Client Name'),
      v.metadata({ examples: ["John's Macbook Air"] }),
    ),
    online: v.pipe(
      v.boolean(),
      v.description('Online status of Client'),
      v.metadata({ examples: [true] }),
    ),
    public_key: v.pipe(
      v.nullable(v.string()),
      v.description('WireGuard public key from the latest session'),
      v.metadata({ examples: ['WdKAyoA45xJllRUYnFhI5+Y4EjSTs50MzYYHfrIhVAc='] }),
    ),
    slug: v.pipe(
      v.nullable(v.string()),
      v.description(
        'DNS label the Client is reached at under `firezone.network`, unique within the Account. Null until the Client connects once.',
      ),
      v.metadata({ examples: ['johns-macbook-air'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Client update timestamp'),
      v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
    ),
    verified_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Client verification timestamp'),
      v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
    ),
  }),
  v.description('Client'),
)

export type Client = v.InferOutput<typeof ClientSchema>

export const ClientsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(ClientSchema), v.description('Clients details')),
      metadata: PaginationMetadataSchema,
    }),
  ),
  v.description('Response schema for multiple Clients'),
)

export type ClientsResponse = v.InferOutput<typeof ClientsResponseSchema>

export const GoogleDirectoryListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(GoogleDirectorySchema), v.description('Google Directory details')),
      metadata: PaginationMetadataSchema,
    }),
  ),
  v.description('Response schema for multiple Google Directories'),
)

export type GoogleDirectoryListResponse = v.InferOutput<typeof GoogleDirectoryListResponseSchema>

export const GatewaysResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(GatewaySchema), v.description('Gateways details')),
      metadata: PaginationMetadataSchema,
    }),
  ),
  v.description('Response schema for multiple Gateways'),
)

export type GatewaysResponse = v.InferOutput<typeof GatewaysResponseSchema>

export const PolicyCreateRequestSchema = v.pipe(
  v.object({ policy: PolicyCreateParamsSchema }),
  v.description('POST body for creating a Policy'),
)

export type PolicyCreateRequest = v.InferOutput<typeof PolicyCreateRequestSchema>

export const ResourceSchema = v.pipe(
  v.object({
    address: v.pipe(
      v.nullable(v.string()),
      v.description('Resource address. Null for `device_pool` Resources.'),
      v.metadata({ examples: ['10.0.0.10'] }),
    ),
    address_description: v.pipe(
      v.nullable(v.string()),
      v.description('Resource address description'),
      v.metadata({ examples: ['Production Database'] }),
    ),
    device_membership_criteria: v.optional(DeviceMembershipCriteriaSchema),
    filters: v.pipe(
      v.array(ResourceFilterSchema),
      v.description('Traffic filters restricting the protocols and ports the Resource exposes'),
      v.metadata({ examples: [[{ ports: ['5432'], protocol: 'tcp' }]] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Resource ID'),
      v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    ip_stack: v.optional(
      v.pipe(
        v.picklist(['ipv4_only', 'ipv6_only', 'dual']),
        v.description('IP stack type. Only supported for DNS resources.'),
      ),
    ),
    name: v.pipe(v.string(), v.description('Resource name'), v.metadata({ examples: ['Prod DB'] })),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Site to connect the Resource to. Required for all types except device pools.',
        ),
        v.metadata({ examples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'] }),
      ),
    ),
    type: v.pipe(
      v.picklist(['cidr', 'ip', 'dns', 'internet', 'device_pool']),
      v.description(
        'Resource type. A `device_pool` has no `address` and no `site_id`; who it holds is `device_membership_criteria`.',
      ),
      v.metadata({ examples: ['ip'] }),
    ),
  }),
  v.description('Resource'),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const ResourceResponseSchema = v.pipe(
  v.partial(v.object({ data: ResourceSchema })),
  v.description('Response schema for single Resource'),
)

export type ResourceResponse = v.InferOutput<typeof ResourceResponseSchema>

export const VersionNoValueProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('version field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['exists', 'does_not_exist']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.optional(
    v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
  ),
})

export type VersionNoValueProviderComparison = v.InferOutput<
  typeof VersionNoValueProviderComparisonSchema
>

export const ExternalIdentityResponseSchema = v.pipe(
  v.partial(v.object({ data: ExternalIdentitySchema })),
  v.description('Response schema for single External Identity'),
)

export type ExternalIdentityResponse = v.InferOutput<typeof ExternalIdentityResponseSchema>

export const SantaDeviceResponseSchema = v.partial(v.object({ data: SantaDeviceSchema }))

export type SantaDeviceResponse = v.InferOutput<typeof SantaDeviceResponseSchema>

export const SentinelOnePostureProviderUpdateRequestSchema = v.pipe(
  v.object({
    sentinelone_posture_provider: v.partial(
      v.strictObject({
        is_disabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          ),
          v.metadata({ examples: [false] }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description("Name shown to admins, unique across the account's posture providers"),
          v.metadata({ examples: ['SentinelOne'] }),
        ),
      }),
    ),
  }),
  v.description(
    'PUT/PATCH body for updating a SentinelOne posture provider. All fields are optional; omitted fields keep their current value.',
  ),
)

export type SentinelOnePostureProviderUpdateRequest = v.InferOutput<
  typeof SentinelOnePostureProviderUpdateRequestSchema
>

export const OktaDirectoryListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(OktaDirectorySchema), v.description('Okta Directory details')),
      metadata: PaginationMetadataSchema,
    }),
  ),
  v.description('Response schema for multiple Okta Directories'),
)

export type OktaDirectoryListResponse = v.InferOutput<typeof OktaDirectoryListResponseSchema>

export const SophosDeviceSchema = v.pipe(
  v.object({
    mac_addresses: v.nullable(v.array(v.string())),
    os_name: v.nullable(v.string()),
    last_seen_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    tamper_protection_supported: v.nullable(v.boolean()),
    last_agent_update_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    os_minor_version: v.nullable(v.pipe(v.number(), v.integer())),
    associated_person_via_login: v.nullable(v.string()),
    updated_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    os_platform: v.nullable(v.string()),
    synced_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    inserted_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ipv6_addresses: v.nullable(v.array(v.string())),
    sophos_tenant_id: v.nullable(v.string()),
    group_id: v.nullable(v.string()),
    group_name: v.nullable(v.string()),
    tags: v.nullable(v.array(v.object({}))),
    serial_number: v.nullable(v.string()),
    isolation_admin_isolated: v.nullable(v.boolean()),
    group_hierarchy: v.nullable(v.array(v.object({}))),
    health_threats_status: v.nullable(v.string()),
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    encryption_volumes: v.nullable(v.array(v.object({}))),
    type: v.nullable(v.string()),
    cloud_instance_id: v.nullable(v.string()),
    associated_person_id: v.nullable(v.string()),
    last_os_update_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    encryption_overall_status: v.nullable(v.string()),
    associated_person_name: v.nullable(v.string()),
    health_overall: v.nullable(v.string()),
    assigned_products: v.nullable(v.array(v.object({}))),
    cloud_provider: v.nullable(v.string()),
    packages: v.nullable(v.any()),
    os_build: v.nullable(v.pipe(v.number(), v.integer())),
    os_is_server: v.nullable(v.boolean()),
    health_services_status: v.nullable(v.string()),
    isolation_status: v.nullable(v.string()),
    device_software: v.nullable(v.any()),
    cloned: v.nullable(v.boolean()),
    lockdown_status: v.nullable(v.string()),
    ipv4_addresses: v.nullable(v.array(v.string())),
    health_service_details: v.nullable(v.array(v.object({}))),
    tamper_protection_enabled: v.nullable(v.boolean()),
    online: v.nullable(v.boolean()),
    sophos_id: v.string(),
    isolation_self_isolated: v.nullable(v.boolean()),
    os_major_version: v.nullable(v.pipe(v.number(), v.integer())),
    posture_provider_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    hostname: v.nullable(v.string()),
  }),
  v.description('Endpoint synced from Sophos Central'),
)

export type SophosDevice = v.InferOutput<typeof SophosDeviceSchema>

export const DefenderPostureProviderResponseSchema = v.partial(
  v.object({ data: DefenderPostureProviderSchema }),
)

export type DefenderPostureProviderResponse = v.InferOutput<
  typeof DefenderPostureProviderResponseSchema
>

export const SentinelOnePostureProviderSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    disabled_reason: v.nullable(v.string()),
    error_message: v.nullable(v.string()),
    errored_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    inserted_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    is_disabled: v.boolean(),
    is_verified: v.boolean(),
    management_url: v.pipe(v.string(), v.url()),
    name: v.string(),
    synced_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    type: v.literal('sentinelone'),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description('SentinelOne posture provider'),
)

export type SentinelOnePostureProvider = v.InferOutput<typeof SentinelOnePostureProviderSchema>

export const SentinelOnePostureProviderResponseSchema = v.partial(
  v.object({ data: SentinelOnePostureProviderSchema }),
)

export type SentinelOnePostureProviderResponse = v.InferOutput<
  typeof SentinelOnePostureProviderResponseSchema
>

export const OktaAuthProviderResponseSchema = v.pipe(
  v.partial(v.object({ data: OktaAuthProviderSchema })),
  v.description('Response schema for single Okta Auth Provider'),
)

export type OktaAuthProviderResponse = v.InferOutput<typeof OktaAuthProviderResponseSchema>

export const SophosPostureProviderResponseSchema = v.partial(
  v.object({ data: SophosPostureProviderSchema }),
)

export type SophosPostureProviderResponse = v.InferOutput<
  typeof SophosPostureProviderResponseSchema
>

export const StringArrayNoValueProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('string_array field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['is_empty', 'is_not_empty', 'exists', 'does_not_exist']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.optional(
    v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
  ),
})

export type StringArrayNoValueProviderComparison = v.InferOutput<
  typeof StringArrayNoValueProviderComparisonSchema
>

export const IruPostureProviderResponseSchema = v.partial(
  v.object({ data: IruPostureProviderSchema }),
)

export type IruPostureProviderResponse = v.InferOutput<typeof IruPostureProviderResponseSchema>

export const GatewayProvisionResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.intersect([
        GatewaySchema,
        v.partial(
          v.object({
            token: v.pipe(
              v.string(),
              v.description('One-time Gateway token secret. Omitted when `issue_token` is false.'),
            ),
          }),
        ),
      ]),
    }),
  ),
  v.description(
    'Response schema for a newly provisioned Gateway. Includes the one-time token secret - it is not shown again - unless the request set `issue_token` to false.\n',
  ),
)

export type GatewayProvisionResponse = v.InferOutput<typeof GatewayProvisionResponseSchema>

export const StringScalarProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('string field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['is', 'is_not', 'contains', 'does_not_contain', 'starts_with', 'ends_with']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.pipe(v.string(), v.maxCodePoints(1024)),
})

export type StringScalarProviderComparison = v.InferOutput<
  typeof StringScalarProviderComparisonSchema
>

export const X509AuthProviderSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Account ID'),
      v.metadata({ examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'] }),
    ),
    context: v.pipe(
      v.literal('clients_only'),
      v.description('Context'),
      v.metadata({ examples: ['clients_only'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Provider ID'),
      v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
      v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
    ),
    is_disabled: v.pipe(
      v.boolean(),
      v.description('Whether provider is disabled'),
      v.metadata({ examples: [true] }),
    ),
    name: v.pipe(v.string(), v.description('Provider name'), v.metadata({ examples: ['X.509'] })),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Update timestamp'),
      v.metadata({ examples: ['2025-01-15T10:30:00Z'] }),
    ),
  }),
  v.description('X.509 Auth Provider'),
)

export type X509AuthProvider = v.InferOutput<typeof X509AuthProviderSchema>

export const ActorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(ActorSchema), v.description('Actors details')),
      metadata: PaginationMetadataSchema,
    }),
  ),
  v.description('Response schema for multiple Actors'),
)

export type ActorsResponse = v.InferOutput<typeof ActorsResponseSchema>

export const GoogleAuthProviderResponseSchema = v.pipe(
  v.partial(v.object({ data: GoogleAuthProviderSchema })),
  v.description('Response schema for single Google Auth Provider'),
)

export type GoogleAuthProviderResponse = v.InferOutput<typeof GoogleAuthProviderResponseSchema>

export const ActorUpdateRequestSchema = v.pipe(
  v.object({
    actor: v.object({
      allow_email_otp_sign_in: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Allow Email OTP Sign In'),
        v.metadata({ examples: [false] }),
      ),
      email: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Actor Email. Optional for service accounts.'),
          v.metadata({ examples: ['joe.user@example.com'] }),
        ),
      ),
      is_disabled: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          "Whether the Actor is disabled. Setting this to `true` immediately revokes the Actor's active Client tokens and portal sessions. An Actor cannot disable itself.",
        ),
        v.metadata({ examples: [false] }),
      ),
      name: v.optional(
        v.pipe(v.string(), v.description('Actor Name'), v.metadata({ examples: ['Joe User'] })),
      ),
      type: v.optional(
        v.pipe(
          v.picklist(['account_user', 'service_account']),
          v.description('Actor Type. Users can only be promoted to admin in the portal.'),
          v.metadata({ examples: ['account_user'] }),
        ),
      ),
    }),
  }),
  v.description(
    'PATCH/PUT body for updating an Actor. All fields are optional; omitted fields keep their current value.',
  ),
)

export type ActorUpdateRequest = v.InferOutput<typeof ActorUpdateRequestSchema>

export const FloatScalarProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.literal('iru.device_capacity_gb'),
    v.description('float field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['eq', 'ne', 'gt', 'gte', 'lt', 'lte']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.number(),
})

export type FloatScalarProviderComparison = v.InferOutput<
  typeof FloatScalarProviderComparisonSchema
>

export const StringScalarDeviceComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('string field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['is', 'is_not', 'contains', 'does_not_contain', 'starts_with', 'ends_with']),
  value: v.pipe(v.string(), v.maxCodePoints(1024)),
})

export type StringScalarDeviceComparison = v.InferOutput<typeof StringScalarDeviceComparisonSchema>

export const MembershipResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.partial(
          v.object({
            actor_ids: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Actor ID'),
                ),
              ),
              v.description('Actor IDs'),
              v.metadata({
                examples: [
                  ['4ddfa557-7dfc-484f-894c-2024ec3fe9f7', '89d22f71-939d-442d-b148-897b730adfb4'],
                ],
              }),
            ),
          }),
        ),
        v.description('Memberships'),
      ),
    }),
  ),
  v.description('Response schema for Membership Updates'),
)

export type MembershipResponse = v.InferOutput<typeof MembershipResponseSchema>

export const IpNoValueProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
      'defender.last_external_ip_address',
      'defender.last_ip_address',
      'santa.last_preflight_ip',
      'sentinelone.external_ip',
      'sentinelone.last_ip_to_management',
    ]),
    v.description('ip field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['exists', 'does_not_exist']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.optional(
    v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
  ),
})

export type IpNoValueProviderComparison = v.InferOutput<typeof IpNoValueProviderComparisonSchema>

export const DatetimeNoValueProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('datetime field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['exists', 'does_not_exist']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.optional(
    v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
  ),
})

export type DatetimeNoValueProviderComparison = v.InferOutput<
  typeof DatetimeNoValueProviderComparisonSchema
>

export const MembershipListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(MembershipSchema), v.description('Membership details')),
      metadata: PaginationMetadataSchema,
    }),
  ),
  v.description('Response schema for Memberships'),
)

export type MembershipListResponse = v.InferOutput<typeof MembershipListResponseSchema>

export const DeletedGatewayTokensResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.object({
        deleted_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of tokens that were deleted'),
          v.metadata({ examples: [5] }),
        ),
      }),
    }),
  ),
  v.description('Response schema for deleted Gateway Tokens'),
)

export type DeletedGatewayTokensResponse = v.InferOutput<typeof DeletedGatewayTokensResponseSchema>

export const PolicyUpdateParamsSchema = v.pipe(
  v.object({
    conditions: v.optional(
      v.pipe(
        v.array(PolicyConditionSchema),
        v.description('Conditions that must be satisfied for the Policy to grant access'),
        v.metadata({
          examples: [[{ operator: 'is_in_cidr', property: 'remote_ip', values: ['10.0.0.0/8'] }]],
        }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Policy Description'),
        v.metadata({ examples: ['Updated description'] }),
      ),
    ),
    device_trust: v.optional(
      v.pipe(
        v.picklist(['none', 'organization']),
        v.description(
          "The certificate the Client must present on its current connection. `none` asks for none. `organization` asks for one that chains to one of the account's trust anchors, and returns 422 when the account has no trust anchors.",
        ),
      ),
    ),
    flow_log_uploads_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether flow logs are reported for connections authorized by this Policy. Always false for Internet Resource policies.',
        ),
      ),
    ),
    group_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Group ID'),
      ),
    ),
    is_disabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether the Policy is disabled. A disabled Policy grants no access but is otherwise retained.',
      ),
      v.metadata({ examples: [false] }),
    ),
    postures: v.optional(
      v.pipe(
        v.nullable(v.union([PolicyPostureNodeSchema, v.nullable(v.null())])),
        v.description(
          "Replaces the entire device posture expression; it is not merged. Omit to preserve existing postures, or set to null to remove them. A non-null expression requires the account's device_posture entitlement (Enterprise); otherwise returns HTTP 403. Clearing postures remains allowed after downgrade. Conditions and postures must both hold. Changing postures revokes this policy's active authorizations and interrupts affected connections until they are reauthorized. See PolicyPostureNode for fields, operators, platform behavior, and limits.",
        ),
        v.metadata({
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
      ),
    ),
    require_attestation: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Deprecated: use `device_trust`. `true` is `organization` and `false` is `none`. Ignored when `device_trust` is also given.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    resource_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Resource ID'),
      ),
    ),
  }),
  v.description(
    'Policy attributes accepted when updating a Policy. All fields are optional; omitted fields keep their current value.',
  ),
)

export type PolicyUpdateParams = v.InferOutput<typeof PolicyUpdateParamsSchema>

export const ClientTokenShowResponseSchema = v.pipe(
  v.partial(v.object({ data: ClientTokenSchema })),
  v.description('Response schema for Client Token metadata'),
)

export type ClientTokenShowResponse = v.InferOutput<typeof ClientTokenShowResponseSchema>

export const DatetimeScalarDeviceComparisonSchema = v.strictObject({
  field: v.pipe(
    v.literal('firezone.last_attested_at'),
    v.description('datetime field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['before', 'after']),
  value: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    v.maxCodePoints(1024),
  ),
})

export type DatetimeScalarDeviceComparison = v.InferOutput<
  typeof DatetimeScalarDeviceComparisonSchema
>

export const X509AuthProviderResponseSchema = v.pipe(
  v.partial(v.object({ data: X509AuthProviderSchema })),
  v.description('Response schema for a single X.509 Auth Provider'),
)

export type X509AuthProviderResponse = v.InferOutput<typeof X509AuthProviderResponseSchema>

export const DefenderPostureProviderListResponseSchema = v.partial(
  v.object({ data: v.array(DefenderPostureProviderSchema), metadata: PaginationMetadataSchema }),
)

export type DefenderPostureProviderListResponse = v.InferOutput<
  typeof DefenderPostureProviderListResponseSchema
>

export const DeviceMembershipListedDevicesSchema = v.pipe(
  v.strictObject({
    device: v.strictObject({
      field: v.literal('id'),
      op: v.literal('in'),
      value: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Client IDs'),
      ),
    }),
  }),
  v.description('Exactly the Clients named'),
  v.metadata({
    examples: [
      {
        device: {
          field: 'id',
          op: 'in',
          value: ['7cb89288-1fb3-433e-a522-2d087e45988d', 'cc9f561a-444d-4083-ab38-0abc6cf2314c'],
        },
      },
    ],
  }),
)

export type DeviceMembershipListedDevices = v.InferOutput<
  typeof DeviceMembershipListedDevicesSchema
>

export const LogsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(LogSchema),
        v.description('Log entries for the requested window.'),
        v.metadata({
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
      metadata: v.pipe(
        v.object({}),
        v.description('Pagination metadata'),
        v.metadata({ examples: [{ count: 1, limit: 50, next_page: null, prev_page: null }] }),
      ),
    }),
  ),
  v.description(
    'Response schema for a page of Log entries.\n\nEntries are returned most recent first. Each page contains at most 100\nentries (50 by default); use the `metadata.next_page` cursor to fetch\nthe following page.\n',
  ),
)

export type LogsResponse = v.InferOutput<typeof LogsResponseSchema>

export const EnumStringNoValueProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('enum_string field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['exists', 'does_not_exist']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.optional(
    v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
  ),
})

export type EnumStringNoValueProviderComparison = v.InferOutput<
  typeof EnumStringNoValueProviderComparisonSchema
>

export const SentinelOnePostureProviderListResponseSchema = v.partial(
  v.object({ data: v.array(SentinelOnePostureProviderSchema), metadata: PaginationMetadataSchema }),
)

export type SentinelOnePostureProviderListResponse = v.InferOutput<
  typeof SentinelOnePostureProviderListResponseSchema
>

export const PoolMemberResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.partial(
          v.object({
            device_ids: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Client ID'),
                ),
              ),
              v.description('Client IDs currently in the pool'),
              v.metadata({
                examples: [
                  ['4ddfa557-7dfc-484f-894c-2024ec3fe9f7', '89d22f71-939d-442d-b148-897b730adfb4'],
                ],
              }),
            ),
          }),
        ),
        v.description('Pool members'),
      ),
    }),
  ),
  v.description('Response schema for Pool Member updates'),
)

export type PoolMemberResponse = v.InferOutput<typeof PoolMemberResponseSchema>

export const SantaDeviceListResponseSchema = v.partial(
  v.object({ data: v.array(SantaDeviceSchema), metadata: PaginationMetadataSchema }),
)

export type SantaDeviceListResponse = v.InferOutput<typeof SantaDeviceListResponseSchema>

export const SophosDeviceResponseSchema = v.partial(v.object({ data: SophosDeviceSchema }))

export type SophosDeviceResponse = v.InferOutput<typeof SophosDeviceResponseSchema>

export const SophosPostureProviderListResponseSchema = v.partial(
  v.object({ data: v.array(SophosPostureProviderSchema), metadata: PaginationMetadataSchema }),
)

export type SophosPostureProviderListResponse = v.InferOutput<
  typeof SophosPostureProviderListResponseSchema
>

export const StringRegexDeviceComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('string field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['matches', 'does_not_match']),
  value: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(256)),
    v.description('Regular expression; at most 256 bytes'),
  ),
})

export type StringRegexDeviceComparison = v.InferOutput<typeof StringRegexDeviceComparisonSchema>

export const DefenderDeviceResponseSchema = v.partial(v.object({ data: DefenderDeviceSchema }))

export type DefenderDeviceResponse = v.InferOutput<typeof DefenderDeviceResponseSchema>

export const EmailOTPAuthProviderSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Account ID'),
      v.metadata({ examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'] }),
    ),
    client_session_lifetime_secs: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Client session lifetime in seconds. Null when the account default applies.'),
      v.metadata({ examples: [604800] }),
    ),
    context: v.pipe(
      v.picklist(['clients_and_portal', 'clients_only', 'portal_only']),
      v.description('Context'),
      v.metadata({ examples: ['clients_and_portal'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Provider ID'),
      v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
      v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
    ),
    is_disabled: v.pipe(
      v.boolean(),
      v.description('Whether provider is disabled'),
      v.metadata({ examples: [false] }),
    ),
    issuer: v.pipe(v.string(), v.description('Issuer'), v.metadata({ examples: ['firezone'] })),
    name: v.pipe(
      v.string(),
      v.description('Provider name'),
      v.metadata({ examples: ['Email OTP'] }),
    ),
    portal_session_lifetime_secs: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Portal session lifetime in seconds. Null when the account default applies.'),
      v.metadata({ examples: [28800] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Update timestamp'),
      v.metadata({ examples: ['2025-01-15T10:30:00Z'] }),
    ),
  }),
  v.description('Email OTP Auth Provider'),
)

export type EmailOTPAuthProvider = v.InferOutput<typeof EmailOTPAuthProviderSchema>

export const EmailOTPAuthProviderResponseSchema = v.pipe(
  v.partial(v.object({ data: EmailOTPAuthProviderSchema })),
  v.description('Response schema for single Email OTP Auth Provider'),
)

export type EmailOTPAuthProviderResponse = v.InferOutput<typeof EmailOTPAuthProviderResponseSchema>

export const EntraDirectoryListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(EntraDirectorySchema), v.description('Entra Directory details')),
      metadata: PaginationMetadataSchema,
    }),
  ),
  v.description('Response schema for multiple Entra Directories'),
)

export type EntraDirectoryListResponse = v.InferOutput<typeof EntraDirectoryListResponseSchema>

export const PolicyUpdateRequestSchema = v.pipe(
  v.object({ policy: PolicyUpdateParamsSchema }),
  v.description('PUT/PATCH body for updating a Policy'),
)

export type PolicyUpdateRequest = v.InferOutput<typeof PolicyUpdateRequestSchema>

type ValidationErrorsType = {
  [key: string]: string[] | ValidationErrorsType[] | ValidationErrorsType
}

export const ValidationErrorsSchema: v.GenericSchema<ValidationErrorsType> = v.pipe(
  v.record(
    v.string(),
    v.union([
      v.array(v.string()),
      v.array(v.lazy(() => ValidationErrorsSchema)),
      v.lazy(() => ValidationErrorsSchema),
    ]),
  ),
  v.description(
    'Map of field name to its errors: a list of messages, or the errors of a nested object or list of objects under the same shape.',
  ),
  v.metadata({ examples: [{ name: ["can't be blank"] }] }),
)

export type ValidationErrors = v.InferOutput<typeof ValidationErrorsSchema>

export const OIDCAuthProviderListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(OIDCAuthProviderSchema), v.description('OIDC Auth Provider details')),
      metadata: PaginationMetadataSchema,
    }),
  ),
  v.description('Response schema for multiple OIDC Auth Providers'),
)

export type OIDCAuthProviderListResponse = v.InferOutput<typeof OIDCAuthProviderListResponseSchema>

export const PoolMemberPutRequestSchema = v.pipe(
  v.object({
    pool_members: v.pipe(
      v.array(
        v.object({
          device_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Client ID'),
          ),
        }),
      ),
      v.metadata({
        examples: [
          [
            { device_id: '7cb89288-1fb3-433e-a522-2d087e45988d' },
            { device_id: 'cc9f561a-444d-4083-ab38-0abc6cf2314c' },
          ],
        ],
      }),
    ),
  }),
  v.description(
    "PUT body replacing the pool's entire membership. Any Client not named\nhere is removed from the pool.\n",
  ),
  v.metadata({ deprecated: true }),
)

export type PoolMemberPutRequest = v.InferOutput<typeof PoolMemberPutRequestSchema>

export const SiteIDSchema = v.pipe(
  v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  v.description(
    'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
  ),
  v.metadata({ examples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'] }),
)

export type SiteID = v.InferOutput<typeof SiteIDSchema>

export const StringNoValueDeviceComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('string field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['exists', 'does_not_exist']),
  value: v.optional(
    v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
  ),
})

export type StringNoValueDeviceComparison = v.InferOutput<
  typeof StringNoValueDeviceComparisonSchema
>

export const JsonNoValueProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('json field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['is_empty', 'is_not_empty', 'exists', 'does_not_exist']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.optional(
    v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
  ),
})

export type JsonNoValueProviderComparison = v.InferOutput<
  typeof JsonNoValueProviderComparisonSchema
>

export const ProblemDetailsSchema = v.pipe(
  v.object({
    detail: v.optional(
      v.pipe(
        v.string(),
        v.description('Human-readable explanation specific to this occurrence of the problem.'),
        v.metadata({ examples: ['The requested resource could not be found.'] }),
      ),
    ),
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP status code.'),
      v.metadata({ examples: [404] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('Short, human-readable summary of the problem type (the HTTP status phrase).'),
      v.metadata({ examples: ['Not Found'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('URI identifying the problem type. Always "about:blank" for now.'),
      v.metadata({ examples: ['about:blank'] }),
    ),
  }),
  v.description('RFC 9457 (Problem Details for HTTP APIs) error response.'),
)

export type ProblemDetails = v.InferOutput<typeof ProblemDetailsSchema>

export const DatetimeDurationDeviceComparisonSchema = v.strictObject({
  field: v.pipe(
    v.literal('firezone.last_attested_at'),
    v.description('datetime field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['within_last', 'not_within_last']),
  value: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(1024)),
    v.description('Positive ISO 8601 duration, such as PT24H or P30D'),
  ),
})

export type DatetimeDurationDeviceComparison = v.InferOutput<
  typeof DatetimeDurationDeviceComparisonSchema
>

export const SantaPostureProviderListResponseSchema = v.partial(
  v.object({ data: v.array(SantaPostureProviderSchema), metadata: PaginationMetadataSchema }),
)

export type SantaPostureProviderListResponse = v.InferOutput<
  typeof SantaPostureProviderListResponseSchema
>

export const ResourceUpdateRequestSchema = v.pipe(
  v.object({
    resource: v.partial(
      v.object({
        address: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
          ),
          v.metadata({ examples: ['10.0.0.10'] }),
        ),
        address_description: v.pipe(
          v.nullable(v.string()),
          v.description('Resource address description'),
          v.metadata({ examples: ['Production Database'] }),
        ),
        device_membership_criteria: DeviceMembershipCriteriaSchema,
        filters: v.pipe(
          v.array(ResourceFilterSchema),
          v.description('Traffic filters restricting the protocols and ports the Resource exposes'),
          v.metadata({ examples: [[{ ports: ['5432'], protocol: 'tcp' }]] }),
        ),
        ip_stack: v.pipe(
          v.nullable(v.picklist(['ipv4_only', 'ipv6_only', 'dual'])),
          v.description('IP stack type. Only supported for DNS resources.'),
        ),
        name: v.pipe(
          v.string(),
          v.description('Resource name'),
          v.metadata({ examples: ['Prod DB'] }),
        ),
        site_id: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
          ),
          v.metadata({ examples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'] }),
        ),
        type: v.pipe(
          v.picklist(['cidr', 'ip', 'dns', 'internet', 'device_pool']),
          v.description(
            'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
          ),
          v.metadata({ examples: ['ip'] }),
        ),
      }),
    ),
  }),
  v.description(
    'PATCH/PUT body for updating a Resource. All fields are optional; omitted fields keep their current value.',
  ),
)

export type ResourceUpdateRequest = v.InferOutput<typeof ResourceUpdateRequestSchema>

export const ActorCreateRequestSchema = v.pipe(
  v.object({
    actor: v.object({
      allow_email_otp_sign_in: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Allow Email OTP Sign In'),
        v.metadata({ examples: [false] }),
      ),
      email: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Actor Email. Optional for service accounts.'),
          v.metadata({ examples: ['joe.user@example.com'] }),
        ),
      ),
      name: v.pipe(v.string(), v.description('Actor Name'), v.metadata({ examples: ['Joe User'] })),
      type: v.pipe(
        v.picklist(['account_user', 'service_account']),
        v.description('Actor Type. Admins can only be created in the portal.'),
        v.metadata({ examples: ['account_user'] }),
      ),
    }),
  }),
  v.description('POST body for creating an Actor'),
)

export type ActorCreateRequest = v.InferOutput<typeof ActorCreateRequestSchema>

export const Ipv4ListDeviceComparisonSchema = v.strictObject({
  field: v.pipe(
    v.literal('firezone.ipv4'),
    v.description('ipv4 field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['is_in_cidr', 'is_not_in_cidr']),
  value: v.pipe(
    v.array(v.pipe(v.string(), v.maxCodePoints(1024))),
    v.minLength(1),
    v.maxLength(100),
  ),
})

export type Ipv4ListDeviceComparison = v.InferOutput<typeof Ipv4ListDeviceComparisonSchema>

export const SantaPostureProviderUpdateRequestSchema = v.pipe(
  v.object({
    santa_posture_provider: v.partial(
      v.strictObject({
        is_disabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          ),
          v.metadata({ examples: [false] }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description("Name shown to admins, unique across the account's posture providers"),
          v.metadata({ examples: ['Santa'] }),
        ),
      }),
    ),
  }),
  v.description(
    'PUT/PATCH body for updating a Santa posture provider. All fields are optional; omitted fields keep their current value.',
  ),
)

export type SantaPostureProviderUpdateRequest = v.InferOutput<
  typeof SantaPostureProviderUpdateRequestSchema
>

export const MembershipPatchRequestSchema = v.pipe(
  v.object({
    memberships: v.partial(
      v.object({
        add: v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Actor ID'),
            ),
          ),
          v.description('Array of Actor IDs'),
          v.metadata({ examples: [['4ddfa557-7dfc-484f-894c-2024ec3fe9f7']] }),
        ),
        remove: v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Actor ID'),
            ),
          ),
          v.description('Array of Actor IDs'),
          v.metadata({ examples: [['89d22f71-939d-442d-b148-897b730adfb4']] }),
        ),
      }),
    ),
  }),
  v.description('PATCH body for updating Memberships'),
)

export type MembershipPatchRequest = v.InferOutput<typeof MembershipPatchRequestSchema>

export const LogResponseSchema = v.pipe(
  v.partial(v.object({ data: LogSchema })),
  v.description('Response schema for a single Log entry.'),
)

export type LogResponse = v.InferOutput<typeof LogResponseSchema>

export const SantaPostureProviderResponseSchema = v.partial(
  v.object({ data: SantaPostureProviderSchema }),
)

export type SantaPostureProviderResponse = v.InferOutput<typeof SantaPostureProviderResponseSchema>

export const EnumStringRegexProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('enum_string field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['matches', 'does_not_match']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(256)),
    v.description('Regular expression; at most 256 bytes'),
  ),
})

export type EnumStringRegexProviderComparison = v.InferOutput<
  typeof EnumStringRegexProviderComparisonSchema
>

export const ClientResponseSchema = v.pipe(
  v.partial(v.object({ data: ClientSchema })),
  v.description('Response schema for single Client'),
)

export type ClientResponse = v.InferOutput<typeof ClientResponseSchema>

export const DefenderPostureProviderUpdateRequestSchema = v.pipe(
  v.object({
    defender_posture_provider: v.partial(
      v.strictObject({
        is_disabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          ),
          v.metadata({ examples: [false] }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description("Name shown to admins, unique across the account's posture providers"),
          v.metadata({ examples: ['Microsoft Defender for Endpoint'] }),
        ),
      }),
    ),
  }),
  v.description(
    'PUT/PATCH body for updating a Defender posture provider. All fields are optional; omitted fields keep their current value.',
  ),
)

export type DefenderPostureProviderUpdateRequest = v.InferOutput<
  typeof DefenderPostureProviderUpdateRequestSchema
>

export const DatetimeDurationProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('datetime field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['within_last', 'not_within_last']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(1024)),
    v.description('Positive ISO 8601 duration, such as PT24H or P30D'),
  ),
})

export type DatetimeDurationProviderComparison = v.InferOutput<
  typeof DatetimeDurationProviderComparisonSchema
>

export const PoolMemberSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Client ID'),
      v.metadata({ examples: ['7cb89288-1fb3-433e-a522-2d087e45988d'] }),
    ),
    last_seen_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Last time the Client was seen'),
      v.metadata({ examples: ['2024-01-15T10:30:00Z'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Client Name'),
      v.metadata({ examples: ['jane-laptop'] }),
    ),
  }),
  v.description('A Client a device pool Resource names as a member'),
  v.metadata({ deprecated: true }),
)

export type PoolMember = v.InferOutput<typeof PoolMemberSchema>

export const IntegerScalarProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('integer field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['eq', 'ne', 'gt', 'gte', 'lt', 'lte']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.pipe(v.number(), v.integer()),
})

export type IntegerScalarProviderComparison = v.InferOutput<
  typeof IntegerScalarProviderComparisonSchema
>

export const AccountLimitSchema = v.pipe(
  v.object({
    available: v.pipe(v.pipe(v.number(), v.integer()), v.description('Remaining available count')),
    total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total allowed count')),
    used: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current usage count')),
  }),
  v.description('Account limit with usage information'),
)

export type AccountLimit = v.InferOutput<typeof AccountLimitSchema>

export const AccountLimitsSchema = v.pipe(
  v.partial(
    v.object({
      account_admin_users: AccountLimitSchema,
      adhoc_service_accounts: AccountLimitSchema,
      monthly_active_users: AccountLimitSchema,
      service_accounts: AccountLimitSchema,
      sites: AccountLimitSchema,
      users: AccountLimitSchema,
    }),
  ),
  v.description('Account limits and usage information'),
)

export type AccountLimits = v.InferOutput<typeof AccountLimitsSchema>

export const AccountSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Account ID'),
    ),
    key: v.pipe(v.pipe(v.string(), v.codePoints(6)), v.description('6-character account key')),
    legal_name: v.pipe(v.string(), v.description('Account legal name')),
    limits: AccountLimitsSchema,
    name: v.pipe(v.string(), v.description('Account name')),
    slug: v.pipe(v.string(), v.description('Account slug')),
  }),
  v.description('Account schema'),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountResponseSchema = v.pipe(
  v.object({ data: AccountSchema }),
  v.description('Response schema for Account'),
)

export type AccountResponse = v.InferOutput<typeof AccountResponseSchema>

export const IntegerNoValueProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('integer field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['exists', 'does_not_exist']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.optional(
    v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
  ),
})

export type IntegerNoValueProviderComparison = v.InferOutput<
  typeof IntegerNoValueProviderComparisonSchema
>

export const DeviceMembershipOwnDevicesSchema = v.pipe(
  v.strictObject({
    device: v.strictObject({
      field: v.literal('actor_id'),
      op: v.literal('eq'),
      value: v.strictObject({ subject: v.literal('actor_id') }),
    }),
  }),
  v.description('The Clients of the Actor asking for access'),
  v.metadata({
    examples: [{ device: { field: 'actor_id', op: 'eq', value: { subject: 'actor_id' } } }],
  }),
)

export type DeviceMembershipOwnDevices = v.InferOutput<typeof DeviceMembershipOwnDevicesSchema>

export const ValidationProblemDetailsSchema = v.pipe(
  v.object({
    detail: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['The request body failed validation.'] })),
    ),
    status: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [422] })),
    title: v.pipe(v.string(), v.metadata({ examples: ['Unprocessable Content'] })),
    type: v.pipe(v.string(), v.metadata({ examples: ['about:blank'] })),
    validation_errors: v.optional(ValidationErrorsSchema),
  }),
  v.description(
    'RFC 9457 error response for request validation failures. The `validation_errors` member maps each invalid field to a list of human-readable messages. Errors on nested objects and on the items of a list are reported under the same shape, keyed by field name or list index. It is omitted when the failure is not attributable to individual fields.',
  ),
)

export type ValidationProblemDetails = v.InferOutput<typeof ValidationProblemDetailsSchema>

export const SophosPostureProviderUpdateRequestSchema = v.pipe(
  v.object({
    sophos_posture_provider: v.partial(
      v.strictObject({
        is_disabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          ),
          v.metadata({ examples: [false] }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description("Name shown to admins, unique across the account's posture providers"),
          v.metadata({ examples: ['Sophos XDR'] }),
        ),
      }),
    ),
  }),
  v.description(
    'PUT/PATCH body for updating a Sophos posture provider. All fields are optional; omitted fields keep their current value.',
  ),
)

export type SophosPostureProviderUpdateRequest = v.InferOutput<
  typeof SophosPostureProviderUpdateRequestSchema
>

export const SentinelOneDeviceListResponseSchema = v.partial(
  v.object({ data: v.array(SentinelOneDeviceSchema), metadata: PaginationMetadataSchema }),
)

export type SentinelOneDeviceListResponse = v.InferOutput<
  typeof SentinelOneDeviceListResponseSchema
>

export const GroupUpdateRequestSchema = v.pipe(
  v.object({
    group: v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Group Name'),
          v.metadata({ examples: ['Engineering'] }),
        ),
      }),
    ),
  }),
  v.description(
    'PATCH/PUT body for updating a Group. All fields are optional; omitted fields keep their current value.',
  ),
)

export type GroupUpdateRequest = v.InferOutput<typeof GroupUpdateRequestSchema>

export const GitHubAuthProviderSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Account ID'),
      v.metadata({ examples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'] }),
    ),
    client_session_lifetime_secs: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Client session lifetime in seconds. Null when the account default applies.'),
      v.metadata({ examples: [604800] }),
    ),
    context: v.pipe(
      v.picklist(['clients_and_portal', 'clients_only', 'portal_only']),
      v.description('Context'),
      v.metadata({ examples: ['clients_and_portal'] }),
    ),
    email_verification_method: v.pipe(
      v.picklist(['none', 'proof']),
      v.description(
        'How a GitHub identity is first linked to an existing user by email: proof emails a one-time code first, none links on a GitHub-verified email',
      ),
      v.metadata({ examples: ['proof'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Provider ID'),
      v.metadata({ examples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'] }),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
      v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
    ),
    is_default: v.pipe(
      v.boolean(),
      v.description('Whether provider is default'),
      v.metadata({ examples: [true] }),
    ),
    is_disabled: v.pipe(
      v.boolean(),
      v.description('Whether provider is disabled'),
      v.metadata({ examples: [false] }),
    ),
    issuer: v.pipe(
      v.string(),
      v.description('Issuer'),
      v.metadata({ examples: ['https://github.com/login/oauth'] }),
    ),
    name: v.pipe(v.string(), v.description('Provider name'), v.metadata({ examples: ['GitHub'] })),
    portal_session_lifetime_secs: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Portal session lifetime in seconds. Null when the account default applies.'),
      v.metadata({ examples: [28800] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Update timestamp'),
      v.metadata({ examples: ['2025-01-15T10:30:00Z'] }),
    ),
  }),
  v.description('GitHub Auth Provider'),
)

export type GitHubAuthProvider = v.InferOutput<typeof GitHubAuthProviderSchema>

export const GitHubAuthProviderResponseSchema = v.pipe(
  v.partial(v.object({ data: GitHubAuthProviderSchema })),
  v.description('Response schema for single GitHub Auth Provider'),
)

export type GitHubAuthProviderResponse = v.InferOutput<typeof GitHubAuthProviderResponseSchema>

export const PoolMemberListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(PoolMemberSchema), v.description('Pool member details')),
      metadata: PaginationMetadataSchema,
    }),
  ),
  v.description('Response schema for Pool Members'),
)

export type PoolMemberListResponse = v.InferOutput<typeof PoolMemberListResponseSchema>

export const SophosDeviceListResponseSchema = v.partial(
  v.object({ data: v.array(SophosDeviceSchema), metadata: PaginationMetadataSchema }),
)

export type SophosDeviceListResponse = v.InferOutput<typeof SophosDeviceListResponseSchema>

export const VersionScalarDeviceComparisonSchema = v.strictObject({
  field: v.pipe(
    v.literal('firezone.last_seen_version'),
    v.description('version field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['is', 'is_not', 'gt', 'gte', 'lt', 'lte']),
  value: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(1024)),
    v.description('Segment-wise version, or @latest for firezone.last_seen_version only'),
  ),
})

export type VersionScalarDeviceComparison = v.InferOutput<
  typeof VersionScalarDeviceComparisonSchema
>

export const SiteUpdateRequestSchema = v.pipe(
  v.object({
    site: v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Site Name'),
          v.metadata({ examples: ['vpc-us-east'] }),
        ),
      }),
    ),
  }),
  v.description(
    'PATCH/PUT body for updating a Site. All fields are optional; omitted fields keep their current value.',
  ),
)

export type SiteUpdateRequest = v.InferOutput<typeof SiteUpdateRequestSchema>

export const PoolMemberPatchRequestSchema = v.pipe(
  v.object({
    pool_members: v.partial(
      v.object({
        add: v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Client ID'),
            ),
          ),
          v.description('Client IDs to add to the pool'),
          v.metadata({ examples: [['7cb89288-1fb3-433e-a522-2d087e45988d']] }),
        ),
        remove: v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Client ID'),
            ),
          ),
          v.description('Client IDs to remove from the pool'),
          v.metadata({ examples: [['cc9f561a-444d-4083-ab38-0abc6cf2314c']] }),
        ),
      }),
    ),
  }),
  v.description(
    'PATCH body for adding and removing individual pool members. Both\noperations are idempotent, and `remove` is applied before `add`, so a\nClient named in both ends up in the pool.\n',
  ),
  v.metadata({ deprecated: true }),
)

export type PoolMemberPatchRequest = v.InferOutput<typeof PoolMemberPatchRequestSchema>

export const SiteListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(SiteSchema), v.description('Site details')),
      metadata: PaginationMetadataSchema,
    }),
  ),
  v.description('Response schema for multiple Sites'),
)

export type SiteListResponse = v.InferOutput<typeof SiteListResponseSchema>

export const PolicyListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(PolicySchema), v.description('Policy details')),
      metadata: PaginationMetadataSchema,
    }),
  ),
  v.description('Response schema for multiple Policies'),
)

export type PolicyListResponse = v.InferOutput<typeof PolicyListResponseSchema>

export const EmailOTPAuthProviderListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(EmailOTPAuthProviderSchema),
        v.description('Email OTP Auth Provider details'),
      ),
      metadata: PaginationMetadataSchema,
    }),
  ),
  v.description('Response schema for multiple Email OTP Auth Providers'),
)

export type EmailOTPAuthProviderListResponse = v.InferOutput<
  typeof EmailOTPAuthProviderListResponseSchema
>

export const FloatNoValueProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.literal('iru.device_capacity_gb'),
    v.description('float field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['exists', 'does_not_exist']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.optional(
    v.pipe(v.nullable(v.null()), v.description('Omit value or use null for this operator')),
  ),
})

export type FloatNoValueProviderComparison = v.InferOutput<
  typeof FloatNoValueProviderComparisonSchema
>

export const SiteCreateRequestSchema = v.pipe(
  v.object({
    site: v.object({
      name: v.pipe(
        v.string(),
        v.description('Site Name'),
        v.metadata({ examples: ['vpc-us-east'] }),
      ),
    }),
  }),
  v.description('POST body for creating a Site'),
)

export type SiteCreateRequest = v.InferOutput<typeof SiteCreateRequestSchema>

export const ResourceListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(ResourceSchema), v.description('Resource details')),
      metadata: PaginationMetadataSchema,
    }),
  ),
  v.description('Response schema for multiple Resources'),
)

export type ResourceListResponse = v.InferOutput<typeof ResourceListResponseSchema>

export const StringListDeviceComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('string field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['is_in', 'is_not_in']),
  value: v.pipe(
    v.array(v.pipe(v.string(), v.maxCodePoints(1024))),
    v.minLength(1),
    v.maxLength(100),
  ),
})

export type StringListDeviceComparison = v.InferOutput<typeof StringListDeviceComparisonSchema>

export const StringRegexProviderComparisonSchema = v.strictObject({
  field: v.pipe(
    v.picklist([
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
    ]),
    v.description('string field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['matches', 'does_not_match']),
  rows: v.pipe(
    v.optional(v.picklist(['any', 'all']), 'any'),
    v.description('Match any or every provider row; applies to this leaf independently'),
  ),
  value: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(256)),
    v.description('Regular expression; at most 256 bytes'),
  ),
})

export type StringRegexProviderComparison = v.InferOutput<
  typeof StringRegexProviderComparisonSchema
>

export const Ipv6ListDeviceComparisonSchema = v.strictObject({
  field: v.pipe(
    v.literal('firezone.ipv6'),
    v.description('ipv6 field; see PolicyPostureNode for platform applicability'),
  ),
  op: v.picklist(['is_in_cidr', 'is_not_in_cidr']),
  value: v.pipe(
    v.array(v.pipe(v.string(), v.maxCodePoints(1024))),
    v.minLength(1),
    v.maxLength(100),
  ),
})

export type Ipv6ListDeviceComparison = v.InferOutput<typeof Ipv6ListDeviceComparisonSchema>

export const PostureFieldListResponseSchema = v.pipe(
  v.object({ data: v.pipe(v.array(PostureFieldSchema), v.description('Posture Fields')) }),
  v.description('Response schema for every Posture Field'),
)

export type PostureFieldListResponse = v.InferOutput<typeof PostureFieldListResponseSchema>

export const FlowLogIngestRequestSchema = v.pipe(
  v.strictObject({ flow_logs: v.pipe(v.array(FlowLogIngestRecordSchema), v.maxLength(10000)) }),
  v.description('A batch of flow-log records for one policy authorization.'),
)

export type FlowLogIngestRequest = v.InferOutput<typeof FlowLogIngestRequestSchema>

export const IruDeviceResponseSchema = v.partial(v.object({ data: IruDeviceSchema }))

export type IruDeviceResponse = v.InferOutput<typeof IruDeviceResponseSchema>

export const OIDCAuthProviderResponseSchema = v.pipe(
  v.partial(v.object({ data: OIDCAuthProviderSchema })),
  v.description('Response schema for single OIDC Auth Provider'),
)

export type OIDCAuthProviderResponse = v.InferOutput<typeof OIDCAuthProviderResponseSchema>

export const GitHubAuthProviderListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(GitHubAuthProviderSchema),
        v.description('GitHub Auth Provider details'),
      ),
      metadata: PaginationMetadataSchema,
    }),
  ),
  v.description('Response schema for multiple GitHub Auth Providers'),
)

export type GitHubAuthProviderListResponse = v.InferOutput<
  typeof GitHubAuthProviderListResponseSchema
>

export const AuthorizationSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getGroupsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
      name: v.string(),
      directory_id: v.string(),
      entity_type: v.string(),
    }),
  ),
  response: GroupListResponseSchema,
})

export const postGroupsHandler = defineHandler({
  json: GroupCreateRequestSchema,
  response: GroupResponseSchema,
})

export const getGroupsGroupIdMembershipsHandler = defineHandler({
  param: v.object({ group_id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
    }),
  ),
  response: MembershipListResponseSchema,
})

export const putGroupsGroupIdMembershipsHandler = defineHandler({
  param: v.object({ group_id: v.string() }),
  json: MembershipPutRequestSchema,
  response: MembershipResponseSchema,
})

export const patchGroupsGroupIdMembershipsHandler = defineHandler({
  param: v.object({ group_id: v.string() }),
  json: MembershipPatchRequestSchema,
  response: MembershipResponseSchema,
})

export const getGroupsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: GroupResponseSchema,
})

export const putGroupsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: GroupUpdateRequestSchema,
  response: GroupResponseSchema,
})

export const deleteGroupsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: GroupResponseSchema,
})

export const patchGroupsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: GroupUpdateRequestSchema,
  response: GroupResponseSchema,
})

export const getActorsActorIdExternalIdentitiesHandler = defineHandler({
  param: v.object({ actor_id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
    }),
  ),
  response: ExternalIdentityListResponseSchema,
})

export const getActorsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ActorResponseSchema,
})

export const putActorsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ActorUpdateRequestSchema,
  response: ActorResponseSchema,
})

export const deleteActorsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ActorResponseSchema,
})

export const patchActorsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ActorUpdateRequestSchema,
  response: ActorResponseSchema,
})

export const getActorsActorIdClientTokensHandler = defineHandler({
  param: v.object({ actor_id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
    }),
  ),
  response: ClientTokenListResponseSchema,
})

export const postActorsActorIdClientTokensHandler = defineHandler({
  param: v.object({ actor_id: v.string() }),
  json: ClientTokenRequestSchema,
  response: ClientTokenCreateResponseSchema,
})

export const deleteActorsActorIdClientTokensHandler = defineHandler({
  param: v.object({ actor_id: v.string() }),
  response: DeletedClientTokensResponseSchema,
})

export const getActorsActorIdClientTokensIdHandler = defineHandler({
  param: v.object({ actor_id: v.string(), id: v.string() }),
  response: ClientTokenShowResponseSchema,
})

export const deleteActorsActorIdClientTokensIdHandler = defineHandler({
  param: v.object({ actor_id: v.string(), id: v.string() }),
  response: DeletedClientTokenResponseSchema,
})

export const getActorsActorIdExternalIdentitiesIdHandler = defineHandler({
  param: v.object({ actor_id: v.string(), id: v.string() }),
  response: ExternalIdentityResponseSchema,
})

export const deleteActorsActorIdExternalIdentitiesIdHandler = defineHandler({
  param: v.object({ actor_id: v.string(), id: v.string() }),
  response: ExternalIdentityResponseSchema,
})

export const getActorsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
      name: v.string(),
      email: v.string(),
      type: v.string(),
    }),
  ),
  response: ActorsResponseSchema,
})

export const postActorsHandler = defineHandler({
  json: ActorCreateRequestSchema,
  response: ActorResponseSchema,
})

export const getClientsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ClientResponseSchema,
})

export const putClientsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ClientPutRequestSchema,
  response: ClientResponseSchema,
})

export const deleteClientsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ClientResponseSchema,
})

export const patchClientsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ClientPutRequestSchema,
  response: ClientResponseSchema,
})

export const putClientsIdVerifyHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ClientResponseSchema,
})

export const putClientsIdUnverifyHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ClientResponseSchema,
})

export const getClientsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
      name: v.string(),
      firezone_id: v.string(),
      actor_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      online: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      last_seen_before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      last_seen_after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      client_type: v.picklist(['headless', 'gui', 'apple', 'android']),
    }),
  ),
  response: ClientsResponseSchema,
})

export const getSitesSiteIdGatewaysIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), id: v.string() }),
  response: GatewayResponseSchema,
})

export const putSitesSiteIdGatewaysIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), id: v.string() }),
  json: GatewayUpdateRequestSchema,
  response: GatewayResponseSchema,
})

export const deleteSitesSiteIdGatewaysIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), id: v.string() }),
  response: GatewayResponseSchema,
})

export const patchSitesSiteIdGatewaysIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), id: v.string() }),
  json: GatewayUpdateRequestSchema,
  response: GatewayResponseSchema,
})

export const deleteSitesSiteIdGatewayTokensIdHandler = defineHandler({
  param: v.object({ site_id: v.string(), id: v.string() }),
  response: DeletedGatewayTokenResponseSchema,
})

export const getSitesHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
      name: v.string(),
    }),
  ),
  response: SiteListResponseSchema,
})

export const postSitesHandler = defineHandler({
  json: SiteCreateRequestSchema,
  response: SiteResponseSchema,
})

export const getSitesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SiteResponseSchema,
})

export const putSitesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: SiteUpdateRequestSchema,
  response: SiteResponseSchema,
})

export const deleteSitesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SiteResponseSchema,
})

export const patchSitesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: SiteUpdateRequestSchema,
  response: SiteResponseSchema,
})

export const postSitesSiteIdGatewayTokensHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  response: GatewayTokenResponseSchema,
})

export const deleteSitesSiteIdGatewayTokensHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  response: DeletedGatewayTokensResponseSchema,
})

export const getSitesSiteIdGatewaysHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
      name: v.string(),
      ipv4: v.string(),
      ipv6: v.string(),
    }),
  ),
  response: GatewaysResponseSchema,
})

export const postSitesSiteIdGatewaysHandler = defineHandler({
  param: v.object({ site_id: v.string() }),
  json: GatewayCreateRequestSchema,
  response: GatewayProvisionResponseSchema,
})

export const postSitesSiteIdGatewaysGatewayIdTokenRotateHandler = defineHandler({
  param: v.object({ site_id: v.string(), gateway_id: v.string() }),
  response: GatewayTokenResponseSchema,
})

export const postSitesSiteIdGatewaysGatewayIdTokenHandler = defineHandler({
  param: v.object({ site_id: v.string(), gateway_id: v.string() }),
  response: GatewayTokenResponseSchema,
})

export const getSantaPostureProvidersHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
    }),
  ),
  response: SantaPostureProviderListResponseSchema,
})

export const getSantaPostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SantaPostureProviderResponseSchema,
})

export const putSantaPostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: SantaPostureProviderUpdateRequestSchema,
  response: SantaPostureProviderResponseSchema,
})

export const deleteSantaPostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SantaPostureProviderResponseSchema,
})

export const patchSantaPostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: SantaPostureProviderUpdateRequestSchema,
  response: SantaPostureProviderResponseSchema,
})

export const getGithubAuthProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: GitHubAuthProviderResponseSchema,
})

export const getGithubAuthProvidersHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
      name: v.string(),
    }),
  ),
  response: GitHubAuthProviderListResponseSchema,
})

export const getPostureFieldsHandler = defineHandler({
  query: v.partial(
    v.object({
      provider: v.picklist([
        'firezone',
        'intune',
        'iru',
        'defender',
        'santa',
        'sentinelone',
        'sophos',
      ]),
    }),
  ),
  response: PostureFieldListResponseSchema,
})

export const getOidcAuthProvidersHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
      name: v.string(),
    }),
  ),
  response: OIDCAuthProviderListResponseSchema,
})

export const getOidcAuthProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: OIDCAuthProviderResponseSchema,
})

export const getSentinelonePostureProvidersHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
    }),
  ),
  response: SentinelOnePostureProviderListResponseSchema,
})

export const getSentinelonePostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SentinelOnePostureProviderResponseSchema,
})

export const putSentinelonePostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: SentinelOnePostureProviderUpdateRequestSchema,
  response: SentinelOnePostureProviderResponseSchema,
})

export const deleteSentinelonePostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SentinelOnePostureProviderResponseSchema,
})

export const patchSentinelonePostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: SentinelOnePostureProviderUpdateRequestSchema,
  response: SentinelOnePostureProviderResponseSchema,
})

export const getEmailOtpAuthProvidersHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
      name: v.string(),
    }),
  ),
  response: EmailOTPAuthProviderListResponseSchema,
})

export const getEmailOtpAuthProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EmailOTPAuthProviderResponseSchema,
})

export const getEntraAuthProvidersHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
      name: v.string(),
    }),
  ),
  response: EntraAuthProviderListResponseSchema,
})

export const getEntraAuthProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EntraAuthProviderResponseSchema,
})

export const getIruPostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: IruPostureProviderResponseSchema,
})

export const putIruPostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: IruPostureProviderUpdateRequestSchema,
  response: IruPostureProviderResponseSchema,
})

export const deleteIruPostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: IruPostureProviderResponseSchema,
})

export const patchIruPostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: IruPostureProviderUpdateRequestSchema,
  response: IruPostureProviderResponseSchema,
})

export const getIruPostureProvidersHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
    }),
  ),
  response: IruPostureProviderListResponseSchema,
})

export const getGoogleAuthProvidersHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
      name: v.string(),
    }),
  ),
  response: GoogleAuthProviderListResponseSchema,
})

export const getGoogleAuthProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: GoogleAuthProviderResponseSchema,
})

export const getPoliciesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: PolicyResponseSchema,
})

export const putPoliciesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: PolicyUpdateRequestSchema,
  response: PolicyResponseSchema,
})

export const deletePoliciesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: PolicyResponseSchema,
})

export const patchPoliciesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: PolicyUpdateRequestSchema,
  response: PolicyResponseSchema,
})

export const getPoliciesHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
      group_id: v.string(),
      resource_id: v.string(),
    }),
  ),
  response: PolicyListResponseSchema,
})

export const postPoliciesHandler = defineHandler({
  json: PolicyCreateRequestSchema,
  response: PolicyResponseSchema,
})

export const getIntunePostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: IntunePostureProviderResponseSchema,
})

export const putIntunePostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: IntunePostureProviderUpdateRequestSchema,
  response: IntunePostureProviderResponseSchema,
})

export const deleteIntunePostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: IntunePostureProviderResponseSchema,
})

export const patchIntunePostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: IntunePostureProviderUpdateRequestSchema,
  response: IntunePostureProviderResponseSchema,
})

export const getIntunePostureProvidersHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
    }),
  ),
  response: IntunePostureProviderListResponseSchema,
})

export const getX509AuthProviderHandler = defineHandler({
  response: X509AuthProviderResponseSchema,
})

export const getResourcesHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
      name: v.string(),
      type: v.string(),
      site_id: v.string(),
      address: v.string(),
      ip_stack: v.string(),
    }),
  ),
  response: ResourceListResponseSchema,
})

export const postResourcesHandler = defineHandler({
  json: ResourceCreateRequestSchema,
  response: ResourceResponseSchema,
})

export const getResourcesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResourceResponseSchema,
})

export const putResourcesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ResourceUpdateRequestSchema,
  response: ResourceResponseSchema,
})

export const deleteResourcesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResourceResponseSchema,
})

export const patchResourcesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ResourceUpdateRequestSchema,
  response: ResourceResponseSchema,
})

export const getResourcesResourceIdPoolMembersHandler = defineHandler({
  param: v.object({ resource_id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
    }),
  ),
  response: PoolMemberListResponseSchema,
})

export const putResourcesResourceIdPoolMembersHandler = defineHandler({
  param: v.object({ resource_id: v.string() }),
  json: PoolMemberPutRequestSchema,
  response: PoolMemberResponseSchema,
})

export const patchResourcesResourceIdPoolMembersHandler = defineHandler({
  param: v.object({ resource_id: v.string() }),
  json: PoolMemberPatchRequestSchema,
  response: PoolMemberResponseSchema,
})

export const getSentineloneDevicesHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
    }),
  ),
  response: SentinelOneDeviceListResponseSchema,
})

export const getSentineloneDevicesSentineloneAgentHandler = defineHandler({
  param: v.object({ sentinelone_agent: v.string() }),
  response: SentinelOneDeviceResponseSchema,
})

export const getOktaAuthProvidersHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
      name: v.string(),
    }),
  ),
  response: OktaAuthProviderListResponseSchema,
})

export const getOktaAuthProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: OktaAuthProviderResponseSchema,
})

export const getIntuneDevicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: IntuneDeviceResponseSchema,
})

export const getIntuneDevicesHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
    }),
  ),
  response: IntuneDeviceListResponseSchema,
})

export const getSophosPostureProvidersHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
    }),
  ),
  response: SophosPostureProviderListResponseSchema,
})

export const getSophosPostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SophosPostureProviderResponseSchema,
})

export const putSophosPostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: SophosPostureProviderUpdateRequestSchema,
  response: SophosPostureProviderResponseSchema,
})

export const deleteSophosPostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SophosPostureProviderResponseSchema,
})

export const patchSophosPostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: SophosPostureProviderUpdateRequestSchema,
  response: SophosPostureProviderResponseSchema,
})

export const getDefenderPostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DefenderPostureProviderResponseSchema,
})

export const putDefenderPostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: DefenderPostureProviderUpdateRequestSchema,
  response: DefenderPostureProviderResponseSchema,
})

export const deleteDefenderPostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DefenderPostureProviderResponseSchema,
})

export const patchDefenderPostureProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: DefenderPostureProviderUpdateRequestSchema,
  response: DefenderPostureProviderResponseSchema,
})

export const getDefenderPostureProvidersHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
    }),
  ),
  response: DefenderPostureProviderListResponseSchema,
})

export const getGoogleDirectoriesHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
      name: v.string(),
    }),
  ),
  response: GoogleDirectoryListResponseSchema,
})

export const getGoogleDirectoriesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: GoogleDirectoryResponseSchema,
})

export const getSantaDevicesHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
    }),
  ),
  response: SantaDeviceListResponseSchema,
})

export const getSantaDevicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SantaDeviceResponseSchema,
})

export const getEntraDirectoriesHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
      name: v.string(),
    }),
  ),
  response: EntraDirectoryListResponseSchema,
})

export const getEntraDirectoriesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EntraDirectoryResponseSchema,
})

export const getAccountHandler = defineHandler({ response: AccountResponseSchema })

export const getSophosDevicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SophosDeviceResponseSchema,
})

export const getSophosDevicesHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
    }),
  ),
  response: SophosDeviceListResponseSchema,
})

export const getIruDevicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: IruDeviceResponseSchema,
})

export const getIruDevicesHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
    }),
  ),
  response: IruDeviceListResponseSchema,
})

export const getOktaDirectoriesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: OktaDirectoryResponseSchema,
})

export const getOktaDirectoriesHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
      name: v.string(),
    }),
  ),
  response: OktaDirectoryListResponseSchema,
})

export const getLogsLogIdHandler = defineHandler({
  param: v.object({ log_id: v.string() }),
  response: LogResponseSchema,
})

export const getLogsHandler = defineHandler({
  query: v.object({
    type: v.string(),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    page_cursor: v.optional(v.string()),
    begin: v.optional(v.string()),
    end: v.optional(v.string()),
    actor_id: v.optional(v.string()),
    actor_email: v.optional(v.string()),
  }),
  response: LogsResponseSchema,
})

export const getDefenderDevicesHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      page_cursor: v.string(),
    }),
  ),
  response: DefenderDeviceListResponseSchema,
})

export const getDefenderDevicesDefenderDeviceHandler = defineHandler({
  param: v.object({ defender_device: v.string() }),
  response: DefenderDeviceResponseSchema,
})
