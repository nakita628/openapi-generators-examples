import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const FeaturesSchema = z.record(z.string(), z.boolean())

export type Features = z.infer<typeof FeaturesSchema>

export const FeatureFlagsSchema = z.record(z.string(), z.xor([z.boolean(), z.string()]))

export type FeatureFlags = z.infer<typeof FeatureFlagsSchema>

export const ComputeUnitSchema = z.number().min(0.25)

export type ComputeUnit = z.infer<typeof ComputeUnitSchema>

export const ProvisionerSchema = z
  .string()
  .meta({
    description:
      'The Neon compute provisioner.\nSpecify the `k8s-neonvm` provisioner to create a compute endpoint that supports Autoscaling.\n\nProvisioner can be one of the following values:\n* k8s-pod\n* k8s-neonvm\n\nClients must expect, that any string value that is not documented in the description above should be treated as a error. UNKNOWN value if safe to treat as an error too.\n',
  })

export type Provisioner = z.infer<typeof ProvisionerSchema>

export const PaginationSchema = z
  .looseObject({ cursor: z.string().min(1) })
  .refine((val) => ['limit'].every((key) => key in val))
  .meta({
    description:
      'Cursor based pagination is used. The user must pass the cursor as is to the backend.\nFor more information about cursor based pagination, see\nhttps://learn.microsoft.com/en-us/ef/core/querying/pagination#keyset-pagination\n',
    examples: [{ cursor: '2022-12-07T00:45:05.262011Z' }],
  })

export type Pagination = z.infer<typeof PaginationSchema>

export const PaginationResponseSchema = z.object({ pagination: PaginationSchema.exactOptional() })

export type PaginationResponse = z.infer<typeof PaginationResponseSchema>

export const EmptyResponseSchema = z.object({}).meta({ description: 'Empty response.' })

export type EmptyResponse = z.infer<typeof EmptyResponseSchema>

export const AddProjectJWKSRequestSchema = z
  .object({
    jwks_url: z.string().meta({ description: 'The URL that lists the JWKS' }),
    provider_name: z
      .string()
      .meta({
        description: 'The name of the authentication provider (e.g., Clerk, Stytch, Auth0)',
      }),
    branch_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .meta({ description: 'Branch ID' })
      .exactOptional(),
    jwt_audience: z
      .string()
      .meta({ description: 'The name of the required JWT Audience to be used' })
      .exactOptional(),
    role_names: z
      .array(z.string())
      .min(1)
      .max(10)
      .meta({ description: 'The roles the JWKS should be mapped to' }),
  })
  .meta({ description: 'Add a new JWKS to a specific endpoint of a project' })

export type AddProjectJWKSRequest = z.infer<typeof AddProjectJWKSRequestSchema>

export const JWKSSchema = z.object({
  id: z.string().meta({ description: 'JWKS ID' }),
  project_id: z
    .string()
    .regex(/^[a-z0-9-]{1,60}$/)
    .meta({ description: 'Project ID' }),
  branch_id: z
    .string()
    .regex(/^[a-z0-9-]{1,60}$/)
    .meta({ description: 'Branch ID' })
    .exactOptional(),
  jwks_url: z.string().meta({ description: 'The URL that lists the JWKS' }),
  provider_name: z
    .string()
    .meta({ description: 'The name of the authentication provider (e.g., Clerk, Stytch, Auth0)' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time when the JWKS was created' }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time when the JWKS was last modified' }),
  jwt_audience: z
    .string()
    .meta({ description: 'The name of the required JWT Audience to be used' })
    .exactOptional(),
})

export type JWKS = z.infer<typeof JWKSSchema>

export const ProjectJWKSResponseSchema = z
  .object({ jwks: z.array(JWKSSchema) })
  .meta({ description: 'The list of configured JWKS definitions for a project' })

export type ProjectJWKSResponse = z.infer<typeof ProjectJWKSResponseSchema>

export const ApiKeyCreateRequestSchema = z.object({
  key_name: z
    .string()
    .max(64)
    .meta({
      description:
        'A user-specified API key name. This value is required when creating an API key.',
    }),
})

export type ApiKeyCreateRequest = z.infer<typeof ApiKeyCreateRequestSchema>

export const OrgApiKeyCreateRequestSchema = z.intersection(
  ApiKeyCreateRequestSchema,
  z.object({
    project_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .meta({ description: 'If set, the API key can access only this project' })
      .exactOptional(),
  }),
)

export type OrgApiKeyCreateRequest = z.infer<typeof OrgApiKeyCreateRequestSchema>

export const ApiKeyCreateResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The API key ID' }),
  key: z
    .string()
    .meta({ description: 'The generated 64-bit token required to access the Neon API' }),
  name: z.string().meta({ description: 'The user-specified API key name' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'A timestamp indicating when the API key was created' }),
  created_by: z.uuid().meta({ description: 'ID of the user who created this API key' }),
})

export type ApiKeyCreateResponse = z.infer<typeof ApiKeyCreateResponseSchema>

export const OrgApiKeyCreateResponseSchema = z.intersection(
  ApiKeyCreateResponseSchema,
  z.object({
    project_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .meta({ description: 'If set, the API key can access only this project' })
      .exactOptional(),
  }),
)

export type OrgApiKeyCreateResponse = z.infer<typeof OrgApiKeyCreateResponseSchema>

export const ApiKeyRevokeResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The API key ID' }),
  name: z.string().meta({ description: 'The user-specified API key name' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'A timestamp indicating when the API key was created' }),
  created_by: z.uuid().meta({ description: 'ID of the user who created this API key' }),
  last_used_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'A timestamp indicating when the API was last used' })
    .exactOptional(),
  last_used_from_addr: z
    .string()
    .meta({ description: 'The IP address from which the API key was last used' }),
  revoked: z
    .boolean()
    .meta({ description: 'A `true` or `false` value indicating whether the API key is revoked' }),
})

export type ApiKeyRevokeResponse = z.infer<typeof ApiKeyRevokeResponseSchema>

export const OrgApiKeyRevokeResponseSchema = z.intersection(
  ApiKeyRevokeResponseSchema,
  z.object({
    project_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .meta({ description: 'If set, the API key can access only this project' })
      .exactOptional(),
  }),
)

export type OrgApiKeyRevokeResponse = z.infer<typeof OrgApiKeyRevokeResponseSchema>

export const ApiKeyCreatorDataSchema = z
  .object({
    id: z.uuid().meta({ description: 'ID of the user who created this API key' }),
    name: z.string().meta({ description: 'The name of the user.' }),
    image: z.string().meta({ description: "The URL to the user's avatar image." }),
  })
  .meta({ description: 'The user data of the user that created this API key.' })

export type ApiKeyCreatorData = z.infer<typeof ApiKeyCreatorDataSchema>

export const ApiKeysListResponseItemSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The API key ID' }),
  name: z.string().meta({ description: 'The user-specified API key name' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'A timestamp indicating when the API key was created' }),
  created_by: ApiKeyCreatorDataSchema,
  last_used_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'A timestamp indicating when the API was last used' })
    .exactOptional(),
  last_used_from_addr: z
    .string()
    .meta({ description: 'The IP address from which the API key was last used' }),
})

export type ApiKeysListResponseItem = z.infer<typeof ApiKeysListResponseItemSchema>

export const OrgApiKeysListResponseItemSchema = z.intersection(
  ApiKeysListResponseItemSchema,
  z.object({
    project_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .meta({ description: 'If set, the API key can access only this project' })
      .exactOptional(),
  }),
)

export type OrgApiKeysListResponseItem = z.infer<typeof OrgApiKeysListResponseItemSchema>

export const OperationActionSchema = z
  .enum([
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
  ])
  .meta({ description: 'The action performed by the operation' })

export type OperationAction = z.infer<typeof OperationActionSchema>

export const OperationStatusSchema = z
  .enum([
    'scheduling',
    'running',
    'finished',
    'failed',
    'error',
    'cancelling',
    'cancelled',
    'skipped',
  ])
  .meta({ description: 'The status of the operation' })

export type OperationStatus = z.infer<typeof OperationStatusSchema>

export const OperationSchema = z
  .object({
    id: z.uuid().meta({ description: 'The operation ID' }),
    project_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .meta({ description: 'The Neon project ID' }),
    branch_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .meta({ description: 'The branch ID' })
      .exactOptional(),
    endpoint_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .meta({ description: 'The endpoint ID' })
      .exactOptional(),
    action: OperationActionSchema,
    status: OperationStatusSchema,
    error: z.string().meta({ description: 'The error that occured' }).exactOptional(),
    failures_count: z.int32().meta({ description: 'The number of times the operation failed' }),
    retry_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp indicating when the operation was last retried' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp indicating when the operation was created' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp indicating when the operation status was last updated' }),
    total_duration_ms: z
      .int32()
      .meta({ description: 'The total duration of the operation in milliseconds' }),
  })
  .meta({
    examples: [
      [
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
    ],
  })

export type Operation = z.infer<typeof OperationSchema>

export const OperationResponseSchema = z.object({ operation: OperationSchema })

export type OperationResponse = z.infer<typeof OperationResponseSchema>

export const OperationsResponseSchema = z.object({ operations: z.array(OperationSchema) })

export type OperationsResponse = z.infer<typeof OperationsResponseSchema>

export const PgSettingsDataSchema = z
  .record(z.string(), z.string())
  .meta({ description: 'A raw representation of Postgres settings' })

export type PgSettingsData = z.infer<typeof PgSettingsDataSchema>

export const PgbouncerSettingsDataSchema = z
  .record(z.string(), z.string())
  .meta({ description: 'A raw representation of PgBouncer settings' })

export type PgbouncerSettingsData = z.infer<typeof PgbouncerSettingsDataSchema>

export const SuspendTimeoutSecondsSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64().min(-1n).max(604800n))
  .meta({
    description:
      'Duration of inactivity in seconds after which the compute endpoint is\nautomatically suspended. The value `0` means use the default value.\nThe value `-1` means never suspend. The default value is `300` seconds (5 minutes).\nThe minimum value is `60` seconds (1 minute).\nThe maximum value is `604800` seconds (1 week). For more information, see\n[Scale to zero configuration](https://neon.tech/docs/manage/endpoints#scale-to-zero-configuration).\n',
  })

export type SuspendTimeoutSeconds = z.infer<typeof SuspendTimeoutSecondsSchema>

export const DefaultEndpointSettingsSchema = z
  .looseObject({
    pg_settings: PgSettingsDataSchema.exactOptional(),
    pgbouncer_settings: PgbouncerSettingsDataSchema.exactOptional(),
    autoscaling_limit_min_cu: ComputeUnitSchema.meta({
      description:
        'The minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
    }).exactOptional(),
    autoscaling_limit_max_cu: ComputeUnitSchema.meta({
      description:
        'The maximum number of Compute Units. See [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
    }).exactOptional(),
    suspend_timeout_seconds: SuspendTimeoutSecondsSchema.exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        [
          'pg_settings',
          'pgbouncer_settings',
          'autoscaling_limit_min_cu',
          'autoscaling_limit_max_cu',
          'suspend_timeout_seconds',
        ].includes(key) || z.string().safeParse(value).success,
    ),
  )
  .meta({ description: 'A collection of settings for a Neon endpoint' })

