import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const FeaturesSchema = type({ '[string]': 'boolean' }).configure({ ref: 'Features' })

export type Features = typeof FeaturesSchema.infer

export const FeatureFlagsSchema = type({ '[string]': 'boolean | string' }).configure({
  ref: 'FeatureFlags',
})

export type FeatureFlags = typeof FeatureFlagsSchema.infer

export const ComputeUnitSchema = type('number >= 0.25').configure({ ref: 'ComputeUnit' })

export type ComputeUnit = typeof ComputeUnitSchema.infer

export const ProvisionerSchema = type('string')
  .describe(
    'The Neon compute provisioner.\nSpecify the `k8s-neonvm` provisioner to create a compute endpoint that supports Autoscaling.\n\nProvisioner can be one of the following values:\n* k8s-pod\n* k8s-neonvm\n\nClients must expect, that any string value that is not documented in the description above should be treated as a error. UNKNOWN value if safe to treat as an error too.\n',
  )
  .configure({ ref: 'Provisioner' })

export type Provisioner = typeof ProvisionerSchema.infer

export const PaginationSchema = type({
  cursor: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  limit: 'unknown',
})
  .describe(
    'Cursor based pagination is used. The user must pass the cursor as is to the backend.\nFor more information about cursor based pagination, see\nhttps://learn.microsoft.com/en-us/ef/core/querying/pagination#keyset-pagination\n',
  )
  .configure({ ref: 'Pagination' })

export type Pagination = typeof PaginationSchema.infer

export const PaginationResponseSchema = type({ 'pagination?': PaginationSchema }).configure({
  ref: 'PaginationResponse',
})

export type PaginationResponse = typeof PaginationResponseSchema.infer

export const EmptyResponseSchema = type({})
  .describe('Empty response.')
  .configure({ ref: 'EmptyResponse' })

export type EmptyResponse = typeof EmptyResponseSchema.infer

export const AddProjectJWKSRequestSchema = type({
  jwks_url: type('string').describe('The URL that lists the JWKS'),
  provider_name: type('string').describe(
    'The name of the authentication provider (e.g., Clerk, Stytch, Auth0)',
  ),
  'branch_id?': type('string')
    .and(/^[a-z0-9-]{1,60}$/)
    .describe('Branch ID'),
  'jwt_audience?': type('string').describe('The name of the required JWT Audience to be used'),
  role_names: type('string[]')
    .and(type('1 <= unknown[] <= 10'))
    .describe('The roles the JWKS should be mapped to'),
})
  .describe('Add a new JWKS to a specific endpoint of a project')
  .configure({ ref: 'AddProjectJWKSRequest' })

export type AddProjectJWKSRequest = typeof AddProjectJWKSRequestSchema.infer

export const JWKSSchema = type({
  id: type('string').describe('JWKS ID'),
  project_id: type('string')
    .and(/^[a-z0-9-]{1,60}$/)
    .describe('Project ID'),
  'branch_id?': type('string')
    .and(/^[a-z0-9-]{1,60}$/)
    .describe('Branch ID'),
  jwks_url: type('string').describe('The URL that lists the JWKS'),
  provider_name: type('string').describe(
    'The name of the authentication provider (e.g., Clerk, Stytch, Auth0)',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the JWKS was created'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the JWKS was last modified'),
  'jwt_audience?': type('string').describe('The name of the required JWT Audience to be used'),
}).configure({ ref: 'JWKS' })

export type JWKS = typeof JWKSSchema.infer

export const ProjectJWKSResponseSchema = type({ jwks: type(JWKSSchema).array() })
  .describe('The list of configured JWKS definitions for a project')
  .configure({ ref: 'ProjectJWKSResponse' })

export type ProjectJWKSResponse = typeof ProjectJWKSResponseSchema.infer

export const ApiKeyCreateRequestSchema = type({
  key_name: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('A user-specified API key name. This value is required when creating an API key.'),
}).configure({ ref: 'ApiKeyCreateRequest' })

export type ApiKeyCreateRequest = typeof ApiKeyCreateRequestSchema.infer

export const OrgApiKeyCreateRequestSchema = type(ApiKeyCreateRequestSchema)
  .and(
    type({
      'project_id?': type('string')
        .and(/^[a-z0-9-]{1,60}$/)
        .describe('If set, the API key can access only this project'),
    }),
  )
  .configure({ ref: 'OrgApiKeyCreateRequest' })

export type OrgApiKeyCreateRequest = typeof OrgApiKeyCreateRequestSchema.infer

export const ApiKeyCreateResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The API key ID'),
  key: type('string').describe('The generated 64-bit token required to access the Neon API'),
  name: type('string').describe('The user-specified API key name'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the API key was created'),
  created_by: type('string.uuid').describe('ID of the user who created this API key'),
}).configure({ ref: 'ApiKeyCreateResponse' })

export type ApiKeyCreateResponse = typeof ApiKeyCreateResponseSchema.infer

export const OrgApiKeyCreateResponseSchema = type(ApiKeyCreateResponseSchema)
  .and(
    type({
      'project_id?': type('string')
        .and(/^[a-z0-9-]{1,60}$/)
        .describe('If set, the API key can access only this project'),
    }),
  )
  .configure({ ref: 'OrgApiKeyCreateResponse' })

export type OrgApiKeyCreateResponse = typeof OrgApiKeyCreateResponseSchema.infer

export const ApiKeyRevokeResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The API key ID'),
  name: type('string').describe('The user-specified API key name'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the API key was created'),
  created_by: type('string.uuid').describe('ID of the user who created this API key'),
  'last_used_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('A timestamp indicating when the API was last used'),
  last_used_from_addr: type('string').describe(
    'The IP address from which the API key was last used',
  ),
  revoked: type('boolean').describe(
    'A `true` or `false` value indicating whether the API key is revoked',
  ),
}).configure({ ref: 'ApiKeyRevokeResponse' })

export type ApiKeyRevokeResponse = typeof ApiKeyRevokeResponseSchema.infer

export const OrgApiKeyRevokeResponseSchema = type(ApiKeyRevokeResponseSchema)
  .and(
    type({
      'project_id?': type('string')
        .and(/^[a-z0-9-]{1,60}$/)
        .describe('If set, the API key can access only this project'),
    }),
  )
  .configure({ ref: 'OrgApiKeyRevokeResponse' })

export type OrgApiKeyRevokeResponse = typeof OrgApiKeyRevokeResponseSchema.infer

export const ApiKeyCreatorDataSchema = type({
  id: type('string.uuid').describe('ID of the user who created this API key'),
  name: type('string').describe('The name of the user.'),
  image: type('string').describe("The URL to the user's avatar image."),
})
  .describe('The user data of the user that created this API key.')
  .configure({ ref: 'ApiKeyCreatorData' })

export type ApiKeyCreatorData = typeof ApiKeyCreatorDataSchema.infer

export const ApiKeysListResponseItemSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The API key ID'),
  name: type('string').describe('The user-specified API key name'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the API key was created'),
  created_by: ApiKeyCreatorDataSchema,
  'last_used_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('A timestamp indicating when the API was last used'),
  last_used_from_addr: type('string').describe(
    'The IP address from which the API key was last used',
  ),
}).configure({ ref: 'ApiKeysListResponseItem' })

export type ApiKeysListResponseItem = typeof ApiKeysListResponseItemSchema.infer

export const OrgApiKeysListResponseItemSchema = type(ApiKeysListResponseItemSchema)
  .and(
    type({
      'project_id?': type('string')
        .and(/^[a-z0-9-]{1,60}$/)
        .describe('If set, the API key can access only this project'),
    }),
  )
  .configure({ ref: 'OrgApiKeysListResponseItem' })

export type OrgApiKeysListResponseItem = typeof OrgApiKeysListResponseItemSchema.infer

export const OperationActionSchema = type
  .enumerated(
    'create_compute',
    'create_timeline',
    'start_compute',
    'suspend_compute',
    'apply_config',
    'check_availability',
    'delete_timeline',
    'create_branch',
    'tenant_ignore',
    'tenant_attach',
    'tenant_detach',
    'tenant_reattach',
    'replace_safekeeper',
    'disable_maintenance',
    'apply_storage_config',
    'prepare_secondary_pageserver',
    'switch_pageserver',
    'detach_parent_branch',
    'timeline_archive',
    'timeline_unarchive',
    'start_reserved_compute',
    'sync_dbs_and_roles_from_compute',
  )
  .describe('The action performed by the operation')
  .configure({ ref: 'OperationAction' })

export type OperationAction = typeof OperationActionSchema.infer

export const OperationStatusSchema = type(
  "'scheduling' | 'running' | 'finished' | 'failed' | 'error' | 'cancelling' | 'cancelled' | 'skipped'",
)
  .describe('The status of the operation')
  .configure({ ref: 'OperationStatus' })

export type OperationStatus = typeof OperationStatusSchema.infer

export const OperationSchema = type({
  id: type('string.uuid').describe('The operation ID'),
  project_id: type('string')
    .and(/^[a-z0-9-]{1,60}$/)
    .describe('The Neon project ID'),
  'branch_id?': type('string')
    .and(/^[a-z0-9-]{1,60}$/)
    .describe('The branch ID'),
  'endpoint_id?': type('string')
    .and(/^[a-z0-9-]{1,60}$/)
    .describe('The endpoint ID'),
  action: OperationActionSchema,
  status: OperationStatusSchema,
  'error?': type('string').describe('The error that occured'),
  failures_count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of times the operation failed',
  ),
  'retry_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the operation was last retried'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the operation was created'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the operation status was last updated'),
  total_duration_ms: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total duration of the operation in milliseconds',
  ),
}).configure({ ref: 'Operation' })

