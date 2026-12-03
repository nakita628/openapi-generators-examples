import { t } from 'elysia'

export const FeaturesSchema = t.Record(t.String(), t.Boolean())

export const FeatureFlagsSchema = t.Record(t.String(), t.Union([t.Boolean(), t.String()]))

export const ComputeUnitSchema = t.Number({ minimum: 0.25 })

export const ProvisionerSchema = t.String({
  description:
    'The Neon compute provisioner.\nSpecify the `k8s-neonvm` provisioner to create a compute endpoint that supports Autoscaling.\n\nProvisioner can be one of the following values:\n* k8s-pod\n* k8s-neonvm\n\nClients must expect, that any string value that is not documented in the description above should be treated as a error. UNKNOWN value if safe to treat as an error too.\n',
})

export const PaginationSchema = t.Object(
  { cursor: t.String({ minLength: 1 }) },
  {
    example: { cursor: '2022-12-07T00:45:05.262011Z' },
    description:
      'Cursor based pagination is used. The user must pass the cursor as is to the backend.\nFor more information about cursor based pagination, see\nhttps://learn.microsoft.com/en-us/ef/core/querying/pagination#keyset-pagination\n',
  },
)

export const PaginationResponseSchema = t.Object({ pagination: t.Optional(PaginationSchema) })

export const EmptyResponseSchema = t.Object({}, { description: 'Empty response.' })

export const AddProjectJWKSRequestSchema = t.Object(
  {
    jwks_url: t.String({ description: 'The URL that lists the JWKS' }),
    provider_name: t.String({
      description: 'The name of the authentication provider (e.g., Clerk, Stytch, Auth0)',
    }),
    branch_id: t.Optional(t.String({ pattern: '^[a-z0-9-]{1,60}$', description: 'Branch ID' })),
    jwt_audience: t.Optional(
      t.String({ description: 'The name of the required JWT Audience to be used' }),
    ),
    role_names: t.Array(t.String(), {
      minItems: 1,
      maxItems: 10,
      description: 'The roles the JWKS should be mapped to',
    }),
  },
  { description: 'Add a new JWKS to a specific endpoint of a project' },
)

export const JWKSSchema = t.Object({
  id: t.String({ description: 'JWKS ID' }),
  project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$', description: 'Project ID' }),
  branch_id: t.Optional(t.String({ pattern: '^[a-z0-9-]{1,60}$', description: 'Branch ID' })),
  jwks_url: t.String({ description: 'The URL that lists the JWKS' }),
  provider_name: t.String({
    description: 'The name of the authentication provider (e.g., Clerk, Stytch, Auth0)',
  }),
  created_at: t.Date({ description: 'The date and time when the JWKS was created' }),
  updated_at: t.Date({ description: 'The date and time when the JWKS was last modified' }),
  jwt_audience: t.Optional(
    t.String({ description: 'The name of the required JWT Audience to be used' }),
  ),
})

export const ProjectJWKSResponseSchema = t.Object(
  { jwks: t.Array(JWKSSchema) },
  { description: 'The list of configured JWKS definitions for a project' },
)

export const ApiKeyCreateRequestSchema = t.Object({
  key_name: t.String({
    maxLength: 64,
    description: 'A user-specified API key name. This value is required when creating an API key.',
  }),
})

export const OrgApiKeyCreateRequestSchema = t.Intersect([
  ApiKeyCreateRequestSchema,
  t.Object({
    project_id: t.Optional(
      t.String({
        pattern: '^[a-z0-9-]{1,60}$',
        description: 'If set, the API key can access only this project',
      }),
    ),
  }),
])

export const ApiKeyCreateResponseSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The API key ID' }),
  key: t.String({ description: 'The generated 64-bit token required to access the Neon API' }),
  name: t.String({ description: 'The user-specified API key name' }),
  created_at: t.Date({ description: 'A timestamp indicating when the API key was created' }),
  created_by: t.String({ format: 'uuid', description: 'ID of the user who created this API key' }),
})

export const OrgApiKeyCreateResponseSchema = t.Intersect([
  ApiKeyCreateResponseSchema,
  t.Object({
    project_id: t.Optional(
      t.String({
        pattern: '^[a-z0-9-]{1,60}$',
        description: 'If set, the API key can access only this project',
      }),
    ),
  }),
])

export const ApiKeyRevokeResponseSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The API key ID' }),
  name: t.String({ description: 'The user-specified API key name' }),
  created_at: t.Date({ description: 'A timestamp indicating when the API key was created' }),
  created_by: t.String({ format: 'uuid', description: 'ID of the user who created this API key' }),
  last_used_at: t.Optional(
    t.Union([
      t.Date({ description: 'A timestamp indicating when the API was last used' }),
      t.Null(),
    ]),
  ),
  last_used_from_addr: t.String({
    description: 'The IP address from which the API key was last used',
  }),
  revoked: t.Boolean({
    description: 'A `true` or `false` value indicating whether the API key is revoked',
  }),
})

export const OrgApiKeyRevokeResponseSchema = t.Intersect([
  ApiKeyRevokeResponseSchema,
  t.Object({
    project_id: t.Optional(
      t.String({
        pattern: '^[a-z0-9-]{1,60}$',
        description: 'If set, the API key can access only this project',
      }),
    ),
  }),
])

export const ApiKeyCreatorDataSchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'ID of the user who created this API key' }),
    name: t.String({ description: 'The name of the user.' }),
    image: t.String({ description: "The URL to the user's avatar image." }),
  },
  { description: 'The user data of the user that created this API key.' },
)

export const ApiKeysListResponseItemSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The API key ID' }),
  name: t.String({ description: 'The user-specified API key name' }),
  created_at: t.Date({ description: 'A timestamp indicating when the API key was created' }),
  created_by: ApiKeyCreatorDataSchema,
  last_used_at: t.Optional(
    t.Union([
      t.Date({ description: 'A timestamp indicating when the API was last used' }),
      t.Null(),
    ]),
  ),
  last_used_from_addr: t.String({
    description: 'The IP address from which the API key was last used',
  }),
})

export const OrgApiKeysListResponseItemSchema = t.Intersect([
  ApiKeysListResponseItemSchema,
  t.Object({
    project_id: t.Optional(
      t.String({
        pattern: '^[a-z0-9-]{1,60}$',
        description: 'If set, the API key can access only this project',
      }),
    ),
  }),
])

export const OperationActionSchema = t.UnionEnum(
  [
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
  ],
  { description: 'The action performed by the operation', default: undefined },
)

export const OperationStatusSchema = t.UnionEnum(
  ['scheduling', 'running', 'finished', 'failed', 'error', 'cancelling', 'cancelled', 'skipped'],
  { description: 'The status of the operation', default: undefined },
)

export const OperationSchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'The operation ID' }),
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$', description: 'The Neon project ID' }),
    branch_id: t.Optional(t.String({ pattern: '^[a-z0-9-]{1,60}$', description: 'The branch ID' })),
    endpoint_id: t.Optional(
      t.String({ pattern: '^[a-z0-9-]{1,60}$', description: 'The endpoint ID' }),
    ),
    action: OperationActionSchema,
    status: OperationStatusSchema,
    error: t.Optional(t.String({ description: 'The error that occured' })),
    failures_count: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of times the operation failed',
    }),
    retry_at: t.Optional(
      t.Date({ description: 'A timestamp indicating when the operation was last retried' }),
    ),
    created_at: t.Date({ description: 'A timestamp indicating when the operation was created' }),
    updated_at: t.Date({
      description: 'A timestamp indicating when the operation status was last updated',
    }),
    total_duration_ms: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The total duration of the operation in milliseconds',
    }),
  },
  {
    example: [
      {
        id: 'a07f8772-1877-4da9-a939-3a3ae62d1d8d',
        project_id: 'spring-example-302709',
        branch_id: 'br-wispy-meadow-118737',
        endpoint_id: 'ep-silent-smoke-806639',
        action: 'create_branch',
        status: 'running',
        failures_count: 0,
        created_at: '2022-11-08T23:33:16Z',
        updated_at: '2022-11-08T23:33:20Z',
        total_duration_ms: 400,
      },
      {
        id: 'd8ac46eb-a757-42b1-9907-f78322ee394e',
        project_id: 'spring-example-302709',
        branch_id: 'br-wispy-meadow-118737',
        endpoint_id: 'ep-silent-smoke-806639',
        action: 'start_compute',
        status: 'finished',
        failures_count: 0,
        created_at: '2022-11-15T20:02:00Z',
        updated_at: '2022-11-15T20:02:02Z',
        total_duration_ms: 200,
      },
    ],
  },
)