export type DefaultEndpointSettings = z.infer<typeof DefaultEndpointSettingsSchema>

export const ProjectQuotaSchema = z
  .object({
    active_time_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description:
          "The total amount of wall-clock time allowed to be spent by the project's compute endpoints.\n",
      })
      .exactOptional(),
    compute_time_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description:
          "The total amount of CPU seconds allowed to be spent by the project's compute endpoints.\n",
      })
      .exactOptional(),
    written_data_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: "Total amount of data written to all of a project's branches.\n" })
      .exactOptional(),
    data_transfer_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description:
          "Total amount of data transferred from all of a project's branches using the proxy.\n",
      })
      .exactOptional(),
    logical_size_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: "Limit on the logical size of every project's branch.\n" })
      .exactOptional(),
  })
  .meta({
    description:
      "Per-project consumption quota. If the quota is exceeded, all active computes\nare automatically suspended and it will not be possible to start them with\nan API method call or incoming proxy connections. The only exception is\n`logical_size_bytes`, which is applied on per-branch basis, i.e., only the\ncompute on the branch that exceeds the `logical_size` quota will be suspended.\n\nQuotas are enforced based on per-project consumption metrics with the same names,\nwhich are reset at the end of each billing period (the first day of the month).\nLogical size is also an exception in this case, as it represents the total size\nof data stored in a branch, so it is not reset.\n\nA zero or empty quota value means 'unlimited'.\n",
  })

export type ProjectQuota = z.infer<typeof ProjectQuotaSchema>

export const AllowedIpsSchema = z
  .object({
    ips: z
      .array(z.string())
      .meta({ description: 'A list of IP addresses that are allowed to connect to the endpoint.' })
      .exactOptional(),
    protected_branches_only: z
      .boolean()
      .meta({ description: 'If true, the list will be applied only to protected branches.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A list of IP addresses that are allowed to connect to the compute endpoint.\nIf the list is empty or not set, all IP addresses are allowed.\nIf protected_branches_only is true, the list will be applied only to protected branches.\n',
  })

export type AllowedIps = z.infer<typeof AllowedIpsSchema>

export const MaintenanceWindowSchema = z
  .object({
    weekdays: z
      .array(z.int())
      .meta({
        description:
          'A list of weekdays when the maintenance window is active.\nEncoded as ints, where 1 - Monday, and 7 - Sunday.\n',
      }),
    start_time: z
      .string()
      .meta({
        description: 'Start time of the maintenance window, in the format of "HH:MM". Uses UTC.\n',
      }),
    end_time: z
      .string()
      .meta({
        description: 'End time of the maintenance window, in the format of "HH:MM". Uses UTC.\n',
      }),
  })
  .meta({
    description:
      "A maintenance window is a time period during which Neon may perform maintenance on the project's infrastructure.\nDuring this time, the project's compute endpoints may be unavailable and existing connections can be\ninterrupted.\n",
  })

export type MaintenanceWindow = z.infer<typeof MaintenanceWindowSchema>

export const ProjectSettingsDataSchema = z.object({
  quota: ProjectQuotaSchema.exactOptional(),
  allowed_ips: AllowedIpsSchema.exactOptional(),
  enable_logical_replication: z
    .boolean()
    .meta({
      description:
        'Sets wal_level=logical for all compute endpoints in this project.\nAll active endpoints will be suspended.\nOnce enabled, logical replication cannot be disabled.\n',
    })
    .exactOptional(),
  maintenance_window: MaintenanceWindowSchema.exactOptional(),
  block_public_connections: z
    .boolean()
    .meta({
      description:
        'When set, connections from the public internet\nare disallowed. This supersedes the AllowedIPs list.\nThis parameter is under active development and its semantics may change in the future.\n',
    })
    .exactOptional(),
  block_vpc_connections: z
    .boolean()
    .meta({
      description:
        'When set, connections using VPC endpoints are disallowed.\nThis parameter is under active development and its semantics may change in the future.\n',
    })
    .exactOptional(),
})

export type ProjectSettingsData = z.infer<typeof ProjectSettingsDataSchema>

export const PgVersionSchema = z
  .int()
  .min(14)
  .max(17)
  .default(17)
  .meta({
    description:
      'The major Postgres version number. Currently supported versions are `14`, `15`, `16`, and `17`.',
  })

export type PgVersion = z.infer<typeof PgVersionSchema>

export const ProjectListItemSchema = z
  .object({
    id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .meta({ description: 'The project ID' }),
    platform_id: z
      .string()
      .meta({
        description:
          'The cloud platform identifier. Currently, only AWS is supported, for which the identifier is `aws`.\n',
      }),
    region_id: z.string().meta({ description: 'The region identifier\n' }),
    name: z.string().meta({ description: 'The project name\n' }),
    provisioner: ProvisionerSchema,
    default_endpoint_settings: DefaultEndpointSettingsSchema.exactOptional(),
    settings: ProjectSettingsDataSchema.exactOptional(),
    pg_version: PgVersionSchema,
    proxy_host: z
      .string()
      .meta({
        description:
          'The proxy host for the project. This value combines the `region_id`, the `platform_id`, and the Neon domain (`neon.tech`).\n',
      }),
    branch_logical_size_limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The logical size limit for a branch. The value is in MiB.\n' }),
    branch_logical_size_limit_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The logical size limit for a branch. The value is in B.\n' }),
    store_passwords: z
      .boolean()
      .meta({
        description:
          'Whether or not passwords are stored for roles in the Neon project. Storing passwords facilitates access to Neon features that require authorization.\n',
      }),
    active_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description:
          'Control plane observed endpoints of this project being active this amount of wall-clock time.\n',
      }),
    cpu_used_sec: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'DEPRECATED. Use data from the getProject endpoint instead.\n',
        deprecated: true,
      }),
    maintenance_starts_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'A timestamp indicating when project maintenance begins. If set, the project is placed into maintenance mode at this time.\n',
      })
      .exactOptional(),
    creation_source: z.string().meta({ description: 'The project creation source\n' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp indicating when the project was created\n' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp indicating when the project was last updated\n' }),
    synthetic_storage_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The current space occupied by the project in storage, in bytes. Synthetic storage size combines the logical data size and Write-Ahead Log (WAL) size for all branches in a project.\n',
      })
      .exactOptional(),
    quota_reset_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'DEPRECATED. Use `consumption_period_end` from the getProject endpoint instead.\nA timestamp indicating when the project quota resets\n',
        deprecated: true,
      })
      .exactOptional(),
    owner_id: z.string(),
    compute_last_active_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The most recent time when any endpoint of this project was active.\n\nOmitted when observed no actitivy for endpoints of this project.\n',
      })
      .exactOptional(),
    org_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .meta({
        description:
          'Organization id if a project belongs to organization.\nPermissions for the project will be given to organization members as defined by the organization admins.\nThe permissions of the project do not depend on the user that created the project if a project belongs to an organization.\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Essential data about the project. Full data is available at the getProject endpoint.\n',
    examples: [
      {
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
    ],
  })

export type ProjectListItem = z.infer<typeof ProjectListItemSchema>

export const BillingSubscriptionTypeSchema = z
  .enum([
    'UNKNOWN',
    'direct_sales',
    'aws_marketplace',
    'free_v2',
    'launch',
    'scale',
    'business',
    'vercel_pg_legacy',
  ])
  .meta({
    description:
      'Type of subscription to Neon Cloud.\nNotice that for users without billing account this will be "UNKNOWN"\n',
  })

export type BillingSubscriptionType = z.infer<typeof BillingSubscriptionTypeSchema>

export const ProjectOwnerDataSchema = z.object({
  email: z.string(),
  name: z.string(),
  branches_limit: z.int(),
  subscription_type: BillingSubscriptionTypeSchema,
})

export type ProjectOwnerData = z.infer<typeof ProjectOwnerDataSchema>

export const ProjectSchema = z
  .object({
    data_storage_bytes_hour: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description:
          'Bytes-Hour. Project consumed that much storage hourly during the billing period. The value has some lag.\nThe value is reset at the beginning of each billing period.\n',
      }),
    data_transfer_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description:
          'Bytes. Egress traffic from the Neon cloud to the client for given project over the billing period.\nIncludes deleted endpoints. The value has some lag. The value is reset at the beginning of each billing period.\n',
      }),
    written_data_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description:
          'Bytes. Amount of WAL that travelled through storage for given project across all branches.\nThe value has some lag. The value is reset at the beginning of each billing period.\n',
      }),
    compute_time_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description:
          "Seconds. The number of CPU seconds used by the project's compute endpoints, including compute endpoints that have been deleted.\nThe value has some lag. The value is reset at the beginning of each billing period.\nExamples:\n1. An endpoint that uses 1 CPU for 1 second is equal to `compute_time=1`.\n2. An endpoint that uses 2 CPUs simultaneously for 1 second is equal to `compute_time=2`.\n",
      }),
    active_time_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description:
          'Seconds. Control plane observed endpoints of this project being active this amount of wall-clock time.\nThe value has some lag.\nThe value is reset at the beginning of each billing period.\n',
      }),
    cpu_used_sec: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'DEPRECATED, use compute_time instead.\n', deprecated: true }),
    id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .meta({ description: 'The project ID' }),
    platform_id: z
      .string()
      .meta({
        description:
          'The cloud platform identifier. Currently, only AWS is supported, for which the identifier is `aws`.\n',
      }),
    region_id: z.string().meta({ description: 'The region identifier\n' }),
    name: z.string().meta({ description: 'The project name\n' }),
    provisioner: ProvisionerSchema,
    default_endpoint_settings: DefaultEndpointSettingsSchema.exactOptional(),
    settings: ProjectSettingsDataSchema.exactOptional(),
    pg_version: PgVersionSchema,
    proxy_host: z
      .string()
      .meta({
        description:
          'The proxy host for the project. This value combines the `region_id`, the `platform_id`, and the Neon domain (`neon.tech`).\n',
      }),
    branch_logical_size_limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The logical size limit for a branch. The value is in MiB.\n' }),
    branch_logical_size_limit_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The logical size limit for a branch. The value is in B.\n' }),
    store_passwords: z
      .boolean()
      .meta({
        description:
          'Whether or not passwords are stored for roles in the Neon project. Storing passwords facilitates access to Neon features that require authorization.\n',
      }),
    maintenance_starts_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'A timestamp indicating when project maintenance begins. If set, the project is placed into maintenance mode at this time.\n',
      })
      .exactOptional(),
    creation_source: z.string().meta({ description: 'The project creation source\n' }),
    history_retention_seconds: z
      .int32()
      .meta({
        description:
          'The number of seconds to retain the shared history for all branches in this project. The default for all plans is 1 day (86400 seconds).\n',
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp indicating when the project was created\n' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp indicating when the project was last updated\n' }),
    synthetic_storage_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The current space occupied by the project in storage, in bytes. Synthetic storage size combines the logical data size and Write-Ahead Log (WAL) size for all branches in a project.\n',
      })
      .exactOptional(),
    consumption_period_start: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'A date-time indicating when Neon Cloud started measuring consumption for current consumption period.\n',
      }),
    consumption_period_end: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'A date-time indicating when Neon Cloud plans to stop measuring consumption for current consumption period.\n',
      }),
    quota_reset_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'DEPRECATED. Use `consumption_period_end` from the getProject endpoint instead.\nA timestamp indicating when the project quota resets.\n',
        deprecated: true,
      })
      .exactOptional(),
    owner_id: z.string(),
    owner: ProjectOwnerDataSchema.exactOptional(),
    compute_last_active_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The most recent time when any endpoint of this project was active.\n\nOmitted when observed no actitivy for endpoints of this project.\n',
      })
      .exactOptional(),
    org_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type Project = z.infer<typeof ProjectSchema>