export type Operation = typeof OperationSchema.infer

export const OperationResponseSchema = type({ operation: OperationSchema }).configure({
  ref: 'OperationResponse',
})

export type OperationResponse = typeof OperationResponseSchema.infer

export const OperationsResponseSchema = type({
  operations: type(OperationSchema).array(),
}).configure({ ref: 'OperationsResponse' })

export type OperationsResponse = typeof OperationsResponseSchema.infer

export const PgSettingsDataSchema = type({ '[string]': 'string' })
  .describe('A raw representation of Postgres settings')
  .configure({ ref: 'PgSettingsData' })

export type PgSettingsData = typeof PgSettingsDataSchema.infer

export const PgbouncerSettingsDataSchema = type({ '[string]': 'string' })
  .describe('A raw representation of PgBouncer settings')
  .configure({ ref: 'PgbouncerSettingsData' })

export type PgbouncerSettingsData = typeof PgbouncerSettingsDataSchema.infer

export const SuspendTimeoutSecondsSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1'))
  .narrow((data, ctx) => data <= 604800n || ctx.mustBe('at most 604800'))
  .describe(
    'Duration of inactivity in seconds after which the compute endpoint is\nautomatically suspended. The value `0` means use the default value.\nThe value `-1` means never suspend. The default value is `300` seconds (5 minutes).\nThe minimum value is `60` seconds (1 minute).\nThe maximum value is `604800` seconds (1 week). For more information, see\n[Scale to zero configuration](https://neon.tech/docs/manage/endpoints#scale-to-zero-configuration).\n',
  )
  .configure({ ref: 'SuspendTimeoutSeconds' })

export type SuspendTimeoutSeconds = typeof SuspendTimeoutSecondsSchema.infer

export const DefaultEndpointSettingsSchema = type({
  'pg_settings?': PgSettingsDataSchema,
  'pgbouncer_settings?': PgbouncerSettingsDataSchema,
  'autoscaling_limit_min_cu?': ComputeUnitSchema.describe(
    'The minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
  ),
  'autoscaling_limit_max_cu?': ComputeUnitSchema.describe(
    'The maximum number of Compute Units. See [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
  ),
  'suspend_timeout_seconds?': SuspendTimeoutSecondsSchema,
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        [
          'pg_settings',
          'pgbouncer_settings',
          'autoscaling_limit_min_cu',
          'autoscaling_limit_max_cu',
          'suspend_timeout_seconds',
        ].includes(key) || type('string').allows(value),
    ),
  )
  .describe('A collection of settings for a Neon endpoint')
  .configure({ ref: 'DefaultEndpointSettings' })

export type DefaultEndpointSettings = typeof DefaultEndpointSettingsSchema.infer

export const ProjectQuotaSchema = type({
  'active_time_seconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      "The total amount of wall-clock time allowed to be spent by the project's compute endpoints.\n",
    ),
  'compute_time_seconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      "The total amount of CPU seconds allowed to be spent by the project's compute endpoints.\n",
    ),
  'written_data_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe("Total amount of data written to all of a project's branches.\n"),
  'data_transfer_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      "Total amount of data transferred from all of a project's branches using the proxy.\n",
    ),
  'logical_size_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe("Limit on the logical size of every project's branch.\n"),
})
  .describe(
    "Per-project consumption quota. If the quota is exceeded, all active computes\nare automatically suspended and it will not be possible to start them with\nan API method call or incoming proxy connections. The only exception is\n`logical_size_bytes`, which is applied on per-branch basis, i.e., only the\ncompute on the branch that exceeds the `logical_size` quota will be suspended.\n\nQuotas are enforced based on per-project consumption metrics with the same names,\nwhich are reset at the end of each billing period (the first day of the month).\nLogical size is also an exception in this case, as it represents the total size\nof data stored in a branch, so it is not reset.\n\nA zero or empty quota value means 'unlimited'.\n",
  )
  .configure({ ref: 'ProjectQuota' })

export type ProjectQuota = typeof ProjectQuotaSchema.infer

export const AllowedIpsSchema = type({
  'ips?': type('string[]').describe(
    'A list of IP addresses that are allowed to connect to the endpoint.',
  ),
  'protected_branches_only?': type('boolean').describe(
    'If true, the list will be applied only to protected branches.',
  ),
})
  .describe(
    'A list of IP addresses that are allowed to connect to the compute endpoint.\nIf the list is empty or not set, all IP addresses are allowed.\nIf protected_branches_only is true, the list will be applied only to protected branches.\n',
  )
  .configure({ ref: 'AllowedIps' })

export type AllowedIps = typeof AllowedIpsSchema.infer

export const MaintenanceWindowSchema = type({
  weekdays: type('number.integer[]').describe(
    'A list of weekdays when the maintenance window is active.\nEncoded as ints, where 1 - Monday, and 7 - Sunday.\n',
  ),
  start_time: type('string').describe(
    'Start time of the maintenance window, in the format of "HH:MM". Uses UTC.\n',
  ),
  end_time: type('string').describe(
    'End time of the maintenance window, in the format of "HH:MM". Uses UTC.\n',
  ),
})
  .describe(
    "A maintenance window is a time period during which Neon may perform maintenance on the project's infrastructure.\nDuring this time, the project's compute endpoints may be unavailable and existing connections can be\ninterrupted.\n",
  )
  .configure({ ref: 'MaintenanceWindow' })

export type MaintenanceWindow = typeof MaintenanceWindowSchema.infer

export const ProjectSettingsDataSchema = type({
  'quota?': ProjectQuotaSchema,
  'allowed_ips?': AllowedIpsSchema,
  'enable_logical_replication?': type('boolean').describe(
    'Sets wal_level=logical for all compute endpoints in this project.\nAll active endpoints will be suspended.\nOnce enabled, logical replication cannot be disabled.\n',
  ),
  'maintenance_window?': MaintenanceWindowSchema,
  'block_public_connections?': type('boolean').describe(
    'When set, connections from the public internet\nare disallowed. This supersedes the AllowedIPs list.\nThis parameter is under active development and its semantics may change in the future.\n',
  ),
  'block_vpc_connections?': type('boolean').describe(
    'When set, connections using VPC endpoints are disallowed.\nThis parameter is under active development and its semantics may change in the future.\n',
  ),
}).configure({ ref: 'ProjectSettingsData' })

export type ProjectSettingsData = typeof ProjectSettingsDataSchema.infer

export const PgVersionSchema = type('number.integer >= 14 & number.integer <= 17')
  .describe(
    'The major Postgres version number. Currently supported versions are `14`, `15`, `16`, and `17`.',
  )
  .configure({ ref: 'PgVersion' })

export type PgVersion = typeof PgVersionSchema.infer

export const ProjectListItemSchema = type({
  id: type('string')
    .and(/^[a-z0-9-]{1,60}$/)
    .describe('The project ID'),
  platform_id: type('string').describe(
    'The cloud platform identifier. Currently, only AWS is supported, for which the identifier is `aws`.\n',
  ),
  region_id: type('string').describe('The region identifier\n'),
  name: type('string').describe('The project name\n'),
  provisioner: ProvisionerSchema,
  'default_endpoint_settings?': DefaultEndpointSettingsSchema,
  'settings?': ProjectSettingsDataSchema,
  pg_version: PgVersionSchema,
  proxy_host: type('string').describe(
    'The proxy host for the project. This value combines the `region_id`, the `platform_id`, and the Neon domain (`neon.tech`).\n',
  ),
  branch_logical_size_limit: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The logical size limit for a branch. The value is in MiB.\n'),
  branch_logical_size_limit_bytes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The logical size limit for a branch. The value is in B.\n'),
  store_passwords: type('boolean').describe(
    'Whether or not passwords are stored for roles in the Neon project. Storing passwords facilitates access to Neon features that require authorization.\n',
  ),
  active_time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Control plane observed endpoints of this project being active this amount of wall-clock time.\n',
    ),
  cpu_used_sec: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('DEPRECATED. Use data from the getProject endpoint instead.\n'),
  'maintenance_starts_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'A timestamp indicating when project maintenance begins. If set, the project is placed into maintenance mode at this time.\n',
  ),
  creation_source: type('string').describe('The project creation source\n'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the project was created\n'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the project was last updated\n'),
  'synthetic_storage_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The current space occupied by the project in storage, in bytes. Synthetic storage size combines the logical data size and Write-Ahead Log (WAL) size for all branches in a project.\n',
    ),
  'quota_reset_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'DEPRECATED. Use `consumption_period_end` from the getProject endpoint instead.\nA timestamp indicating when the project quota resets\n',
  ),
  owner_id: 'string',
  'compute_last_active_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The most recent time when any endpoint of this project was active.\n\nOmitted when observed no actitivy for endpoints of this project.\n',
  ),
  'org_id?': type('string')
    .and(/^[a-z0-9-]{1,60}$/)
    .describe(
      'Organization id if a project belongs to organization.\nPermissions for the project will be given to organization members as defined by the organization admins.\nThe permissions of the project do not depend on the user that created the project if a project belongs to an organization.\n',
    ),
})
  .describe(
    'Essential data about the project. Full data is available at the getProject endpoint.\n',
  )
  .configure({ ref: 'ProjectListItem' })

export type ProjectListItem = typeof ProjectListItemSchema.infer