export const OperationResponseSchema = t.Object({ operation: OperationSchema })

export const OperationsResponseSchema = t.Object({ operations: t.Array(OperationSchema) })

export const PgSettingsDataSchema = t.Record(t.String(), t.String(), {
  description: 'A raw representation of Postgres settings',
})

export const PgbouncerSettingsDataSchema = t.Record(t.String(), t.String(), {
  description: 'A raw representation of PgBouncer settings',
})

export const SuspendTimeoutSecondsSchema = t.Integer({
  format: 'int64',
  minimum: -1,
  maximum: 604800,
  description:
    'Duration of inactivity in seconds after which the compute endpoint is\nautomatically suspended. The value `0` means use the default value.\nThe value `-1` means never suspend. The default value is `300` seconds (5 minutes).\nThe minimum value is `60` seconds (1 minute).\nThe maximum value is `604800` seconds (1 week). For more information, see\n[Scale to zero configuration](https://neon.tech/docs/manage/endpoints#scale-to-zero-configuration).\n',
})

export const DefaultEndpointSettingsSchema = t.Object(
  {
    pg_settings: t.Optional(PgSettingsDataSchema),
    pgbouncer_settings: t.Optional(PgbouncerSettingsDataSchema),
    autoscaling_limit_min_cu: t.Optional(ComputeUnitSchema),
    autoscaling_limit_max_cu: t.Optional(ComputeUnitSchema),
    suspend_timeout_seconds: t.Optional(SuspendTimeoutSecondsSchema),
  },
  { additionalProperties: t.String(), description: 'A collection of settings for a Neon endpoint' },
)

export const ProjectQuotaSchema = t.Object(
  {
    active_time_seconds: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          "The total amount of wall-clock time allowed to be spent by the project's compute endpoints.\n",
      }),
    ),
    compute_time_seconds: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          "The total amount of CPU seconds allowed to be spent by the project's compute endpoints.\n",
      }),
    ),
    written_data_bytes: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: "Total amount of data written to all of a project's branches.\n",
      }),
    ),
    data_transfer_bytes: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          "Total amount of data transferred from all of a project's branches using the proxy.\n",
      }),
    ),
    logical_size_bytes: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: "Limit on the logical size of every project's branch.\n",
      }),
    ),
  },
  {
    description:
      "Per-project consumption quota. If the quota is exceeded, all active computes\nare automatically suspended and it will not be possible to start them with\nan API method call or incoming proxy connections. The only exception is\n`logical_size_bytes`, which is applied on per-branch basis, i.e., only the\ncompute on the branch that exceeds the `logical_size` quota will be suspended.\n\nQuotas are enforced based on per-project consumption metrics with the same names,\nwhich are reset at the end of each billing period (the first day of the month).\nLogical size is also an exception in this case, as it represents the total size\nof data stored in a branch, so it is not reset.\n\nA zero or empty quota value means 'unlimited'.\n",
  },
)

export const AllowedIpsSchema = t.Object(
  {
    ips: t.Optional(
      t.Array(t.String(), {
        description: 'A list of IP addresses that are allowed to connect to the endpoint.',
      }),
    ),
    protected_branches_only: t.Optional(
      t.Boolean({ description: 'If true, the list will be applied only to protected branches.' }),
    ),
  },
  {
    description:
      'A list of IP addresses that are allowed to connect to the compute endpoint.\nIf the list is empty or not set, all IP addresses are allowed.\nIf protected_branches_only is true, the list will be applied only to protected branches.\n',
  },
)

export const MaintenanceWindowSchema = t.Object(
  {
    weekdays: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description:
        'A list of weekdays when the maintenance window is active.\nEncoded as ints, where 1 - Monday, and 7 - Sunday.\n',
    }),
    start_time: t.String({
      description: 'Start time of the maintenance window, in the format of "HH:MM". Uses UTC.\n',
    }),
    end_time: t.String({
      description: 'End time of the maintenance window, in the format of "HH:MM". Uses UTC.\n',
    }),
  },
  {
    description:
      "A maintenance window is a time period during which Neon may perform maintenance on the project's infrastructure.\nDuring this time, the project's compute endpoints may be unavailable and existing connections can be\ninterrupted.\n",
  },
)

export const ProjectSettingsDataSchema = t.Object({
  quota: t.Optional(ProjectQuotaSchema),
  allowed_ips: t.Optional(AllowedIpsSchema),
  enable_logical_replication: t.Optional(
    t.Boolean({
      description:
        'Sets wal_level=logical for all compute endpoints in this project.\nAll active endpoints will be suspended.\nOnce enabled, logical replication cannot be disabled.\n',
    }),
  ),
  maintenance_window: t.Optional(MaintenanceWindowSchema),
  block_public_connections: t.Optional(
    t.Boolean({
      description:
        'When set, connections from the public internet\nare disallowed. This supersedes the AllowedIPs list.\nThis parameter is under active development and its semantics may change in the future.\n',
    }),
  ),
  block_vpc_connections: t.Optional(
    t.Boolean({
      description:
        'When set, connections using VPC endpoints are disallowed.\nThis parameter is under active development and its semantics may change in the future.\n',
    }),
  ),
})

export const PgVersionSchema = t.Integer({
  minimum: 14,
  maximum: 17,
  description:
    'The major Postgres version number. Currently supported versions are `14`, `15`, `16`, and `17`.',
  default: 17,
})

export const ProjectListItemSchema = t.Object(
  {
    id: t.String({ pattern: '^[a-z0-9-]{1,60}$', description: 'The project ID' }),
    platform_id: t.String({
      description:
        'The cloud platform identifier. Currently, only AWS is supported, for which the identifier is `aws`.\n',
    }),
    region_id: t.String({ description: 'The region identifier\n' }),
    name: t.String({ description: 'The project name\n' }),
    provisioner: ProvisionerSchema,
    default_endpoint_settings: t.Optional(DefaultEndpointSettingsSchema),
    settings: t.Optional(ProjectSettingsDataSchema),
    pg_version: PgVersionSchema,
    proxy_host: t.String({
      description:
        'The proxy host for the project. This value combines the `region_id`, the `platform_id`, and the Neon domain (`neon.tech`).\n',
    }),
    branch_logical_size_limit: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The logical size limit for a branch. The value is in MiB.\n',
    }),
    branch_logical_size_limit_bytes: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The logical size limit for a branch. The value is in B.\n',
    }),
    store_passwords: t.Boolean({
      description:
        'Whether or not passwords are stored for roles in the Neon project. Storing passwords facilitates access to Neon features that require authorization.\n',
    }),
    active_time: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'Control plane observed endpoints of this project being active this amount of wall-clock time.\n',
    }),
    cpu_used_sec: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'DEPRECATED. Use data from the getProject endpoint instead.\n',
      deprecated: true,
    }),
    maintenance_starts_at: t.Optional(
      t.Date({
        description:
          'A timestamp indicating when project maintenance begins. If set, the project is placed into maintenance mode at this time.\n',
      }),
    ),
    creation_source: t.String({ description: 'The project creation source\n' }),
    created_at: t.Date({ description: 'A timestamp indicating when the project was created\n' }),
    updated_at: t.Date({
      description: 'A timestamp indicating when the project was last updated\n',
    }),
    synthetic_storage_size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The current space occupied by the project in storage, in bytes. Synthetic storage size combines the logical data size and Write-Ahead Log (WAL) size for all branches in a project.\n',
      }),
    ),
    quota_reset_at: t.Optional(
      t.Date({
        description:
          'DEPRECATED. Use `consumption_period_end` from the getProject endpoint instead.\nA timestamp indicating when the project quota resets\n',
        deprecated: true,
      }),
    ),
    owner_id: t.String(),
    compute_last_active_at: t.Optional(
      t.Date({
        description:
          'The most recent time when any endpoint of this project was active.\n\nOmitted when observed no actitivy for endpoints of this project.\n',
      }),
    ),
    org_id: t.Optional(
      t.String({
        pattern: '^[a-z0-9-]{1,60}$',
        description:
          'Organization id if a project belongs to organization.\nPermissions for the project will be given to organization members as defined by the organization admins.\nThe permissions of the project do not depend on the user that created the project if a project belongs to an organization.\n',
      }),
    ),
  },
  {
    example: {
      id: 'spring-example-302709',
      platform_id: 'aws',
      region_id: 'aws-us-east-2',
      name: 'spring-example-302709',
      provisioner: 'k8s-pod',
      pg_version: 15,
      proxy_host: 'us-east-2.aws.neon.tech',
      store_passwords: true,
      creation_source: 'console',
      created_at: '2022-12-13T01:30:55Z',
      updated_at: '2022-12-13T01:30:55Z',
    },
    description:
      'Essential data about the project. Full data is available at the getProject endpoint.\n',
  },
)