export const ProjectCreateRequestSchema = z.object({
  project: z.object({
    settings: ProjectSettingsDataSchema.exactOptional(),
    name: z.string().meta({ description: 'The project name' }).exactOptional(),
    branch: z
      .object({
        name: z
          .string()
          .meta({
            description:
              'The default branch name. If not specified, the default branch name, `main`, will be used.\n',
          })
          .exactOptional(),
        role_name: z
          .string()
          .meta({
            description:
              'The role name. If not specified, the default role name, `{database_name}_owner`, will be used.\n',
          })
          .exactOptional(),
        database_name: z
          .string()
          .meta({
            description:
              'The database name. If not specified, the default database name, `neondb`, will be used.\n',
          })
          .exactOptional(),
      })
      .exactOptional(),
    autoscaling_limit_min_cu: ComputeUnitSchema.meta({
      description:
        'DEPRECATED, use default_endpoint_settings.autoscaling_limit_min_cu instead.\n\nThe minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
      deprecated: true,
    }).exactOptional(),
    autoscaling_limit_max_cu: ComputeUnitSchema.meta({
      description:
        'DEPRECATED, use default_endpoint_settings.autoscaling_limit_max_cu instead.\n\nThe maximum number of Compute Units. See [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
      deprecated: true,
    }).exactOptional(),
    provisioner: ProvisionerSchema.exactOptional(),
    region_id: z
      .string()
      .meta({
        description:
          'The region identifier. Refer to our [Regions](https://neon.tech/docs/introduction/regions) documentation for supported regions. Values are specified in this format: `aws-us-east-1`\n',
      })
      .exactOptional(),
    default_endpoint_settings: DefaultEndpointSettingsSchema.exactOptional(),
    pg_version: PgVersionSchema.exactOptional(),
    store_passwords: z
      .boolean()
      .meta({
        description:
          'Whether or not passwords are stored for roles in the Neon project. Storing passwords facilitates access to Neon features that require authorization.\n',
      })
      .exactOptional(),
    history_retention_seconds: z
      .int32()
      .min(0)
      .max(2592000)
      .meta({
        description:
          'The number of seconds to retain the shared history for all branches in this project.\nThe default is 1 day (86400 seconds).\n',
      })
      .exactOptional(),
    org_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .meta({
        description:
          'Organization id in case the project created belongs to an organization.\nIf not present, project is owned by a user and not by org.\n',
      })
      .exactOptional(),
  }),
})

export type ProjectCreateRequest = z.infer<typeof ProjectCreateRequestSchema>

export const ProjectUpdateRequestSchema = z.object({
  project: z.object({
    settings: ProjectSettingsDataSchema.exactOptional(),
    name: z.string().meta({ description: 'The project name' }).exactOptional(),
    default_endpoint_settings: DefaultEndpointSettingsSchema.exactOptional(),
    history_retention_seconds: z
      .int32()
      .min(0)
      .max(2592000)
      .meta({
        description:
          'The number of seconds to retain the shared history for all branches in this project.\nThe default is 1 day (604800 seconds).\n',
      })
      .exactOptional(),
  }),
})

export type ProjectUpdateRequest = z.infer<typeof ProjectUpdateRequestSchema>

export const ProjectResponseSchema = z.object({ project: ProjectSchema })

export type ProjectResponse = z.infer<typeof ProjectResponseSchema>

export const ProjectsResponseSchema = z.object({
  projects: z.array(ProjectListItemSchema),
  unavailable_project_ids: z
    .array(z.string().regex(/^[a-z0-9-]{1,60}$/))
    .meta({
      description:
        'A list of project IDs indicating which projects are known to exist, but whose details could not\nbe fetched within the requested (or implicit) time limit\n',
    })
    .exactOptional(),
})

export type ProjectsResponse = z.infer<typeof ProjectsResponseSchema>

export const ProjectPermissionSchema = z.object({
  id: z.string(),
  granted_to_email: z.string(),
  granted_at: z.iso.datetime({ offset: true }),
  revoked_at: z.iso.datetime({ offset: true }).exactOptional(),
})

export type ProjectPermission = z.infer<typeof ProjectPermissionSchema>

export const ProjectPermissionsSchema = z.object({
  project_permissions: z.array(ProjectPermissionSchema),
})

export type ProjectPermissions = z.infer<typeof ProjectPermissionsSchema>

export const GrantPermissionToProjectRequestSchema = z.object({ email: z.string() })

export type GrantPermissionToProjectRequest = z.infer<typeof GrantPermissionToProjectRequestSchema>

export const ConsumptionHistoryPerTimeframeSchema = z.object({
  timeframe_start: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The specified start date-time for the reported consumption.\n' }),
  timeframe_end: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The specified end date-time for the reported consumption.\n' }),
  active_time_seconds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .meta({ description: 'Seconds. The amount of time the compute endpoints have been active.\n' }),
  compute_time_seconds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .meta({
      description:
        'Seconds. The number of CPU seconds used by compute endpoints, including compute endpoints that have been deleted.\n',
    }),
  written_data_bytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .meta({ description: 'Bytes. The amount of written data for all branches.\n' }),
  synthetic_storage_size_bytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .meta({
      description:
        'Bytes. The space occupied in storage. Synthetic storage size combines the logical data size and Write-Ahead Log (WAL) size for all branches.\n',
    }),
  data_storage_bytes_hour: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .meta({ description: 'Bytes-Hour. The amount of storage consumed hourly.\n' })
    .exactOptional(),
})

export type ConsumptionHistoryPerTimeframe = z.infer<typeof ConsumptionHistoryPerTimeframeSchema>

export const ConsumptionHistoryPerPeriodSchema = z
  .object({
    period_id: z.uuid().meta({ description: 'The ID assigned to the specified billing period.' }),
    period_plan: z
      .string()
      .meta({ description: 'The billing plan applicable during the billing period.' }),
    period_start: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The start date-time of the billing period.\n' }),
    period_end: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The end date-time of the billing period, available for the past periods only.\n',
      })
      .exactOptional(),
    consumption: z.array(ConsumptionHistoryPerTimeframeSchema),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type ConsumptionHistoryPerPeriod = z.infer<typeof ConsumptionHistoryPerPeriodSchema>

export const ConsumptionHistoryPerAccountResponseSchema = z.object({
  periods: z.array(ConsumptionHistoryPerPeriodSchema),
})

export type ConsumptionHistoryPerAccountResponse = z.infer<
  typeof ConsumptionHistoryPerAccountResponseSchema
>

export const ConsumptionHistoryPerProjectSchema = z.object({
  project_id: z
    .string()
    .regex(/^[a-z0-9-]{1,60}$/)
    .meta({ description: 'The project ID' }),
  periods: z.array(ConsumptionHistoryPerPeriodSchema),
})

export type ConsumptionHistoryPerProject = z.infer<typeof ConsumptionHistoryPerProjectSchema>

export const ConsumptionHistoryPerProjectResponseSchema = z.object({
  projects: z.array(ConsumptionHistoryPerProjectSchema),
})

export type ConsumptionHistoryPerProjectResponse = z.infer<
  typeof ConsumptionHistoryPerProjectResponseSchema
>

export const ConsumptionHistoryGranularitySchema = z.enum(['hourly', 'daily', 'monthly'])

export type ConsumptionHistoryGranularity = z.infer<typeof ConsumptionHistoryGranularitySchema>

export const LimitsSchema = z.object({
  active_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  max_projects: z.int(),
  max_branches: z.int(),
  max_protected_branches: z.int(),
  max_autoscaling_cu: z.float64(),
  max_fixed_size_cu: z.float64(),
  cpu_seconds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  max_compute_time_non_primary: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  max_active_endpoints: z.int(),
  max_read_only_endpoints: z.int(),
  max_allowed_ips: z.int(),
  max_vpc_endpoints_per_region: z.int(),
  max_monitoring_retention_hours: z.int(),
  max_history_retention_seconds: z.int32(),
  min_autosuspend_seconds: z.int(),
  max_data_transfer: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  min_idle_seconds_to_autoarchive: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  min_age_seconds_to_autoarchive: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  max_branch_roles: z.int(),
  max_branch_databases: z.int(),
  max_concurrent_scheduled_operation_chains_per_project: z.int(),
  max_concurrent_executing_operation_chains_per_project: z.int(),
})

export type Limits = z.infer<typeof LimitsSchema>

export const ProjectLimitsSchema = z.object({ limits: LimitsSchema, features: FeaturesSchema })

export type ProjectLimits = z.infer<typeof ProjectLimitsSchema>

export const BranchStateSchema = z
  .string()
  .meta({
    description:
      "The branch’s state, indicating if it is initializing, ready for use, or archived.\n  * 'init' - the branch is being created but is not available for querying.\n  * 'ready' - the branch is fully operational and ready for querying. Expect normal query response times.\n  * 'archived' - the branch is stored in cost-effective archival storage. Expect slow query response times.\n",
  })

export type BranchState = z.infer<typeof BranchStateSchema>