export const BillingSubscriptionTypeSchema = type(
  "'UNKNOWN' | 'direct_sales' | 'aws_marketplace' | 'free_v2' | 'launch' | 'scale' | 'business' | 'vercel_pg_legacy'",
)
  .describe(
    'Type of subscription to Neon Cloud.\nNotice that for users without billing account this will be "UNKNOWN"\n',
  )
  .configure({ ref: 'BillingSubscriptionType' })

export type BillingSubscriptionType = typeof BillingSubscriptionTypeSchema.infer

export const ProjectOwnerDataSchema = type({
  email: 'string',
  name: 'string',
  branches_limit: 'number.integer',
  subscription_type: BillingSubscriptionTypeSchema,
}).configure({ ref: 'ProjectOwnerData' })

export type ProjectOwnerData = typeof ProjectOwnerDataSchema.infer

export const ProjectSchema = type({
  data_storage_bytes_hour: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Bytes-Hour. Project consumed that much storage hourly during the billing period. The value has some lag.\nThe value is reset at the beginning of each billing period.\n',
    ),
  data_transfer_bytes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Bytes. Egress traffic from the Neon cloud to the client for given project over the billing period.\nIncludes deleted endpoints. The value has some lag. The value is reset at the beginning of each billing period.\n',
    ),
  written_data_bytes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Bytes. Amount of WAL that travelled through storage for given project across all branches.\nThe value has some lag. The value is reset at the beginning of each billing period.\n',
    ),
  compute_time_seconds: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      "Seconds. The number of CPU seconds used by the project's compute endpoints, including compute endpoints that have been deleted.\nThe value has some lag. The value is reset at the beginning of each billing period.\nExamples:\n1. An endpoint that uses 1 CPU for 1 second is equal to `compute_time=1`.\n2. An endpoint that uses 2 CPUs simultaneously for 1 second is equal to `compute_time=2`.\n",
    ),
  active_time_seconds: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Seconds. Control plane observed endpoints of this project being active this amount of wall-clock time.\nThe value has some lag.\nThe value is reset at the beginning of each billing period.\n',
    ),
  cpu_used_sec: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('DEPRECATED, use compute_time instead.\n'),
  id: type('string')
    .and(/^[a-z0-9-]{1,60}$/)
    .describe('The project ID'),
  platform_id: type('string').describe(
    'The cloud platform identifier. Currently, only AWS is supported, for which the identifier is `aws`.\n',
  ),
  region_id: type('string').describe('The region identifier\n'),
  name: type('string').describe('The project name\n'),
  provisioner: ProvisionerSchema,
  'default_endpoint_settings?': DefaultEndpointSettingsSchema,
  'settings?': ProjectSettingsDataSchema,
  pg_version: PgVersionSchema,
  proxy_host: type('string').describe(
    'The proxy host for the project. This value combines the `region_id`, the `platform_id`, and the Neon domain (`neon.tech`).\n',
  ),
  branch_logical_size_limit: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The logical size limit for a branch. The value is in MiB.\n'),
  branch_logical_size_limit_bytes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The logical size limit for a branch. The value is in B.\n'),
  store_passwords: type('boolean').describe(
    'Whether or not passwords are stored for roles in the Neon project. Storing passwords facilitates access to Neon features that require authorization.\n',
  ),
  'maintenance_starts_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'A timestamp indicating when project maintenance begins. If set, the project is placed into maintenance mode at this time.\n',
  ),
  creation_source: type('string').describe('The project creation source\n'),
  history_retention_seconds: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of seconds to retain the shared history for all branches in this project. The default for all plans is 1 day (86400 seconds).\n',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the project was created\n'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the project was last updated\n'),
  'synthetic_storage_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The current space occupied by the project in storage, in bytes. Synthetic storage size combines the logical data size and Write-Ahead Log (WAL) size for all branches in a project.\n',
    ),
  consumption_period_start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'A date-time indicating when Neon Cloud started measuring consumption for current consumption period.\n',
  ),
  consumption_period_end: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'A date-time indicating when Neon Cloud plans to stop measuring consumption for current consumption period.\n',
  ),
  'quota_reset_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'DEPRECATED. Use `consumption_period_end` from the getProject endpoint instead.\nA timestamp indicating when the project quota resets.\n',
  ),
  owner_id: 'string',
  'owner?': ProjectOwnerDataSchema,
  'compute_last_active_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The most recent time when any endpoint of this project was active.\n\nOmitted when observed no actitivy for endpoints of this project.\n',
  ),
  'org_id?': type('string').and(/^[a-z0-9-]{1,60}$/),
}).configure({ ref: 'Project' })

export type Project = typeof ProjectSchema.infer

export const ProjectCreateRequestSchema = type({
  project: type({
    'settings?': ProjectSettingsDataSchema,
    'name?': type('string').describe('The project name'),
    'branch?': type({
      'name?': type('string').describe(
        'The default branch name. If not specified, the default branch name, `main`, will be used.\n',
      ),
      'role_name?': type('string').describe(
        'The role name. If not specified, the default role name, `{database_name}_owner`, will be used.\n',
      ),
      'database_name?': type('string').describe(
        'The database name. If not specified, the default database name, `neondb`, will be used.\n',
      ),
    }),
    'autoscaling_limit_min_cu?': ComputeUnitSchema.describe(
      'DEPRECATED, use default_endpoint_settings.autoscaling_limit_min_cu instead.\n\nThe minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
    ),
    'autoscaling_limit_max_cu?': ComputeUnitSchema.describe(
      'DEPRECATED, use default_endpoint_settings.autoscaling_limit_max_cu instead.\n\nThe maximum number of Compute Units. See [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
    ),
    'provisioner?': ProvisionerSchema,
    'region_id?': type('string').describe(
      'The region identifier. Refer to our [Regions](https://neon.tech/docs/introduction/regions) documentation for supported regions. Values are specified in this format: `aws-us-east-1`\n',
    ),
    'default_endpoint_settings?': DefaultEndpointSettingsSchema,
    'pg_version?': PgVersionSchema,
    'store_passwords?': type('boolean').describe(
      'Whether or not passwords are stored for roles in the Neon project. Storing passwords facilitates access to Neon features that require authorization.\n',
    ),
    'history_retention_seconds?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2592000',
    ).describe(
      'The number of seconds to retain the shared history for all branches in this project.\nThe default is 1 day (86400 seconds).\n',
    ),
    'org_id?': type('string')
      .and(/^[a-z0-9-]{1,60}$/)
      .describe(
        'Organization id in case the project created belongs to an organization.\nIf not present, project is owned by a user and not by org.\n',
      ),
  }),
}).configure({ ref: 'ProjectCreateRequest' })

export type ProjectCreateRequest = typeof ProjectCreateRequestSchema.infer

export const ProjectUpdateRequestSchema = type({
  project: type({
    'settings?': ProjectSettingsDataSchema,
    'name?': type('string').describe('The project name'),
    'default_endpoint_settings?': DefaultEndpointSettingsSchema,
    'history_retention_seconds?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2592000',
    ).describe(
      'The number of seconds to retain the shared history for all branches in this project.\nThe default is 1 day (604800 seconds).\n',
    ),
  }),
}).configure({ ref: 'ProjectUpdateRequest' })

export type ProjectUpdateRequest = typeof ProjectUpdateRequestSchema.infer

export const ProjectResponseSchema = type({ project: ProjectSchema }).configure({
  ref: 'ProjectResponse',
})

export type ProjectResponse = typeof ProjectResponseSchema.infer

export const ProjectsResponseSchema = type({
  projects: type(ProjectListItemSchema).array(),
  'unavailable_project_ids?': type(type('string').and(/^[a-z0-9-]{1,60}$/))
    .array()
    .describe(
      'A list of project IDs indicating which projects are known to exist, but whose details could not\nbe fetched within the requested (or implicit) time limit\n',
    ),
}).configure({ ref: 'ProjectsResponse' })

export type ProjectsResponse = typeof ProjectsResponseSchema.infer

export const ProjectPermissionSchema = type({
  id: 'string',
  granted_to_email: 'string',
  granted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'revoked_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'ProjectPermission' })

export type ProjectPermission = typeof ProjectPermissionSchema.infer

export const ProjectPermissionsSchema = type({
  project_permissions: type(ProjectPermissionSchema).array(),
}).configure({ ref: 'ProjectPermissions' })

export type ProjectPermissions = typeof ProjectPermissionsSchema.infer

export const GrantPermissionToProjectRequestSchema = type({ email: 'string' }).configure({
  ref: 'GrantPermissionToProjectRequest',
})

export type GrantPermissionToProjectRequest = typeof GrantPermissionToProjectRequestSchema.infer

export const ConsumptionHistoryPerTimeframeSchema = type({
  timeframe_start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The specified start date-time for the reported consumption.\n'),
  timeframe_end: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The specified end date-time for the reported consumption.\n'),
  active_time_seconds: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Seconds. The amount of time the compute endpoints have been active.\n'),
  compute_time_seconds: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe(
      'Seconds. The number of CPU seconds used by compute endpoints, including compute endpoints that have been deleted.\n',
    ),
  written_data_bytes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Bytes. The amount of written data for all branches.\n'),
  synthetic_storage_size_bytes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe(
      'Bytes. The space occupied in storage. Synthetic storage size combines the logical data size and Write-Ahead Log (WAL) size for all branches.\n',
    ),
  'data_storage_bytes_hour?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Bytes-Hour. The amount of storage consumed hourly.\n'),
}).configure({ ref: 'ConsumptionHistoryPerTimeframe' })

export type ConsumptionHistoryPerTimeframe = typeof ConsumptionHistoryPerTimeframeSchema.infer

export const ConsumptionHistoryPerPeriodSchema = type({
  period_id: type('string.uuid').describe('The ID assigned to the specified billing period.'),
  period_plan: type('string').describe('The billing plan applicable during the billing period.'),
  period_start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start date-time of the billing period.\n'),
  'period_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end date-time of the billing period, available for the past periods only.\n'),
  consumption: type(ConsumptionHistoryPerTimeframeSchema).array(),
}).configure({ ref: 'ConsumptionHistoryPerPeriod' })

