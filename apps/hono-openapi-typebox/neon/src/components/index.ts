import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const FeaturesSchema = Type.Record(Type.String(), Type.Boolean(), { ref: 'Features' })

export type Features = Static<typeof FeaturesSchema>

export const FeatureFlagsSchema = Type.Record(
  Type.String(),
  Type.Union([Type.Boolean(), Type.String()]),
  { ref: 'FeatureFlags' },
)

export type FeatureFlags = Static<typeof FeatureFlagsSchema>

export const ComputeUnitSchema = Type.Number({ ref: 'ComputeUnit', minimum: 0.25 })

export type ComputeUnit = Static<typeof ComputeUnitSchema>

export const ProvisionerSchema = Type.String({
  ref: 'Provisioner',
  description:
    'The Neon compute provisioner.\nSpecify the `k8s-neonvm` provisioner to create a compute endpoint that supports Autoscaling.\n\nProvisioner can be one of the following values:\n* k8s-pod\n* k8s-neonvm\n\nClients must expect, that any string value that is not documented in the description above should be treated as a error. UNKNOWN value if safe to treat as an error too.\n',
})

export type Provisioner = Static<typeof ProvisionerSchema>

export const PaginationSchema = Type.Object(
  { cursor: Type.String({ minLength: 1 }), limit: Type.Unknown() },
  {
    ref: 'Pagination',
    description:
      'Cursor based pagination is used. The user must pass the cursor as is to the backend.\nFor more information about cursor based pagination, see\nhttps://learn.microsoft.com/en-us/ef/core/querying/pagination#keyset-pagination\n',
    examples: [{ cursor: '2022-12-07T00:45:05.262011Z' }],
  },
)

export type Pagination = Static<typeof PaginationSchema>

export const PaginationResponseSchema = Type.Object(
  { pagination: Type.Optional(PaginationSchema) },
  { ref: 'PaginationResponse' },
)

export type PaginationResponse = Static<typeof PaginationResponseSchema>

export const EmptyResponseSchema = Type.Object(
  {},
  { ref: 'EmptyResponse', description: 'Empty response.' },
)

export type EmptyResponse = Static<typeof EmptyResponseSchema>

export const AddProjectJWKSRequestSchema = Type.Object(
  {
    jwks_url: Type.String({ description: 'The URL that lists the JWKS' }),
    provider_name: Type.String({
      description: 'The name of the authentication provider (e.g., Clerk, Stytch, Auth0)',
    }),
    branch_id: Type.Optional(
      Type.String({ pattern: '^[a-z0-9-]{1,60}$', description: 'Branch ID' }),
    ),
    jwt_audience: Type.Optional(
      Type.String({ description: 'The name of the required JWT Audience to be used' }),
    ),
    role_names: Type.Array(Type.String(), {
      minItems: 1,
      maxItems: 10,
      description: 'The roles the JWKS should be mapped to',
    }),
  },
  {
    ref: 'AddProjectJWKSRequest',
    description: 'Add a new JWKS to a specific endpoint of a project',
  },
)

export type AddProjectJWKSRequest = Static<typeof AddProjectJWKSRequestSchema>

export const JWKSSchema = Type.Object(
  {
    id: Type.String({ description: 'JWKS ID' }),
    project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$', description: 'Project ID' }),
    branch_id: Type.Optional(
      Type.String({ pattern: '^[a-z0-9-]{1,60}$', description: 'Branch ID' }),
    ),
    jwks_url: Type.String({ description: 'The URL that lists the JWKS' }),
    provider_name: Type.String({
      description: 'The name of the authentication provider (e.g., Clerk, Stytch, Auth0)',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time when the JWKS was created',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date and time when the JWKS was last modified',
    }),
    jwt_audience: Type.Optional(
      Type.String({ description: 'The name of the required JWT Audience to be used' }),
    ),
  },
  { ref: 'JWKS' },
)

export type JWKS = Static<typeof JWKSSchema>

export const ProjectJWKSResponseSchema = Type.Object(
  { jwks: Type.Array(JWKSSchema) },
  {
    ref: 'ProjectJWKSResponse',
    description: 'The list of configured JWKS definitions for a project',
  },
)

export type ProjectJWKSResponse = Static<typeof ProjectJWKSResponseSchema>

export const ApiKeyCreateRequestSchema = Type.Object(
  {
    key_name: Type.String({
      maxLength: 64,
      description:
        'A user-specified API key name. This value is required when creating an API key.',
    }),
  },
  { ref: 'ApiKeyCreateRequest' },
)

export type ApiKeyCreateRequest = Static<typeof ApiKeyCreateRequestSchema>

export const OrgApiKeyCreateRequestSchema = Type.Intersect(
  [
    ApiKeyCreateRequestSchema,
    Type.Object({
      project_id: Type.Optional(
        Type.String({
          pattern: '^[a-z0-9-]{1,60}$',
          description: 'If set, the API key can access only this project',
        }),
      ),
    }),
  ],
  { ref: 'OrgApiKeyCreateRequest' },
)

export type OrgApiKeyCreateRequest = Static<typeof OrgApiKeyCreateRequestSchema>

export const ApiKeyCreateResponseSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The API key ID' }),
    key: Type.String({ description: 'The generated 64-bit token required to access the Neon API' }),
    name: Type.String({ description: 'The user-specified API key name' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'A timestamp indicating when the API key was created',
    }),
    created_by: Type.String({
      format: 'uuid',
      description: 'ID of the user who created this API key',
    }),
  },
  { ref: 'ApiKeyCreateResponse' },
)

export type ApiKeyCreateResponse = Static<typeof ApiKeyCreateResponseSchema>

export const OrgApiKeyCreateResponseSchema = Type.Intersect(
  [
    ApiKeyCreateResponseSchema,
    Type.Object({
      project_id: Type.Optional(
        Type.String({
          pattern: '^[a-z0-9-]{1,60}$',
          description: 'If set, the API key can access only this project',
        }),
      ),
    }),
  ],
  { ref: 'OrgApiKeyCreateResponse' },
)

export type OrgApiKeyCreateResponse = Static<typeof OrgApiKeyCreateResponseSchema>

export const ApiKeyRevokeResponseSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The API key ID' }),
    name: Type.String({ description: 'The user-specified API key name' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'A timestamp indicating when the API key was created',
    }),
    created_by: Type.String({
      format: 'uuid',
      description: 'ID of the user who created this API key',
    }),
    last_used_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'A timestamp indicating when the API was last used',
        }),
        Type.Null(),
      ]),
    ),
    last_used_from_addr: Type.String({
      description: 'The IP address from which the API key was last used',
    }),
    revoked: Type.Boolean({
      description: 'A `true` or `false` value indicating whether the API key is revoked',
    }),
  },
  { ref: 'ApiKeyRevokeResponse' },
)

export type ApiKeyRevokeResponse = Static<typeof ApiKeyRevokeResponseSchema>

export const OrgApiKeyRevokeResponseSchema = Type.Intersect(
  [
    ApiKeyRevokeResponseSchema,
    Type.Object({
      project_id: Type.Optional(
        Type.String({
          pattern: '^[a-z0-9-]{1,60}$',
          description: 'If set, the API key can access only this project',
        }),
      ),
    }),
  ],
  { ref: 'OrgApiKeyRevokeResponse' },
)

export type OrgApiKeyRevokeResponse = Static<typeof OrgApiKeyRevokeResponseSchema>

export const ApiKeyCreatorDataSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'ID of the user who created this API key' }),
    name: Type.String({ description: 'The name of the user.' }),
    image: Type.String({ description: "The URL to the user's avatar image." }),
  },
  { ref: 'ApiKeyCreatorData', description: 'The user data of the user that created this API key.' },
)

export type ApiKeyCreatorData = Static<typeof ApiKeyCreatorDataSchema>

export const ApiKeysListResponseItemSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The API key ID' }),
    name: Type.String({ description: 'The user-specified API key name' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'A timestamp indicating when the API key was created',
    }),
    created_by: ApiKeyCreatorDataSchema,
    last_used_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'A timestamp indicating when the API was last used',
        }),
        Type.Null(),
      ]),
    ),
    last_used_from_addr: Type.String({
      description: 'The IP address from which the API key was last used',
    }),
  },
  { ref: 'ApiKeysListResponseItem' },
)

export type ApiKeysListResponseItem = Static<typeof ApiKeysListResponseItemSchema>

export const OrgApiKeysListResponseItemSchema = Type.Intersect(
  [
    ApiKeysListResponseItemSchema,
    Type.Object({
      project_id: Type.Optional(
        Type.String({
          pattern: '^[a-z0-9-]{1,60}$',
          description: 'If set, the API key can access only this project',
        }),
      ),
    }),
  ],
  { ref: 'OrgApiKeysListResponseItem' },
)

export type OrgApiKeysListResponseItem = Static<typeof OrgApiKeysListResponseItemSchema>

export const OperationActionSchema = Type.Union(
  [
    Type.Literal('create_compute'),
    Type.Literal('create_timeline'),
    Type.Literal('start_compute'),
    Type.Literal('suspend_compute'),
    Type.Literal('apply_config'),
    Type.Literal('check_availability'),
    Type.Literal('delete_timeline'),
    Type.Literal('create_branch'),
    Type.Literal('tenant_ignore'),
    Type.Literal('tenant_attach'),
    Type.Literal('tenant_detach'),
    Type.Literal('tenant_reattach'),
    Type.Literal('replace_safekeeper'),
    Type.Literal('disable_maintenance'),
    Type.Literal('apply_storage_config'),
    Type.Literal('prepare_secondary_pageserver'),
    Type.Literal('switch_pageserver'),
    Type.Literal('detach_parent_branch'),
    Type.Literal('timeline_archive'),
    Type.Literal('timeline_unarchive'),
    Type.Literal('start_reserved_compute'),
    Type.Literal('sync_dbs_and_roles_from_compute'),
  ],
  { ref: 'OperationAction', description: 'The action performed by the operation' },
)

export type OperationAction = Static<typeof OperationActionSchema>

export const OperationStatusSchema = Type.Union(
  [
    Type.Literal('scheduling'),
    Type.Literal('running'),
    Type.Literal('finished'),
    Type.Literal('failed'),
    Type.Literal('error'),
    Type.Literal('cancelling'),
    Type.Literal('cancelled'),
    Type.Literal('skipped'),
  ],
  { ref: 'OperationStatus', description: 'The status of the operation' },
)

export type OperationStatus = Static<typeof OperationStatusSchema>