export const BillingSubscriptionTypeSchema = t.UnionEnum(
  [
    'UNKNOWN',
    'direct_sales',
    'aws_marketplace',
    'free_v2',
    'launch',
    'scale',
    'business',
    'vercel_pg_legacy',
  ],
  {
    description:
      'Type of subscription to Neon Cloud.\nNotice that for users without billing account this will be "UNKNOWN"\n',
    default: undefined,
  },
)

export const ProjectOwnerDataSchema = t.Object({
  email: t.String(),
  name: t.String(),
  branches_limit: t.Integer({ maximum: 9007199254740991 }),
  subscription_type: BillingSubscriptionTypeSchema,
})

export const ProjectSchema = t.Object(
  {
    data_storage_bytes_hour: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'Bytes-Hour. Project consumed that much storage hourly during the billing period. The value has some lag.\nThe value is reset at the beginning of each billing period.\n',
    }),
    data_transfer_bytes: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'Bytes. Egress traffic from the Neon cloud to the client for given project over the billing period.\nIncludes deleted endpoints. The value has some lag. The value is reset at the beginning of each billing period.\n',
    }),
    written_data_bytes: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'Bytes. Amount of WAL that travelled through storage for given project across all branches.\nThe value has some lag. The value is reset at the beginning of each billing period.\n',
    }),
    compute_time_seconds: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description:
        "Seconds. The number of CPU seconds used by the project's compute endpoints, including compute endpoints that have been deleted.\nThe value has some lag. The value is reset at the beginning of each billing period.\nExamples:\n1. An endpoint that uses 1 CPU for 1 second is equal to `compute_time=1`.\n2. An endpoint that uses 2 CPUs simultaneously for 1 second is equal to `compute_time=2`.\n",
    }),
    active_time_seconds: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'Seconds. Control plane observed endpoints of this project being active this amount of wall-clock time.\nThe value has some lag.\nThe value is reset at the beginning of each billing period.\n',
    }),
    cpu_used_sec: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'DEPRECATED, use compute_time instead.\n',
      deprecated: true,
    }),
    id: t.String({ pattern: '^[a-z0-9-]{1,60}$', description: 'The project ID' }),
    platform_id: t.String({
      description:
        'The cloud platform identifier. Currently, only AWS is supported, for which the identifier is `aws`.\n',
    }),
    region_id: t.String({ description: 'The region identifier\n' }),
    name: t.String({ description: 'The project name\n' }),
    provisioner: ProvisionerSchema,
    default_endpoint_settings: t.Optional(DefaultEndpointSettingsSchema),
    settings: t.Optional(ProjectSettingsDataSchema),
    pg_version: PgVersionSchema,
    proxy_host: t.String({
      description:
        'The proxy host for the project. This value combines the `region_id`, the `platform_id`, and the Neon domain (`neon.tech`).\n',
    }),
    branch_logical_size_limit: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The logical size limit for a branch. The value is in MiB.\n',
    }),
    branch_logical_size_limit_bytes: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The logical size limit for a branch. The value is in B.\n',
    }),
    store_passwords: t.Boolean({
      description:
        'Whether or not passwords are stored for roles in the Neon project. Storing passwords facilitates access to Neon features that require authorization.\n',
    }),
    maintenance_starts_at: t.Optional(
      t.Date({
        description:
          'A timestamp indicating when project maintenance begins. If set, the project is placed into maintenance mode at this time.\n',
      }),
    ),
    creation_source: t.String({ description: 'The project creation source\n' }),
    history_retention_seconds: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The number of seconds to retain the shared history for all branches in this project. The default for all plans is 1 day (86400 seconds).\n',
    }),
    created_at: t.Date({ description: 'A timestamp indicating when the project was created\n' }),
    updated_at: t.Date({
      description: 'A timestamp indicating when the project was last updated\n',
    }),
    synthetic_storage_size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The current space occupied by the project in storage, in bytes. Synthetic storage size combines the logical data size and Write-Ahead Log (WAL) size for all branches in a project.\n',
      }),
    ),
    consumption_period_start: t.Date({
      description:
        'A date-time indicating when Neon Cloud started measuring consumption for current consumption period.\n',
    }),
    consumption_period_end: t.Date({
      description:
        'A date-time indicating when Neon Cloud plans to stop measuring consumption for current consumption period.\n',
    }),
    quota_reset_at: t.Optional(
      t.Date({
        description:
          'DEPRECATED. Use `consumption_period_end` from the getProject endpoint instead.\nA timestamp indicating when the project quota resets.\n',
        deprecated: true,
      }),
    ),
    owner_id: t.String(),
    owner: t.Optional(ProjectOwnerDataSchema),
    compute_last_active_at: t.Optional(
      t.Date({
        description:
          'The most recent time when any endpoint of this project was active.\n\nOmitted when observed no actitivy for endpoints of this project.\n',
      }),
    ),
    org_id: t.Optional(t.String({ pattern: '^[a-z0-9-]{1,60}$' })),
  },
  {
    example: {
      id: 'spring-example-302709',
      platform_id: 'aws',
      region_id: 'aws-us-east-2',
      name: 'spring-example-302709',
      provisioner: 'k8s-pod',
      pg_version: 15,
      proxy_host: 'us-east-2.aws.neon.tech',
      store_passwords: true,
      creation_source: 'console',
      history_retention_seconds: 604800,
      created_at: '2022-12-13T01:30:55Z',
      updated_at: '2022-12-13T01:30:55Z',
      owner: {
        name: 'John Smith',
        email: 'some@email.com',
        branches_limit: 10,
        subscription_type: 'scale',
      },
      org_id: 'org-morning-bread-81040908',
    },
  },
)

export const ProjectCreateRequestSchema = t.Object({
  project: t.Object({
    settings: t.Optional(ProjectSettingsDataSchema),
    name: t.Optional(t.String({ description: 'The project name' })),
    branch: t.Optional(
      t.Object({
        name: t.Optional(
          t.String({
            description:
              'The default branch name. If not specified, the default branch name, `main`, will be used.\n',
          }),
        ),
        role_name: t.Optional(
          t.String({
            description:
              'The role name. If not specified, the default role name, `{database_name}_owner`, will be used.\n',
          }),
        ),
        database_name: t.Optional(
          t.String({
            description:
              'The database name. If not specified, the default database name, `neondb`, will be used.\n',
          }),
        ),
      }),
    ),
    autoscaling_limit_min_cu: t.Optional(ComputeUnitSchema),
    autoscaling_limit_max_cu: t.Optional(ComputeUnitSchema),
    provisioner: t.Optional(ProvisionerSchema),
    region_id: t.Optional(
      t.String({
        description:
          'The region identifier. Refer to our [Regions](https://neon.tech/docs/introduction/regions) documentation for supported regions. Values are specified in this format: `aws-us-east-1`\n',
      }),
    ),
    default_endpoint_settings: t.Optional(DefaultEndpointSettingsSchema),
    pg_version: t.Optional(PgVersionSchema),
    store_passwords: t.Optional(
      t.Boolean({
        description:
          'Whether or not passwords are stored for roles in the Neon project. Storing passwords facilitates access to Neon features that require authorization.\n',
      }),
    ),
    history_retention_seconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2592000,
        description:
          'The number of seconds to retain the shared history for all branches in this project.\nThe default is 1 day (86400 seconds).\n',
      }),
    ),
    org_id: t.Optional(
      t.String({
        pattern: '^[a-z0-9-]{1,60}$',
        description:
          'Organization id in case the project created belongs to an organization.\nIf not present, project is owned by a user and not by org.\n',
      }),
    ),
  }),
})