export type ConsumptionHistoryPerPeriod = typeof ConsumptionHistoryPerPeriodSchema.infer

export const ConsumptionHistoryPerAccountResponseSchema = type({
  periods: type(ConsumptionHistoryPerPeriodSchema).array(),
}).configure({ ref: 'ConsumptionHistoryPerAccountResponse' })

export type ConsumptionHistoryPerAccountResponse =
  typeof ConsumptionHistoryPerAccountResponseSchema.infer

export const ConsumptionHistoryPerProjectSchema = type({
  project_id: type('string')
    .and(/^[a-z0-9-]{1,60}$/)
    .describe('The project ID'),
  periods: type(ConsumptionHistoryPerPeriodSchema).array(),
}).configure({ ref: 'ConsumptionHistoryPerProject' })

export type ConsumptionHistoryPerProject = typeof ConsumptionHistoryPerProjectSchema.infer

export const ConsumptionHistoryPerProjectResponseSchema = type({
  projects: type(ConsumptionHistoryPerProjectSchema).array(),
}).configure({ ref: 'ConsumptionHistoryPerProjectResponse' })

export type ConsumptionHistoryPerProjectResponse =
  typeof ConsumptionHistoryPerProjectResponseSchema.infer

export const ConsumptionHistoryGranularitySchema = type("'hourly' | 'daily' | 'monthly'").configure(
  { ref: 'ConsumptionHistoryGranularity' },
)

export type ConsumptionHistoryGranularity = typeof ConsumptionHistoryGranularitySchema.infer

export const LimitsSchema = type({
  active_time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  max_projects: 'number.integer',
  max_branches: 'number.integer',
  max_protected_branches: 'number.integer',
  max_autoscaling_cu: 'number',
  max_fixed_size_cu: 'number',
  cpu_seconds: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  max_compute_time_non_primary: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  max_active_endpoints: 'number.integer',
  max_read_only_endpoints: 'number.integer',
  max_allowed_ips: 'number.integer',
  max_vpc_endpoints_per_region: 'number.integer',
  max_monitoring_retention_hours: 'number.integer',
  max_history_retention_seconds: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  min_autosuspend_seconds: 'number.integer',
  max_data_transfer: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  min_idle_seconds_to_autoarchive: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  min_age_seconds_to_autoarchive: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  max_branch_roles: 'number.integer',
  max_branch_databases: 'number.integer',
  max_concurrent_scheduled_operation_chains_per_project: 'number.integer',
  max_concurrent_executing_operation_chains_per_project: 'number.integer',
}).configure({ ref: 'Limits' })

export type Limits = typeof LimitsSchema.infer

export const ProjectLimitsSchema = type({
  limits: LimitsSchema,
  features: FeaturesSchema,
}).configure({ ref: 'ProjectLimits' })

export type ProjectLimits = typeof ProjectLimitsSchema.infer

export const BranchStateSchema = type('string')
  .describe(
    "The branch’s state, indicating if it is initializing, ready for use, or archived.\n  * 'init' - the branch is being created but is not available for querying.\n  * 'ready' - the branch is fully operational and ready for querying. Expect normal query response times.\n  * 'archived' - the branch is stored in cost-effective archival storage. Expect slow query response times.\n",
  )
  .configure({ ref: 'BranchState' })

export type BranchState = typeof BranchStateSchema.infer

export const BranchSchema = type({
  id: type('string')
    .and(/^[a-z0-9-]{1,60}$/)
    .describe(
      'The branch ID. This value is generated when a branch is created. A `branch_id` value has a `br` prefix. For example: `br-small-term-683261`.\n',
    ),
  project_id: type('string')
    .and(/^[a-z0-9-]{1,60}$/)
    .describe('The ID of the project to which the branch belongs\n'),
  'parent_id?': type('string')
    .and(/^[a-z0-9-]{1,60}$/)
    .describe('The `branch_id` of the parent branch\n'),
  'parent_lsn?': type('string').describe(
    'The Log Sequence Number (LSN) on the parent branch from which this branch was created\n',
  ),
  'parent_timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The point in time on the parent branch from which this branch was created\n'),
  name: type('string').describe('The branch name\n'),
  current_state: BranchStateSchema,
  'pending_state?': BranchStateSchema,
  state_changed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A UTC timestamp indicating when the `current_state` began\n'),
  'logical_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The logical size of the branch, in bytes\n'),
  creation_source: type('string').describe('The branch creation source\n'),
  'primary?': type('boolean').describe(
    "DEPRECATED. Use `default` field.\nWhether the branch is the project's primary branch\n",
  ),
  default: type('boolean').describe("Whether the branch is the project's default branch\n"),
  protected: type('boolean').describe('Whether the branch is protected\n'),
  cpu_used_sec: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "CPU seconds used by all of the branch's compute endpoints, including deleted ones.\nThis value is reset at the beginning of each billing period.\nExamples:\n1. A branch that uses 1 CPU for 1 second is equal to `cpu_used_sec=1`.\n2. A branch that uses 2 CPUs simultaneously for 1 second is equal to `cpu_used_sec=2`.\n",
    ),
  compute_time_seconds: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  active_time_seconds: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  written_data_bytes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  data_transfer_bytes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the branch was created\n'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the branch was last updated\n'),
  'last_reset_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the branch was last reset\n'),
  'created_by?': type({
    'name?': type('string').describe('The name of the user.'),
    'image?': type('string').describe("The URL to the user's avatar image."),
  }).describe(
    'The resolved user model that contains details of the user/org/integration/api_key used for branch creation. This field is filled only in listing/get/create/get/update/delete methods, if it is empty when calling other handlers, it does not mean that it is empty in the system.\n',
  ),
}).configure({ ref: 'Branch' })

export type Branch = typeof BranchSchema.infer

export const EndpointTypeSchema = type("'read_only' | 'read_write'")
  .describe('The compute endpoint type. Either `read_write` or `read_only`.\n')
  .configure({ ref: 'EndpointType' })

export type EndpointType = typeof EndpointTypeSchema.infer

export const BranchCreateRequestEndpointOptionsSchema = type({
  type: EndpointTypeSchema,
  'autoscaling_limit_min_cu?': ComputeUnitSchema.describe(
    'The minimum number of Compute Units. The minimum value is `0.25`.\n    See [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\n    for more information.\n',
  ),
  'autoscaling_limit_max_cu?': ComputeUnitSchema.describe(
    'The maximum number of Compute Units.\n    See [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\n    for more information.\n',
  ),
  'provisioner?': ProvisionerSchema,
  'suspend_timeout_seconds?': SuspendTimeoutSecondsSchema,
}).configure({ ref: 'BranchCreateRequestEndpointOptions' })

export type BranchCreateRequestEndpointOptions =
  typeof BranchCreateRequestEndpointOptionsSchema.infer

export const BranchCreateRequestSchema = type({
  'endpoints?': type(BranchCreateRequestEndpointOptionsSchema).array(),
  'branch?': type({
    'parent_id?': type('string')
      .and(/^[a-z0-9-]{1,60}$/)
      .describe(
        "The `branch_id` of the parent branch. If omitted or empty, the branch will be created from the project's default branch.\n",
      ),
    'name?': type('string').describe('The branch name\n'),
    'parent_lsn?': type('string').describe(
      'A Log Sequence Number (LSN) on the parent branch. The branch will be created with data from this LSN.\n',
    ),
    'parent_timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'A timestamp identifying a point in time on the parent branch. The branch will be created with data starting from this point in time.\nThe timestamp must be provided in ISO 8601 format; for example: `2024-02-26T12:00:00Z`.\n',
    ),
    'protected?': type('boolean').describe('Whether the branch is protected\n'),
    'archived?': type('boolean').describe('Whether to create the branch as archived\n'),
    'init_source?': type('string').describe(
      'The initialization source type for the branch. Valid values are `import`, `empty`, `schema` and `parent-data`.\nThis parameter is under active development and may change its semantics in the future.\n',
    ),
  }),
}).configure({ ref: 'BranchCreateRequest' })

export type BranchCreateRequest = typeof BranchCreateRequestSchema.infer

export const BranchUpdateRequestSchema = type({
  branch: type({ 'name?': 'string', 'protected?': 'boolean' }),
}).configure({ ref: 'BranchUpdateRequest' })

export type BranchUpdateRequest = typeof BranchUpdateRequestSchema.infer

export const BranchRestoreRequestSchema = type({
  source_branch_id: type('string')
    .and(/^[a-z0-9-]{1,60}$/)
    .describe(
      "The `branch_id` of the restore source branch.\nIf `source_timestamp` and `source_lsn` are omitted, the branch will be restored to head.\nIf `source_branch_id` is equal to the branch's id, `source_timestamp` or `source_lsn` is required.\n",
    ),
  'source_lsn?': type('string').describe(
    'A Log Sequence Number (LSN) on the source branch. The branch will be restored with data from this LSN.\n',
  ),
  'source_timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'A timestamp identifying a point in time on the source branch. The branch will be restored with data starting from this point in time.\nThe timestamp must be provided in ISO 8601 format; for example: `2024-02-26T12:00:00Z`.\n',
  ),
  'preserve_under_name?': type('string').describe(
    'If not empty, the previous state of the branch will be saved to a branch with this name.\nIf the branch has children or the `source_branch_id` is equal to the branch id, this field is required. All existing child branches will be moved to the newly created branch under the name `preserve_under_name`.\n',
  ),
}).configure({ ref: 'BranchRestoreRequest' })