export const OperationSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'The operation ID' }),
    project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$', description: 'The Neon project ID' }),
    branch_id: Type.Optional(
      Type.String({ pattern: '^[a-z0-9-]{1,60}$', description: 'The branch ID' }),
    ),
    endpoint_id: Type.Optional(
      Type.String({ pattern: '^[a-z0-9-]{1,60}$', description: 'The endpoint ID' }),
    ),
    action: OperationActionSchema,
    status: OperationStatusSchema,
    error: Type.Optional(Type.String({ description: 'The error that occured' })),
    failures_count: Type.Integer({ description: 'The number of times the operation failed' }),
    retry_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'A timestamp indicating when the operation was last retried',
      }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'A timestamp indicating when the operation was created',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'A timestamp indicating when the operation status was last updated',
    }),
    total_duration_ms: Type.Integer({
      description: 'The total duration of the operation in milliseconds',
    }),
  },
  {
    ref: 'Operation',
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
  },
)

export type Operation = Static<typeof OperationSchema>

export const OperationResponseSchema = Type.Object(
  { operation: OperationSchema },
  { ref: 'OperationResponse' },
)

export type OperationResponse = Static<typeof OperationResponseSchema>

export const OperationsResponseSchema = Type.Object(
  { operations: Type.Array(OperationSchema) },
  { ref: 'OperationsResponse' },
)

export type OperationsResponse = Static<typeof OperationsResponseSchema>

export const PgSettingsDataSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'PgSettingsData',
  description: 'A raw representation of Postgres settings',
})

export type PgSettingsData = Static<typeof PgSettingsDataSchema>

export const PgbouncerSettingsDataSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'PgbouncerSettingsData',
  description: 'A raw representation of PgBouncer settings',
})

export type PgbouncerSettingsData = Static<typeof PgbouncerSettingsDataSchema>

export const SuspendTimeoutSecondsSchema = Type.Integer({
  ref: 'SuspendTimeoutSeconds',
  minimum: -1,
  maximum: 604800,
  description:
    'Duration of inactivity in seconds after which the compute endpoint is\nautomatically suspended. The value `0` means use the default value.\nThe value `-1` means never suspend. The default value is `300` seconds (5 minutes).\nThe minimum value is `60` seconds (1 minute).\nThe maximum value is `604800` seconds (1 week). For more information, see\n[Scale to zero configuration](https://neon.tech/docs/manage/endpoints#scale-to-zero-configuration).\n',
})

export type SuspendTimeoutSeconds = Static<typeof SuspendTimeoutSecondsSchema>

export const DefaultEndpointSettingsSchema = Type.Object(
  {
    pg_settings: Type.Optional(PgSettingsDataSchema),
    pgbouncer_settings: Type.Optional(PgbouncerSettingsDataSchema),
    autoscaling_limit_min_cu: Type.Optional(ComputeUnitSchema),
    autoscaling_limit_max_cu: Type.Optional(ComputeUnitSchema),
    suspend_timeout_seconds: Type.Optional(SuspendTimeoutSecondsSchema),
  },
  {
    ref: 'DefaultEndpointSettings',
    additionalProperties: Type.String(),
    description: 'A collection of settings for a Neon endpoint',
  },
)

export type DefaultEndpointSettings = Static<typeof DefaultEndpointSettingsSchema>

export const ProjectQuotaSchema = Type.Object(
  {
    active_time_seconds: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          "The total amount of wall-clock time allowed to be spent by the project's compute endpoints.\n",
      }),
    ),
    compute_time_seconds: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          "The total amount of CPU seconds allowed to be spent by the project's compute endpoints.\n",
      }),
    ),
    written_data_bytes: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: "Total amount of data written to all of a project's branches.\n",
      }),
    ),
    data_transfer_bytes: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          "Total amount of data transferred from all of a project's branches using the proxy.\n",
      }),
    ),
    logical_size_bytes: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: "Limit on the logical size of every project's branch.\n",
      }),
    ),
  },
  {
    ref: 'ProjectQuota',
    description:
      "Per-project consumption quota. If the quota is exceeded, all active computes\nare automatically suspended and it will not be possible to start them with\nan API method call or incoming proxy connections. The only exception is\n`logical_size_bytes`, which is applied on per-branch basis, i.e., only the\ncompute on the branch that exceeds the `logical_size` quota will be suspended.\n\nQuotas are enforced based on per-project consumption metrics with the same names,\nwhich are reset at the end of each billing period (the first day of the month).\nLogical size is also an exception in this case, as it represents the total size\nof data stored in a branch, so it is not reset.\n\nA zero or empty quota value means 'unlimited'.\n",
  },
)

export type ProjectQuota = Static<typeof ProjectQuotaSchema>

export const AllowedIpsSchema = Type.Object(
  {
    ips: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of IP addresses that are allowed to connect to the endpoint.',
      }),
    ),
    protected_branches_only: Type.Optional(
      Type.Boolean({
        description: 'If true, the list will be applied only to protected branches.',
      }),
    ),
  },
  {
    ref: 'AllowedIps',
    description:
      'A list of IP addresses that are allowed to connect to the compute endpoint.\nIf the list is empty or not set, all IP addresses are allowed.\nIf protected_branches_only is true, the list will be applied only to protected branches.\n',
  },
)

export type AllowedIps = Static<typeof AllowedIpsSchema>

export const MaintenanceWindowSchema = Type.Object(
  {
    weekdays: Type.Array(Type.Integer(), {
      description:
        'A list of weekdays when the maintenance window is active.\nEncoded as ints, where 1 - Monday, and 7 - Sunday.\n',
    }),
    start_time: Type.String({
      description: 'Start time of the maintenance window, in the format of "HH:MM". Uses UTC.\n',
    }),
    end_time: Type.String({
      description: 'End time of the maintenance window, in the format of "HH:MM". Uses UTC.\n',
    }),
  },
  {
    ref: 'MaintenanceWindow',
    description:
      "A maintenance window is a time period during which Neon may perform maintenance on the project's infrastructure.\nDuring this time, the project's compute endpoints may be unavailable and existing connections can be\ninterrupted.\n",
  },
)

export type MaintenanceWindow = Static<typeof MaintenanceWindowSchema>

export const ProjectSettingsDataSchema = Type.Object(
  {
    quota: Type.Optional(ProjectQuotaSchema),
    allowed_ips: Type.Optional(AllowedIpsSchema),
    enable_logical_replication: Type.Optional(
      Type.Boolean({
        description:
          'Sets wal_level=logical for all compute endpoints in this project.\nAll active endpoints will be suspended.\nOnce enabled, logical replication cannot be disabled.\n',
      }),
    ),
    maintenance_window: Type.Optional(MaintenanceWindowSchema),
    block_public_connections: Type.Optional(
      Type.Boolean({
        description:
          'When set, connections from the public internet\nare disallowed. This supersedes the AllowedIPs list.\nThis parameter is under active development and its semantics may change in the future.\n',
      }),
    ),
    block_vpc_connections: Type.Optional(
      Type.Boolean({
        description:
          'When set, connections using VPC endpoints are disallowed.\nThis parameter is under active development and its semantics may change in the future.\n',
      }),
    ),
  },
  { ref: 'ProjectSettingsData' },
)

export type ProjectSettingsData = Static<typeof ProjectSettingsDataSchema>

export const PgVersionSchema = Type.Optional(
  Type.Integer({
    ref: 'PgVersion',
    minimum: 14,
    maximum: 17,
    description:
      'The major Postgres version number. Currently supported versions are `14`, `15`, `16`, and `17`.',
    default: 17,
  }),
)

export type PgVersion = Static<typeof PgVersionSchema>

export const ProjectListItemSchema = Type.Object(
  {
    id: Type.String({ pattern: '^[a-z0-9-]{1,60}$', description: 'The project ID' }),
    platform_id: Type.String({
      description:
        'The cloud platform identifier. Currently, only AWS is supported, for which the identifier is `aws`.\n',
    }),
    region_id: Type.String({ description: 'The region identifier\n' }),
    name: Type.String({ description: 'The project name\n' }),
    provisioner: ProvisionerSchema,
    default_endpoint_settings: Type.Optional(DefaultEndpointSettingsSchema),
    settings: Type.Optional(ProjectSettingsDataSchema),
    pg_version: PgVersionSchema,
    proxy_host: Type.String({
      description:
        'The proxy host for the project. This value combines the `region_id`, the `platform_id`, and the Neon domain (`neon.tech`).\n',
    }),
    branch_logical_size_limit: Type.Integer({
      description: 'The logical size limit for a branch. The value is in MiB.\n',
    }),
    branch_logical_size_limit_bytes: Type.Integer({
      description: 'The logical size limit for a branch. The value is in B.\n',
    }),
    store_passwords: Type.Boolean({
      description:
        'Whether or not passwords are stored for roles in the Neon project. Storing passwords facilitates access to Neon features that require authorization.\n',
    }),
    active_time: Type.Integer({
      minimum: 0,
      description:
        'Control plane observed endpoints of this project being active this amount of wall-clock time.\n',
    }),
    cpu_used_sec: Type.Integer({
      description: 'DEPRECATED. Use data from the getProject endpoint instead.\n',
      deprecated: true,
    }),
    maintenance_starts_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'A timestamp indicating when project maintenance begins. If set, the project is placed into maintenance mode at this time.\n',
      }),
    ),
    creation_source: Type.String({ description: 'The project creation source\n' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'A timestamp indicating when the project was created\n',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'A timestamp indicating when the project was last updated\n',
    }),
    synthetic_storage_size: Type.Optional(
      Type.Integer({
        description:
          'The current space occupied by the project in storage, in bytes. Synthetic storage size combines the logical data size and Write-Ahead Log (WAL) size for all branches in a project.\n',
      }),
    ),
    quota_reset_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'DEPRECATED. Use `consumption_period_end` from the getProject endpoint instead.\nA timestamp indicating when the project quota resets\n',
        deprecated: true,
      }),
    ),
    owner_id: Type.String(),
    compute_last_active_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The most recent time when any endpoint of this project was active.\n\nOmitted when observed no actitivy for endpoints of this project.\n',
      }),
    ),
    org_id: Type.Optional(
      Type.String({
        pattern: '^[a-z0-9-]{1,60}$',
        description:
          'Organization id if a project belongs to organization.\nPermissions for the project will be given to organization members as defined by the organization admins.\nThe permissions of the project do not depend on the user that created the project if a project belongs to an organization.\n',
      }),
    ),
  },
  {
    ref: 'ProjectListItem',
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
  },
)

export type ProjectListItem = Static<typeof ProjectListItemSchema>

export const BillingSubscriptionTypeSchema = Type.Union(
  [
    Type.Literal('UNKNOWN'),
    Type.Literal('direct_sales'),
    Type.Literal('aws_marketplace'),
    Type.Literal('free_v2'),
    Type.Literal('launch'),
    Type.Literal('scale'),
    Type.Literal('business'),
    Type.Literal('vercel_pg_legacy'),
  ],
  {
    ref: 'BillingSubscriptionType',
    description:
      'Type of subscription to Neon Cloud.\nNotice that for users without billing account this will be "UNKNOWN"\n',
  },
)