export const BranchSchema = z
  .object({
    id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .meta({
        description:
          'The branch ID. This value is generated when a branch is created. A `branch_id` value has a `br` prefix. For example: `br-small-term-683261`.\n',
      }),
    project_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .meta({ description: 'The ID of the project to which the branch belongs\n' }),
    parent_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .meta({ description: 'The `branch_id` of the parent branch\n' })
      .exactOptional(),
    parent_lsn: z
      .string()
      .meta({
        description:
          'The Log Sequence Number (LSN) on the parent branch from which this branch was created\n',
      })
      .exactOptional(),
    parent_timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The point in time on the parent branch from which this branch was created\n',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The branch name\n' }),
    current_state: BranchStateSchema,
    pending_state: BranchStateSchema.exactOptional(),
    state_changed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A UTC timestamp indicating when the `current_state` began\n' }),
    logical_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The logical size of the branch, in bytes\n' })
      .exactOptional(),
    creation_source: z.string().meta({ description: 'The branch creation source\n' }),
    primary: z
      .boolean()
      .meta({
        description:
          "DEPRECATED. Use `default` field.\nWhether the branch is the project's primary branch\n",
        deprecated: true,
      })
      .exactOptional(),
    default: z
      .boolean()
      .meta({ description: "Whether the branch is the project's default branch\n" }),
    protected: z.boolean().meta({ description: 'Whether the branch is protected\n' }),
    cpu_used_sec: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "CPU seconds used by all of the branch's compute endpoints, including deleted ones.\nThis value is reset at the beginning of each billing period.\nExamples:\n1. A branch that uses 1 CPU for 1 second is equal to `cpu_used_sec=1`.\n2. A branch that uses 2 CPUs simultaneously for 1 second is equal to `cpu_used_sec=2`.\n",
        deprecated: true,
      }),
    compute_time_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    active_time_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    written_data_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    data_transfer_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp indicating when the branch was created\n' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp indicating when the branch was last updated\n' }),
    last_reset_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp indicating when the branch was last reset\n' })
      .exactOptional(),
    created_by: z
      .object({
        name: z.string().meta({ description: 'The name of the user.' }).exactOptional(),
        image: z
          .string()
          .meta({ description: "The URL to the user's avatar image." })
          .exactOptional(),
      })
      .meta({
        description:
          'The resolved user model that contains details of the user/org/integration/api_key used for branch creation. This field is filled only in listing/get/create/get/update/delete methods, if it is empty when calling other handlers, it does not mean that it is empty in the system.\n',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type Branch = z.infer<typeof BranchSchema>

export const EndpointTypeSchema = z
  .enum(['read_only', 'read_write'])
  .meta({ description: 'The compute endpoint type. Either `read_write` or `read_only`.\n' })

export type EndpointType = z.infer<typeof EndpointTypeSchema>

export const BranchCreateRequestEndpointOptionsSchema = z.object({
  type: EndpointTypeSchema,
  autoscaling_limit_min_cu: ComputeUnitSchema.meta({
    description:
      'The minimum number of Compute Units. The minimum value is `0.25`.\n    See [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\n    for more information.\n',
  }).exactOptional(),
  autoscaling_limit_max_cu: ComputeUnitSchema.meta({
    description:
      'The maximum number of Compute Units.\n    See [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\n    for more information.\n',
  }).exactOptional(),
  provisioner: ProvisionerSchema.exactOptional(),
  suspend_timeout_seconds: SuspendTimeoutSecondsSchema.exactOptional(),
})

export type BranchCreateRequestEndpointOptions = z.infer<
  typeof BranchCreateRequestEndpointOptionsSchema
>

export const BranchCreateRequestSchema = z.object({
  endpoints: z.array(BranchCreateRequestEndpointOptionsSchema).exactOptional(),
  branch: z
    .object({
      parent_id: z
        .string()
        .regex(/^[a-z0-9-]{1,60}$/)
        .meta({
          description:
            "The `branch_id` of the parent branch. If omitted or empty, the branch will be created from the project's default branch.\n",
        })
        .exactOptional(),
      name: z.string().meta({ description: 'The branch name\n' }).exactOptional(),
      parent_lsn: z
        .string()
        .meta({
          description:
            'A Log Sequence Number (LSN) on the parent branch. The branch will be created with data from this LSN.\n',
        })
        .exactOptional(),
      parent_timestamp: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'A timestamp identifying a point in time on the parent branch. The branch will be created with data starting from this point in time.\nThe timestamp must be provided in ISO 8601 format; for example: `2024-02-26T12:00:00Z`.\n',
        })
        .exactOptional(),
      protected: z
        .boolean()
        .meta({ description: 'Whether the branch is protected\n' })
        .exactOptional(),
      archived: z
        .boolean()
        .meta({ description: 'Whether to create the branch as archived\n' })
        .exactOptional(),
      init_source: z
        .string()
        .meta({
          description:
            'The initialization source type for the branch. Valid values are `import`, `empty`, `schema` and `parent-data`.\nThis parameter is under active development and may change its semantics in the future.\n',
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type BranchCreateRequest = z.infer<typeof BranchCreateRequestSchema>

export const BranchUpdateRequestSchema = z.object({
  branch: z.object({ name: z.string().exactOptional(), protected: z.boolean().exactOptional() }),
})

export type BranchUpdateRequest = z.infer<typeof BranchUpdateRequestSchema>

export const BranchRestoreRequestSchema = z.object({
  source_branch_id: z
    .string()
    .regex(/^[a-z0-9-]{1,60}$/)
    .meta({
      description:
        "The `branch_id` of the restore source branch.\nIf `source_timestamp` and `source_lsn` are omitted, the branch will be restored to head.\nIf `source_branch_id` is equal to the branch's id, `source_timestamp` or `source_lsn` is required.\n",
    }),
  source_lsn: z
    .string()
    .meta({
      description:
        'A Log Sequence Number (LSN) on the source branch. The branch will be restored with data from this LSN.\n',
    })
    .exactOptional(),
  source_timestamp: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'A timestamp identifying a point in time on the source branch. The branch will be restored with data starting from this point in time.\nThe timestamp must be provided in ISO 8601 format; for example: `2024-02-26T12:00:00Z`.\n',
    })
    .exactOptional(),
  preserve_under_name: z
    .string()
    .meta({
      description:
        'If not empty, the previous state of the branch will be saved to a branch with this name.\nIf the branch has children or the `source_branch_id` is equal to the branch id, this field is required. All existing child branches will be moved to the newly created branch under the name `preserve_under_name`.\n',
    })
    .exactOptional(),
})

export type BranchRestoreRequest = z.infer<typeof BranchRestoreRequestSchema>

export const BranchResponseSchema = z.object({ branch: BranchSchema })

export type BranchResponse = z.infer<typeof BranchResponseSchema>

export const BranchSchemaResponseSchema = z.object({ sql: z.string().exactOptional() })

export type BranchSchemaResponse = z.infer<typeof BranchSchemaResponseSchema>

export const BranchSchemaCompareResponseSchema = z.object({ diff: z.string().exactOptional() })

export type BranchSchemaCompareResponse = z.infer<typeof BranchSchemaCompareResponseSchema>

export const BranchesResponseSchema = z.object({ branches: z.array(BranchSchema) })

export type BranchesResponse = z.infer<typeof BranchesResponseSchema>

export const BranchesCountResponseSchema = z.object({ count: z.int() })

export type BranchesCountResponse = z.infer<typeof BranchesCountResponseSchema>

export const ConnectionParametersSchema = z.object({
  database: z.string().meta({ description: 'Database name\n' }),
  password: z.string().meta({ description: 'Password for the role\n' }),
  role: z.string().meta({ description: 'Role name\n' }),
  host: z.string().meta({ description: 'Hostname\n' }),
  pooler_host: z.string().meta({ description: 'Pooler hostname\n' }),
})

export type ConnectionParameters = z.infer<typeof ConnectionParametersSchema>

export const ConnectionDetailsSchema = z.object({
  connection_uri: z
    .string()
    .meta({
      description:
        'The connection URI is defined as specified here: [Connection URIs](https://www.postgresql.org/docs/current/libpq-connect.html#LIBPQ-CONNSTRING-URIS)\nThe connection URI can be used to connect to a Postgres database with psql or defined in a DATABASE_URL environment variable.\nWhen creating a branch from a parent with more than one role or database, the response body does not include a connection URI.\n',
    }),
  connection_parameters: ConnectionParametersSchema,
})

export type ConnectionDetails = z.infer<typeof ConnectionDetailsSchema>

export const ConnectionURIResponseSchema = z.object({
  uri: z.string().meta({ description: 'The connection URI.\n' }),
})

export type ConnectionURIResponse = z.infer<typeof ConnectionURIResponseSchema>

export const EndpointStateSchema = z
  .enum(['init', 'active', 'idle'])
  .meta({ description: 'The state of the compute endpoint\n' })

export type EndpointState = z.infer<typeof EndpointStateSchema>

export const EndpointSettingsDataSchema = z
  .object({
    pg_settings: PgSettingsDataSchema.exactOptional(),
    pgbouncer_settings: PgbouncerSettingsDataSchema.exactOptional(),
  })
  .meta({ description: 'A collection of settings for a compute endpoint' })

export type EndpointSettingsData = z.infer<typeof EndpointSettingsDataSchema>

export const EndpointPoolerModeSchema = z
  .literal('transaction')
  .meta({
    description:
      'The connection pooler mode. Neon supports PgBouncer in `transaction` mode only.\n',
  })

export type EndpointPoolerMode = z.infer<typeof EndpointPoolerModeSchema>

export const EndpointSchema = z
  .object({
    host: z
      .string()
      .meta({
        description:
          'The hostname of the compute endpoint. This is the hostname specified when connecting to a Neon database.\n',
      }),
    id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .meta({
        description:
          'The compute endpoint ID. Compute endpoint IDs have an `ep-` prefix. For example: `ep-little-smoke-851426`\n',
      }),
    project_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .meta({ description: 'The ID of the project to which the compute endpoint belongs\n' }),
    branch_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .meta({ description: 'The ID of the branch that the compute endpoint is associated with\n' }),
    autoscaling_limit_min_cu: ComputeUnitSchema.meta({
      description: 'The minimum number of Compute Units\n',
    }),
    autoscaling_limit_max_cu: ComputeUnitSchema.meta({
      description: 'The maximum number of Compute Units\n',
    }),
    region_id: z.string().meta({ description: 'The region identifier\n' }),
    type: EndpointTypeSchema,
    current_state: EndpointStateSchema,
    pending_state: EndpointStateSchema.exactOptional(),
    settings: EndpointSettingsDataSchema,
    pooler_enabled: z
      .boolean()
      .meta({ description: 'Whether connection pooling is enabled for the compute endpoint\n' }),
    pooler_mode: EndpointPoolerModeSchema,
    disabled: z
      .boolean()
      .meta({
        description:
          'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
      }),
    passwordless_access: z
      .boolean()
      .meta({ description: 'Whether to permit passwordless access to the compute endpoint\n' }),
    last_active: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp indicating when the compute endpoint was last active\n' })
      .exactOptional(),
    creation_source: z.string().meta({ description: 'The compute endpoint creation source\n' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp indicating when the compute endpoint was created\n' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp indicating when the compute endpoint was last updated\n' }),
    proxy_host: z.string().meta({ description: 'DEPRECATED. Use the "host" property instead.\n' }),
    suspend_timeout_seconds: SuspendTimeoutSecondsSchema,
    provisioner: ProvisionerSchema,
    compute_release_version: z
      .string()
      .meta({ description: "Attached compute's release version number.\n" })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type Endpoint = z.infer<typeof EndpointSchema>

export const EndpointCreateRequestSchema = z.object({
  endpoint: z.object({
    branch_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .meta({ description: 'The ID of the branch the compute endpoint will be associated with\n' }),
    region_id: z
      .string()
      .meta({
        description:
          "The region where the compute endpoint will be created. Only the project's `region_id` is permitted.\n",
      })
      .exactOptional(),
    type: EndpointTypeSchema,
    settings: EndpointSettingsDataSchema.exactOptional(),
    autoscaling_limit_min_cu: ComputeUnitSchema.meta({
      description:
        'The minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
    }).exactOptional(),
    autoscaling_limit_max_cu: ComputeUnitSchema.meta({
      description:
        'The maximum number of Compute Units.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
    }).exactOptional(),
    provisioner: ProvisionerSchema.exactOptional(),
    pooler_enabled: z
      .boolean()
      .meta({
        description: 'Whether to enable connection pooling for the compute endpoint\n',
        deprecated: true,
      })
      .exactOptional(),
    pooler_mode: EndpointPoolerModeSchema.exactOptional(),
    disabled: z
      .boolean()
      .meta({
        description:
          'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
      })
      .exactOptional(),
    passwordless_access: z
      .boolean()
      .meta({
        description:
          'NOT YET IMPLEMENTED. Whether to permit passwordless access to the compute endpoint.\n',
      })
      .exactOptional(),
    suspend_timeout_seconds: SuspendTimeoutSecondsSchema.exactOptional(),
  }),
})

export type EndpointCreateRequest = z.infer<typeof EndpointCreateRequestSchema>

export const EndpointUpdateRequestSchema = z.object({
  endpoint: z.object({
    branch_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .meta({
        description:
          'DEPRECATED: This field will be removed in a future release.\nThe destination branch ID. The destination branch must not have an exsiting read-write endpoint.\n',
        deprecated: true,
      })
      .exactOptional(),
    autoscaling_limit_min_cu: ComputeUnitSchema.meta({
      description:
        'The minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
    }).exactOptional(),
    autoscaling_limit_max_cu: ComputeUnitSchema.meta({
      description:
        'The maximum number of Compute Units.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
    }).exactOptional(),
    provisioner: ProvisionerSchema.exactOptional(),
    settings: EndpointSettingsDataSchema.exactOptional(),
    pooler_enabled: z
      .boolean()
      .meta({
        description: 'Whether to enable connection pooling for the compute endpoint\n',
        deprecated: true,
      })
      .exactOptional(),
    pooler_mode: EndpointPoolerModeSchema.exactOptional(),
    disabled: z
      .boolean()
      .meta({
        description:
          'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
      })
      .exactOptional(),
    passwordless_access: z
      .boolean()
      .meta({
        description:
          'NOT YET IMPLEMENTED. Whether to permit passwordless access to the compute endpoint.\n',
      })
      .exactOptional(),
    suspend_timeout_seconds: SuspendTimeoutSecondsSchema.exactOptional(),
  }),
})

export type EndpointUpdateRequest = z.infer<typeof EndpointUpdateRequestSchema>

export const EndpointResponseSchema = z.object({ endpoint: EndpointSchema })

export type EndpointResponse = z.infer<typeof EndpointResponseSchema>

export const ConnectionURIsResponseSchema = z.object({
  connection_uris: z.array(ConnectionDetailsSchema),
})

export type ConnectionURIsResponse = z.infer<typeof ConnectionURIsResponseSchema>

export const ConnectionURIsOptionalResponseSchema = z.object({
  connection_uris: z.array(ConnectionDetailsSchema).exactOptional(),
})

export type ConnectionURIsOptionalResponse = z.infer<typeof ConnectionURIsOptionalResponseSchema>

export const VPCEndpointSchema = z.object({ vpc_endpoint_id: z.string(), label: z.string() })

export type VPCEndpoint = z.infer<typeof VPCEndpointSchema>

export const VPCEndpointsResponseSchema = z.object({ endpoints: z.array(VPCEndpointSchema) })

export type VPCEndpointsResponse = z.infer<typeof VPCEndpointsResponseSchema>

export const VPCEndpointDetailsSchema = z.object({
  vpc_endpoint_id: z.string().meta({ description: 'The ID of the VPC endpoint' }),
  label: z.string().meta({ description: 'The custom descriptive label for the VPC endpoint' }),
  state: z
    .string()
    .meta({
      description:
        'The current state of the VPC endpoint. Possible values are\n`new` (just configured, pending acceptance) or `accepted`\n(VPC connection was accepted by Neon).\n',
    }),
  num_restricted_projects: z
    .int()
    .meta({
      description: 'The number of projects that are restricted to use this VPC endpoint.\n',
    }),
  example_restricted_projects: z
    .array(z.string())
    .meta({
      description:
        'A list of example projects that are restricted to use this VPC endpoint.\nThere are at most 3 projects in the list, even if more projects are restricted.\n',
    }),
})

export type VPCEndpointDetails = z.infer<typeof VPCEndpointDetailsSchema>

export const VPCEndpointAssignmentSchema = z.object({ label: z.string() })

export type VPCEndpointAssignment = z.infer<typeof VPCEndpointAssignmentSchema>

export const EndpointsResponseSchema = z.object({ endpoints: z.array(EndpointSchema) })

export type EndpointsResponse = z.infer<typeof EndpointsResponseSchema>

export const EndpointPasswordlessSessionAuthRequestSchema = z.object({ session_id: z.string() })

export type EndpointPasswordlessSessionAuthRequest = z.infer<
  typeof EndpointPasswordlessSessionAuthRequestSchema
>

export const DurationSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({
    description:
      'A Duration represents the elapsed time between two instants\nas an int64 nanosecond count. The representation limits the\nlargest representable duration to approximately 290 years.',
  })

export type Duration = z.infer<typeof DurationSchema>

export const StatementDataSchema = z.object({
  fields: z.array(z.string()).exactOptional(),
  rows: z.array(z.array(z.string())).exactOptional(),
  truncated: z.boolean(),
})

export type StatementData = z.infer<typeof StatementDataSchema>

export const ExplainDataSchema = z.object({ 'QUERY PLAN': z.string() })

export type ExplainData = z.infer<typeof ExplainDataSchema>

export const StatementResultSchema = z.object({
  data: StatementDataSchema.exactOptional(),
  error: z.string().exactOptional(),
  explain_data: z.array(ExplainDataSchema).exactOptional(),
  query: z.string(),
})

export type StatementResult = z.infer<typeof StatementResultSchema>

export const RoleSchema = z
  .object({
    branch_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .meta({ description: 'The ID of the branch to which the role belongs\n' }),
    name: z.string().meta({ description: 'The role name\n' }),
    password: z.string().meta({ description: 'The role password\n' }).exactOptional(),
    protected: z
      .boolean()
      .meta({ description: 'Whether or not the role is system-protected\n' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp indicating when the role was created\n' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp indicating when the role was last updated\n' }),
  })
  .meta({
    examples: [
      {
        branch_id: 'br-wispy-meadow-118737',
        name: 'casey',
        protected: false,
        created_at: '2022-11-23T17:42:25Z',
        updated_at: '2022-11-23T17:42:25Z',
      },
    ],
  })

export type Role = z.infer<typeof RoleSchema>

export const RoleCreateRequestSchema = z.object({
  role: z.object({
    name: z.string().meta({ description: 'The role name. Cannot exceed 63 bytes in length.\n' }),
  }),
})

export type RoleCreateRequest = z.infer<typeof RoleCreateRequestSchema>

export const RoleResponseSchema = z.object({ role: RoleSchema })

export type RoleResponse = z.infer<typeof RoleResponseSchema>

export const JWKSResponseSchema = z.object({ jwks: JWKSSchema })

export type JWKSResponse = z.infer<typeof JWKSResponseSchema>

export const RolesResponseSchema = z.object({ roles: z.array(RoleSchema) })

export type RolesResponse = z.infer<typeof RolesResponseSchema>

export const RolePasswordResponseSchema = z.object({
  password: z.string().meta({ description: 'The role password\n' }),
})

export type RolePasswordResponse = z.infer<typeof RolePasswordResponseSchema>

export const PaymentSourceBankCardSchema = z.object({
  last4: z.string().meta({ description: 'Last 4 digits of the card.\n' }),
  brand: z
    .enum(['amex', 'diners', 'discover', 'jcb', 'mastercard', 'unionpay', 'unknown', 'visa'])
    .meta({ description: 'Brand of credit card.\n' })
    .exactOptional(),
  exp_month: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Credit card expiration month\n' })
    .exactOptional(),
  exp_year: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Credit card expiration year\n' })
    .exactOptional(),
})

export type PaymentSourceBankCard = z.infer<typeof PaymentSourceBankCardSchema>

export const PaymentSourceSchema = z.object({
  type: z.string().meta({ description: 'Type of payment source. E.g. "card".\n' }),
  card: PaymentSourceBankCardSchema.exactOptional(),
})

export type PaymentSource = z.infer<typeof PaymentSourceSchema>

export const BillingAccountStateSchema = z
  .enum(['UNKNOWN', 'active', 'suspended', 'deactivated', 'deleted'])
  .meta({ description: 'State of the billing account.\n' })

export type BillingAccountState = z.infer<typeof BillingAccountStateSchema>

export const BillingPaymentMethodSchema = z
  .enum([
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
  ])
  .meta({ description: 'Indicates whether and how an account makes payments.\n' })

export type BillingPaymentMethod = z.infer<typeof BillingPaymentMethodSchema>

export const BillingAccountSchema = z.object({
  state: BillingAccountStateSchema,
  payment_source: PaymentSourceSchema,
  subscription_type: BillingSubscriptionTypeSchema,
  payment_method: BillingPaymentMethodSchema,
  quota_reset_at_last: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The last time the quota was reset. Defaults to the date-time the account is created.\n',
    }),
  name: z
    .string()
    .meta({
      description:
        'The full name of the individual or entity that owns the billing account. This name appears on invoices.',
    }),
  email: z
    .string()
    .meta({
      description: 'Billing email, to receive emails related to invoices and subscriptions.\n',
    }),
  address_city: z.string().meta({ description: 'Billing address city.\n' }),
  address_country: z
    .string()
    .meta({ description: 'Billing address country code defined by ISO 3166-1 alpha-2.\n' }),
  address_country_name: z
    .string()
    .meta({ description: 'Billing address country name.\n' })
    .exactOptional(),
  address_line1: z.string().meta({ description: 'Billing address line 1.\n' }),
  address_line2: z.string().meta({ description: 'Billing address line 2.\n' }),
  address_postal_code: z.string().meta({ description: 'Billing address postal code.\n' }),
  address_state: z.string().meta({ description: 'Billing address state or region.\n' }),
  orb_portal_url: z.string().meta({ description: 'Orb user portal url\n' }).exactOptional(),
  tax_id: z
    .string()
    .meta({
      description:
        'The tax identification number for the billing account, displayed on invoices.\n',
    })
    .exactOptional(),
  tax_id_type: z
    .string()
    .meta({ description: 'The type of the tax identification number based on the country.\n' })
    .exactOptional(),
})

export type BillingAccount = z.infer<typeof BillingAccountSchema>

export const DatabaseSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The database ID\n' }),
    branch_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .meta({ description: 'The ID of the branch to which the database belongs\n' }),
    name: z.string().meta({ description: 'The database name\n' }),
    owner_name: z.string().meta({ description: 'The name of role that owns the database\n' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp indicating when the database was created\n' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp indicating when the database was last updated\n' }),
  })
  .meta({
    examples: [
      {
        id: 834686,
        branch_id: 'br-wispy-meadow-118737',
        name: 'neondb',
        owner_name: 'casey',
        created_at: '2022-11-30T18:25:15Z',
        updated_at: '2022-11-30T18:25:15Z',
      },
    ],
  })

export type Database = z.infer<typeof DatabaseSchema>

export const DatabaseCreateRequestSchema = z.object({
  database: z.object({
    name: z.string().meta({ description: 'The name of the datbase\n' }),
    owner_name: z.string().meta({ description: 'The name of the role that owns the database\n' }),
  }),
})

export type DatabaseCreateRequest = z.infer<typeof DatabaseCreateRequestSchema>

export const DatabaseUpdateRequestSchema = z.object({
  database: z.object({
    name: z.string().meta({ description: 'The name of the database\n' }).exactOptional(),
    owner_name: z
      .string()
      .meta({ description: 'The name of the role that owns the database\n' })
      .exactOptional(),
  }),
})

export type DatabaseUpdateRequest = z.infer<typeof DatabaseUpdateRequestSchema>

export const DatabaseResponseSchema = z.object({ database: DatabaseSchema })

export type DatabaseResponse = z.infer<typeof DatabaseResponseSchema>

export const DatabasesResponseSchema = z.object({ databases: z.array(DatabaseSchema) })

export type DatabasesResponse = z.infer<typeof DatabasesResponseSchema>

export const MemberRoleSchema = z
  .enum(['admin', 'member'])
  .meta({ description: 'The role of the organization member' })

export type MemberRole = z.infer<typeof MemberRoleSchema>

export const InvitationSchema = z.object({
  id: z.uuid(),
  email: z.email().meta({ description: 'Email of the invited user' }),
  org_id: z
    .string()
    .regex(/^[a-z0-9-]{1,60}$/)
    .meta({ description: 'Organization id as it is stored in Neon' }),
  invited_by: z.uuid().meta({ description: 'UUID for the user_id who extended the invitation' }),
  invited_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp when the invitation was created' }),
  role: MemberRoleSchema,
})

export type Invitation = z.infer<typeof InvitationSchema>

export const MemberSchema = z.object({
  id: z.uuid(),
  user_id: z.uuid(),
  org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  role: MemberRoleSchema,
  joined_at: z.iso.datetime({ offset: true }).exactOptional(),
})

export type Member = z.infer<typeof MemberSchema>

export const MemberUserInfoSchema = z.object({ email: z.string() })

export type MemberUserInfo = z.infer<typeof MemberUserInfoSchema>

export const MemberWithUserSchema = z.object({ member: MemberSchema, user: MemberUserInfoSchema })

export type MemberWithUser = z.infer<typeof MemberWithUserSchema>

export const OrganizationSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  name: z.string(),
  handle: z.string(),
  plan: z.string(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'A timestamp indicting when the organization was created\n' }),
  managed_by: z
    .string()
    .meta({
      description:
        "Organizations created via the Console or the API are managed by `console`.\nOrganizations created by other methods can't be deleted via the Console or the API.\n",
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'A timestamp indicating when the organization was updated\n' }),
})