export type BranchRestoreRequest = typeof BranchRestoreRequestSchema.infer

export const BranchResponseSchema = type({ branch: BranchSchema }).configure({
  ref: 'BranchResponse',
})

export type BranchResponse = typeof BranchResponseSchema.infer

export const BranchSchemaResponseSchema = type({ 'sql?': 'string' }).configure({
  ref: 'BranchSchemaResponse',
})

export type BranchSchemaResponse = typeof BranchSchemaResponseSchema.infer

export const BranchSchemaCompareResponseSchema = type({ 'diff?': 'string' }).configure({
  ref: 'BranchSchemaCompareResponse',
})

export type BranchSchemaCompareResponse = typeof BranchSchemaCompareResponseSchema.infer

export const BranchesResponseSchema = type({ branches: type(BranchSchema).array() }).configure({
  ref: 'BranchesResponse',
})

export type BranchesResponse = typeof BranchesResponseSchema.infer

export const BranchesCountResponseSchema = type({ count: 'number.integer' }).configure({
  ref: 'BranchesCountResponse',
})

export type BranchesCountResponse = typeof BranchesCountResponseSchema.infer

export const ConnectionParametersSchema = type({
  database: type('string').describe('Database name\n'),
  password: type('string').describe('Password for the role\n'),
  role: type('string').describe('Role name\n'),
  host: type('string').describe('Hostname\n'),
  pooler_host: type('string').describe('Pooler hostname\n'),
}).configure({ ref: 'ConnectionParameters' })

export type ConnectionParameters = typeof ConnectionParametersSchema.infer

export const ConnectionDetailsSchema = type({
  connection_uri: type('string').describe(
    'The connection URI is defined as specified here: [Connection URIs](https://www.postgresql.org/docs/current/libpq-connect.html#LIBPQ-CONNSTRING-URIS)\nThe connection URI can be used to connect to a Postgres database with psql or defined in a DATABASE_URL environment variable.\nWhen creating a branch from a parent with more than one role or database, the response body does not include a connection URI.\n',
  ),
  connection_parameters: ConnectionParametersSchema,
}).configure({ ref: 'ConnectionDetails' })

export type ConnectionDetails = typeof ConnectionDetailsSchema.infer

export const ConnectionURIResponseSchema = type({
  uri: type('string').describe('The connection URI.\n'),
}).configure({ ref: 'ConnectionURIResponse' })

export type ConnectionURIResponse = typeof ConnectionURIResponseSchema.infer

export const EndpointStateSchema = type("'init' | 'active' | 'idle'")
  .describe('The state of the compute endpoint\n')
  .configure({ ref: 'EndpointState' })

export type EndpointState = typeof EndpointStateSchema.infer

export const EndpointSettingsDataSchema = type({
  'pg_settings?': PgSettingsDataSchema,
  'pgbouncer_settings?': PgbouncerSettingsDataSchema,
})
  .describe('A collection of settings for a compute endpoint')
  .configure({ ref: 'EndpointSettingsData' })

export type EndpointSettingsData = typeof EndpointSettingsDataSchema.infer

export const EndpointPoolerModeSchema = type("'transaction'")
  .describe('The connection pooler mode. Neon supports PgBouncer in `transaction` mode only.\n')
  .configure({ ref: 'EndpointPoolerMode' })

export type EndpointPoolerMode = typeof EndpointPoolerModeSchema.infer

export const EndpointSchema = type({
  host: type('string').describe(
    'The hostname of the compute endpoint. This is the hostname specified when connecting to a Neon database.\n',
  ),
  id: type('string')
    .and(/^[a-z0-9-]{1,60}$/)
    .describe(
      'The compute endpoint ID. Compute endpoint IDs have an `ep-` prefix. For example: `ep-little-smoke-851426`\n',
    ),
  project_id: type('string')
    .and(/^[a-z0-9-]{1,60}$/)
    .describe('The ID of the project to which the compute endpoint belongs\n'),
  branch_id: type('string')
    .and(/^[a-z0-9-]{1,60}$/)
    .describe('The ID of the branch that the compute endpoint is associated with\n'),
  autoscaling_limit_min_cu: ComputeUnitSchema.describe('The minimum number of Compute Units\n'),
  autoscaling_limit_max_cu: ComputeUnitSchema.describe('The maximum number of Compute Units\n'),
  region_id: type('string').describe('The region identifier\n'),
  type: EndpointTypeSchema,
  current_state: EndpointStateSchema,
  'pending_state?': EndpointStateSchema,
  settings: EndpointSettingsDataSchema,
  pooler_enabled: type('boolean').describe(
    'Whether connection pooling is enabled for the compute endpoint\n',
  ),
  pooler_mode: EndpointPoolerModeSchema,
  disabled: type('boolean').describe(
    'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
  ),
  passwordless_access: type('boolean').describe(
    'Whether to permit passwordless access to the compute endpoint\n',
  ),
  'last_active?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the compute endpoint was last active\n'),
  creation_source: type('string').describe('The compute endpoint creation source\n'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the compute endpoint was created\n'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the compute endpoint was last updated\n'),
  proxy_host: type('string').describe('DEPRECATED. Use the "host" property instead.\n'),
  suspend_timeout_seconds: SuspendTimeoutSecondsSchema,
  provisioner: ProvisionerSchema,
  'compute_release_version?': type('string').describe(
    "Attached compute's release version number.\n",
  ),
}).configure({ ref: 'Endpoint' })

export type Endpoint = typeof EndpointSchema.infer

export const EndpointCreateRequestSchema = type({
  endpoint: type({
    branch_id: type('string')
      .and(/^[a-z0-9-]{1,60}$/)
      .describe('The ID of the branch the compute endpoint will be associated with\n'),
    'region_id?': type('string').describe(
      "The region where the compute endpoint will be created. Only the project's `region_id` is permitted.\n",
    ),
    type: EndpointTypeSchema,
    'settings?': EndpointSettingsDataSchema,
    'autoscaling_limit_min_cu?': ComputeUnitSchema.describe(
      'The minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
    ),
    'autoscaling_limit_max_cu?': ComputeUnitSchema.describe(
      'The maximum number of Compute Units.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
    ),
    'provisioner?': ProvisionerSchema,
    'pooler_enabled?': type('boolean').describe(
      'Whether to enable connection pooling for the compute endpoint\n',
    ),
    'pooler_mode?': EndpointPoolerModeSchema,
    'disabled?': type('boolean').describe(
      'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
    ),
    'passwordless_access?': type('boolean').describe(
      'NOT YET IMPLEMENTED. Whether to permit passwordless access to the compute endpoint.\n',
    ),
    'suspend_timeout_seconds?': SuspendTimeoutSecondsSchema,
  }),
}).configure({ ref: 'EndpointCreateRequest' })

export type EndpointCreateRequest = typeof EndpointCreateRequestSchema.infer

export const EndpointUpdateRequestSchema = type({
  endpoint: type({
    'branch_id?': type('string')
      .and(/^[a-z0-9-]{1,60}$/)
      .describe(
        'DEPRECATED: This field will be removed in a future release.\nThe destination branch ID. The destination branch must not have an exsiting read-write endpoint.\n',
      ),
    'autoscaling_limit_min_cu?': ComputeUnitSchema.describe(
      'The minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
    ),
    'autoscaling_limit_max_cu?': ComputeUnitSchema.describe(
      'The maximum number of Compute Units.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
    ),
    'provisioner?': ProvisionerSchema,
    'settings?': EndpointSettingsDataSchema,
    'pooler_enabled?': type('boolean').describe(
      'Whether to enable connection pooling for the compute endpoint\n',
    ),
    'pooler_mode?': EndpointPoolerModeSchema,
    'disabled?': type('boolean').describe(
      'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
    ),
    'passwordless_access?': type('boolean').describe(
      'NOT YET IMPLEMENTED. Whether to permit passwordless access to the compute endpoint.\n',
    ),
    'suspend_timeout_seconds?': SuspendTimeoutSecondsSchema,
  }),
}).configure({ ref: 'EndpointUpdateRequest' })

export type EndpointUpdateRequest = typeof EndpointUpdateRequestSchema.infer

export const EndpointResponseSchema = type({ endpoint: EndpointSchema }).configure({
  ref: 'EndpointResponse',
})

export type EndpointResponse = typeof EndpointResponseSchema.infer

export const ConnectionURIsResponseSchema = type({
  connection_uris: type(ConnectionDetailsSchema).array(),
}).configure({ ref: 'ConnectionURIsResponse' })

export type ConnectionURIsResponse = typeof ConnectionURIsResponseSchema.infer

export const ConnectionURIsOptionalResponseSchema = type({
  'connection_uris?': type(ConnectionDetailsSchema).array(),
}).configure({ ref: 'ConnectionURIsOptionalResponse' })

export type ConnectionURIsOptionalResponse = typeof ConnectionURIsOptionalResponseSchema.infer

export const VPCEndpointSchema = type({ vpc_endpoint_id: 'string', label: 'string' }).configure({
  ref: 'VPCEndpoint',
})

export type VPCEndpoint = typeof VPCEndpointSchema.infer