export type BillingSubscriptionType = Static<typeof BillingSubscriptionTypeSchema>

export const ProjectOwnerDataSchema = Type.Object(
  {
    email: Type.String(),
    name: Type.String(),
    branches_limit: Type.Integer(),
    subscription_type: BillingSubscriptionTypeSchema,
  },
  { ref: 'ProjectOwnerData' },
)

export type ProjectOwnerData = Static<typeof ProjectOwnerDataSchema>

export const ProjectSchema = Type.Object(
  {
    data_storage_bytes_hour: Type.Integer({
      minimum: 0,
      description:
        'Bytes-Hour. Project consumed that much storage hourly during the billing period. The value has some lag.\nThe value is reset at the beginning of each billing period.\n',
    }),
    data_transfer_bytes: Type.Integer({
      minimum: 0,
      description:
        'Bytes. Egress traffic from the Neon cloud to the client for given project over the billing period.\nIncludes deleted endpoints. The value has some lag. The value is reset at the beginning of each billing period.\n',
    }),
    written_data_bytes: Type.Integer({
      minimum: 0,
      description:
        'Bytes. Amount of WAL that travelled through storage for given project across all branches.\nThe value has some lag. The value is reset at the beginning of each billing period.\n',
    }),
    compute_time_seconds: Type.Integer({
      minimum: 0,
      description:
        "Seconds. The number of CPU seconds used by the project's compute endpoints, including compute endpoints that have been deleted.\nThe value has some lag. The value is reset at the beginning of each billing period.\nExamples:\n1. An endpoint that uses 1 CPU for 1 second is equal to `compute_time=1`.\n2. An endpoint that uses 2 CPUs simultaneously for 1 second is equal to `compute_time=2`.\n",
    }),
    active_time_seconds: Type.Integer({
      minimum: 0,
      description:
        'Seconds. Control plane observed endpoints of this project being active this amount of wall-clock time.\nThe value has some lag.\nThe value is reset at the beginning of each billing period.\n',
    }),
    cpu_used_sec: Type.Integer({
      description: 'DEPRECATED, use compute_time instead.\n',
      deprecated: true,
    }),
    id: Type.String({ pattern: '^[a-z0-9-]{1,60}$', description: 'The project ID' }),
    platform_id: Type.String({
      description:
        'The cloud platform identifier. Currently, only AWS is supported, for which the identifier is `aws`.\n',
    }),
    region_id: Type.String({ description: 'The region identifier\n' }),
    name: Type.String({ description: 'The project name\n' }),
    provisioner: ProvisionerSchema,
    default_endpoint_settings: Type.Optional(DefaultEndpointSettingsSchema),
    settings: Type.Optional(ProjectSettingsDataSchema),
    pg_version: PgVersionSchema,
    proxy_host: Type.String({
      description:
        'The proxy host for the project. This value combines the `region_id`, the `platform_id`, and the Neon domain (`neon.tech`).\n',
    }),
    branch_logical_size_limit: Type.Integer({
      description: 'The logical size limit for a branch. The value is in MiB.\n',
    }),
    branch_logical_size_limit_bytes: Type.Integer({
      description: 'The logical size limit for a branch. The value is in B.\n',
    }),
    store_passwords: Type.Boolean({
      description:
        'Whether or not passwords are stored for roles in the Neon project. Storing passwords facilitates access to Neon features that require authorization.\n',
    }),
    maintenance_starts_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'A timestamp indicating when project maintenance begins. If set, the project is placed into maintenance mode at this time.\n',
      }),
    ),
    creation_source: Type.String({ description: 'The project creation source\n' }),
    history_retention_seconds: Type.Integer({
      description:
        'The number of seconds to retain the shared history for all branches in this project. The default for all plans is 1 day (86400 seconds).\n',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'A timestamp indicating when the project was created\n',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'A timestamp indicating when the project was last updated\n',
    }),
    synthetic_storage_size: Type.Optional(
      Type.Integer({
        description:
          'The current space occupied by the project in storage, in bytes. Synthetic storage size combines the logical data size and Write-Ahead Log (WAL) size for all branches in a project.\n',
      }),
    ),
    consumption_period_start: Type.String({
      format: 'date-time',
      description:
        'A date-time indicating when Neon Cloud started measuring consumption for current consumption period.\n',
    }),
    consumption_period_end: Type.String({
      format: 'date-time',
      description:
        'A date-time indicating when Neon Cloud plans to stop measuring consumption for current consumption period.\n',
    }),
    quota_reset_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'DEPRECATED. Use `consumption_period_end` from the getProject endpoint instead.\nA timestamp indicating when the project quota resets.\n',
        deprecated: true,
      }),
    ),
    owner_id: Type.String(),
    owner: Type.Optional(ProjectOwnerDataSchema),
    compute_last_active_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The most recent time when any endpoint of this project was active.\n\nOmitted when observed no actitivy for endpoints of this project.\n',
      }),
    ),
    org_id: Type.Optional(Type.String({ pattern: '^[a-z0-9-]{1,60}$' })),
  },
  {
    ref: 'Project',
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
  },
)

export type Project = Static<typeof ProjectSchema>

export const ProjectCreateRequestSchema = Type.Object(
  {
    project: Type.Object({
      settings: Type.Optional(ProjectSettingsDataSchema),
      name: Type.Optional(Type.String({ description: 'The project name' })),
      branch: Type.Optional(
        Type.Object({
          name: Type.Optional(
            Type.String({
              description:
                'The default branch name. If not specified, the default branch name, `main`, will be used.\n',
            }),
          ),
          role_name: Type.Optional(
            Type.String({
              description:
                'The role name. If not specified, the default role name, `{database_name}_owner`, will be used.\n',
            }),
          ),
          database_name: Type.Optional(
            Type.String({
              description:
                'The database name. If not specified, the default database name, `neondb`, will be used.\n',
            }),
          ),
        }),
      ),
      autoscaling_limit_min_cu: Type.Optional(ComputeUnitSchema),
      autoscaling_limit_max_cu: Type.Optional(ComputeUnitSchema),
      provisioner: Type.Optional(ProvisionerSchema),
      region_id: Type.Optional(
        Type.String({
          description:
            'The region identifier. Refer to our [Regions](https://neon.tech/docs/introduction/regions) documentation for supported regions. Values are specified in this format: `aws-us-east-1`\n',
        }),
      ),
      default_endpoint_settings: Type.Optional(DefaultEndpointSettingsSchema),
      pg_version: Type.Optional(PgVersionSchema),
      store_passwords: Type.Optional(
        Type.Boolean({
          description:
            'Whether or not passwords are stored for roles in the Neon project. Storing passwords facilitates access to Neon features that require authorization.\n',
        }),
      ),
      history_retention_seconds: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 2592000,
          description:
            'The number of seconds to retain the shared history for all branches in this project.\nThe default is 1 day (86400 seconds).\n',
        }),
      ),
      org_id: Type.Optional(
        Type.String({
          pattern: '^[a-z0-9-]{1,60}$',
          description:
            'Organization id in case the project created belongs to an organization.\nIf not present, project is owned by a user and not by org.\n',
        }),
      ),
    }),
  },
  { ref: 'ProjectCreateRequest' },
)

export type ProjectCreateRequest = Static<typeof ProjectCreateRequestSchema>

export const ProjectUpdateRequestSchema = Type.Object(
  {
    project: Type.Object({
      settings: Type.Optional(ProjectSettingsDataSchema),
      name: Type.Optional(Type.String({ description: 'The project name' })),
      default_endpoint_settings: Type.Optional(DefaultEndpointSettingsSchema),
      history_retention_seconds: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 2592000,
          description:
            'The number of seconds to retain the shared history for all branches in this project.\nThe default is 1 day (604800 seconds).\n',
        }),
      ),
    }),
  },
  { ref: 'ProjectUpdateRequest' },
)

export type ProjectUpdateRequest = Static<typeof ProjectUpdateRequestSchema>

export const ProjectResponseSchema = Type.Object(
  { project: ProjectSchema },
  { ref: 'ProjectResponse' },
)

export type ProjectResponse = Static<typeof ProjectResponseSchema>

export const ProjectsResponseSchema = Type.Object(
  {
    projects: Type.Array(ProjectListItemSchema),
    unavailable_project_ids: Type.Optional(
      Type.Array(Type.String({ pattern: '^[a-z0-9-]{1,60}$' }), {
        description:
          'A list of project IDs indicating which projects are known to exist, but whose details could not\nbe fetched within the requested (or implicit) time limit\n',
      }),
    ),
  },
  { ref: 'ProjectsResponse' },
)

export type ProjectsResponse = Static<typeof ProjectsResponseSchema>

export const ProjectPermissionSchema = Type.Object(
  {
    id: Type.String(),
    granted_to_email: Type.String(),
    granted_at: Type.String({ format: 'date-time' }),
    revoked_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'ProjectPermission' },
)

export type ProjectPermission = Static<typeof ProjectPermissionSchema>

export const ProjectPermissionsSchema = Type.Object(
  { project_permissions: Type.Array(ProjectPermissionSchema) },
  { ref: 'ProjectPermissions' },
)

export type ProjectPermissions = Static<typeof ProjectPermissionsSchema>

export const GrantPermissionToProjectRequestSchema = Type.Object(
  { email: Type.String() },
  { ref: 'GrantPermissionToProjectRequest' },
)

export type GrantPermissionToProjectRequest = Static<typeof GrantPermissionToProjectRequestSchema>

export const ConsumptionHistoryPerTimeframeSchema = Type.Object(
  {
    timeframe_start: Type.String({
      format: 'date-time',
      description: 'The specified start date-time for the reported consumption.\n',
    }),
    timeframe_end: Type.String({
      format: 'date-time',
      description: 'The specified end date-time for the reported consumption.\n',
    }),
    active_time_seconds: Type.Integer({
      description: 'Seconds. The amount of time the compute endpoints have been active.\n',
    }),
    compute_time_seconds: Type.Integer({
      description:
        'Seconds. The number of CPU seconds used by compute endpoints, including compute endpoints that have been deleted.\n',
    }),
    written_data_bytes: Type.Integer({
      description: 'Bytes. The amount of written data for all branches.\n',
    }),
    synthetic_storage_size_bytes: Type.Integer({
      description:
        'Bytes. The space occupied in storage. Synthetic storage size combines the logical data size and Write-Ahead Log (WAL) size for all branches.\n',
    }),
    data_storage_bytes_hour: Type.Optional(
      Type.Integer({ description: 'Bytes-Hour. The amount of storage consumed hourly.\n' }),
    ),
  },
  { ref: 'ConsumptionHistoryPerTimeframe' },
)

export type ConsumptionHistoryPerTimeframe = Static<typeof ConsumptionHistoryPerTimeframeSchema>