export const ProjectUpdateRequestSchema = t.Object({
  project: t.Object({
    settings: t.Optional(ProjectSettingsDataSchema),
    name: t.Optional(t.String({ description: 'The project name' })),
    default_endpoint_settings: t.Optional(DefaultEndpointSettingsSchema),
    history_retention_seconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2592000,
        description:
          'The number of seconds to retain the shared history for all branches in this project.\nThe default is 1 day (604800 seconds).\n',
      }),
    ),
  }),
})

export const ProjectResponseSchema = t.Object({ project: ProjectSchema })

export const ProjectsResponseSchema = t.Object({
  projects: t.Array(ProjectListItemSchema),
  unavailable_project_ids: t.Optional(
    t.Array(t.String({ pattern: '^[a-z0-9-]{1,60}$' }), {
      description:
        'A list of project IDs indicating which projects are known to exist, but whose details could not\nbe fetched within the requested (or implicit) time limit\n',
    }),
  ),
})

export const ProjectPermissionSchema = t.Object({
  id: t.String(),
  granted_to_email: t.String(),
  granted_at: t.Date(),
  revoked_at: t.Optional(t.Date()),
})

export const ProjectPermissionsSchema = t.Object({
  project_permissions: t.Array(ProjectPermissionSchema),
})

export const GrantPermissionToProjectRequestSchema = t.Object({ email: t.String() })

export const ConsumptionHistoryPerTimeframeSchema = t.Object({
  timeframe_start: t.Date({
    description: 'The specified start date-time for the reported consumption.\n',
  }),
  timeframe_end: t.Date({
    description: 'The specified end date-time for the reported consumption.\n',
  }),
  active_time_seconds: t.Integer({
    format: 'uint64',
    maximum: 9007199254740991,
    description: 'Seconds. The amount of time the compute endpoints have been active.\n',
  }),
  compute_time_seconds: t.Integer({
    format: 'uint64',
    maximum: 9007199254740991,
    description:
      'Seconds. The number of CPU seconds used by compute endpoints, including compute endpoints that have been deleted.\n',
  }),
  written_data_bytes: t.Integer({
    format: 'uint64',
    maximum: 9007199254740991,
    description: 'Bytes. The amount of written data for all branches.\n',
  }),
  synthetic_storage_size_bytes: t.Integer({
    format: 'uint64',
    maximum: 9007199254740991,
    description:
      'Bytes. The space occupied in storage. Synthetic storage size combines the logical data size and Write-Ahead Log (WAL) size for all branches.\n',
  }),
  data_storage_bytes_hour: t.Optional(
    t.Integer({
      format: 'uint64',
      maximum: 9007199254740991,
      description: 'Bytes-Hour. The amount of storage consumed hourly.\n',
    }),
  ),
})

export const ConsumptionHistoryPerPeriodSchema = t.Object(
  {
    period_id: t.String({
      format: 'uuid',
      description: 'The ID assigned to the specified billing period.',
    }),
    period_plan: t.String({
      description: 'The billing plan applicable during the billing period.',
    }),
    period_start: t.Date({ description: 'The start date-time of the billing period.\n' }),
    period_end: t.Optional(
      t.Date({
        description:
          'The end date-time of the billing period, available for the past periods only.\n',
      }),
    ),
    consumption: t.Array(ConsumptionHistoryPerTimeframeSchema),
  },
  {
    example: {
      period_id: '79ec829f-1828-4006-ac82-9f1828a0067d',
      period_plan: 'scale',
      period_start: '2024-03-01T00:00:00Z',
      consumption: [
        {
          timeframe_start: '2024-03-22T00:00:00Z',
          timeframe_end: '2024-03-23T00:00:00Z',
          active_time_seconds: 27853,
          compute_time_seconds: 18346,
          written_data_bytes: 1073741824,
          synthetic_storage_size_bytes: 5368709120,
        },
        {
          timeframe_start: '2024-03-23T00:00:00Z',
          timeframe_end: '2024-03-24T00:00:00Z',
          active_time_seconds: 17498,
          compute_time_seconds: 3378,
          written_data_bytes: 5741824,
          synthetic_storage_size_bytes: 2370912,
        },
      ],
    },
  },
)

export const ConsumptionHistoryPerAccountResponseSchema = t.Object({
  periods: t.Array(ConsumptionHistoryPerPeriodSchema),
})

export const ConsumptionHistoryPerProjectSchema = t.Object({
  project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$', description: 'The project ID' }),
  periods: t.Array(ConsumptionHistoryPerPeriodSchema),
})

export const ConsumptionHistoryPerProjectResponseSchema = t.Object({
  projects: t.Array(ConsumptionHistoryPerProjectSchema),
})

export const ConsumptionHistoryGranularitySchema = t.UnionEnum(['hourly', 'daily', 'monthly'], {
  default: undefined,
})

export const LimitsSchema = t.Object({
  active_time: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  max_projects: t.Integer({ maximum: 9007199254740991 }),
  max_branches: t.Integer({ maximum: 9007199254740991 }),
  max_protected_branches: t.Integer({ maximum: 9007199254740991 }),
  max_autoscaling_cu: t.Number({ format: 'float64' }),
  max_fixed_size_cu: t.Number({ format: 'float64' }),
  cpu_seconds: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  max_compute_time_non_primary: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  max_active_endpoints: t.Integer({ maximum: 9007199254740991 }),
  max_read_only_endpoints: t.Integer({ maximum: 9007199254740991 }),
  max_allowed_ips: t.Integer({ maximum: 9007199254740991 }),
  max_vpc_endpoints_per_region: t.Integer({ maximum: 9007199254740991 }),
  max_monitoring_retention_hours: t.Integer({ maximum: 9007199254740991 }),
  max_history_retention_seconds: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  min_autosuspend_seconds: t.Integer({ maximum: 9007199254740991 }),
  max_data_transfer: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  min_idle_seconds_to_autoarchive: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  min_age_seconds_to_autoarchive: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  max_branch_roles: t.Integer({ maximum: 9007199254740991 }),
  max_branch_databases: t.Integer({ maximum: 9007199254740991 }),
  max_concurrent_scheduled_operation_chains_per_project: t.Integer({ maximum: 9007199254740991 }),
  max_concurrent_executing_operation_chains_per_project: t.Integer({ maximum: 9007199254740991 }),
})

export const ProjectLimitsSchema = t.Object({ limits: LimitsSchema, features: FeaturesSchema })

export const BranchStateSchema = t.String({
  description:
    "The branch’s state, indicating if it is initializing, ready for use, or archived.\n  * 'init' - the branch is being created but is not available for querying.\n  * 'ready' - the branch is fully operational and ready for querying. Expect normal query response times.\n  * 'archived' - the branch is stored in cost-effective archival storage. Expect slow query response times.\n",
})