export const VPCEndpointsResponseSchema = type({
  endpoints: type(VPCEndpointSchema).array(),
}).configure({ ref: 'VPCEndpointsResponse' })

export type VPCEndpointsResponse = typeof VPCEndpointsResponseSchema.infer

export const VPCEndpointDetailsSchema = type({
  vpc_endpoint_id: type('string').describe('The ID of the VPC endpoint'),
  label: type('string').describe('The custom descriptive label for the VPC endpoint'),
  state: type('string').describe(
    'The current state of the VPC endpoint. Possible values are\n`new` (just configured, pending acceptance) or `accepted`\n(VPC connection was accepted by Neon).\n',
  ),
  num_restricted_projects: type('number.integer').describe(
    'The number of projects that are restricted to use this VPC endpoint.\n',
  ),
  example_restricted_projects: type('string[]').describe(
    'A list of example projects that are restricted to use this VPC endpoint.\nThere are at most 3 projects in the list, even if more projects are restricted.\n',
  ),
}).configure({ ref: 'VPCEndpointDetails' })

export type VPCEndpointDetails = typeof VPCEndpointDetailsSchema.infer

export const VPCEndpointAssignmentSchema = type({ label: 'string' }).configure({
  ref: 'VPCEndpointAssignment',
})

export type VPCEndpointAssignment = typeof VPCEndpointAssignmentSchema.infer

export const EndpointsResponseSchema = type({ endpoints: type(EndpointSchema).array() }).configure({
  ref: 'EndpointsResponse',
})

export type EndpointsResponse = typeof EndpointsResponseSchema.infer

export const EndpointPasswordlessSessionAuthRequestSchema = type({
  session_id: 'string',
}).configure({ ref: 'EndpointPasswordlessSessionAuthRequest' })

export type EndpointPasswordlessSessionAuthRequest =
  typeof EndpointPasswordlessSessionAuthRequestSchema.infer

export const DurationSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .describe(
    'A Duration represents the elapsed time between two instants\nas an int64 nanosecond count. The representation limits the\nlargest representable duration to approximately 290 years.',
  )
  .configure({ ref: 'Duration' })

export type Duration = typeof DurationSchema.infer

export const StatementDataSchema = type({
  'fields?': 'string[]',
  'rows?': 'string[][]',
  truncated: 'boolean',
}).configure({ ref: 'StatementData' })

export type StatementData = typeof StatementDataSchema.infer

export const ExplainDataSchema = type({ 'QUERY PLAN': 'string' }).configure({ ref: 'ExplainData' })

export type ExplainData = typeof ExplainDataSchema.infer

export const StatementResultSchema = type({
  'data?': StatementDataSchema,
  'error?': 'string',
  'explain_data?': type(ExplainDataSchema).array(),
  query: 'string',
}).configure({ ref: 'StatementResult' })

export type StatementResult = typeof StatementResultSchema.infer

export const RoleSchema = type({
  branch_id: type('string')
    .and(/^[a-z0-9-]{1,60}$/)
    .describe('The ID of the branch to which the role belongs\n'),
  name: type('string').describe('The role name\n'),
  'password?': type('string').describe('The role password\n'),
  'protected?': type('boolean').describe('Whether or not the role is system-protected\n'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the role was created\n'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the role was last updated\n'),
}).configure({ ref: 'Role' })

export type Role = typeof RoleSchema.infer

export const RoleCreateRequestSchema = type({
  role: type({
    name: type('string').describe('The role name. Cannot exceed 63 bytes in length.\n'),
  }),
}).configure({ ref: 'RoleCreateRequest' })

export type RoleCreateRequest = typeof RoleCreateRequestSchema.infer

export const RoleResponseSchema = type({ role: RoleSchema }).configure({ ref: 'RoleResponse' })

export type RoleResponse = typeof RoleResponseSchema.infer

export const JWKSResponseSchema = type({ jwks: JWKSSchema }).configure({ ref: 'JWKSResponse' })

export type JWKSResponse = typeof JWKSResponseSchema.infer

export const RolesResponseSchema = type({ roles: type(RoleSchema).array() }).configure({
  ref: 'RolesResponse',
})

export type RolesResponse = typeof RolesResponseSchema.infer

export const RolePasswordResponseSchema = type({
  password: type('string').describe('The role password\n'),
}).configure({ ref: 'RolePasswordResponse' })

export type RolePasswordResponse = typeof RolePasswordResponseSchema.infer

export const PaymentSourceBankCardSchema = type({
  last4: type('string').describe('Last 4 digits of the card.\n'),
  'brand?': type(
    "'amex' | 'diners' | 'discover' | 'jcb' | 'mastercard' | 'unionpay' | 'unknown' | 'visa'",
  ).describe('Brand of credit card.\n'),
  'exp_month?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Credit card expiration month\n'),
  'exp_year?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Credit card expiration year\n'),
}).configure({ ref: 'PaymentSourceBankCard' })

export type PaymentSourceBankCard = typeof PaymentSourceBankCardSchema.infer

export const PaymentSourceSchema = type({
  type: type('string').describe('Type of payment source. E.g. "card".\n'),
  'card?': PaymentSourceBankCardSchema,
}).configure({ ref: 'PaymentSource' })

export type PaymentSource = typeof PaymentSourceSchema.infer

export const BillingAccountStateSchema = type(
  "'UNKNOWN' | 'active' | 'suspended' | 'deactivated' | 'deleted'",
)
  .describe('State of the billing account.\n')
  .configure({ ref: 'BillingAccountState' })

export type BillingAccountState = typeof BillingAccountStateSchema.infer

export const BillingPaymentMethodSchema = type(
  "'UNKNOWN' | 'none' | 'stripe' | 'direct_payment' | 'aws_mp' | 'azure_mp' | 'vercel_mp' | 'staff' | 'trial' | 'sponsorship'",
)
  .describe('Indicates whether and how an account makes payments.\n')
  .configure({ ref: 'BillingPaymentMethod' })

export type BillingPaymentMethod = typeof BillingPaymentMethodSchema.infer

export const BillingAccountSchema = type({
  state: BillingAccountStateSchema,
  payment_source: PaymentSourceSchema,
  subscription_type: BillingSubscriptionTypeSchema,
  payment_method: BillingPaymentMethodSchema,
  quota_reset_at_last: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The last time the quota was reset. Defaults to the date-time the account is created.\n',
  ),
  name: type('string').describe(
    'The full name of the individual or entity that owns the billing account. This name appears on invoices.',
  ),
  email: type('string').describe(
    'Billing email, to receive emails related to invoices and subscriptions.\n',
  ),
  address_city: type('string').describe('Billing address city.\n'),
  address_country: type('string').describe(
    'Billing address country code defined by ISO 3166-1 alpha-2.\n',
  ),
  'address_country_name?': type('string').describe('Billing address country name.\n'),
  address_line1: type('string').describe('Billing address line 1.\n'),
  address_line2: type('string').describe('Billing address line 2.\n'),
  address_postal_code: type('string').describe('Billing address postal code.\n'),
  address_state: type('string').describe('Billing address state or region.\n'),
  'orb_portal_url?': type('string').describe('Orb user portal url\n'),
  'tax_id?': type('string').describe(
    'The tax identification number for the billing account, displayed on invoices.\n',
  ),
  'tax_id_type?': type('string').describe(
    'The type of the tax identification number based on the country.\n',
  ),
}).configure({ ref: 'BillingAccount' })

export type BillingAccount = typeof BillingAccountSchema.infer

export const DatabaseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The database ID\n'),
  branch_id: type('string')
    .and(/^[a-z0-9-]{1,60}$/)
    .describe('The ID of the branch to which the database belongs\n'),
  name: type('string').describe('The database name\n'),
  owner_name: type('string').describe('The name of role that owns the database\n'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the database was created\n'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the database was last updated\n'),
}).configure({ ref: 'Database' })

export type Database = typeof DatabaseSchema.infer

export const DatabaseCreateRequestSchema = type({
  database: type({
    name: type('string').describe('The name of the datbase\n'),
    owner_name: type('string').describe('The name of the role that owns the database\n'),
  }),
}).configure({ ref: 'DatabaseCreateRequest' })

export type DatabaseCreateRequest = typeof DatabaseCreateRequestSchema.infer

export const DatabaseUpdateRequestSchema = type({
  database: type({
    'name?': type('string').describe('The name of the database\n'),
    'owner_name?': type('string').describe('The name of the role that owns the database\n'),
  }),
}).configure({ ref: 'DatabaseUpdateRequest' })

export type DatabaseUpdateRequest = typeof DatabaseUpdateRequestSchema.infer

export const DatabaseResponseSchema = type({ database: DatabaseSchema }).configure({
  ref: 'DatabaseResponse',
})

export type DatabaseResponse = typeof DatabaseResponseSchema.infer

export const DatabasesResponseSchema = type({ databases: type(DatabaseSchema).array() }).configure({
  ref: 'DatabasesResponse',
})

export type DatabasesResponse = typeof DatabasesResponseSchema.infer

export const MemberRoleSchema = type("'admin' | 'member'")
  .describe('The role of the organization member')
  .configure({ ref: 'MemberRole' })

export type MemberRole = typeof MemberRoleSchema.infer

export const InvitationSchema = type({
  id: 'string.uuid',
  email: type('string.email').describe('Email of the invited user'),
  org_id: type('string')
    .and(/^[a-z0-9-]{1,60}$/)
    .describe('Organization id as it is stored in Neon'),
  invited_by: type('string.uuid').describe('UUID for the user_id who extended the invitation'),
  invited_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the invitation was created'),
  role: MemberRoleSchema,
}).configure({ ref: 'Invitation' })