export const ConsumptionHistoryPerPeriodSchema = Type.Object(
  {
    period_id: Type.String({
      format: 'uuid',
      description: 'The ID assigned to the specified billing period.',
    }),
    period_plan: Type.String({
      description: 'The billing plan applicable during the billing period.',
    }),
    period_start: Type.String({
      format: 'date-time',
      description: 'The start date-time of the billing period.\n',
    }),
    period_end: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The end date-time of the billing period, available for the past periods only.\n',
      }),
    ),
    consumption: Type.Array(ConsumptionHistoryPerTimeframeSchema),
  },
  {
    ref: 'ConsumptionHistoryPerPeriod',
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
  },
)

export type ConsumptionHistoryPerPeriod = Static<typeof ConsumptionHistoryPerPeriodSchema>

export const ConsumptionHistoryPerAccountResponseSchema = Type.Object(
  { periods: Type.Array(ConsumptionHistoryPerPeriodSchema) },
  { ref: 'ConsumptionHistoryPerAccountResponse' },
)

export type ConsumptionHistoryPerAccountResponse = Static<
  typeof ConsumptionHistoryPerAccountResponseSchema
>

export const ConsumptionHistoryPerProjectSchema = Type.Object(
  {
    project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$', description: 'The project ID' }),
    periods: Type.Array(ConsumptionHistoryPerPeriodSchema),
  },
  { ref: 'ConsumptionHistoryPerProject' },
)

export type ConsumptionHistoryPerProject = Static<typeof ConsumptionHistoryPerProjectSchema>

export const ConsumptionHistoryPerProjectResponseSchema = Type.Object(
  { projects: Type.Array(ConsumptionHistoryPerProjectSchema) },
  { ref: 'ConsumptionHistoryPerProjectResponse' },
)

export type ConsumptionHistoryPerProjectResponse = Static<
  typeof ConsumptionHistoryPerProjectResponseSchema
>

export const ConsumptionHistoryGranularitySchema = Type.Union(
  [Type.Literal('hourly'), Type.Literal('daily'), Type.Literal('monthly')],
  { ref: 'ConsumptionHistoryGranularity' },
)

export type ConsumptionHistoryGranularity = Static<typeof ConsumptionHistoryGranularitySchema>

export const LimitsSchema = Type.Object(
  {
    active_time: Type.Integer(),
    max_projects: Type.Integer(),
    max_branches: Type.Integer(),
    max_protected_branches: Type.Integer(),
    max_autoscaling_cu: Type.Number(),
    max_fixed_size_cu: Type.Number(),
    cpu_seconds: Type.Integer(),
    max_compute_time_non_primary: Type.Integer(),
    max_active_endpoints: Type.Integer(),
    max_read_only_endpoints: Type.Integer(),
    max_allowed_ips: Type.Integer(),
    max_vpc_endpoints_per_region: Type.Integer(),
    max_monitoring_retention_hours: Type.Integer(),
    max_history_retention_seconds: Type.Integer(),
    min_autosuspend_seconds: Type.Integer(),
    max_data_transfer: Type.Integer(),
    min_idle_seconds_to_autoarchive: Type.Integer(),
    min_age_seconds_to_autoarchive: Type.Integer(),
    max_branch_roles: Type.Integer(),
    max_branch_databases: Type.Integer(),
    max_concurrent_scheduled_operation_chains_per_project: Type.Integer(),
    max_concurrent_executing_operation_chains_per_project: Type.Integer(),
  },
  { ref: 'Limits' },
)

export type Limits = Static<typeof LimitsSchema>

export const ProjectLimitsSchema = Type.Object(
  { limits: LimitsSchema, features: FeaturesSchema },
  { ref: 'ProjectLimits' },
)

export type ProjectLimits = Static<typeof ProjectLimitsSchema>

export const BranchStateSchema = Type.String({
  ref: 'BranchState',
  description:
    "The branch’s state, indicating if it is initializing, ready for use, or archived.\n  * 'init' - the branch is being created but is not available for querying.\n  * 'ready' - the branch is fully operational and ready for querying. Expect normal query response times.\n  * 'archived' - the branch is stored in cost-effective archival storage. Expect slow query response times.\n",
})

export type BranchState = Static<typeof BranchStateSchema>

export const BranchSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[a-z0-9-]{1,60}$',
      description:
        'The branch ID. This value is generated when a branch is created. A `branch_id` value has a `br` prefix. For example: `br-small-term-683261`.\n',
    }),
    project_id: Type.String({
      pattern: '^[a-z0-9-]{1,60}$',
      description: 'The ID of the project to which the branch belongs\n',
    }),
    parent_id: Type.Optional(
      Type.String({
        pattern: '^[a-z0-9-]{1,60}$',
        description: 'The `branch_id` of the parent branch\n',
      }),
    ),
    parent_lsn: Type.Optional(
      Type.String({
        description:
          'The Log Sequence Number (LSN) on the parent branch from which this branch was created\n',
      }),
    ),
    parent_timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The point in time on the parent branch from which this branch was created\n',
      }),
    ),
    name: Type.String({ description: 'The branch name\n' }),
    current_state: BranchStateSchema,
    pending_state: Type.Optional(BranchStateSchema),
    state_changed_at: Type.String({
      format: 'date-time',
      description: 'A UTC timestamp indicating when the `current_state` began\n',
    }),
    logical_size: Type.Optional(
      Type.Integer({ description: 'The logical size of the branch, in bytes\n' }),
    ),
    creation_source: Type.String({ description: 'The branch creation source\n' }),
    primary: Type.Optional(
      Type.Boolean({
        description:
          "DEPRECATED. Use `default` field.\nWhether the branch is the project's primary branch\n",
        deprecated: true,
      }),
    ),
    default: Type.Boolean({ description: "Whether the branch is the project's default branch\n" }),
    protected: Type.Boolean({ description: 'Whether the branch is protected\n' }),
    cpu_used_sec: Type.Integer({
      description:
        "CPU seconds used by all of the branch's compute endpoints, including deleted ones.\nThis value is reset at the beginning of each billing period.\nExamples:\n1. A branch that uses 1 CPU for 1 second is equal to `cpu_used_sec=1`.\n2. A branch that uses 2 CPUs simultaneously for 1 second is equal to `cpu_used_sec=2`.\n",
      deprecated: true,
    }),
    compute_time_seconds: Type.Integer(),
    active_time_seconds: Type.Integer(),
    written_data_bytes: Type.Integer(),
    data_transfer_bytes: Type.Integer(),
    created_at: Type.String({
      format: 'date-time',
      description: 'A timestamp indicating when the branch was created\n',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'A timestamp indicating when the branch was last updated\n',
    }),
    last_reset_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'A timestamp indicating when the branch was last reset\n',
      }),
    ),
    created_by: Type.Optional(
      Type.Object(
        {
          name: Type.Optional(Type.String({ description: 'The name of the user.' })),
          image: Type.Optional(Type.String({ description: "The URL to the user's avatar image." })),
        },
        {
          description:
            'The resolved user model that contains details of the user/org/integration/api_key used for branch creation. This field is filled only in listing/get/create/get/update/delete methods, if it is empty when calling other handlers, it does not mean that it is empty in the system.\n',
        },
      ),
    ),
  },
  {
    ref: 'Branch',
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
  },
)

export type Branch = Static<typeof BranchSchema>

export const EndpointTypeSchema = Type.Union(
  [Type.Literal('read_only'), Type.Literal('read_write')],
  {
    ref: 'EndpointType',
    description: 'The compute endpoint type. Either `read_write` or `read_only`.\n',
  },
)

export type EndpointType = Static<typeof EndpointTypeSchema>

export const BranchCreateRequestEndpointOptionsSchema = Type.Object(
  {
    type: EndpointTypeSchema,
    autoscaling_limit_min_cu: Type.Optional(ComputeUnitSchema),
    autoscaling_limit_max_cu: Type.Optional(ComputeUnitSchema),
    provisioner: Type.Optional(ProvisionerSchema),
    suspend_timeout_seconds: Type.Optional(SuspendTimeoutSecondsSchema),
  },
  { ref: 'BranchCreateRequestEndpointOptions' },
)

export type BranchCreateRequestEndpointOptions = Static<
  typeof BranchCreateRequestEndpointOptionsSchema
>

export const BranchCreateRequestSchema = Type.Object(
  {
    endpoints: Type.Optional(Type.Array(BranchCreateRequestEndpointOptionsSchema)),
    branch: Type.Optional(
      Type.Object({
        parent_id: Type.Optional(
          Type.String({
            pattern: '^[a-z0-9-]{1,60}$',
            description:
              "The `branch_id` of the parent branch. If omitted or empty, the branch will be created from the project's default branch.\n",
          }),
        ),
        name: Type.Optional(Type.String({ description: 'The branch name\n' })),
        parent_lsn: Type.Optional(
          Type.String({
            description:
              'A Log Sequence Number (LSN) on the parent branch. The branch will be created with data from this LSN.\n',
          }),
        ),
        parent_timestamp: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'A timestamp identifying a point in time on the parent branch. The branch will be created with data starting from this point in time.\nThe timestamp must be provided in ISO 8601 format; for example: `2024-02-26T12:00:00Z`.\n',
          }),
        ),
        protected: Type.Optional(
          Type.Boolean({ description: 'Whether the branch is protected\n' }),
        ),
        archived: Type.Optional(
          Type.Boolean({ description: 'Whether to create the branch as archived\n' }),
        ),
        init_source: Type.Optional(
          Type.String({
            description:
              'The initialization source type for the branch. Valid values are `import`, `empty`, `schema` and `parent-data`.\nThis parameter is under active development and may change its semantics in the future.\n',
          }),
        ),
      }),
    ),
  },
  { ref: 'BranchCreateRequest' },
)

export type BranchCreateRequest = Static<typeof BranchCreateRequestSchema>

export const BranchUpdateRequestSchema = Type.Object(
  {
    branch: Type.Object({
      name: Type.Optional(Type.String()),
      protected: Type.Optional(Type.Boolean()),
    }),
  },
  { ref: 'BranchUpdateRequest' },
)

export type BranchUpdateRequest = Static<typeof BranchUpdateRequestSchema>