export const BranchSchema = t.Object(
  {
    id: t.String({
      pattern: '^[a-z0-9-]{1,60}$',
      description:
        'The branch ID. This value is generated when a branch is created. A `branch_id` value has a `br` prefix. For example: `br-small-term-683261`.\n',
    }),
    project_id: t.String({
      pattern: '^[a-z0-9-]{1,60}$',
      description: 'The ID of the project to which the branch belongs\n',
    }),
    parent_id: t.Optional(
      t.String({
        pattern: '^[a-z0-9-]{1,60}$',
        description: 'The `branch_id` of the parent branch\n',
      }),
    ),
    parent_lsn: t.Optional(
      t.String({
        description:
          'The Log Sequence Number (LSN) on the parent branch from which this branch was created\n',
      }),
    ),
    parent_timestamp: t.Optional(
      t.Date({
        description: 'The point in time on the parent branch from which this branch was created\n',
      }),
    ),
    name: t.String({ description: 'The branch name\n' }),
    current_state: BranchStateSchema,
    pending_state: t.Optional(BranchStateSchema),
    state_changed_at: t.Date({
      description: 'A UTC timestamp indicating when the `current_state` began\n',
    }),
    logical_size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The logical size of the branch, in bytes\n',
      }),
    ),
    creation_source: t.String({ description: 'The branch creation source\n' }),
    primary: t.Optional(
      t.Boolean({
        description:
          "DEPRECATED. Use `default` field.\nWhether the branch is the project's primary branch\n",
        deprecated: true,
      }),
    ),
    default: t.Boolean({ description: "Whether the branch is the project's default branch\n" }),
    protected: t.Boolean({ description: 'Whether the branch is protected\n' }),
    cpu_used_sec: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        "CPU seconds used by all of the branch's compute endpoints, including deleted ones.\nThis value is reset at the beginning of each billing period.\nExamples:\n1. A branch that uses 1 CPU for 1 second is equal to `cpu_used_sec=1`.\n2. A branch that uses 2 CPUs simultaneously for 1 second is equal to `cpu_used_sec=2`.\n",
      deprecated: true,
    }),
    compute_time_seconds: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    active_time_seconds: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    written_data_bytes: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    data_transfer_bytes: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    created_at: t.Date({ description: 'A timestamp indicating when the branch was created\n' }),
    updated_at: t.Date({
      description: 'A timestamp indicating when the branch was last updated\n',
    }),
    last_reset_at: t.Optional(
      t.Date({ description: 'A timestamp indicating when the branch was last reset\n' }),
    ),
    created_by: t.Optional(
      t.Object(
        {
          name: t.Optional(t.String({ description: 'The name of the user.' })),
          image: t.Optional(t.String({ description: "The URL to the user's avatar image." })),
        },
        {
          description:
            'The resolved user model that contains details of the user/org/integration/api_key used for branch creation. This field is filled only in listing/get/create/get/update/delete methods, if it is empty when calling other handlers, it does not mean that it is empty in the system.\n',
        },
      ),
    ),
  },
  {
    example: {
      id: 'br-wispy-meadow-118737',
      project_id: 'spring-example-302709',
      parent_id: 'br-aged-salad-637688',
      parent_lsn: '0/1DE2850',
      name: 'dev2',
      protected: false,
      current_state: 'ready',
      state_changed_at: '2022-11-30T20:09:48Z',
      creation_source: 'console',
      created_at: '2022-11-30T19:09:48Z',
      updated_at: '2022-12-01T19:53:05Z',
      default: true,
    },
  },
)

export const EndpointTypeSchema = t.UnionEnum(['read_only', 'read_write'], {
  description: 'The compute endpoint type. Either `read_write` or `read_only`.\n',
  default: undefined,
})

export const BranchCreateRequestEndpointOptionsSchema = t.Object({
  type: EndpointTypeSchema,
  autoscaling_limit_min_cu: t.Optional(ComputeUnitSchema),
  autoscaling_limit_max_cu: t.Optional(ComputeUnitSchema),
  provisioner: t.Optional(ProvisionerSchema),
  suspend_timeout_seconds: t.Optional(SuspendTimeoutSecondsSchema),
})

export const BranchCreateRequestSchema = t.Object({
  endpoints: t.Optional(t.Array(BranchCreateRequestEndpointOptionsSchema)),
  branch: t.Optional(
    t.Object({
      parent_id: t.Optional(
        t.String({
          pattern: '^[a-z0-9-]{1,60}$',
          description:
            "The `branch_id` of the parent branch. If omitted or empty, the branch will be created from the project's default branch.\n",
        }),
      ),
      name: t.Optional(t.String({ description: 'The branch name\n' })),
      parent_lsn: t.Optional(
        t.String({
          description:
            'A Log Sequence Number (LSN) on the parent branch. The branch will be created with data from this LSN.\n',
        }),
      ),
      parent_timestamp: t.Optional(
        t.Date({
          description:
            'A timestamp identifying a point in time on the parent branch. The branch will be created with data starting from this point in time.\nThe timestamp must be provided in ISO 8601 format; for example: `2024-02-26T12:00:00Z`.\n',
        }),
      ),
      protected: t.Optional(t.Boolean({ description: 'Whether the branch is protected\n' })),
      archived: t.Optional(
        t.Boolean({ description: 'Whether to create the branch as archived\n' }),
      ),
      init_source: t.Optional(
        t.String({
          description:
            'The initialization source type for the branch. Valid values are `import`, `empty`, `schema` and `parent-data`.\nThis parameter is under active development and may change its semantics in the future.\n',
        }),
      ),
    }),
  ),
})

export const BranchUpdateRequestSchema = t.Object({
  branch: t.Object({ name: t.Optional(t.String()), protected: t.Optional(t.Boolean()) }),
})

export const BranchRestoreRequestSchema = t.Object({
  source_branch_id: t.String({
    pattern: '^[a-z0-9-]{1,60}$',
    description:
      "The `branch_id` of the restore source branch.\nIf `source_timestamp` and `source_lsn` are omitted, the branch will be restored to head.\nIf `source_branch_id` is equal to the branch's id, `source_timestamp` or `source_lsn` is required.\n",
  }),
  source_lsn: t.Optional(
    t.String({
      description:
        'A Log Sequence Number (LSN) on the source branch. The branch will be restored with data from this LSN.\n',
    }),
  ),
  source_timestamp: t.Optional(
    t.Date({
      description:
        'A timestamp identifying a point in time on the source branch. The branch will be restored with data starting from this point in time.\nThe timestamp must be provided in ISO 8601 format; for example: `2024-02-26T12:00:00Z`.\n',
    }),
  ),
  preserve_under_name: t.Optional(
    t.String({
      description:
        'If not empty, the previous state of the branch will be saved to a branch with this name.\nIf the branch has children or the `source_branch_id` is equal to the branch id, this field is required. All existing child branches will be moved to the newly created branch under the name `preserve_under_name`.\n',
    }),
  ),
})

export const BranchResponseSchema = t.Object({ branch: BranchSchema })

export const BranchSchemaResponseSchema = t.Object({ sql: t.Optional(t.String()) })

export const BranchSchemaCompareResponseSchema = t.Object({ diff: t.Optional(t.String()) })

export const BranchesResponseSchema = t.Object({ branches: t.Array(BranchSchema) })

export const BranchesCountResponseSchema = t.Object({
  count: t.Integer({ format: 'int', maximum: 9007199254740991 }),
})

export const ConnectionParametersSchema = t.Object({
  database: t.String({ description: 'Database name\n' }),
  password: t.String({ description: 'Password for the role\n' }),
  role: t.String({ description: 'Role name\n' }),
  host: t.String({ description: 'Hostname\n' }),
  pooler_host: t.String({ description: 'Pooler hostname\n' }),
})

export const ConnectionDetailsSchema = t.Object({
  connection_uri: t.String({
    description:
      'The connection URI is defined as specified here: [Connection URIs](https://www.postgresql.org/docs/current/libpq-connect.html#LIBPQ-CONNSTRING-URIS)\nThe connection URI can be used to connect to a Postgres database with psql or defined in a DATABASE_URL environment variable.\nWhen creating a branch from a parent with more than one role or database, the response body does not include a connection URI.\n',
  }),
  connection_parameters: ConnectionParametersSchema,
})

export const ConnectionURIResponseSchema = t.Object({
  uri: t.String({ description: 'The connection URI.\n' }),
})

export const EndpointStateSchema = t.UnionEnum(['init', 'active', 'idle'], {
  description: 'The state of the compute endpoint\n',
  default: undefined,
})

export const EndpointSettingsDataSchema = t.Object(
  {
    pg_settings: t.Optional(PgSettingsDataSchema),
    pgbouncer_settings: t.Optional(PgbouncerSettingsDataSchema),
  },
  { description: 'A collection of settings for a compute endpoint' },
)

export const EndpointPoolerModeSchema = t.Literal('transaction', {
  description: 'The connection pooler mode. Neon supports PgBouncer in `transaction` mode only.\n',
})