export type Organization = z.infer<typeof OrganizationSchema>

export const OrganizationsResponseSchema = z.object({ organizations: z.array(OrganizationSchema) })

export type OrganizationsResponse = z.infer<typeof OrganizationsResponseSchema>

export const OrganizationsUpdateRequestSchema = z.object({ name: z.string().max(64) })

export type OrganizationsUpdateRequest = z.infer<typeof OrganizationsUpdateRequestSchema>

export const OrganizationInvitationsResponseSchema = z.object({
  invitations: z.array(InvitationSchema),
})

export type OrganizationInvitationsResponse = z.infer<typeof OrganizationInvitationsResponseSchema>

export const OrganizationInviteCreateRequestSchema = z.object({
  email: z.email().min(1).max(500),
  role: MemberRoleSchema,
})

export type OrganizationInviteCreateRequest = z.infer<typeof OrganizationInviteCreateRequestSchema>

export const OrganizationInvitesCreateRequestSchema = z.object({
  invitations: z.array(OrganizationInviteCreateRequestSchema),
})

export type OrganizationInvitesCreateRequest = z.infer<
  typeof OrganizationInvitesCreateRequestSchema
>

export const OrganizationInviteUpdateRequestSchema = z.object({
  email: z.email().exactOptional(),
  role: MemberRoleSchema.exactOptional(),
  resend: z.boolean().exactOptional(),
})