export const BranchRestoreRequestSchema = Type.Object(
  {
    source_branch_id: Type.String({
      pattern: '^[a-z0-9-]{1,60}$',
      description:
        "The `branch_id` of the restore source branch.\nIf `source_timestamp` and `source_lsn` are omitted, the branch will be restored to head.\nIf `source_branch_id` is equal to the branch's id, `source_timestamp` or `source_lsn` is required.\n",
    }),
    source_lsn: Type.Optional(
      Type.String({
        description:
          'A Log Sequence Number (LSN) on the source branch. The branch will be restored with data from this LSN.\n',
      }),
    ),
    source_timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'A timestamp identifying a point in time on the source branch. The branch will be restored with data starting from this point in time.\nThe timestamp must be provided in ISO 8601 format; for example: `2024-02-26T12:00:00Z`.\n',
      }),
    ),
    preserve_under_name: Type.Optional(
      Type.String({
        description:
          'If not empty, the previous state of the branch will be saved to a branch with this name.\nIf the branch has children or the `source_branch_id` is equal to the branch id, this field is required. All existing child branches will be moved to the newly created branch under the name `preserve_under_name`.\n',
      }),
    ),
  },
  { ref: 'BranchRestoreRequest' },
)

export type BranchRestoreRequest = Static<typeof BranchRestoreRequestSchema>

export const BranchResponseSchema = Type.Object({ branch: BranchSchema }, { ref: 'BranchResponse' })

export type BranchResponse = Static<typeof BranchResponseSchema>

export const BranchSchemaResponseSchema = Type.Object(
  { sql: Type.Optional(Type.String()) },
  { ref: 'BranchSchemaResponse' },
)

export type BranchSchemaResponse = Static<typeof BranchSchemaResponseSchema>

export const BranchSchemaCompareResponseSchema = Type.Object(
  { diff: Type.Optional(Type.String()) },
  { ref: 'BranchSchemaCompareResponse' },
)

export type BranchSchemaCompareResponse = Static<typeof BranchSchemaCompareResponseSchema>

export const BranchesResponseSchema = Type.Object(
  { branches: Type.Array(BranchSchema) },
  { ref: 'BranchesResponse' },
)

export type BranchesResponse = Static<typeof BranchesResponseSchema>

export const BranchesCountResponseSchema = Type.Object(
  { count: Type.Integer() },
  { ref: 'BranchesCountResponse' },
)

export type BranchesCountResponse = Static<typeof BranchesCountResponseSchema>

export const ConnectionParametersSchema = Type.Object(
  {
    database: Type.String({ description: 'Database name\n' }),
    password: Type.String({ description: 'Password for the role\n' }),
    role: Type.String({ description: 'Role name\n' }),
    host: Type.String({ description: 'Hostname\n' }),
    pooler_host: Type.String({ description: 'Pooler hostname\n' }),
  },
  { ref: 'ConnectionParameters' },
)

export type ConnectionParameters = Static<typeof ConnectionParametersSchema>

export const ConnectionDetailsSchema = Type.Object(
  {
    connection_uri: Type.String({
      description:
        'The connection URI is defined as specified here: [Connection URIs](https://www.postgresql.org/docs/current/libpq-connect.html#LIBPQ-CONNSTRING-URIS)\nThe connection URI can be used to connect to a Postgres database with psql or defined in a DATABASE_URL environment variable.\nWhen creating a branch from a parent with more than one role or database, the response body does not include a connection URI.\n',
    }),
    connection_parameters: ConnectionParametersSchema,
  },
  { ref: 'ConnectionDetails' },
)

export type ConnectionDetails = Static<typeof ConnectionDetailsSchema>

export const ConnectionURIResponseSchema = Type.Object(
  { uri: Type.String({ description: 'The connection URI.\n' }) },
  { ref: 'ConnectionURIResponse' },
)

export type ConnectionURIResponse = Static<typeof ConnectionURIResponseSchema>

export const EndpointStateSchema = Type.Union(
  [Type.Literal('init'), Type.Literal('active'), Type.Literal('idle')],
  { ref: 'EndpointState', description: 'The state of the compute endpoint\n' },
)

export type EndpointState = Static<typeof EndpointStateSchema>

export const EndpointSettingsDataSchema = Type.Object(
  {
    pg_settings: Type.Optional(PgSettingsDataSchema),
    pgbouncer_settings: Type.Optional(PgbouncerSettingsDataSchema),
  },
  { ref: 'EndpointSettingsData', description: 'A collection of settings for a compute endpoint' },
)

export type EndpointSettingsData = Static<typeof EndpointSettingsDataSchema>

export const EndpointPoolerModeSchema = Type.Literal('transaction', {
  ref: 'EndpointPoolerMode',
  description: 'The connection pooler mode. Neon supports PgBouncer in `transaction` mode only.\n',
})

export type EndpointPoolerMode = Static<typeof EndpointPoolerModeSchema>

export const EndpointSchema = Type.Object(
  {
    host: Type.String({
      description:
        'The hostname of the compute endpoint. This is the hostname specified when connecting to a Neon database.\n',
    }),
    id: Type.String({
      pattern: '^[a-z0-9-]{1,60}$',
      description:
        'The compute endpoint ID. Compute endpoint IDs have an `ep-` prefix. For example: `ep-little-smoke-851426`\n',
    }),
    project_id: Type.String({
      pattern: '^[a-z0-9-]{1,60}$',
      description: 'The ID of the project to which the compute endpoint belongs\n',
    }),
    branch_id: Type.String({
      pattern: '^[a-z0-9-]{1,60}$',
      description: 'The ID of the branch that the compute endpoint is associated with\n',
    }),
    autoscaling_limit_min_cu: ComputeUnitSchema,
    autoscaling_limit_max_cu: ComputeUnitSchema,
    region_id: Type.String({ description: 'The region identifier\n' }),
    type: EndpointTypeSchema,
    current_state: EndpointStateSchema,
    pending_state: Type.Optional(EndpointStateSchema),
    settings: EndpointSettingsDataSchema,
    pooler_enabled: Type.Boolean({
      description: 'Whether connection pooling is enabled for the compute endpoint\n',
    }),
    pooler_mode: EndpointPoolerModeSchema,
    disabled: Type.Boolean({
      description:
        'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
    }),
    passwordless_access: Type.Boolean({
      description: 'Whether to permit passwordless access to the compute endpoint\n',
    }),
    last_active: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'A timestamp indicating when the compute endpoint was last active\n',
      }),
    ),
    creation_source: Type.String({ description: 'The compute endpoint creation source\n' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'A timestamp indicating when the compute endpoint was created\n',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'A timestamp indicating when the compute endpoint was last updated\n',
    }),
    proxy_host: Type.String({ description: 'DEPRECATED. Use the "host" property instead.\n' }),
    suspend_timeout_seconds: SuspendTimeoutSecondsSchema,
    provisioner: ProvisionerSchema,
    compute_release_version: Type.Optional(
      Type.String({ description: "Attached compute's release version number.\n" }),
    ),
  },
  {
    ref: 'Endpoint',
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
  },
)

export type Endpoint = Static<typeof EndpointSchema>

export const EndpointCreateRequestSchema = Type.Object(
  {
    endpoint: Type.Object({
      branch_id: Type.String({
        pattern: '^[a-z0-9-]{1,60}$',
        description: 'The ID of the branch the compute endpoint will be associated with\n',
      }),
      region_id: Type.Optional(
        Type.String({
          description:
            "The region where the compute endpoint will be created. Only the project's `region_id` is permitted.\n",
        }),
      ),
      type: EndpointTypeSchema,
      settings: Type.Optional(EndpointSettingsDataSchema),
      autoscaling_limit_min_cu: Type.Optional(ComputeUnitSchema),
      autoscaling_limit_max_cu: Type.Optional(ComputeUnitSchema),
      provisioner: Type.Optional(ProvisionerSchema),
      pooler_enabled: Type.Optional(
        Type.Boolean({
          description: 'Whether to enable connection pooling for the compute endpoint\n',
          deprecated: true,
        }),
      ),
      pooler_mode: Type.Optional(EndpointPoolerModeSchema),
      disabled: Type.Optional(
        Type.Boolean({
          description:
            'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
        }),
      ),
      passwordless_access: Type.Optional(
        Type.Boolean({
          description:
            'NOT YET IMPLEMENTED. Whether to permit passwordless access to the compute endpoint.\n',
        }),
      ),
      suspend_timeout_seconds: Type.Optional(SuspendTimeoutSecondsSchema),
    }),
  },
  { ref: 'EndpointCreateRequest' },
)

export type EndpointCreateRequest = Static<typeof EndpointCreateRequestSchema>

export const EndpointUpdateRequestSchema = Type.Object(
  {
    endpoint: Type.Object({
      branch_id: Type.Optional(
        Type.String({
          pattern: '^[a-z0-9-]{1,60}$',
          description:
            'DEPRECATED: This field will be removed in a future release.\nThe destination branch ID. The destination branch must not have an exsiting read-write endpoint.\n',
          deprecated: true,
        }),
      ),
      autoscaling_limit_min_cu: Type.Optional(ComputeUnitSchema),
      autoscaling_limit_max_cu: Type.Optional(ComputeUnitSchema),
      provisioner: Type.Optional(ProvisionerSchema),
      settings: Type.Optional(EndpointSettingsDataSchema),
      pooler_enabled: Type.Optional(
        Type.Boolean({
          description: 'Whether to enable connection pooling for the compute endpoint\n',
          deprecated: true,
        }),
      ),
      pooler_mode: Type.Optional(EndpointPoolerModeSchema),
      disabled: Type.Optional(
        Type.Boolean({
          description:
            'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
        }),
      ),
      passwordless_access: Type.Optional(
        Type.Boolean({
          description:
            'NOT YET IMPLEMENTED. Whether to permit passwordless access to the compute endpoint.\n',
        }),
      ),
      suspend_timeout_seconds: Type.Optional(SuspendTimeoutSecondsSchema),
    }),
  },
  { ref: 'EndpointUpdateRequest' },
)

export type EndpointUpdateRequest = Static<typeof EndpointUpdateRequestSchema>

export const EndpointResponseSchema = Type.Object(
  { endpoint: EndpointSchema },
  { ref: 'EndpointResponse' },
)

export type EndpointResponse = Static<typeof EndpointResponseSchema>

export const ConnectionURIsResponseSchema = Type.Object(
  { connection_uris: Type.Array(ConnectionDetailsSchema) },
  { ref: 'ConnectionURIsResponse' },
)

export type ConnectionURIsResponse = Static<typeof ConnectionURIsResponseSchema>

export const ConnectionURIsOptionalResponseSchema = Type.Object(
  { connection_uris: Type.Optional(Type.Array(ConnectionDetailsSchema)) },
  { ref: 'ConnectionURIsOptionalResponse' },
)

export type ConnectionURIsOptionalResponse = Static<typeof ConnectionURIsOptionalResponseSchema>

export const VPCEndpointSchema = Type.Object(
  { vpc_endpoint_id: Type.String(), label: Type.String() },
  { ref: 'VPCEndpoint' },
)

export type VPCEndpoint = Static<typeof VPCEndpointSchema>

export const VPCEndpointsResponseSchema = Type.Object(
  { endpoints: Type.Array(VPCEndpointSchema) },
  { ref: 'VPCEndpointsResponse' },
)