export type Invitation = typeof InvitationSchema.infer

export const MemberSchema = type({
  id: 'string.uuid',
  user_id: 'string.uuid',
  org_id: type('string').and(/^[a-z0-9-]{1,60}$/),
  role: MemberRoleSchema,
  'joined_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'Member' })

export type Member = typeof MemberSchema.infer

export const MemberUserInfoSchema = type({ email: 'string' }).configure({ ref: 'MemberUserInfo' })

export type MemberUserInfo = typeof MemberUserInfoSchema.infer

export const MemberWithUserSchema = type({
  member: MemberSchema,
  user: MemberUserInfoSchema,
}).configure({ ref: 'MemberWithUser' })

export type MemberWithUser = typeof MemberWithUserSchema.infer

export const OrganizationSchema = type({
  id: type('string').and(/^[a-z0-9-]{1,60}$/),
  name: 'string',
  handle: 'string',
  plan: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicting when the organization was created\n'),
  managed_by: type('string').describe(
    "Organizations created via the Console or the API are managed by `console`.\nOrganizations created by other methods can't be deleted via the Console or the API.\n",
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the organization was updated\n'),
}).configure({ ref: 'Organization' })

export type Organization = typeof OrganizationSchema.infer

export const OrganizationsResponseSchema = type({
  organizations: type(OrganizationSchema).array(),
}).configure({ ref: 'OrganizationsResponse' })

export type OrganizationsResponse = typeof OrganizationsResponseSchema.infer

export const OrganizationsUpdateRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'OrganizationsUpdateRequest' })

export type OrganizationsUpdateRequest = typeof OrganizationsUpdateRequestSchema.infer

export const OrganizationInvitationsResponseSchema = type({
  invitations: type(InvitationSchema).array(),
}).configure({ ref: 'OrganizationInvitationsResponse' })

export type OrganizationInvitationsResponse = typeof OrganizationInvitationsResponseSchema.infer

export const OrganizationInviteCreateRequestSchema = type({
  email: type('string.email')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
  role: MemberRoleSchema,
}).configure({ ref: 'OrganizationInviteCreateRequest' })

export type OrganizationInviteCreateRequest = typeof OrganizationInviteCreateRequestSchema.infer

export const OrganizationInvitesCreateRequestSchema = type({
  invitations: type(OrganizationInviteCreateRequestSchema).array(),
}).configure({ ref: 'OrganizationInvitesCreateRequest' })

export type OrganizationInvitesCreateRequest = typeof OrganizationInvitesCreateRequestSchema.infer

export const OrganizationInviteUpdateRequestSchema = type({
  'email?': 'string.email',
  'role?': MemberRoleSchema,
  'resend?': 'boolean',
}).configure({ ref: 'OrganizationInviteUpdateRequest' })

export type OrganizationInviteUpdateRequest = typeof OrganizationInviteUpdateRequestSchema.infer

export const OrganizationGuestSchema = type({
  permission_id: 'string',
  user_email: 'string',
  project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
  project_name: 'string',
})
  .describe(
    'Details of an organization guest, who is not directly a member of\nan organization but has been shared one of the projects it owns\n',
  )
  .configure({ ref: 'OrganizationGuest' })

export type OrganizationGuest = typeof OrganizationGuestSchema.infer

export const OrganizationGuestsResponseSchema = type(OrganizationGuestSchema)
  .array()
  .describe('A list of details for guests of an organization\n')
  .configure({ ref: 'OrganizationGuestsResponse' })

export type OrganizationGuestsResponse = typeof OrganizationGuestsResponseSchema.infer

export const OrganizationMemberUpdateRequestSchema = type({ role: MemberRoleSchema }).configure({
  ref: 'OrganizationMemberUpdateRequest',
})

export type OrganizationMemberUpdateRequest = typeof OrganizationMemberUpdateRequestSchema.infer

export const OrganizationMembersResponseSchema = type({
  members: type(MemberWithUserSchema).array(),
}).configure({ ref: 'OrganizationMembersResponse' })

export type OrganizationMembersResponse = typeof OrganizationMembersResponseSchema.infer

export const InvitationCreateRequestSchema = type({
  email: type('string').describe('Email to invite'),
  role: MemberRoleSchema,
}).configure({ ref: 'InvitationCreateRequest' })

export type InvitationCreateRequest = typeof InvitationCreateRequestSchema.infer

export const OrganizationCreateRequestSchema = type({
  organization: type({
    'name?': type('string')
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
      .describe('The organization name'),
    'invitations?': type(InvitationCreateRequestSchema)
      .array()
      .describe('Emails with roles to invite to the organization'),
  }),
  subscription_type: BillingSubscriptionTypeSchema,
}).configure({ ref: 'OrganizationCreateRequest' })

export type OrganizationCreateRequest = typeof OrganizationCreateRequestSchema.infer

export const OrganizationLimitsSchema = type({
  limits: LimitsSchema,
  features: FeaturesSchema,
}).configure({ ref: 'OrganizationLimits' })

export type OrganizationLimits = typeof OrganizationLimitsSchema.infer

export const RegionResponseSchema = type({
  region_id: type('string').describe('The region ID as used in other API endpoints'),
  name: type('string').describe('A short description of the region.'),
  default: type('boolean').describe('Whether this region is used by default in new projects.'),
  geo_lat: type('string').describe(
    'The geographical latitude (approximate) for the region. Empty if unknown.',
  ),
  geo_long: type('string').describe(
    'The geographical longitude (approximate) for the region. Empty if unknown.',
  ),
}).configure({ ref: 'RegionResponse' })

export type RegionResponse = typeof RegionResponseSchema.infer

export const ActiveRegionsResponseSchema = type({
  regions: type(RegionResponseSchema).array().describe('The list of active regions'),
}).configure({ ref: 'ActiveRegionsResponse' })

export type ActiveRegionsResponse = typeof ActiveRegionsResponseSchema.infer

export const IdentityProviderIdSchema = type(
  "'github' | 'google' | 'hasura' | 'microsoft' | 'microsoftv2' | 'vercelmp' | 'keycloak' | 'test'",
)
  .describe('Identity provider id from keycloak')
  .configure({ ref: 'IdentityProviderId' })

export type IdentityProviderId = typeof IdentityProviderIdSchema.infer

export const CurrentUserAuthAccountSchema = type({
  email: 'string',
  image: 'string',
  login: type('string').describe('DEPRECATED. Use `email` field.\n'),
  name: 'string',
  provider: IdentityProviderIdSchema,
}).configure({ ref: 'CurrentUserAuthAccount' })

export type CurrentUserAuthAccount = typeof CurrentUserAuthAccountSchema.infer

export const LinkedAuthAccountSchema = type({
  provider: IdentityProviderIdSchema,
  provider_display_name: 'string',
  username: 'string',
}).configure({ ref: 'LinkedAuthAccount' })

export type LinkedAuthAccount = typeof LinkedAuthAccountSchema.infer

export const UpdateUserInfoRequestSchema = type({
  'email?': 'string',
  id: 'string.uuid',
  'image?': type('string').describe('DEPRECATED. This field is ignored.\n'),
  'first_name?': 'string',
  'last_name?': 'string',
  'password?': 'string',
  'new_password?': 'string',
}).configure({ ref: 'UpdateUserInfoRequest' })

export type UpdateUserInfoRequest = typeof UpdateUserInfoRequestSchema.infer

export const CurrentUserInfoResponseSchema = type({
  active_seconds_limit: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Control plane observes active endpoints of a user this amount of wall-clock time.\n',
    ),
  billing_account: BillingAccountSchema,
  auth_accounts: type(CurrentUserAuthAccountSchema).array(),
  email: 'string',
  id: 'string',
  image: 'string',
  login: type('string').describe('DEPRECATED. Use `email` field.\n'),
  name: 'string',
  last_name: 'string',
  projects_limit: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  branches_limit: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  max_autoscaling_limit: ComputeUnitSchema,
  'compute_seconds_limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  plan: 'string',
}).configure({ ref: 'CurrentUserInfoResponse' })

export type CurrentUserInfoResponse = typeof CurrentUserInfoResponseSchema.infer

export const ConvertUserToOrgRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
}).configure({ ref: 'ConvertUserToOrgRequest' })

export type ConvertUserToOrgRequest = typeof ConvertUserToOrgRequestSchema.infer

export const CurrentUserInfoAuthResponseSchema = type({
  password_stored: 'boolean',
  auth_accounts: type(CurrentUserAuthAccountSchema).array(),
  linked_accounts: type(LinkedAuthAccountSchema).array(),
  provider: 'string',
}).configure({ ref: 'CurrentUserInfoAuthResponse' })

export type CurrentUserInfoAuthResponse = typeof CurrentUserInfoAuthResponseSchema.infer

export const TransferProjectsToOrganizationRequestSchema = type({
  org_id: type('string').and(/^[a-z0-9-]{1,60}$/),
  project_ids: type(type(type('string').and(/^[a-z0-9-]{1,60}$/)).array())
    .and(type('1 <= unknown[] <= 400'))
    .describe('The list of projects ids to transfer. Maximum of 400 project ids'),
}).configure({ ref: 'TransferProjectsToOrganizationRequest' })

export type TransferProjectsToOrganizationRequest =
  typeof TransferProjectsToOrganizationRequestSchema.infer

export const VerifyUserPasswordRequestSchema = type({ password: 'string' }).configure({
  ref: 'VerifyUserPasswordRequest',
})