export const EndpointSchema = t.Object(
  {
    host: t.String({
      description:
        'The hostname of the compute endpoint. This is the hostname specified when connecting to a Neon database.\n',
    }),
    id: t.String({
      pattern: '^[a-z0-9-]{1,60}$',
      description:
        'The compute endpoint ID. Compute endpoint IDs have an `ep-` prefix. For example: `ep-little-smoke-851426`\n',
    }),
    project_id: t.String({
      pattern: '^[a-z0-9-]{1,60}$',
      description: 'The ID of the project to which the compute endpoint belongs\n',
    }),
    branch_id: t.String({
      pattern: '^[a-z0-9-]{1,60}$',
      description: 'The ID of the branch that the compute endpoint is associated with\n',
    }),
    autoscaling_limit_min_cu: ComputeUnitSchema,
    autoscaling_limit_max_cu: ComputeUnitSchema,
    region_id: t.String({ description: 'The region identifier\n' }),
    type: EndpointTypeSchema,
    current_state: EndpointStateSchema,
    pending_state: t.Optional(EndpointStateSchema),
    settings: EndpointSettingsDataSchema,
    pooler_enabled: t.Boolean({
      description: 'Whether connection pooling is enabled for the compute endpoint\n',
    }),
    pooler_mode: EndpointPoolerModeSchema,
    disabled: t.Boolean({
      description:
        'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
    }),
    passwordless_access: t.Boolean({
      description: 'Whether to permit passwordless access to the compute endpoint\n',
    }),
    last_active: t.Optional(
      t.Date({ description: 'A timestamp indicating when the compute endpoint was last active\n' }),
    ),
    creation_source: t.String({ description: 'The compute endpoint creation source\n' }),
    created_at: t.Date({
      description: 'A timestamp indicating when the compute endpoint was created\n',
    }),
    updated_at: t.Date({
      description: 'A timestamp indicating when the compute endpoint was last updated\n',
    }),
    proxy_host: t.String({ description: 'DEPRECATED. Use the "host" property instead.\n' }),
    suspend_timeout_seconds: SuspendTimeoutSecondsSchema,
    provisioner: ProvisionerSchema,
    compute_release_version: t.Optional(
      t.String({ description: "Attached compute's release version number.\n" }),
    ),
  },
  {
    example: {
      host: 'ep-silent-smoke-806639.us-east-2.aws.neon.tech',
      id: 'ep-silent-smoke-806639',
      project_id: 'spring-example-302709',
      branch_id: 'br-wispy-meadow-118737',
      autoscaling_limit_min_cu: 1,
      autoscaling_limit_max_cu: 1,
      region_id: 'aws-us-east-2',
      type: 'read_write',
      current_state: 'init',
      pending_state: 'active',
      settings: { pg_settings: {} },
      pooler_enabled: false,
      pooler_mode: 'transaction',
      disabled: false,
      passwordless_access: true,
      creation_source: 'console',
      created_at: '2022-12-03T15:37:07Z',
      updated_at: '2022-12-03T15:37:07Z',
      proxy_host: 'us-east-2.aws.neon.tech',
      suspend_timeout_seconds: 0,
    },
  },
)

export const EndpointCreateRequestSchema = t.Object({
  endpoint: t.Object({
    branch_id: t.String({
      pattern: '^[a-z0-9-]{1,60}$',
      description: 'The ID of the branch the compute endpoint will be associated with\n',
    }),
    region_id: t.Optional(
      t.String({
        description:
          "The region where the compute endpoint will be created. Only the project's `region_id` is permitted.\n",
      }),
    ),
    type: EndpointTypeSchema,
    settings: t.Optional(EndpointSettingsDataSchema),
    autoscaling_limit_min_cu: t.Optional(ComputeUnitSchema),
    autoscaling_limit_max_cu: t.Optional(ComputeUnitSchema),
    provisioner: t.Optional(ProvisionerSchema),
    pooler_enabled: t.Optional(
      t.Boolean({
        description: 'Whether to enable connection pooling for the compute endpoint\n',
        deprecated: true,
      }),
    ),
    pooler_mode: t.Optional(EndpointPoolerModeSchema),
    disabled: t.Optional(
      t.Boolean({
        description:
          'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
      }),
    ),
    passwordless_access: t.Optional(
      t.Boolean({
        description:
          'NOT YET IMPLEMENTED. Whether to permit passwordless access to the compute endpoint.\n',
      }),
    ),
    suspend_timeout_seconds: t.Optional(SuspendTimeoutSecondsSchema),
  }),
})

export const EndpointUpdateRequestSchema = t.Object({
  endpoint: t.Object({
    branch_id: t.Optional(
      t.String({
        pattern: '^[a-z0-9-]{1,60}$',
        description:
          'DEPRECATED: This field will be removed in a future release.\nThe destination branch ID. The destination branch must not have an exsiting read-write endpoint.\n',
        deprecated: true,
      }),
    ),
    autoscaling_limit_min_cu: t.Optional(ComputeUnitSchema),
    autoscaling_limit_max_cu: t.Optional(ComputeUnitSchema),
    provisioner: t.Optional(ProvisionerSchema),
    settings: t.Optional(EndpointSettingsDataSchema),
    pooler_enabled: t.Optional(
      t.Boolean({
        description: 'Whether to enable connection pooling for the compute endpoint\n',
        deprecated: true,
      }),
    ),
    pooler_mode: t.Optional(EndpointPoolerModeSchema),
    disabled: t.Optional(
      t.Boolean({
        description:
          'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
      }),
    ),
    passwordless_access: t.Optional(
      t.Boolean({
        description:
          'NOT YET IMPLEMENTED. Whether to permit passwordless access to the compute endpoint.\n',
      }),
    ),
    suspend_timeout_seconds: t.Optional(SuspendTimeoutSecondsSchema),
  }),
})

export const EndpointResponseSchema = t.Object({ endpoint: EndpointSchema })

export const ConnectionURIsResponseSchema = t.Object({
  connection_uris: t.Array(ConnectionDetailsSchema),
})

export const ConnectionURIsOptionalResponseSchema = t.Object({
  connection_uris: t.Optional(t.Array(ConnectionDetailsSchema)),
})

export const VPCEndpointSchema = t.Object({ vpc_endpoint_id: t.String(), label: t.String() })

export const VPCEndpointsResponseSchema = t.Object({ endpoints: t.Array(VPCEndpointSchema) })

export const VPCEndpointDetailsSchema = t.Object({
  vpc_endpoint_id: t.String({ description: 'The ID of the VPC endpoint' }),
  label: t.String({ description: 'The custom descriptive label for the VPC endpoint' }),
  state: t.String({
    description:
      'The current state of the VPC endpoint. Possible values are\n`new` (just configured, pending acceptance) or `accepted`\n(VPC connection was accepted by Neon).\n',
  }),
  num_restricted_projects: t.Integer({
    maximum: 9007199254740991,
    description: 'The number of projects that are restricted to use this VPC endpoint.\n',
  }),
  example_restricted_projects: t.Array(t.String(), {
    description:
      'A list of example projects that are restricted to use this VPC endpoint.\nThere are at most 3 projects in the list, even if more projects are restricted.\n',
  }),
})

export const VPCEndpointAssignmentSchema = t.Object({ label: t.String() })

export const EndpointsResponseSchema = t.Object({ endpoints: t.Array(EndpointSchema) })

export const EndpointPasswordlessSessionAuthRequestSchema = t.Object({ session_id: t.String() })

export const DurationSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  description:
    'A Duration represents the elapsed time between two instants\nas an int64 nanosecond count. The representation limits the\nlargest representable duration to approximately 290 years.',
})

export const StatementDataSchema = t.Object({
  fields: t.Optional(t.Array(t.String())),
  rows: t.Optional(t.Array(t.Array(t.String()))),
  truncated: t.Boolean(),
})

export const ExplainDataSchema = t.Object({ 'QUERY PLAN': t.String() })

export const StatementResultSchema = t.Object({
  data: t.Optional(StatementDataSchema),
  error: t.Optional(t.String()),
  explain_data: t.Optional(t.Array(ExplainDataSchema)),
  query: t.String(),
})

export const RoleSchema = t.Object(
  {
    branch_id: t.String({
      pattern: '^[a-z0-9-]{1,60}$',
      description: 'The ID of the branch to which the role belongs\n',
    }),
    name: t.String({ description: 'The role name\n' }),
    password: t.Optional(t.String({ description: 'The role password\n' })),
    protected: t.Optional(
      t.Boolean({ description: 'Whether or not the role is system-protected\n' }),
    ),
    created_at: t.Date({ description: 'A timestamp indicating when the role was created\n' }),
    updated_at: t.Date({ description: 'A timestamp indicating when the role was last updated\n' }),
  },
  {
    example: {
      branch_id: 'br-wispy-meadow-118737',
      name: 'casey',
      protected: false,
      created_at: '2022-11-23T17:42:25Z',
      updated_at: '2022-11-23T17:42:25Z',
    },
  },
)

export const RoleCreateRequestSchema = t.Object({
  role: t.Object({
    name: t.String({ description: 'The role name. Cannot exceed 63 bytes in length.\n' }),
  }),
})