export type VPCEndpointsResponse = Static<typeof VPCEndpointsResponseSchema>

export const VPCEndpointDetailsSchema = Type.Object(
  {
    vpc_endpoint_id: Type.String({ description: 'The ID of the VPC endpoint' }),
    label: Type.String({ description: 'The custom descriptive label for the VPC endpoint' }),
    state: Type.String({
      description:
        'The current state of the VPC endpoint. Possible values are\n`new` (just configured, pending acceptance) or `accepted`\n(VPC connection was accepted by Neon).\n',
    }),
    num_restricted_projects: Type.Integer({
      description: 'The number of projects that are restricted to use this VPC endpoint.\n',
    }),
    example_restricted_projects: Type.Array(Type.String(), {
      description:
        'A list of example projects that are restricted to use this VPC endpoint.\nThere are at most 3 projects in the list, even if more projects are restricted.\n',
    }),
  },
  { ref: 'VPCEndpointDetails' },
)

export type VPCEndpointDetails = Static<typeof VPCEndpointDetailsSchema>

export const VPCEndpointAssignmentSchema = Type.Object(
  { label: Type.String() },
  { ref: 'VPCEndpointAssignment' },
)

export type VPCEndpointAssignment = Static<typeof VPCEndpointAssignmentSchema>

export const EndpointsResponseSchema = Type.Object(
  { endpoints: Type.Array(EndpointSchema) },
  { ref: 'EndpointsResponse' },
)

export type EndpointsResponse = Static<typeof EndpointsResponseSchema>

export const EndpointPasswordlessSessionAuthRequestSchema = Type.Object(
  { session_id: Type.String() },
  { ref: 'EndpointPasswordlessSessionAuthRequest' },
)

export type EndpointPasswordlessSessionAuthRequest = Static<
  typeof EndpointPasswordlessSessionAuthRequestSchema
>

export const DurationSchema = Type.Integer({
  ref: 'Duration',
  description:
    'A Duration represents the elapsed time between two instants\nas an int64 nanosecond count. The representation limits the\nlargest representable duration to approximately 290 years.',
})

export type Duration = Static<typeof DurationSchema>

export const StatementDataSchema = Type.Object(
  {
    fields: Type.Optional(Type.Array(Type.String())),
    rows: Type.Optional(Type.Array(Type.Array(Type.String()))),
    truncated: Type.Boolean(),
  },
  { ref: 'StatementData' },
)

export type StatementData = Static<typeof StatementDataSchema>

export const ExplainDataSchema = Type.Object(
  { 'QUERY PLAN': Type.String() },
  { ref: 'ExplainData' },
)

export type ExplainData = Static<typeof ExplainDataSchema>

export const StatementResultSchema = Type.Object(
  {
    data: Type.Optional(StatementDataSchema),
    error: Type.Optional(Type.String()),
    explain_data: Type.Optional(Type.Array(ExplainDataSchema)),
    query: Type.String(),
  },
  { ref: 'StatementResult' },
)

export type StatementResult = Static<typeof StatementResultSchema>

export const RoleSchema = Type.Object(
  {
    branch_id: Type.String({
      pattern: '^[a-z0-9-]{1,60}$',
      description: 'The ID of the branch to which the role belongs\n',
    }),
    name: Type.String({ description: 'The role name\n' }),
    password: Type.Optional(Type.String({ description: 'The role password\n' })),
    protected: Type.Optional(
      Type.Boolean({ description: 'Whether or not the role is system-protected\n' }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'A timestamp indicating when the role was created\n',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'A timestamp indicating when the role was last updated\n',
    }),
  },
  {
    ref: 'Role',
    examples: [
      {
        branch_id: 'br-wispy-meadow-118737',
        name: 'casey',
        protected: false,
        created_at: '2022-11-23T17:42:25Z',
        updated_at: '2022-11-23T17:42:25Z',
      },
    ],
  },
)

export type Role = Static<typeof RoleSchema>

export const RoleCreateRequestSchema = Type.Object(
  {
    role: Type.Object({
      name: Type.String({ description: 'The role name. Cannot exceed 63 bytes in length.\n' }),
    }),
  },
  { ref: 'RoleCreateRequest' },
)

export type RoleCreateRequest = Static<typeof RoleCreateRequestSchema>

export const RoleResponseSchema = Type.Object({ role: RoleSchema }, { ref: 'RoleResponse' })

export type RoleResponse = Static<typeof RoleResponseSchema>

export const JWKSResponseSchema = Type.Object({ jwks: JWKSSchema }, { ref: 'JWKSResponse' })

export type JWKSResponse = Static<typeof JWKSResponseSchema>

export const RolesResponseSchema = Type.Object(
  { roles: Type.Array(RoleSchema) },
  { ref: 'RolesResponse' },
)

export type RolesResponse = Static<typeof RolesResponseSchema>

export const RolePasswordResponseSchema = Type.Object(
  { password: Type.String({ description: 'The role password\n' }) },
  { ref: 'RolePasswordResponse' },
)

export type RolePasswordResponse = Static<typeof RolePasswordResponseSchema>

export const PaymentSourceBankCardSchema = Type.Object(
  {
    last4: Type.String({ description: 'Last 4 digits of the card.\n' }),
    brand: Type.Optional(
      Type.Union(
        [
          Type.Literal('amex'),
          Type.Literal('diners'),
          Type.Literal('discover'),
          Type.Literal('jcb'),
          Type.Literal('mastercard'),
          Type.Literal('unionpay'),
          Type.Literal('unknown'),
          Type.Literal('visa'),
        ],
        { description: 'Brand of credit card.\n' },
      ),
    ),
    exp_month: Type.Optional(Type.Integer({ description: 'Credit card expiration month\n' })),
    exp_year: Type.Optional(Type.Integer({ description: 'Credit card expiration year\n' })),
  },
  { ref: 'PaymentSourceBankCard' },
)

export type PaymentSourceBankCard = Static<typeof PaymentSourceBankCardSchema>

export const PaymentSourceSchema = Type.Object(
  {
    type: Type.String({ description: 'Type of payment source. E.g. "card".\n' }),
    card: Type.Optional(PaymentSourceBankCardSchema),
  },
  { ref: 'PaymentSource' },
)

export type PaymentSource = Static<typeof PaymentSourceSchema>

export const BillingAccountStateSchema = Type.Union(
  [
    Type.Literal('UNKNOWN'),
    Type.Literal('active'),
    Type.Literal('suspended'),
    Type.Literal('deactivated'),
    Type.Literal('deleted'),
  ],
  { ref: 'BillingAccountState', description: 'State of the billing account.\n' },
)

export type BillingAccountState = Static<typeof BillingAccountStateSchema>

export const BillingPaymentMethodSchema = Type.Union(
  [
    Type.Literal('UNKNOWN'),
    Type.Literal('none'),
    Type.Literal('stripe'),
    Type.Literal('direct_payment'),
    Type.Literal('aws_mp'),
    Type.Literal('azure_mp'),
    Type.Literal('vercel_mp'),
    Type.Literal('staff'),
    Type.Literal('trial'),
    Type.Literal('sponsorship'),
  ],
  {
    ref: 'BillingPaymentMethod',
    description: 'Indicates whether and how an account makes payments.\n',
  },
)

export type BillingPaymentMethod = Static<typeof BillingPaymentMethodSchema>

export const BillingAccountSchema = Type.Object(
  {
    state: BillingAccountStateSchema,
    payment_source: PaymentSourceSchema,
    subscription_type: BillingSubscriptionTypeSchema,
    payment_method: BillingPaymentMethodSchema,
    quota_reset_at_last: Type.String({
      format: 'date-time',
      description:
        'The last time the quota was reset. Defaults to the date-time the account is created.\n',
    }),
    name: Type.String({
      description:
        'The full name of the individual or entity that owns the billing account. This name appears on invoices.',
    }),
    email: Type.String({
      description: 'Billing email, to receive emails related to invoices and subscriptions.\n',
    }),
    address_city: Type.String({ description: 'Billing address city.\n' }),
    address_country: Type.String({
      description: 'Billing address country code defined by ISO 3166-1 alpha-2.\n',
    }),
    address_country_name: Type.Optional(
      Type.String({ description: 'Billing address country name.\n' }),
    ),
    address_line1: Type.String({ description: 'Billing address line 1.\n' }),
    address_line2: Type.String({ description: 'Billing address line 2.\n' }),
    address_postal_code: Type.String({ description: 'Billing address postal code.\n' }),
    address_state: Type.String({ description: 'Billing address state or region.\n' }),
    orb_portal_url: Type.Optional(Type.String({ description: 'Orb user portal url\n' })),
    tax_id: Type.Optional(
      Type.String({
        description:
          'The tax identification number for the billing account, displayed on invoices.\n',
      }),
    ),
    tax_id_type: Type.Optional(
      Type.String({
        description: 'The type of the tax identification number based on the country.\n',
      }),
    ),
  },
  { ref: 'BillingAccount' },
)

export type BillingAccount = Static<typeof BillingAccountSchema>

export const DatabaseSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The database ID\n' }),
    branch_id: Type.String({
      pattern: '^[a-z0-9-]{1,60}$',
      description: 'The ID of the branch to which the database belongs\n',
    }),
    name: Type.String({ description: 'The database name\n' }),
    owner_name: Type.String({ description: 'The name of role that owns the database\n' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'A timestamp indicating when the database was created\n',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'A timestamp indicating when the database was last updated\n',
    }),
  },
  {
    ref: 'Database',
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
  },
)

export type Database = Static<typeof DatabaseSchema>

export const DatabaseCreateRequestSchema = Type.Object(
  {
    database: Type.Object({
      name: Type.String({ description: 'The name of the datbase\n' }),
      owner_name: Type.String({ description: 'The name of the role that owns the database\n' }),
    }),
  },
  { ref: 'DatabaseCreateRequest' },
)

export type DatabaseCreateRequest = Static<typeof DatabaseCreateRequestSchema>

export const DatabaseUpdateRequestSchema = Type.Object(
  {
    database: Type.Object({
      name: Type.Optional(Type.String({ description: 'The name of the database\n' })),
      owner_name: Type.Optional(
        Type.String({ description: 'The name of the role that owns the database\n' }),
      ),
    }),
  },
  { ref: 'DatabaseUpdateRequest' },
)

export type DatabaseUpdateRequest = Static<typeof DatabaseUpdateRequestSchema>

export const DatabaseResponseSchema = Type.Object(
  { database: DatabaseSchema },
  { ref: 'DatabaseResponse' },
)

export type DatabaseResponse = Static<typeof DatabaseResponseSchema>

export const DatabasesResponseSchema = Type.Object(
  { databases: Type.Array(DatabaseSchema) },
  { ref: 'DatabasesResponse' },
)

export type DatabasesResponse = Static<typeof DatabasesResponseSchema>