export type VerifyUserPasswordRequest = typeof VerifyUserPasswordRequestSchema.infer

export const HealthCheckSchema = type({
  status: type('string').describe('Service status'),
}).configure({ ref: 'HealthCheck' })

export type HealthCheck = typeof HealthCheckSchema.infer

export const LimitsUnsatisfiedResponseSchema = type({
  limits: type(type({ name: 'string', expected: 'string', actual: 'string' })).array(),
}).configure({ ref: 'LimitsUnsatisfiedResponse' })

export type LimitsUnsatisfiedResponse = typeof LimitsUnsatisfiedResponseSchema.infer

export const ProjectsWithIntegrationResponseSchema = type({
  projects: type(
    type({ id: type('string').and(/^[a-z0-9-]{1,60}$/), integration: 'string' }),
  ).array(),
}).configure({ ref: 'ProjectsWithIntegrationResponse' })

export type ProjectsWithIntegrationResponse = typeof ProjectsWithIntegrationResponseSchema.infer

export const UserDeletionConditionNameSchema = type(
  "'project_count' | 'org_admin_membership_count' | 'subscription_type'",
).configure({ ref: 'UserDeletionConditionName' })

export type UserDeletionConditionName = typeof UserDeletionConditionNameSchema.infer

export const OrgDeletionConditionNameSchema = type("'project_count'").configure({
  ref: 'OrgDeletionConditionName',
})

export type OrgDeletionConditionName = typeof OrgDeletionConditionNameSchema.infer

export const IdentitySupportedAuthProviderSchema = type("'mock' | 'stack'").configure({
  ref: 'IdentitySupportedAuthProvider',
})

export type IdentitySupportedAuthProvider = typeof IdentitySupportedAuthProviderSchema.infer

export const IdentityIntegrationSchema = type({
  auth_provider: 'string',
  auth_provider_project_id: 'string',
  branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
  db_name: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'IdentityIntegration' })

export type IdentityIntegration = typeof IdentityIntegrationSchema.infer

export const ListProjectIdentityIntegrationsResponseSchema = type({
  data: type(IdentityIntegrationSchema).array(),
}).configure({ ref: 'ListProjectIdentityIntegrationsResponse' })

export type ListProjectIdentityIntegrationsResponse =
  typeof ListProjectIdentityIntegrationsResponseSchema.infer

export const ErrorCodeSchema = type('string').configure({ ref: 'ErrorCode' })

export type ErrorCode = typeof ErrorCodeSchema.infer

export const GeneralErrorSchema = type({
  'request_id?': 'string',
  code: ErrorCodeSchema,
  message: type('string').describe('Error message'),
})
  .describe('General Error')
  .configure({ ref: 'GeneralError' })

export type GeneralError = typeof GeneralErrorSchema.infer

export const BranchOperationsSchema = type(BranchResponseSchema)
  .and(OperationsResponseSchema)
  .configure({ ref: 'BranchOperations' })

export type BranchOperations = typeof BranchOperationsSchema.infer

export const EndpointOperationsSchema = type(EndpointResponseSchema)
  .and(OperationsResponseSchema)
  .configure({ ref: 'EndpointOperations' })

export type EndpointOperations = typeof EndpointOperationsSchema.infer

export const DatabaseOperationsSchema = type(DatabaseResponseSchema)
  .and(OperationsResponseSchema)
  .configure({ ref: 'DatabaseOperations' })

export type DatabaseOperations = typeof DatabaseOperationsSchema.infer

export const RoleOperationsSchema = type(RoleResponseSchema)
  .and(OperationsResponseSchema)
  .configure({ ref: 'RoleOperations' })

export type RoleOperations = typeof RoleOperationsSchema.infer

export const JWKSCreationOperationSchema = type(JWKSResponseSchema)
  .and(OperationsResponseSchema)
  .configure({ ref: 'JWKSCreationOperation' })

export type JWKSCreationOperation = typeof JWKSCreationOperationSchema.infer

export const SupportTicketSeveritySchema = type("'low' | 'normal' | 'high' | 'critical'").configure(
  { ref: 'SupportTicketSeverity' },
)

export type SupportTicketSeverity = typeof SupportTicketSeveritySchema.infer

export const AnnotationObjectDataSchema = type({ type: 'string', id: 'string' }).configure({
  ref: 'AnnotationObjectData',
})

export type AnnotationObjectData = typeof AnnotationObjectDataSchema.infer

export const AnnotationValueDataSchema = type({ '[string]': 'string' })
  .describe('Annotation properties.')
  .configure({ ref: 'AnnotationValueData' })

export type AnnotationValueData = typeof AnnotationValueDataSchema.infer

export const AnnotationDataSchema = type({
  object: AnnotationObjectDataSchema,
  value: AnnotationValueDataSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'AnnotationData' })

export type AnnotationData = typeof AnnotationDataSchema.infer

export const AnnotationCreateValueRequestSchema = type({
  'annotation_value?': AnnotationValueDataSchema,
}).configure({ ref: 'AnnotationCreateValueRequest' })

export type AnnotationCreateValueRequest = typeof AnnotationCreateValueRequestSchema.infer

export const AnnotationResponseSchema = type({ annotation: AnnotationDataSchema }).configure({
  ref: 'AnnotationResponse',
})

export type AnnotationResponse = typeof AnnotationResponseSchema.infer

export const AnnotationsMapResponseSchema = type({
  annotations: type({ '[string]': AnnotationDataSchema }),
}).configure({ ref: 'AnnotationsMapResponse' })

export type AnnotationsMapResponse = typeof AnnotationsMapResponseSchema.infer

export const ProjectsApplicationsMapResponseSchema = type({
  applications: type({ '[string]': type("'vercel' | 'github' | 'datadog'").array() }),
})
  .describe('A map where key is a project ID and a value is a list of installed applications.\n')
  .configure({ ref: 'ProjectsApplicationsMapResponse' })

export type ProjectsApplicationsMapResponse = typeof ProjectsApplicationsMapResponseSchema.infer

export const ProjectsIntegrationsMapResponseSchema = type({
  integrations: type({ '[string]': type("'vercel' | 'github' | 'datadog'").array() }),
})
  .describe('A map where key is a project ID and a value is a list of installed integrations.\n')
  .configure({ ref: 'ProjectsIntegrationsMapResponse' })

export type ProjectsIntegrationsMapResponse = typeof ProjectsIntegrationsMapResponseSchema.infer

export const CursorPaginationSchema = type({
  'next?': 'string',
  'previous?': 'string',
  'sort_by?': 'string',
  'sort_order?': 'string',
})
  .describe(
    'To paginate the response, issue an initial request with `limit` value. Then, add the value returned in the response `.pagination.next` attribute into the request under the `cursor` query parameter to the subsequent request to retrieve next page in pagination. Using `.pagination.previous` as cursor will return the previous page. The contents on cursor `next` and `previous` are opaque, clients are not expected to make any assumptions on the format of the data inside the cursor.',
  )
  .configure({ ref: 'CursorPagination' })

export type CursorPagination = typeof CursorPaginationSchema.infer

export const CursorPaginationResponseSchema = type({
  'pagination?': CursorPaginationSchema,
}).configure({ ref: 'CursorPaginationResponse' })

export type CursorPaginationResponse = typeof CursorPaginationResponseSchema.infer

export const CursorParamParamsSchema = resolver(type('string'))
export const LimitParamParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 10000'),
)
export const SortOrderParamParamsSchema = resolver(type("'asc' | 'desc'"))

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'The Neon API requires an API key to authorize your requests, which you can enter below.\nRefer to our documentation to find out how to generate and use [API keys](https://neon.tech/docs/manage/api-keys).\n',
}
export const CookieAuthSecurityScheme = { type: 'apiKey', in: 'cookie', name: 'zenith' }
export const TokenCookieAuthSecurityScheme = {
  type: 'apiKey',
  in: 'cookie',
  name: 'keycloak_token',
}

export const ListOperationsResponse = {
  description: 'Returned a list of operations\n',
  content: {
    'application/json': {
      schema: resolver(type(OperationsResponseSchema).and(PaginationResponseSchema)),
    },
  },
}
export const CreatedProjectResponse = {
  description:
    'Created a project.\nThe project includes a connection URI with a database, password, and role.\nAt least one non-protected role is created with a password.\nWait until the operations are finished before attempting to connect to a project database.\n',
  content: {
    'application/json': {
      schema: resolver(
        type(
          type(
            type(
              type(
                type(type(ProjectResponseSchema).and(ConnectionURIsResponseSchema)).and(
                  RolesResponseSchema,
                ),
              ).and(DatabasesResponseSchema),
            ).and(OperationsResponseSchema),
          ).and(BranchResponseSchema),
        ).and(EndpointsResponseSchema),
      ),
    },
  },
}
export const CreatedBranchResponse = {
  description: 'Created a branch. An endpoint is only created if it was specified in the request.',
  content: {
    'application/json': {
      schema: resolver(
        type(
          type(
            type(
              type(type(BranchResponseSchema).and(EndpointsResponseSchema)).and(
                OperationsResponseSchema,
              ),
            ).and(RolesResponseSchema),
          ).and(DatabasesResponseSchema),
        ).and(ConnectionURIsOptionalResponseSchema),
      ),
    },
  },
}
export const GeneralErrorResponse = {
  description: 'General Error',
  content: { 'application/json': { schema: resolver(GeneralErrorSchema) } },
}
export const HealthCheckResponse = {
  description: 'Service is running',
  content: { 'application/json': { schema: resolver(HealthCheckSchema) } },
}