export type OrganizationInviteUpdateRequest = z.infer<typeof OrganizationInviteUpdateRequestSchema>

export const OrganizationGuestSchema = z
  .object({
    permission_id: z.string(),
    user_email: z.string(),
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    project_name: z.string(),
  })
  .meta({
    description:
      'Details of an organization guest, who is not directly a member of\nan organization but has been shared one of the projects it owns\n',
  })

export type OrganizationGuest = z.infer<typeof OrganizationGuestSchema>

export const OrganizationGuestsResponseSchema = z
  .array(OrganizationGuestSchema)
  .meta({ description: 'A list of details for guests of an organization\n' })

export type OrganizationGuestsResponse = z.infer<typeof OrganizationGuestsResponseSchema>

export const OrganizationMemberUpdateRequestSchema = z.object({ role: MemberRoleSchema })

export type OrganizationMemberUpdateRequest = z.infer<typeof OrganizationMemberUpdateRequestSchema>

export const OrganizationMembersResponseSchema = z.object({
  members: z.array(MemberWithUserSchema),
})

export type OrganizationMembersResponse = z.infer<typeof OrganizationMembersResponseSchema>

export const InvitationCreateRequestSchema = z.object({
  email: z.string().meta({ description: 'Email to invite' }),
  role: MemberRoleSchema,
})

export type InvitationCreateRequest = z.infer<typeof InvitationCreateRequestSchema>

export const OrganizationCreateRequestSchema = z.object({
  organization: z.object({
    name: z.string().max(64).meta({ description: 'The organization name' }).exactOptional(),
    invitations: z
      .array(InvitationCreateRequestSchema)
      .meta({ description: 'Emails with roles to invite to the organization' })
      .exactOptional(),
  }),
  subscription_type: BillingSubscriptionTypeSchema,
})

export type OrganizationCreateRequest = z.infer<typeof OrganizationCreateRequestSchema>

export const OrganizationLimitsSchema = z.object({ limits: LimitsSchema, features: FeaturesSchema })

export type OrganizationLimits = z.infer<typeof OrganizationLimitsSchema>

export const RegionResponseSchema = z.object({
  region_id: z.string().meta({ description: 'The region ID as used in other API endpoints' }),
  name: z.string().meta({ description: 'A short description of the region.' }),
  default: z
    .boolean()
    .meta({ description: 'Whether this region is used by default in new projects.' }),
  geo_lat: z
    .string()
    .meta({
      description: 'The geographical latitude (approximate) for the region. Empty if unknown.',
    }),
  geo_long: z
    .string()
    .meta({
      description: 'The geographical longitude (approximate) for the region. Empty if unknown.',
    }),
})

export type RegionResponse = z.infer<typeof RegionResponseSchema>

export const ActiveRegionsResponseSchema = z.object({
  regions: z.array(RegionResponseSchema).meta({ description: 'The list of active regions' }),
})

export type ActiveRegionsResponse = z.infer<typeof ActiveRegionsResponseSchema>

export const IdentityProviderIdSchema = z
  .enum(['github', 'google', 'hasura', 'microsoft', 'microsoftv2', 'vercelmp', 'keycloak', 'test'])
  .meta({ description: 'Identity provider id from keycloak' })

export type IdentityProviderId = z.infer<typeof IdentityProviderIdSchema>

export const CurrentUserAuthAccountSchema = z.object({
  email: z.string(),
  image: z.string(),
  login: z.string().meta({ description: 'DEPRECATED. Use `email` field.\n', deprecated: true }),
  name: z.string(),
  provider: IdentityProviderIdSchema,
})

export type CurrentUserAuthAccount = z.infer<typeof CurrentUserAuthAccountSchema>

export const LinkedAuthAccountSchema = z.object({
  provider: IdentityProviderIdSchema,
  provider_display_name: z.string(),
  username: z.string(),
})

export type LinkedAuthAccount = z.infer<typeof LinkedAuthAccountSchema>

export const UpdateUserInfoRequestSchema = z.object({
  email: z.string().exactOptional(),
  id: z.uuid(),
  image: z
    .string()
    .meta({ description: 'DEPRECATED. This field is ignored.\n', deprecated: true })
    .exactOptional(),
  first_name: z.string().exactOptional(),
  last_name: z.string().exactOptional(),
  password: z.string().exactOptional(),
  new_password: z.string().exactOptional(),
})

export type UpdateUserInfoRequest = z.infer<typeof UpdateUserInfoRequestSchema>

export const CurrentUserInfoResponseSchema = z.object({
  active_seconds_limit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Control plane observes active endpoints of a user this amount of wall-clock time.\n',
    }),
  billing_account: BillingAccountSchema,
  auth_accounts: z.array(CurrentUserAuthAccountSchema),
  email: z.string(),
  id: z.string(),
  image: z.string(),
  login: z.string().meta({ description: 'DEPRECATED. Use `email` field.\n', deprecated: true }),
  name: z.string(),
  last_name: z.string(),
  projects_limit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  branches_limit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  max_autoscaling_limit: ComputeUnitSchema,
  compute_seconds_limit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  plan: z.string(),
})

export type CurrentUserInfoResponse = z.infer<typeof CurrentUserInfoResponseSchema>

export const ConvertUserToOrgRequestSchema = z.object({ name: z.string().max(64) })

export type ConvertUserToOrgRequest = z.infer<typeof ConvertUserToOrgRequestSchema>

export const CurrentUserInfoAuthResponseSchema = z.object({
  password_stored: z.boolean(),
  auth_accounts: z.array(CurrentUserAuthAccountSchema),
  linked_accounts: z.array(LinkedAuthAccountSchema),
  provider: z.string(),
})

export type CurrentUserInfoAuthResponse = z.infer<typeof CurrentUserInfoAuthResponseSchema>

export const TransferProjectsToOrganizationRequestSchema = z.object({
  org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  project_ids: z
    .array(z.string().regex(/^[a-z0-9-]{1,60}$/))
    .min(1)
    .max(400)
    .meta({ description: 'The list of projects ids to transfer. Maximum of 400 project ids' }),
})

export type TransferProjectsToOrganizationRequest = z.infer<
  typeof TransferProjectsToOrganizationRequestSchema
>

export const VerifyUserPasswordRequestSchema = z.object({ password: z.string() })

export type VerifyUserPasswordRequest = z.infer<typeof VerifyUserPasswordRequestSchema>

export const HealthCheckSchema = z
  .object({ status: z.string().meta({ description: 'Service status' }) })
  .meta({ examples: [{ status: 'ok' }] })

export type HealthCheck = z.infer<typeof HealthCheckSchema>

export const LimitsUnsatisfiedResponseSchema = z
  .object({
    limits: z.array(z.object({ name: z.string(), expected: z.string(), actual: z.string() })),
  })
  .meta({
    examples: [
      {
        limits: [
          { name: 'projects_count', actual: '2', expected: '1' },
          { name: 'subscription_type', actual: 'launch', expected: 'scale' },
        ],
      },
    ],
  })

export type LimitsUnsatisfiedResponse = z.infer<typeof LimitsUnsatisfiedResponseSchema>

export const ProjectsWithIntegrationResponseSchema = z
  .object({
    projects: z.array(
      z.object({ id: z.string().regex(/^[a-z0-9-]{1,60}$/), integration: z.string() }),
    ),
  })
  .meta({
    examples: [
      {
        projects: [
          { id: 'round-frog-53611540', integration: 'github' },
          { id: 'long-leaf-72329067', integration: 'vercel' },
          { id: 'shrill-bush-06966719', integration: 'outerbase' },
        ],
      },
    ],
  })

export type ProjectsWithIntegrationResponse = z.infer<typeof ProjectsWithIntegrationResponseSchema>

export const UserDeletionConditionNameSchema = z.enum([
  'project_count',
  'org_admin_membership_count',
  'subscription_type',
])

export type UserDeletionConditionName = z.infer<typeof UserDeletionConditionNameSchema>

export const OrgDeletionConditionNameSchema = z.literal('project_count')