export const MemberRoleSchema = Type.Union([Type.Literal('admin'), Type.Literal('member')], {
  ref: 'MemberRole',
  description: 'The role of the organization member',
})

export type MemberRole = Static<typeof MemberRoleSchema>

export const InvitationSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    email: Type.String({ format: 'email', description: 'Email of the invited user' }),
    org_id: Type.String({
      pattern: '^[a-z0-9-]{1,60}$',
      description: 'Organization id as it is stored in Neon',
    }),
    invited_by: Type.String({
      format: 'uuid',
      description: 'UUID for the user_id who extended the invitation',
    }),
    invited_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the invitation was created',
    }),
    role: MemberRoleSchema,
  },
  { ref: 'Invitation' },
)

export type Invitation = Static<typeof InvitationSchema>

export const MemberSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    user_id: Type.String({ format: 'uuid' }),
    org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    role: MemberRoleSchema,
    joined_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Member' },
)

export type Member = Static<typeof MemberSchema>

export const MemberUserInfoSchema = Type.Object({ email: Type.String() }, { ref: 'MemberUserInfo' })

export type MemberUserInfo = Static<typeof MemberUserInfoSchema>

export const MemberWithUserSchema = Type.Object(
  { member: MemberSchema, user: MemberUserInfoSchema },
  { ref: 'MemberWithUser' },
)

export type MemberWithUser = Static<typeof MemberWithUserSchema>

export const OrganizationSchema = Type.Object(
  {
    id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    name: Type.String(),
    handle: Type.String(),
    plan: Type.String(),
    created_at: Type.String({
      format: 'date-time',
      description: 'A timestamp indicting when the organization was created\n',
    }),
    managed_by: Type.String({
      description:
        "Organizations created via the Console or the API are managed by `console`.\nOrganizations created by other methods can't be deleted via the Console or the API.\n",
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'A timestamp indicating when the organization was updated\n',
    }),
  },
  { ref: 'Organization' },
)

export type Organization = Static<typeof OrganizationSchema>

export const OrganizationsResponseSchema = Type.Object(
  { organizations: Type.Array(OrganizationSchema) },
  { ref: 'OrganizationsResponse' },
)

export type OrganizationsResponse = Static<typeof OrganizationsResponseSchema>

export const OrganizationsUpdateRequestSchema = Type.Object(
  { name: Type.String({ maxLength: 64 }) },
  { ref: 'OrganizationsUpdateRequest' },
)

export type OrganizationsUpdateRequest = Static<typeof OrganizationsUpdateRequestSchema>

export const OrganizationInvitationsResponseSchema = Type.Object(
  { invitations: Type.Array(InvitationSchema) },
  { ref: 'OrganizationInvitationsResponse' },
)

export type OrganizationInvitationsResponse = Static<typeof OrganizationInvitationsResponseSchema>

export const OrganizationInviteCreateRequestSchema = Type.Object(
  { email: Type.String({ format: 'email', minLength: 1, maxLength: 500 }), role: MemberRoleSchema },
  { ref: 'OrganizationInviteCreateRequest' },
)

export type OrganizationInviteCreateRequest = Static<typeof OrganizationInviteCreateRequestSchema>

export const OrganizationInvitesCreateRequestSchema = Type.Object(
  { invitations: Type.Array(OrganizationInviteCreateRequestSchema) },
  { ref: 'OrganizationInvitesCreateRequest' },
)

export type OrganizationInvitesCreateRequest = Static<typeof OrganizationInvitesCreateRequestSchema>

export const OrganizationInviteUpdateRequestSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ format: 'email' })),
    role: Type.Optional(MemberRoleSchema),
    resend: Type.Optional(Type.Boolean()),
  },
  { ref: 'OrganizationInviteUpdateRequest' },
)

export type OrganizationInviteUpdateRequest = Static<typeof OrganizationInviteUpdateRequestSchema>

export const OrganizationGuestSchema = Type.Object(
  {
    permission_id: Type.String(),
    user_email: Type.String(),
    project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    project_name: Type.String(),
  },
  {
    ref: 'OrganizationGuest',
    description:
      'Details of an organization guest, who is not directly a member of\nan organization but has been shared one of the projects it owns\n',
  },
)

export type OrganizationGuest = Static<typeof OrganizationGuestSchema>

export const OrganizationGuestsResponseSchema = Type.Array(OrganizationGuestSchema, {
  ref: 'OrganizationGuestsResponse',
  description: 'A list of details for guests of an organization\n',
})

export type OrganizationGuestsResponse = Static<typeof OrganizationGuestsResponseSchema>

export const OrganizationMemberUpdateRequestSchema = Type.Object(
  { role: MemberRoleSchema },
  { ref: 'OrganizationMemberUpdateRequest' },
)

export type OrganizationMemberUpdateRequest = Static<typeof OrganizationMemberUpdateRequestSchema>

export const OrganizationMembersResponseSchema = Type.Object(
  { members: Type.Array(MemberWithUserSchema) },
  { ref: 'OrganizationMembersResponse' },
)

export type OrganizationMembersResponse = Static<typeof OrganizationMembersResponseSchema>

export const InvitationCreateRequestSchema = Type.Object(
  { email: Type.String({ description: 'Email to invite' }), role: MemberRoleSchema },
  { ref: 'InvitationCreateRequest' },
)

export type InvitationCreateRequest = Static<typeof InvitationCreateRequestSchema>

export const OrganizationCreateRequestSchema = Type.Object(
  {
    organization: Type.Object({
      name: Type.Optional(Type.String({ maxLength: 64, description: 'The organization name' })),
      invitations: Type.Optional(
        Type.Array(InvitationCreateRequestSchema, {
          description: 'Emails with roles to invite to the organization',
        }),
      ),
    }),
    subscription_type: BillingSubscriptionTypeSchema,
  },
  { ref: 'OrganizationCreateRequest' },
)

export type OrganizationCreateRequest = Static<typeof OrganizationCreateRequestSchema>

export const OrganizationLimitsSchema = Type.Object(
  { limits: LimitsSchema, features: FeaturesSchema },
  { ref: 'OrganizationLimits' },
)

export type OrganizationLimits = Static<typeof OrganizationLimitsSchema>

export const RegionResponseSchema = Type.Object(
  {
    region_id: Type.String({ description: 'The region ID as used in other API endpoints' }),
    name: Type.String({ description: 'A short description of the region.' }),
    default: Type.Boolean({
      description: 'Whether this region is used by default in new projects.',
    }),
    geo_lat: Type.String({
      description: 'The geographical latitude (approximate) for the region. Empty if unknown.',
    }),
    geo_long: Type.String({
      description: 'The geographical longitude (approximate) for the region. Empty if unknown.',
    }),
  },
  { ref: 'RegionResponse' },
)

export type RegionResponse = Static<typeof RegionResponseSchema>

export const ActiveRegionsResponseSchema = Type.Object(
  { regions: Type.Array(RegionResponseSchema, { description: 'The list of active regions' }) },
  { ref: 'ActiveRegionsResponse' },
)

export type ActiveRegionsResponse = Static<typeof ActiveRegionsResponseSchema>

export const IdentityProviderIdSchema = Type.Union(
  [
    Type.Literal('github'),
    Type.Literal('google'),
    Type.Literal('hasura'),
    Type.Literal('microsoft'),
    Type.Literal('microsoftv2'),
    Type.Literal('vercelmp'),
    Type.Literal('keycloak'),
    Type.Literal('test'),
  ],
  { ref: 'IdentityProviderId', description: 'Identity provider id from keycloak' },
)

export type IdentityProviderId = Static<typeof IdentityProviderIdSchema>

export const CurrentUserAuthAccountSchema = Type.Object(
  {
    email: Type.String(),
    image: Type.String(),
    login: Type.String({ description: 'DEPRECATED. Use `email` field.\n', deprecated: true }),
    name: Type.String(),
    provider: IdentityProviderIdSchema,
  },
  { ref: 'CurrentUserAuthAccount' },
)

export type CurrentUserAuthAccount = Static<typeof CurrentUserAuthAccountSchema>

export const LinkedAuthAccountSchema = Type.Object(
  {
    provider: IdentityProviderIdSchema,
    provider_display_name: Type.String(),
    username: Type.String(),
  },
  { ref: 'LinkedAuthAccount' },
)

export type LinkedAuthAccount = Static<typeof LinkedAuthAccountSchema>

export const UpdateUserInfoRequestSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    id: Type.String({ format: 'uuid' }),
    image: Type.Optional(
      Type.String({ description: 'DEPRECATED. This field is ignored.\n', deprecated: true }),
    ),
    first_name: Type.Optional(Type.String()),
    last_name: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
    new_password: Type.Optional(Type.String()),
  },
  { ref: 'UpdateUserInfoRequest' },
)

export type UpdateUserInfoRequest = Static<typeof UpdateUserInfoRequestSchema>

export const CurrentUserInfoResponseSchema = Type.Object(
  {
    active_seconds_limit: Type.Integer({
      description:
        'Control plane observes active endpoints of a user this amount of wall-clock time.\n',
    }),
    billing_account: BillingAccountSchema,
    auth_accounts: Type.Array(CurrentUserAuthAccountSchema),
    email: Type.String(),
    id: Type.String(),
    image: Type.String(),
    login: Type.String({ description: 'DEPRECATED. Use `email` field.\n', deprecated: true }),
    name: Type.String(),
    last_name: Type.String(),
    projects_limit: Type.Integer(),
    branches_limit: Type.Integer(),
    max_autoscaling_limit: ComputeUnitSchema,
    compute_seconds_limit: Type.Optional(Type.Integer()),
    plan: Type.String(),
  },
  { ref: 'CurrentUserInfoResponse' },
)

export type CurrentUserInfoResponse = Static<typeof CurrentUserInfoResponseSchema>

export const ConvertUserToOrgRequestSchema = Type.Object(
  { name: Type.String({ maxLength: 64 }) },
  { ref: 'ConvertUserToOrgRequest' },
)

export type ConvertUserToOrgRequest = Static<typeof ConvertUserToOrgRequestSchema>

export const CurrentUserInfoAuthResponseSchema = Type.Object(
  {
    password_stored: Type.Boolean(),
    auth_accounts: Type.Array(CurrentUserAuthAccountSchema),
    linked_accounts: Type.Array(LinkedAuthAccountSchema),
    provider: Type.String(),
  },
  { ref: 'CurrentUserInfoAuthResponse' },
)

export type CurrentUserInfoAuthResponse = Static<typeof CurrentUserInfoAuthResponseSchema>

export const TransferProjectsToOrganizationRequestSchema = Type.Object(
  {
    org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    project_ids: Type.Array(Type.String({ pattern: '^[a-z0-9-]{1,60}$' }), {
      minItems: 1,
      maxItems: 400,
      description: 'The list of projects ids to transfer. Maximum of 400 project ids',
    }),
  },
  { ref: 'TransferProjectsToOrganizationRequest' },
)