export const RoleResponseSchema = t.Object({ role: RoleSchema })

export const JWKSResponseSchema = t.Object({ jwks: JWKSSchema })

export const RolesResponseSchema = t.Object({ roles: t.Array(RoleSchema) })

export const RolePasswordResponseSchema = t.Object({
  password: t.String({ description: 'The role password\n' }),
})

export const PaymentSourceBankCardSchema = t.Object({
  last4: t.String({ description: 'Last 4 digits of the card.\n' }),
  brand: t.Optional(
    t.UnionEnum(
      ['amex', 'diners', 'discover', 'jcb', 'mastercard', 'unionpay', 'unknown', 'visa'],
      { description: 'Brand of credit card.\n', default: undefined },
    ),
  ),
  exp_month: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Credit card expiration month\n',
    }),
  ),
  exp_year: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Credit card expiration year\n',
    }),
  ),
})

export const PaymentSourceSchema = t.Object({
  type: t.String({ description: 'Type of payment source. E.g. "card".\n' }),
  card: t.Optional(PaymentSourceBankCardSchema),
})

export const BillingAccountStateSchema = t.UnionEnum(
  ['UNKNOWN', 'active', 'suspended', 'deactivated', 'deleted'],
  { description: 'State of the billing account.\n', default: undefined },
)

export const BillingPaymentMethodSchema = t.UnionEnum(
  [
    'UNKNOWN',
    'none',
    'stripe',
    'direct_payment',
    'aws_mp',
    'azure_mp',
    'vercel_mp',
    'staff',
    'trial',
    'sponsorship',
  ],
  { description: 'Indicates whether and how an account makes payments.\n', default: undefined },
)

export const BillingAccountSchema = t.Object({
  state: BillingAccountStateSchema,
  payment_source: PaymentSourceSchema,
  subscription_type: BillingSubscriptionTypeSchema,
  payment_method: BillingPaymentMethodSchema,
  quota_reset_at_last: t.Date({
    description:
      'The last time the quota was reset. Defaults to the date-time the account is created.\n',
  }),
  name: t.String({
    description:
      'The full name of the individual or entity that owns the billing account. This name appears on invoices.',
  }),
  email: t.String({
    description: 'Billing email, to receive emails related to invoices and subscriptions.\n',
  }),
  address_city: t.String({ description: 'Billing address city.\n' }),
  address_country: t.String({
    description: 'Billing address country code defined by ISO 3166-1 alpha-2.\n',
  }),
  address_country_name: t.Optional(t.String({ description: 'Billing address country name.\n' })),
  address_line1: t.String({ description: 'Billing address line 1.\n' }),
  address_line2: t.String({ description: 'Billing address line 2.\n' }),
  address_postal_code: t.String({ description: 'Billing address postal code.\n' }),
  address_state: t.String({ description: 'Billing address state or region.\n' }),
  orb_portal_url: t.Optional(t.String({ description: 'Orb user portal url\n' })),
  tax_id: t.Optional(
    t.String({
      description:
        'The tax identification number for the billing account, displayed on invoices.\n',
    }),
  ),
  tax_id_type: t.Optional(
    t.String({ description: 'The type of the tax identification number based on the country.\n' }),
  ),
})

export const DatabaseSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The database ID\n' }),
    branch_id: t.String({
      pattern: '^[a-z0-9-]{1,60}$',
      description: 'The ID of the branch to which the database belongs\n',
    }),
    name: t.String({ description: 'The database name\n' }),
    owner_name: t.String({ description: 'The name of role that owns the database\n' }),
    created_at: t.Date({ description: 'A timestamp indicating when the database was created\n' }),
    updated_at: t.Date({
      description: 'A timestamp indicating when the database was last updated\n',
    }),
  },
  {
    example: {
      id: 834686,
      branch_id: 'br-wispy-meadow-118737',
      name: 'neondb',
      owner_name: 'casey',
      created_at: '2022-11-30T18:25:15Z',
      updated_at: '2022-11-30T18:25:15Z',
    },
  },
)

export const DatabaseCreateRequestSchema = t.Object({
  database: t.Object({
    name: t.String({ description: 'The name of the datbase\n' }),
    owner_name: t.String({ description: 'The name of the role that owns the database\n' }),
  }),
})

export const DatabaseUpdateRequestSchema = t.Object({
  database: t.Object({
    name: t.Optional(t.String({ description: 'The name of the database\n' })),
    owner_name: t.Optional(
      t.String({ description: 'The name of the role that owns the database\n' }),
    ),
  }),
})

export const DatabaseResponseSchema = t.Object({ database: DatabaseSchema })

export const DatabasesResponseSchema = t.Object({ databases: t.Array(DatabaseSchema) })

export const MemberRoleSchema = t.UnionEnum(['admin', 'member'], {
  description: 'The role of the organization member',
  default: undefined,
})

export const InvitationSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  email: t.String({ format: 'email', description: 'Email of the invited user' }),
  org_id: t.String({
    pattern: '^[a-z0-9-]{1,60}$',
    description: 'Organization id as it is stored in Neon',
  }),
  invited_by: t.String({
    format: 'uuid',
    description: 'UUID for the user_id who extended the invitation',
  }),
  invited_at: t.Date({ description: 'Timestamp when the invitation was created' }),
  role: MemberRoleSchema,
})

export const MemberSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  user_id: t.String({ format: 'uuid' }),
  org_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  role: MemberRoleSchema,
  joined_at: t.Optional(t.Date()),
})

export const MemberUserInfoSchema = t.Object({ email: t.String() })

export const MemberWithUserSchema = t.Object({ member: MemberSchema, user: MemberUserInfoSchema })

export const OrganizationSchema = t.Object({
  id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  name: t.String(),
  handle: t.String(),
  plan: t.String(),
  created_at: t.Date({ description: 'A timestamp indicting when the organization was created\n' }),
  managed_by: t.String({
    description:
      "Organizations created via the Console or the API are managed by `console`.\nOrganizations created by other methods can't be deleted via the Console or the API.\n",
  }),
  updated_at: t.Date({ description: 'A timestamp indicating when the organization was updated\n' }),
})

export const OrganizationsResponseSchema = t.Object({ organizations: t.Array(OrganizationSchema) })

export const OrganizationsUpdateRequestSchema = t.Object({ name: t.String({ maxLength: 64 }) })

export const OrganizationInvitationsResponseSchema = t.Object({
  invitations: t.Array(InvitationSchema),
})

export const OrganizationInviteCreateRequestSchema = t.Object({
  email: t.String({ format: 'email', minLength: 1, maxLength: 500 }),
  role: MemberRoleSchema,
})

export const OrganizationInvitesCreateRequestSchema = t.Object({
  invitations: t.Array(OrganizationInviteCreateRequestSchema),
})

export const OrganizationInviteUpdateRequestSchema = t.Object({
  email: t.Optional(t.String({ format: 'email' })),
  role: t.Optional(MemberRoleSchema),
  resend: t.Optional(t.Boolean()),
})

export const OrganizationGuestSchema = t.Object(
  {
    permission_id: t.String(),
    user_email: t.String(),
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    project_name: t.String(),
  },
  {
    description:
      'Details of an organization guest, who is not directly a member of\nan organization but has been shared one of the projects it owns\n',
  },
)

export const OrganizationGuestsResponseSchema = t.Array(OrganizationGuestSchema, {
  description: 'A list of details for guests of an organization\n',
})

export const OrganizationMemberUpdateRequestSchema = t.Object({ role: MemberRoleSchema })

export const OrganizationMembersResponseSchema = t.Object({
  members: t.Array(MemberWithUserSchema),
})

export const InvitationCreateRequestSchema = t.Object({
  email: t.String({ description: 'Email to invite' }),
  role: MemberRoleSchema,
})

export const OrganizationCreateRequestSchema = t.Object({
  organization: t.Object({
    name: t.Optional(t.String({ maxLength: 64, description: 'The organization name' })),
    invitations: t.Optional(
      t.Array(InvitationCreateRequestSchema, {
        description: 'Emails with roles to invite to the organization',
      }),
    ),
  }),
  subscription_type: BillingSubscriptionTypeSchema,
})

export const OrganizationLimitsSchema = t.Object({ limits: LimitsSchema, features: FeaturesSchema })