export type OrgDeletionConditionName = z.infer<typeof OrgDeletionConditionNameSchema>

export const IdentitySupportedAuthProviderSchema = z.enum(['mock', 'stack'])

export type IdentitySupportedAuthProvider = z.infer<typeof IdentitySupportedAuthProviderSchema>

export const IdentityIntegrationSchema = z.object({
  auth_provider: z.string(),
  auth_provider_project_id: z.string(),
  branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  db_name: z.string(),
  created_at: z.iso.datetime({ offset: true }),
})

export type IdentityIntegration = z.infer<typeof IdentityIntegrationSchema>

export const ListProjectIdentityIntegrationsResponseSchema = z.object({
  data: z.array(IdentityIntegrationSchema),
})

export type ListProjectIdentityIntegrationsResponse = z.infer<
  typeof ListProjectIdentityIntegrationsResponseSchema
>

export const ErrorCodeSchema = z.string()

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const GeneralErrorSchema = z
  .object({
    request_id: z.string().exactOptional(),
    code: ErrorCodeSchema,
    message: z.string().meta({ description: 'Error message' }),
  })
  .meta({ description: 'General Error' })

export type GeneralError = z.infer<typeof GeneralErrorSchema>

export const BranchOperationsSchema = z.intersection(BranchResponseSchema, OperationsResponseSchema)

export type BranchOperations = z.infer<typeof BranchOperationsSchema>

export const EndpointOperationsSchema = z.intersection(
  EndpointResponseSchema,
  OperationsResponseSchema,
)

export type EndpointOperations = z.infer<typeof EndpointOperationsSchema>

export const DatabaseOperationsSchema = z.intersection(
  DatabaseResponseSchema,
  OperationsResponseSchema,
)

export type DatabaseOperations = z.infer<typeof DatabaseOperationsSchema>

export const RoleOperationsSchema = z.intersection(RoleResponseSchema, OperationsResponseSchema)

export type RoleOperations = z.infer<typeof RoleOperationsSchema>

export const JWKSCreationOperationSchema = z.intersection(
  JWKSResponseSchema,
  OperationsResponseSchema,
)

export type JWKSCreationOperation = z.infer<typeof JWKSCreationOperationSchema>

export const SupportTicketSeveritySchema = z.enum(['low', 'normal', 'high', 'critical'])

export type SupportTicketSeverity = z.infer<typeof SupportTicketSeveritySchema>

export const AnnotationObjectDataSchema = z.object({ type: z.string(), id: z.string() })

export type AnnotationObjectData = z.infer<typeof AnnotationObjectDataSchema>

export const AnnotationValueDataSchema = z
  .record(
    z.string(),
    z.string().meta({ examples: [{ 'github-commit-ref': 'github-branch-name' }] }),
  )
  .meta({ description: 'Annotation properties.' })

export type AnnotationValueData = z.infer<typeof AnnotationValueDataSchema>

export const AnnotationDataSchema = z.object({
  object: AnnotationObjectDataSchema,
  value: AnnotationValueDataSchema,
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).exactOptional(),
})

export type AnnotationData = z.infer<typeof AnnotationDataSchema>

export const AnnotationCreateValueRequestSchema = z.object({
  annotation_value: AnnotationValueDataSchema.exactOptional(),
})

export type AnnotationCreateValueRequest = z.infer<typeof AnnotationCreateValueRequestSchema>

export const AnnotationResponseSchema = z.object({ annotation: AnnotationDataSchema })

export type AnnotationResponse = z.infer<typeof AnnotationResponseSchema>

export const AnnotationsMapResponseSchema = z.object({
  annotations: z.record(z.string(), AnnotationDataSchema),
})

export type AnnotationsMapResponse = z.infer<typeof AnnotationsMapResponseSchema>

export const ProjectsApplicationsMapResponseSchema = z
  .object({ applications: z.record(z.string(), z.array(z.enum(['vercel', 'github', 'datadog']))) })
  .meta({
    description:
      'A map where key is a project ID and a value is a list of installed applications.\n',
    examples: [{ 'winter-boat-259881': ['vercel', 'github', 'datadog'] }],
  })

export type ProjectsApplicationsMapResponse = z.infer<typeof ProjectsApplicationsMapResponseSchema>

export const ProjectsIntegrationsMapResponseSchema = z
  .object({ integrations: z.record(z.string(), z.array(z.enum(['vercel', 'github', 'datadog']))) })
  .meta({
    description:
      'A map where key is a project ID and a value is a list of installed integrations.\n',
    examples: [{ 'winter-boat-259881': ['vercel', 'github', 'datadog'] }],
  })

export type ProjectsIntegrationsMapResponse = z.infer<typeof ProjectsIntegrationsMapResponseSchema>

export const CursorPaginationSchema = z
  .object({
    next: z.string().exactOptional(),
    previous: z.string().exactOptional(),
    sort_by: z.string().exactOptional(),
    sort_order: z.string().exactOptional(),
  })
  .meta({
    description:
      'To paginate the response, issue an initial request with `limit` value. Then, add the value returned in the response `.pagination.next` attribute into the request under the `cursor` query parameter to the subsequent request to retrieve next page in pagination. Using `.pagination.previous` as cursor will return the previous page. The contents on cursor `next` and `previous` are opaque, clients are not expected to make any assumptions on the format of the data inside the cursor.',
  })

export type CursorPagination = z.infer<typeof CursorPaginationSchema>

export const CursorPaginationResponseSchema = z.object({
  pagination: CursorPaginationSchema.exactOptional(),
})

export type CursorPaginationResponse = z.infer<typeof CursorPaginationResponseSchema>

export const CursorParamParamsSchema = z.string()
export const LimitParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(1).max(10000),
)
export const SortOrderParamParamsSchema = z.enum(['asc', 'desc']).default('desc')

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
      schema: z.intersection(OperationsResponseSchema, PaginationResponseSchema),
    },
  },
}
export const CreatedProjectResponse = {
  description:
    'Created a project.\nThe project includes a connection URI with a database, password, and role.\nAt least one non-protected role is created with a password.\nWait until the operations are finished before attempting to connect to a project database.\n',
  content: {
    'application/json': {
      schema: z.intersection(
        z.intersection(
          z.intersection(
            z.intersection(
              z.intersection(
                z.intersection(ProjectResponseSchema, ConnectionURIsResponseSchema),
                RolesResponseSchema,
              ),
              DatabasesResponseSchema,
            ),
            OperationsResponseSchema,
          ),
          BranchResponseSchema,
        ),
        EndpointsResponseSchema,
      ),
    },
  },
}
export const CreatedBranchResponse = {
  description: 'Created a branch. An endpoint is only created if it was specified in the request.',
  content: {
    'application/json': {
      schema: z.intersection(
        z.intersection(
          z.intersection(
            z.intersection(
              z.intersection(BranchResponseSchema, EndpointsResponseSchema),
              OperationsResponseSchema,
            ),
            RolesResponseSchema,
          ),
          DatabasesResponseSchema,
        ),
        ConnectionURIsOptionalResponseSchema,
      ),
    },
  },
}
export const GeneralErrorResponse = {
  description: 'General Error',
  content: { 'application/json': { schema: GeneralErrorSchema } },
}
export const HealthCheckResponse = {
  description: 'Service is running',
  content: { 'application/json': { schema: HealthCheckSchema } },
}

export const getApiKeysHandler = defineHandler({
  response: z.array(ApiKeysListResponseItemSchema).meta({
    examples: [
      [
        {
          id: 165432,
          name: 'mykey_1',
          created_at: '2022-11-15T20:13:35Z',
          created_by: {
            id: '629982cc-de05-43db-ae16-28f2399c4910',
            name: 'John Smith',
            image: 'http://link.to.image',
          },
          last_used_at: '2022-11-15T20:22:51Z',
          last_used_from_addr: '192.0.2.255',
        },
        {
          id: 165433,
          name: 'mykey_2',
          created_at: '2022-11-15T20:12:36Z',
          created_by: {
            id: '629982cc-de05-43db-ae16-28f2399c4910',
            name: 'John Smith',
            image: 'http://link.to.image',
          },
          last_used_at: '2022-11-15T20:15:04Z',
          last_used_from_addr: '192.0.2.255',
        },
      ],
    ],
  }),
})

export const postApiKeysHandler = defineHandler({
  json: ApiKeyCreateRequestSchema,
  response: ApiKeyCreateResponseSchema,
})

export const deleteApiKeysKeyIdHandler = defineHandler({
  param: z.object({ key_id: z.coerce.bigint().pipe(z.int64()) }),
  response: ApiKeyRevokeResponseSchema,
})

export const getProjectsProjectIdOperationsOperationIdHandler = defineHandler({
  param: z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/), operation_id: z.uuid() }),
  response: OperationResponseSchema,
})

export const getProjectsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(400),
      )
      .default(10)
      .exactOptional(),
    search: z.string().exactOptional(),
    org_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    z.intersection(
      z.intersection(ProjectsResponseSchema, PaginationResponseSchema),
      ProjectsApplicationsMapResponseSchema,
    ),
    ProjectsIntegrationsMapResponseSchema,
  ),
})

export const postProjectsHandler = defineHandler({
  json: ProjectCreateRequestSchema,
  response: z.intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          z.intersection(
            z.intersection(ProjectResponseSchema, ConnectionURIsResponseSchema),
            RolesResponseSchema,
          ),
          DatabasesResponseSchema,
        ),
        OperationsResponseSchema,
      ),
      BranchResponseSchema,
    ),
    EndpointsResponseSchema,
  ),
})

export const getProjectsSharedHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(400),
      )
      .default(10)
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.intersection(ProjectsResponseSchema, PaginationResponseSchema),
})

export const getProjectsProjectIdHandler = defineHandler({
  param: z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }),
  response: ProjectResponseSchema,
})

export const deleteProjectsProjectIdHandler = defineHandler({
  param: z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }),
  response: ProjectResponseSchema,
})

export const patchProjectsProjectIdHandler = defineHandler({
  param: z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }),
  json: ProjectUpdateRequestSchema,
  response: z.intersection(ProjectResponseSchema, OperationsResponseSchema),
})

export const getProjectsProjectIdOperationsHandler = defineHandler({
  param: z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }),
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
  }),
  response: z.intersection(OperationsResponseSchema, PaginationResponseSchema),
})

export const getProjectsProjectIdPermissionsHandler = defineHandler({
  param: z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }),
  response: ProjectPermissionsSchema,
})

export const postProjectsProjectIdPermissionsHandler = defineHandler({
  param: z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }),
  json: GrantPermissionToProjectRequestSchema,
  response: ProjectPermissionSchema,
})

export const deleteProjectsProjectIdPermissionsPermissionIdHandler = defineHandler({
  param: z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/), permission_id: z.string() }),
  response: ProjectPermissionSchema,
})

export const getProjectsProjectIdJwksHandler = defineHandler({
  param: z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }),
  response: ProjectJWKSResponseSchema,
})

export const postProjectsProjectIdJwksHandler = defineHandler({
  param: z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }),
  json: AddProjectJWKSRequestSchema,
  response: JWKSCreationOperationSchema,
})

export const deleteProjectsProjectIdJwksJwksIdHandler = defineHandler({
  param: z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/), jwks_id: z.string() }),
  response: JWKSSchema,
})