export type TransferProjectsToOrganizationRequest = Static<
  typeof TransferProjectsToOrganizationRequestSchema
>

export const VerifyUserPasswordRequestSchema = Type.Object(
  { password: Type.String() },
  { ref: 'VerifyUserPasswordRequest' },
)

export type VerifyUserPasswordRequest = Static<typeof VerifyUserPasswordRequestSchema>

export const HealthCheckSchema = Type.Object(
  { status: Type.String({ description: 'Service status' }) },
  { ref: 'HealthCheck', examples: [{ status: 'ok' }] },
)

export type HealthCheck = Static<typeof HealthCheckSchema>

export const LimitsUnsatisfiedResponseSchema = Type.Object(
  {
    limits: Type.Array(
      Type.Object({ name: Type.String(), expected: Type.String(), actual: Type.String() }),
    ),
  },
  {
    ref: 'LimitsUnsatisfiedResponse',
    examples: [
      {
        limits: [
          { name: 'projects_count', actual: '2', expected: '1' },
          { name: 'subscription_type', actual: 'launch', expected: 'scale' },
        ],
      },
    ],
  },
)

export type LimitsUnsatisfiedResponse = Static<typeof LimitsUnsatisfiedResponseSchema>

export const ProjectsWithIntegrationResponseSchema = Type.Object(
  {
    projects: Type.Array(
      Type.Object({
        id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        integration: Type.String(),
      }),
    ),
  },
  {
    ref: 'ProjectsWithIntegrationResponse',
    examples: [
      {
        projects: [
          { id: 'round-frog-53611540', integration: 'github' },
          { id: 'long-leaf-72329067', integration: 'vercel' },
          { id: 'shrill-bush-06966719', integration: 'outerbase' },
        ],
      },
    ],
  },
)

export type ProjectsWithIntegrationResponse = Static<typeof ProjectsWithIntegrationResponseSchema>

export const UserDeletionConditionNameSchema = Type.Union(
  [
    Type.Literal('project_count'),
    Type.Literal('org_admin_membership_count'),
    Type.Literal('subscription_type'),
  ],
  { ref: 'UserDeletionConditionName' },
)

export type UserDeletionConditionName = Static<typeof UserDeletionConditionNameSchema>

export const OrgDeletionConditionNameSchema = Type.Literal('project_count', {
  ref: 'OrgDeletionConditionName',
})

export type OrgDeletionConditionName = Static<typeof OrgDeletionConditionNameSchema>

export const IdentitySupportedAuthProviderSchema = Type.Union(
  [Type.Literal('mock'), Type.Literal('stack')],
  { ref: 'IdentitySupportedAuthProvider' },
)

export type IdentitySupportedAuthProvider = Static<typeof IdentitySupportedAuthProviderSchema>

export const IdentityIntegrationSchema = Type.Object(
  {
    auth_provider: Type.String(),
    auth_provider_project_id: Type.String(),
    branch_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    db_name: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'IdentityIntegration' },
)

export type IdentityIntegration = Static<typeof IdentityIntegrationSchema>

export const ListProjectIdentityIntegrationsResponseSchema = Type.Object(
  { data: Type.Array(IdentityIntegrationSchema) },
  { ref: 'ListProjectIdentityIntegrationsResponse' },
)

export type ListProjectIdentityIntegrationsResponse = Static<
  typeof ListProjectIdentityIntegrationsResponseSchema
>

export const ErrorCodeSchema = Type.String({ ref: 'ErrorCode' })

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const GeneralErrorSchema = Type.Object(
  {
    request_id: Type.Optional(Type.String()),
    code: ErrorCodeSchema,
    message: Type.String({ description: 'Error message' }),
  },
  { ref: 'GeneralError', description: 'General Error' },
)

export type GeneralError = Static<typeof GeneralErrorSchema>

export const BranchOperationsSchema = Type.Intersect(
  [BranchResponseSchema, OperationsResponseSchema],
  { ref: 'BranchOperations' },
)

export type BranchOperations = Static<typeof BranchOperationsSchema>

export const EndpointOperationsSchema = Type.Intersect(
  [EndpointResponseSchema, OperationsResponseSchema],
  { ref: 'EndpointOperations' },
)

export type EndpointOperations = Static<typeof EndpointOperationsSchema>

export const DatabaseOperationsSchema = Type.Intersect(
  [DatabaseResponseSchema, OperationsResponseSchema],
  { ref: 'DatabaseOperations' },
)

export type DatabaseOperations = Static<typeof DatabaseOperationsSchema>

export const RoleOperationsSchema = Type.Intersect([RoleResponseSchema, OperationsResponseSchema], {
  ref: 'RoleOperations',
})

export type RoleOperations = Static<typeof RoleOperationsSchema>

export const JWKSCreationOperationSchema = Type.Intersect(
  [JWKSResponseSchema, OperationsResponseSchema],
  { ref: 'JWKSCreationOperation' },
)

export type JWKSCreationOperation = Static<typeof JWKSCreationOperationSchema>

export const SupportTicketSeveritySchema = Type.Union(
  [Type.Literal('low'), Type.Literal('normal'), Type.Literal('high'), Type.Literal('critical')],
  { ref: 'SupportTicketSeverity' },
)

export type SupportTicketSeverity = Static<typeof SupportTicketSeveritySchema>

export const AnnotationObjectDataSchema = Type.Object(
  { type: Type.String(), id: Type.String() },
  { ref: 'AnnotationObjectData' },
)

export type AnnotationObjectData = Static<typeof AnnotationObjectDataSchema>

export const AnnotationValueDataSchema = Type.Record(
  Type.String(),
  Type.String({ examples: [{ 'github-commit-ref': 'github-branch-name' }] }),
  { ref: 'AnnotationValueData', maxProperties: 50, description: 'Annotation properties.' },
)

export type AnnotationValueData = Static<typeof AnnotationValueDataSchema>

export const AnnotationDataSchema = Type.Object(
  {
    object: AnnotationObjectDataSchema,
    value: AnnotationValueDataSchema,
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'AnnotationData' },
)

export type AnnotationData = Static<typeof AnnotationDataSchema>

export const AnnotationCreateValueRequestSchema = Type.Object(
  { annotation_value: Type.Optional(AnnotationValueDataSchema) },
  { ref: 'AnnotationCreateValueRequest' },
)

export type AnnotationCreateValueRequest = Static<typeof AnnotationCreateValueRequestSchema>

export const AnnotationResponseSchema = Type.Object(
  { annotation: AnnotationDataSchema },
  { ref: 'AnnotationResponse' },
)

export type AnnotationResponse = Static<typeof AnnotationResponseSchema>

export const AnnotationsMapResponseSchema = Type.Object(
  { annotations: Type.Record(Type.String(), AnnotationDataSchema) },
  { ref: 'AnnotationsMapResponse' },
)

export type AnnotationsMapResponse = Static<typeof AnnotationsMapResponseSchema>

export const ProjectsApplicationsMapResponseSchema = Type.Object(
  {
    applications: Type.Record(
      Type.String(),
      Type.Array(
        Type.Union([Type.Literal('vercel'), Type.Literal('github'), Type.Literal('datadog')]),
      ),
    ),
  },
  {
    ref: 'ProjectsApplicationsMapResponse',
    description:
      'A map where key is a project ID and a value is a list of installed applications.\n',
    examples: [{ 'winter-boat-259881': ['vercel', 'github', 'datadog'] }],
  },
)

export type ProjectsApplicationsMapResponse = Static<typeof ProjectsApplicationsMapResponseSchema>

export const ProjectsIntegrationsMapResponseSchema = Type.Object(
  {
    integrations: Type.Record(
      Type.String(),
      Type.Array(
        Type.Union([Type.Literal('vercel'), Type.Literal('github'), Type.Literal('datadog')]),
      ),
    ),
  },
  {
    ref: 'ProjectsIntegrationsMapResponse',
    description:
      'A map where key is a project ID and a value is a list of installed integrations.\n',
    examples: [{ 'winter-boat-259881': ['vercel', 'github', 'datadog'] }],
  },
)

export type ProjectsIntegrationsMapResponse = Static<typeof ProjectsIntegrationsMapResponseSchema>

export const CursorPaginationSchema = Type.Object(
  {
    next: Type.Optional(Type.String()),
    previous: Type.Optional(Type.String()),
    sort_by: Type.Optional(Type.String()),
    sort_order: Type.Optional(Type.String()),
  },
  {
    ref: 'CursorPagination',
    description:
      'To paginate the response, issue an initial request with `limit` value. Then, add the value returned in the response `.pagination.next` attribute into the request under the `cursor` query parameter to the subsequent request to retrieve next page in pagination. Using `.pagination.previous` as cursor will return the previous page. The contents on cursor `next` and `previous` are opaque, clients are not expected to make any assumptions on the format of the data inside the cursor.',
  },
)

export type CursorPagination = Static<typeof CursorPaginationSchema>

export const CursorPaginationResponseSchema = Type.Object(
  { pagination: Type.Optional(CursorPaginationSchema) },
  { ref: 'CursorPaginationResponse' },
)

export type CursorPaginationResponse = Static<typeof CursorPaginationResponseSchema>

export const CursorParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LimitParamParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 1,
          () => 'must be >= 1',
        ),
        (value) => Number(value) <= 10000,
        () => 'must be <= 10000',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const SortOrderParamParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' })),
  ),
)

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
      schema: resolver(
        toStandardSchemaV1(Type.Intersect([OperationsResponseSchema, PaginationResponseSchema])),
      ),
    },
  },
}
export const CreatedProjectResponse = {
  description:
    'Created a project.\nThe project includes a connection URI with a database, password, and role.\nAt least one non-protected role is created with a password.\nWait until the operations are finished before attempting to connect to a project database.\n',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ProjectResponseSchema,
            ConnectionURIsResponseSchema,
            RolesResponseSchema,
            DatabasesResponseSchema,
            OperationsResponseSchema,
            BranchResponseSchema,
            EndpointsResponseSchema,
          ]),
        ),
      ),
    },
  },
}
export const CreatedBranchResponse = {
  description: 'Created a branch. An endpoint is only created if it was specified in the request.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            BranchResponseSchema,
            EndpointsResponseSchema,
            OperationsResponseSchema,
            RolesResponseSchema,
            DatabasesResponseSchema,
            ConnectionURIsOptionalResponseSchema,
          ]),
        ),
      ),
    },
  },
}
export const GeneralErrorResponse = {
  description: 'General Error',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GeneralErrorSchema)) } },
}
export const HealthCheckResponse = {
  description: 'Service is running',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(HealthCheckSchema)) } },
}