export const RegionResponseSchema = t.Object({
  region_id: t.String({ description: 'The region ID as used in other API endpoints' }),
  name: t.String({ description: 'A short description of the region.' }),
  default: t.Boolean({ description: 'Whether this region is used by default in new projects.' }),
  geo_lat: t.String({
    description: 'The geographical latitude (approximate) for the region. Empty if unknown.',
  }),
  geo_long: t.String({
    description: 'The geographical longitude (approximate) for the region. Empty if unknown.',
  }),
})

export const ActiveRegionsResponseSchema = t.Object({
  regions: t.Array(RegionResponseSchema, { description: 'The list of active regions' }),
})

export const IdentityProviderIdSchema = t.UnionEnum(
  ['github', 'google', 'hasura', 'microsoft', 'microsoftv2', 'vercelmp', 'keycloak', 'test'],
  { description: 'Identity provider id from keycloak', default: undefined },
)

export const CurrentUserAuthAccountSchema = t.Object({
  email: t.String(),
  image: t.String(),
  login: t.String({ description: 'DEPRECATED. Use `email` field.\n', deprecated: true }),
  name: t.String(),
  provider: IdentityProviderIdSchema,
})

export const LinkedAuthAccountSchema = t.Object({
  provider: IdentityProviderIdSchema,
  provider_display_name: t.String(),
  username: t.String(),
})

export const UpdateUserInfoRequestSchema = t.Object({
  email: t.Optional(t.String()),
  id: t.String({ format: 'uuid' }),
  image: t.Optional(
    t.String({ description: 'DEPRECATED. This field is ignored.\n', deprecated: true }),
  ),
  first_name: t.Optional(t.String()),
  last_name: t.Optional(t.String()),
  password: t.Optional(t.String()),
  new_password: t.Optional(t.String()),
})

export const CurrentUserInfoResponseSchema = t.Object({
  active_seconds_limit: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Control plane observes active endpoints of a user this amount of wall-clock time.\n',
  }),
  billing_account: BillingAccountSchema,
  auth_accounts: t.Array(CurrentUserAuthAccountSchema),
  email: t.String(),
  id: t.String(),
  image: t.String(),
  login: t.String({ description: 'DEPRECATED. Use `email` field.\n', deprecated: true }),
  name: t.String(),
  last_name: t.String(),
  projects_limit: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  branches_limit: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  max_autoscaling_limit: ComputeUnitSchema,
  compute_seconds_limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  plan: t.String(),
})

export const ConvertUserToOrgRequestSchema = t.Object({ name: t.String({ maxLength: 64 }) })

export const CurrentUserInfoAuthResponseSchema = t.Object({
  password_stored: t.Boolean(),
  auth_accounts: t.Array(CurrentUserAuthAccountSchema),
  linked_accounts: t.Array(LinkedAuthAccountSchema),
  provider: t.String(),
})

export const TransferProjectsToOrganizationRequestSchema = t.Object({
  org_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  project_ids: t.Array(t.String({ pattern: '^[a-z0-9-]{1,60}$' }), {
    minItems: 1,
    maxItems: 400,
    description: 'The list of projects ids to transfer. Maximum of 400 project ids',
  }),
})

export const VerifyUserPasswordRequestSchema = t.Object({ password: t.String() })

export const HealthCheckSchema = t.Object(
  { status: t.String({ description: 'Service status' }) },
  { example: { status: 'ok' } },
)

export const LimitsUnsatisfiedResponseSchema = t.Object(
  { limits: t.Array(t.Object({ name: t.String(), expected: t.String(), actual: t.String() })) },
  {
    example: {
      limits: [
        { name: 'projects_count', actual: '2', expected: '1' },
        { name: 'subscription_type', actual: 'launch', expected: 'scale' },
      ],
    },
  },
)

export const ProjectsWithIntegrationResponseSchema = t.Object(
  {
    projects: t.Array(
      t.Object({ id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }), integration: t.String() }),
    ),
  },
  {
    example: {
      projects: [
        { id: 'round-frog-53611540', integration: 'github' },
        { id: 'long-leaf-72329067', integration: 'vercel' },
        { id: 'shrill-bush-06966719', integration: 'outerbase' },
      ],
    },
  },
)

export const UserDeletionConditionNameSchema = t.UnionEnum(
  ['project_count', 'org_admin_membership_count', 'subscription_type'],
  { default: undefined },
)

export const OrgDeletionConditionNameSchema = t.Literal('project_count')

export const IdentitySupportedAuthProviderSchema = t.UnionEnum(['mock', 'stack'], {
  default: undefined,
})

export const IdentityIntegrationSchema = t.Object({
  auth_provider: t.String(),
  auth_provider_project_id: t.String(),
  branch_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  db_name: t.String(),
  created_at: t.Date(),
})

export const ListProjectIdentityIntegrationsResponseSchema = t.Object({
  data: t.Array(IdentityIntegrationSchema),
})

export const ErrorCodeSchema = t.String()

export const GeneralErrorSchema = t.Object(
  {
    request_id: t.Optional(t.String()),
    code: ErrorCodeSchema,
    message: t.String({ description: 'Error message' }),
  },
  { description: 'General Error' },
)

export const BranchOperationsSchema = t.Intersect([BranchResponseSchema, OperationsResponseSchema])

export const EndpointOperationsSchema = t.Intersect([
  EndpointResponseSchema,
  OperationsResponseSchema,
])

export const DatabaseOperationsSchema = t.Intersect([
  DatabaseResponseSchema,
  OperationsResponseSchema,
])

export const RoleOperationsSchema = t.Intersect([RoleResponseSchema, OperationsResponseSchema])

export const JWKSCreationOperationSchema = t.Intersect([
  JWKSResponseSchema,
  OperationsResponseSchema,
])

export const SupportTicketSeveritySchema = t.UnionEnum(['low', 'normal', 'high', 'critical'], {
  default: undefined,
})

export const AnnotationObjectDataSchema = t.Object({ type: t.String(), id: t.String() })

export const AnnotationValueDataSchema = t.Record(
  t.String(),
  t.String({ example: { 'github-commit-ref': 'github-branch-name' } }),
  { maxProperties: 50, description: 'Annotation properties.' },
)

export const AnnotationDataSchema = t.Object({
  object: AnnotationObjectDataSchema,
  value: AnnotationValueDataSchema,
  created_at: t.Optional(t.Date()),
  updated_at: t.Optional(t.Date()),
})

export const AnnotationCreateValueRequestSchema = t.Object({
  annotation_value: t.Optional(AnnotationValueDataSchema),
})

export const AnnotationResponseSchema = t.Object({ annotation: AnnotationDataSchema })

export const AnnotationsMapResponseSchema = t.Object({
  annotations: t.Record(t.String(), AnnotationDataSchema),
})

export const ProjectsApplicationsMapResponseSchema = t.Object(
  {
    applications: t.Record(
      t.String(),
      t.Array(t.UnionEnum(['vercel', 'github', 'datadog'], { default: undefined })),
    ),
  },
  {
    example: { 'winter-boat-259881': ['vercel', 'github', 'datadog'] },
    description:
      'A map where key is a project ID and a value is a list of installed applications.\n',
  },
)

export const ProjectsIntegrationsMapResponseSchema = t.Object(
  {
    integrations: t.Record(
      t.String(),
      t.Array(t.UnionEnum(['vercel', 'github', 'datadog'], { default: undefined })),
    ),
  },
  {
    example: { 'winter-boat-259881': ['vercel', 'github', 'datadog'] },
    description:
      'A map where key is a project ID and a value is a list of installed integrations.\n',
  },
)

export const CursorPaginationSchema = t.Object(
  {
    next: t.Optional(t.String()),
    previous: t.Optional(t.String()),
    sort_by: t.Optional(t.String()),
    sort_order: t.Optional(t.String()),
  },
  {
    description:
      'To paginate the response, issue an initial request with `limit` value. Then, add the value returned in the response `.pagination.next` attribute into the request under the `cursor` query parameter to the subsequent request to retrieve next page in pagination. Using `.pagination.previous` as cursor will return the previous page. The contents on cursor `next` and `previous` are opaque, clients are not expected to make any assumptions on the format of the data inside the cursor.',
  },
)

export const CursorPaginationResponseSchema = t.Object({
  pagination: t.Optional(CursorPaginationSchema),
})