export const getProjectsProjectIdConnectionUriHandler = defineHandler({
  param: z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }),
  query: z.object({
    branch_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .exactOptional(),
    endpoint_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .exactOptional(),
    database_name: z.string(),
    role_name: z.string(),
    pooled: z.stringbool().exactOptional(),
  }),
  response: ConnectionURIResponseSchema,
})

export const getProjectsProjectIdBranchesHandler = defineHandler({
  param: z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }),
  query: z.object({
    search: z.string().exactOptional(),
    sort_by: z.enum(['name', 'created_at', 'updated_at']).default('updated_at').exactOptional(),
    cursor: z.string().exactOptional(),
    sort_order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    z.intersection(BranchesResponseSchema, AnnotationsMapResponseSchema),
    CursorPaginationResponseSchema,
  ),
})

export const postProjectsProjectIdBranchesHandler = defineHandler({
  param: z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }),
  json: z.intersection(BranchCreateRequestSchema, AnnotationCreateValueRequestSchema),
  response: z.intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          z.intersection(BranchResponseSchema, EndpointsResponseSchema),
          OperationsResponseSchema,
        ),
        RolesResponseSchema,
      ),
      DatabasesResponseSchema,
    ),
    ConnectionURIsOptionalResponseSchema,
  ),
})

export const getProjectsProjectIdBranchesCountHandler = defineHandler({
  param: z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }),
  query: z.object({ search: z.string().exactOptional() }),
  response: BranchesCountResponseSchema,
})

export const getProjectsProjectIdBranchesBranchIdHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  }),
  response: z.intersection(BranchResponseSchema, AnnotationResponseSchema),
})

export const deleteProjectsProjectIdBranchesBranchIdHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  }),
  response: BranchOperationsSchema,
})

export const patchProjectsProjectIdBranchesBranchIdHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  }),
  json: BranchUpdateRequestSchema,
  response: BranchOperationsSchema,
})

export const postProjectsProjectIdBranchesBranchIdRestoreHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  }),
  json: BranchRestoreRequestSchema,
  response: BranchOperationsSchema,
})

export const getProjectsProjectIdBranchesBranchIdSchemaHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  }),
  query: z.object({
    db_name: z.string(),
    lsn: z.string().exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-11-30T20:09:48Z'] })
      .exactOptional(),
  }),
  response: BranchSchemaResponseSchema,
})

export const getProjectsProjectIdBranchesBranchIdCompareSchemaHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  }),
  query: z.object({
    base_branch_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .exactOptional(),
    db_name: z.string(),
    lsn: z.string().exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-11-30T20:09:48Z'] })
      .exactOptional(),
    base_lsn: z.string().exactOptional(),
    base_timestamp: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-11-30T20:09:48Z'] })
      .exactOptional(),
  }),
  response: BranchSchemaCompareResponseSchema,
})

export const postProjectsProjectIdBranchesBranchIdSetAsDefaultHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  }),
  response: BranchOperationsSchema,
})

export const getProjectsProjectIdBranchesBranchIdEndpointsHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  }),
  response: EndpointsResponseSchema,
})

export const getProjectsProjectIdBranchesBranchIdDatabasesHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  }),
  response: DatabasesResponseSchema,
})

export const postProjectsProjectIdBranchesBranchIdDatabasesHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  }),
  json: DatabaseCreateRequestSchema,
  response: DatabaseOperationsSchema,
})

export const getProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    database_name: z.string(),
  }),
  response: DatabaseResponseSchema,
})

export const deleteProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    database_name: z.string(),
  }),
  response: DatabaseOperationsSchema,
})

export const patchProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    database_name: z.string(),
  }),
  json: DatabaseUpdateRequestSchema,
  response: DatabaseOperationsSchema,
})

export const getProjectsProjectIdBranchesBranchIdRolesHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  }),
  response: RolesResponseSchema,
})

export const postProjectsProjectIdBranchesBranchIdRolesHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  }),
  json: RoleCreateRequestSchema,
  response: RoleOperationsSchema,
})

export const getProjectsProjectIdBranchesBranchIdRolesRoleNameHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    role_name: z.string(),
  }),
  response: RoleResponseSchema,
})

export const deleteProjectsProjectIdBranchesBranchIdRolesRoleNameHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    role_name: z.string(),
  }),
  response: RoleOperationsSchema,
})

export const getProjectsProjectIdBranchesBranchIdRolesRoleNameRevealPasswordHandler = defineHandler(
  {
    param: z.object({
      project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      role_name: z.string(),
    }),
    response: RolePasswordResponseSchema,
  },
)

export const postProjectsProjectIdBranchesBranchIdRolesRoleNameResetPasswordHandler = defineHandler(
  {
    param: z.object({
      project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      role_name: z.string(),
    }),
    response: RoleOperationsSchema,
  },
)

export const getProjectsProjectIdVpcEndpointsHandler = defineHandler({
  param: z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }),
  response: VPCEndpointsResponseSchema,
})

export const postProjectsProjectIdVpcEndpointsVpcEndpointIdHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    vpc_endpoint_id: z.string(),
  }),
  json: VPCEndpointAssignmentSchema,
})

export const deleteProjectsProjectIdVpcEndpointsVpcEndpointIdHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    vpc_endpoint_id: z.string(),
  }),
})

export const getProjectsProjectIdEndpointsHandler = defineHandler({
  param: z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }),
  response: EndpointsResponseSchema,
})

export const postProjectsProjectIdEndpointsHandler = defineHandler({
  param: z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }),
  json: EndpointCreateRequestSchema,
  response: EndpointOperationsSchema,
})

export const getProjectsProjectIdEndpointsEndpointIdHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  }),
  response: EndpointResponseSchema,
})

export const deleteProjectsProjectIdEndpointsEndpointIdHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  }),
  response: EndpointOperationsSchema,
})

export const patchProjectsProjectIdEndpointsEndpointIdHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  }),
  json: EndpointUpdateRequestSchema,
  response: EndpointOperationsSchema,
})

export const postProjectsProjectIdEndpointsEndpointIdStartHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  }),
  response: EndpointOperationsSchema,
})

export const postProjectsProjectIdEndpointsEndpointIdSuspendHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  }),
  response: EndpointOperationsSchema,
})

export const postProjectsProjectIdEndpointsEndpointIdRestartHandler = defineHandler({
  param: z.object({
    project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
  }),
  response: EndpointOperationsSchema,
})

export const getConsumptionHistoryAccountHandler = defineHandler({
  query: z.object({
    from: z.iso.datetime({ offset: true }),
    to: z.iso.datetime({ offset: true }),
    granularity: ConsumptionHistoryGranularitySchema,
    org_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .exactOptional(),
    include_v1_metrics: z.stringbool().exactOptional(),
  }),
  response: ConsumptionHistoryPerAccountResponseSchema,
})

export const getConsumptionHistoryProjectsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    project_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.string().regex(/^([a-z0-9-]{1,60}(,[a-z0-9-]{1,60}){0,99})?$/))
          .min(0)
          .max(100),
      )
      .exactOptional(),
    from: z.iso.datetime({ offset: true }),
    to: z.iso.datetime({ offset: true }),
    granularity: ConsumptionHistoryGranularitySchema,
    org_id: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .exactOptional(),
    include_v1_metrics: z.stringbool().exactOptional(),
  }),
  response: z.intersection(ConsumptionHistoryPerProjectResponseSchema, PaginationResponseSchema),
})

export const getOrganizationsOrgIdHandler = defineHandler({
  param: z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }),
  response: OrganizationSchema,
})

export const getOrganizationsOrgIdApiKeysHandler = defineHandler({
  param: z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }),
  response: z.array(OrgApiKeysListResponseItemSchema).meta({
    examples: [
      [
        {
          id: 165432,
          name: 'orgkey_1',
          created_at: '2022-11-15T20:13:35Z',
          created_by: {
            id: '629982cc-de05-43db-ae16-28f2399c4910',
            name: 'John Smith',
            image: 'http://link.to.image',
          },
          last_used_at: '2022-11-15T20:22:51Z',
          last_used_from_addr: '192.0.2.255',
        },
        {
          id: 165433,
          name: 'orgkey_2',
          created_at: '2022-11-15T20:12:36Z',
          created_by: {
            id: '629982cc-de05-43db-ae16-28f2399c4910',
            name: 'John Smith',
            image: 'http://link.to.image',
          },
          last_used_at: '2022-11-15T20:15:04Z',
          last_used_from_addr: '192.0.2.255',
        },
      ],
    ],
  }),
})

export const postOrganizationsOrgIdApiKeysHandler = defineHandler({
  param: z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }),
  json: OrgApiKeyCreateRequestSchema,
  response: OrgApiKeyCreateResponseSchema,
})

export const deleteOrganizationsOrgIdApiKeysKeyIdHandler = defineHandler({
  param: z.object({
    org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
    key_id: z.coerce.bigint().pipe(z.int64()),
  }),
  response: OrgApiKeyRevokeResponseSchema,
})

export const getOrganizationsOrgIdMembersHandler = defineHandler({
  param: z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }),
  response: OrganizationMembersResponseSchema,
})

export const getOrganizationsOrgIdMembersMemberIdHandler = defineHandler({
  param: z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/), member_id: z.uuid() }),
  response: MemberSchema,
})

export const deleteOrganizationsOrgIdMembersMemberIdHandler = defineHandler({
  param: z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/), member_id: z.uuid() }),
  response: EmptyResponseSchema,
})

export const patchOrganizationsOrgIdMembersMemberIdHandler = defineHandler({
  param: z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/), member_id: z.uuid() }),
  json: OrganizationMemberUpdateRequestSchema,
  response: MemberSchema,
})

export const getOrganizationsOrgIdInvitationsHandler = defineHandler({
  param: z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }),
  response: OrganizationInvitationsResponseSchema,
})

export const postOrganizationsOrgIdInvitationsHandler = defineHandler({
  param: z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }),
  json: OrganizationInvitesCreateRequestSchema,
  response: OrganizationInvitationsResponseSchema,
})

export const getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsHandler = defineHandler({
  param: z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/), region_id: z.string() }),
  response: VPCEndpointsResponseSchema,
})

export const getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdHandler = defineHandler(
  {
    param: z.object({
      org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      region_id: z.string(),
      vpc_endpoint_id: z.string(),
    }),
    response: VPCEndpointDetailsSchema,
  },
)

export const postOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdHandler =
  defineHandler({
    param: z.object({
      org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      region_id: z.string(),
      vpc_endpoint_id: z.string(),
    }),
    json: VPCEndpointAssignmentSchema,
  })

export const deleteOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdHandler =
  defineHandler({
    param: z.object({
      org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      region_id: z.string(),
      vpc_endpoint_id: z.string(),
    }),
  })

export const getRegionsHandler = defineHandler({ response: ActiveRegionsResponseSchema })

export const getUsersMeHandler = defineHandler({ response: CurrentUserInfoResponseSchema })

export const getUsersMeOrganizationsHandler = defineHandler({
  response: OrganizationsResponseSchema,
})

export const postUsersMeProjectsTransferHandler = defineHandler({
  json: TransferProjectsToOrganizationRequestSchema,
  response: EmptyResponseSchema,
})
