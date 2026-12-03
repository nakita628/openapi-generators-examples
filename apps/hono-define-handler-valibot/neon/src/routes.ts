import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const FeaturesSchema = v.record(v.string(), v.boolean())

export type Features = v.InferOutput<typeof FeaturesSchema>

export const FeatureFlagsSchema = v.record(v.string(), v.union([v.boolean(), v.string()]))

export type FeatureFlags = v.InferOutput<typeof FeatureFlagsSchema>

export const ComputeUnitSchema = v.pipe(v.number(), v.minValue(0.25))

export type ComputeUnit = v.InferOutput<typeof ComputeUnitSchema>

export const ProvisionerSchema = v.pipe(
  v.string(),
  v.description(
    'The Neon compute provisioner.\nSpecify the `k8s-neonvm` provisioner to create a compute endpoint that supports Autoscaling.\n\nProvisioner can be one of the following values:\n* k8s-pod\n* k8s-neonvm\n\nClients must expect, that any string value that is not documented in the description above should be treated as a error. UNKNOWN value if safe to treat as an error too.\n',
  ),
)

export type Provisioner = v.InferOutput<typeof ProvisionerSchema>

export const PaginationSchema = v.pipe(
  v.pipe(
    v.looseObject({ cursor: v.pipe(v.string(), v.minCodePoints(1)) }),
    v.check((input) => ['limit'].every((key) => key in input)),
  ),
  v.description(
    'Cursor based pagination is used. The user must pass the cursor as is to the backend.\nFor more information about cursor based pagination, see\nhttps://learn.microsoft.com/en-us/ef/core/querying/pagination#keyset-pagination\n',
  ),
  v.metadata({ examples: [{ cursor: '2022-12-07T00:45:05.262011Z' }] }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const PaginationResponseSchema = v.partial(v.object({ pagination: PaginationSchema }))

export type PaginationResponse = v.InferOutput<typeof PaginationResponseSchema>

export const EmptyResponseSchema = v.pipe(v.partial(v.object({})), v.description('Empty response.'))

export type EmptyResponse = v.InferOutput<typeof EmptyResponseSchema>

export const AddProjectJWKSRequestSchema = v.pipe(
  v.object({
    jwks_url: v.pipe(v.string(), v.description('The URL that lists the JWKS')),
    provider_name: v.pipe(
      v.string(),
      v.description('The name of the authentication provider (e.g., Clerk, Stytch, Auth0)'),
    ),
    branch_id: v.optional(
      v.pipe(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)), v.description('Branch ID')),
    ),
    jwt_audience: v.optional(
      v.pipe(v.string(), v.description('The name of the required JWT Audience to be used')),
    ),
    role_names: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(10)),
      v.description('The roles the JWKS should be mapped to'),
    ),
  }),
  v.description('Add a new JWKS to a specific endpoint of a project'),
)

export type AddProjectJWKSRequest = v.InferOutput<typeof AddProjectJWKSRequestSchema>

export const JWKSSchema = v.object({
  id: v.pipe(v.string(), v.description('JWKS ID')),
  project_id: v.pipe(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)), v.description('Project ID')),
  branch_id: v.optional(
    v.pipe(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)), v.description('Branch ID')),
  ),
  jwks_url: v.pipe(v.string(), v.description('The URL that lists the JWKS')),
  provider_name: v.pipe(
    v.string(),
    v.description('The name of the authentication provider (e.g., Clerk, Stytch, Auth0)'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time when the JWKS was created'),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time when the JWKS was last modified'),
  ),
  jwt_audience: v.optional(
    v.pipe(v.string(), v.description('The name of the required JWT Audience to be used')),
  ),
})

export type JWKS = v.InferOutput<typeof JWKSSchema>

export const ProjectJWKSResponseSchema = v.pipe(
  v.object({ jwks: v.array(JWKSSchema) }),
  v.description('The list of configured JWKS definitions for a project'),
)

export type ProjectJWKSResponse = v.InferOutput<typeof ProjectJWKSResponseSchema>

export const ApiKeyCreateRequestSchema = v.object({
  key_name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(64)),
    v.description(
      'A user-specified API key name. This value is required when creating an API key.',
    ),
  ),
})

export type ApiKeyCreateRequest = v.InferOutput<typeof ApiKeyCreateRequestSchema>

export const OrgApiKeyCreateRequestSchema = v.intersect([
  ApiKeyCreateRequestSchema,
  v.partial(
    v.object({
      project_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        v.description('If set, the API key can access only this project'),
      ),
    }),
  ),
])

export type OrgApiKeyCreateRequest = v.InferOutput<typeof OrgApiKeyCreateRequestSchema>

export const ApiKeyCreateResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The API key ID'),
  ),
  key: v.pipe(
    v.string(),
    v.description('The generated 64-bit token required to access the Neon API'),
  ),
  name: v.pipe(v.string(), v.description('The user-specified API key name')),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('A timestamp indicating when the API key was created'),
  ),
  created_by: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('ID of the user who created this API key'),
  ),
})

export type ApiKeyCreateResponse = v.InferOutput<typeof ApiKeyCreateResponseSchema>

export const OrgApiKeyCreateResponseSchema = v.intersect([
  ApiKeyCreateResponseSchema,
  v.partial(
    v.object({
      project_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        v.description('If set, the API key can access only this project'),
      ),
    }),
  ),
])

export type OrgApiKeyCreateResponse = v.InferOutput<typeof OrgApiKeyCreateResponseSchema>

export const ApiKeyRevokeResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The API key ID'),
  ),
  name: v.pipe(v.string(), v.description('The user-specified API key name')),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('A timestamp indicating when the API key was created'),
  ),
  created_by: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('ID of the user who created this API key'),
  ),
  last_used_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('A timestamp indicating when the API was last used'),
    ),
  ),
  last_used_from_addr: v.pipe(
    v.string(),
    v.description('The IP address from which the API key was last used'),
  ),
  revoked: v.pipe(
    v.boolean(),
    v.description('A `true` or `false` value indicating whether the API key is revoked'),
  ),
})

export type ApiKeyRevokeResponse = v.InferOutput<typeof ApiKeyRevokeResponseSchema>

export const OrgApiKeyRevokeResponseSchema = v.intersect([
  ApiKeyRevokeResponseSchema,
  v.partial(
    v.object({
      project_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        v.description('If set, the API key can access only this project'),
      ),
    }),
  ),
])

export type OrgApiKeyRevokeResponse = v.InferOutput<typeof OrgApiKeyRevokeResponseSchema>

export const ApiKeyCreatorDataSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the user who created this API key'),
    ),
    name: v.pipe(v.string(), v.description('The name of the user.')),
    image: v.pipe(v.string(), v.description("The URL to the user's avatar image.")),
  }),
  v.description('The user data of the user that created this API key.'),
)

export type ApiKeyCreatorData = v.InferOutput<typeof ApiKeyCreatorDataSchema>

export const ApiKeysListResponseItemSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The API key ID'),
  ),
  name: v.pipe(v.string(), v.description('The user-specified API key name')),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('A timestamp indicating when the API key was created'),
  ),
  created_by: ApiKeyCreatorDataSchema,
  last_used_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('A timestamp indicating when the API was last used'),
    ),
  ),
  last_used_from_addr: v.pipe(
    v.string(),
    v.description('The IP address from which the API key was last used'),
  ),
})

export type ApiKeysListResponseItem = v.InferOutput<typeof ApiKeysListResponseItemSchema>

export const OrgApiKeysListResponseItemSchema = v.intersect([
  ApiKeysListResponseItemSchema,
  v.partial(
    v.object({
      project_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        v.description('If set, the API key can access only this project'),
      ),
    }),
  ),
])

export type OrgApiKeysListResponseItem = v.InferOutput<typeof OrgApiKeysListResponseItemSchema>

export const OperationActionSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The action performed by the operation'),
)

export type OperationAction = v.InferOutput<typeof OperationActionSchema>

export const OperationStatusSchema = v.pipe(
  v.picklist([
    'scheduling',
    'running',
    'finished',
    'failed',
    'error',
    'cancelling',
    'cancelled',
    'skipped',
  ]),
  v.description('The status of the operation'),
)

export type OperationStatus = v.InferOutput<typeof OperationStatusSchema>

export const OperationSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The operation ID'),
    ),
    project_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      v.description('The Neon project ID'),
    ),
    branch_id: v.optional(
      v.pipe(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)), v.description('The branch ID')),
    ),
    endpoint_id: v.optional(
      v.pipe(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)), v.description('The endpoint ID')),
    ),
    action: OperationActionSchema,
    status: OperationStatusSchema,
    error: v.optional(v.pipe(v.string(), v.description('The error that occured'))),
    failures_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of times the operation failed'),
    ),
    retry_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('A timestamp indicating when the operation was last retried'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('A timestamp indicating when the operation was created'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('A timestamp indicating when the operation status was last updated'),
    ),
    total_duration_ms: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total duration of the operation in milliseconds'),
    ),
  }),
  v.metadata({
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
  }),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const OperationResponseSchema = v.object({ operation: OperationSchema })

export type OperationResponse = v.InferOutput<typeof OperationResponseSchema>

export const OperationsResponseSchema = v.object({ operations: v.array(OperationSchema) })

export type OperationsResponse = v.InferOutput<typeof OperationsResponseSchema>

export const PgSettingsDataSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.description('A raw representation of Postgres settings'),
)

export type PgSettingsData = v.InferOutput<typeof PgSettingsDataSchema>

export const PgbouncerSettingsDataSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.description('A raw representation of PgBouncer settings'),
)

export type PgbouncerSettingsData = v.InferOutput<typeof PgbouncerSettingsDataSchema>

export const SuspendTimeoutSecondsSchema = v.pipe(
  v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
    v.minValue(-1n),
    v.maxValue(604800n),
  ),
  v.description(
    'Duration of inactivity in seconds after which the compute endpoint is\nautomatically suspended. The value `0` means use the default value.\nThe value `-1` means never suspend. The default value is `300` seconds (5 minutes).\nThe minimum value is `60` seconds (1 minute).\nThe maximum value is `604800` seconds (1 week). For more information, see\n[Scale to zero configuration](https://neon.tech/docs/manage/endpoints#scale-to-zero-configuration).\n',
  ),
)

export type SuspendTimeoutSeconds = v.InferOutput<typeof SuspendTimeoutSecondsSchema>

export const DefaultEndpointSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        pg_settings: PgSettingsDataSchema,
        pgbouncer_settings: PgbouncerSettingsDataSchema,
        autoscaling_limit_min_cu: v.pipe(
          ComputeUnitSchema,
          v.description(
            'The minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
          ),
        ),
        autoscaling_limit_max_cu: v.pipe(
          ComputeUnitSchema,
          v.description(
            'The maximum number of Compute Units. See [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
          ),
        ),
        suspend_timeout_seconds: SuspendTimeoutSecondsSchema,
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          [
            'pg_settings',
            'pgbouncer_settings',
            'autoscaling_limit_min_cu',
            'autoscaling_limit_max_cu',
            'suspend_timeout_seconds',
          ].includes(key) || v.safeParse(v.string(), value).success,
      ),
    ),
  ),
  v.description('A collection of settings for a Neon endpoint'),
)

export type DefaultEndpointSettings = v.InferOutput<typeof DefaultEndpointSettingsSchema>

export const ProjectQuotaSchema = v.pipe(
  v.partial(
    v.object({
      active_time_seconds: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description(
          "The total amount of wall-clock time allowed to be spent by the project's compute endpoints.\n",
        ),
      ),
      compute_time_seconds: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description(
          "The total amount of CPU seconds allowed to be spent by the project's compute endpoints.\n",
        ),
      ),
      written_data_bytes: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description("Total amount of data written to all of a project's branches.\n"),
      ),
      data_transfer_bytes: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description(
          "Total amount of data transferred from all of a project's branches using the proxy.\n",
        ),
      ),
      logical_size_bytes: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description("Limit on the logical size of every project's branch.\n"),
      ),
    }),
  ),
  v.description(
    "Per-project consumption quota. If the quota is exceeded, all active computes\nare automatically suspended and it will not be possible to start them with\nan API method call or incoming proxy connections. The only exception is\n`logical_size_bytes`, which is applied on per-branch basis, i.e., only the\ncompute on the branch that exceeds the `logical_size` quota will be suspended.\n\nQuotas are enforced based on per-project consumption metrics with the same names,\nwhich are reset at the end of each billing period (the first day of the month).\nLogical size is also an exception in this case, as it represents the total size\nof data stored in a branch, so it is not reset.\n\nA zero or empty quota value means 'unlimited'.\n",
  ),
)

export type ProjectQuota = v.InferOutput<typeof ProjectQuotaSchema>

export const AllowedIpsSchema = v.pipe(
  v.partial(
    v.object({
      ips: v.pipe(
        v.array(v.string()),
        v.description('A list of IP addresses that are allowed to connect to the endpoint.'),
      ),
      protected_branches_only: v.pipe(
        v.boolean(),
        v.description('If true, the list will be applied only to protected branches.'),
      ),
    }),
  ),
  v.description(
    'A list of IP addresses that are allowed to connect to the compute endpoint.\nIf the list is empty or not set, all IP addresses are allowed.\nIf protected_branches_only is true, the list will be applied only to protected branches.\n',
  ),
)

export type AllowedIps = v.InferOutput<typeof AllowedIpsSchema>

export const MaintenanceWindowSchema = v.pipe(
  v.object({
    weekdays: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description(
        'A list of weekdays when the maintenance window is active.\nEncoded as ints, where 1 - Monday, and 7 - Sunday.\n',
      ),
    ),
    start_time: v.pipe(
      v.string(),
      v.description('Start time of the maintenance window, in the format of "HH:MM". Uses UTC.\n'),
    ),
    end_time: v.pipe(
      v.string(),
      v.description('End time of the maintenance window, in the format of "HH:MM". Uses UTC.\n'),
    ),
  }),
  v.description(
    "A maintenance window is a time period during which Neon may perform maintenance on the project's infrastructure.\nDuring this time, the project's compute endpoints may be unavailable and existing connections can be\ninterrupted.\n",
  ),
)

export type MaintenanceWindow = v.InferOutput<typeof MaintenanceWindowSchema>

export const ProjectSettingsDataSchema = v.partial(
  v.object({
    quota: ProjectQuotaSchema,
    allowed_ips: AllowedIpsSchema,
    enable_logical_replication: v.pipe(
      v.boolean(),
      v.description(
        'Sets wal_level=logical for all compute endpoints in this project.\nAll active endpoints will be suspended.\nOnce enabled, logical replication cannot be disabled.\n',
      ),
    ),
    maintenance_window: MaintenanceWindowSchema,
    block_public_connections: v.pipe(
      v.boolean(),
      v.description(
        'When set, connections from the public internet\nare disallowed. This supersedes the AllowedIPs list.\nThis parameter is under active development and its semantics may change in the future.\n',
      ),
    ),
    block_vpc_connections: v.pipe(
      v.boolean(),
      v.description(
        'When set, connections using VPC endpoints are disallowed.\nThis parameter is under active development and its semantics may change in the future.\n',
      ),
    ),
  }),
)

export type ProjectSettingsData = v.InferOutput<typeof ProjectSettingsDataSchema>

export const PgVersionSchema = v.pipe(
  v.optional(v.pipe(v.number(), v.integer(), v.minValue(14), v.maxValue(17)), 17),
  v.description(
    'The major Postgres version number. Currently supported versions are `14`, `15`, `16`, and `17`.',
  ),
)

export type PgVersion = v.InferOutput<typeof PgVersionSchema>

export const ProjectListItemSchema = v.pipe(
  v.object({
    id: v.pipe(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)), v.description('The project ID')),
    platform_id: v.pipe(
      v.string(),
      v.description(
        'The cloud platform identifier. Currently, only AWS is supported, for which the identifier is `aws`.\n',
      ),
    ),
    region_id: v.pipe(v.string(), v.description('The region identifier\n')),
    name: v.pipe(v.string(), v.description('The project name\n')),
    provisioner: ProvisionerSchema,
    default_endpoint_settings: v.optional(DefaultEndpointSettingsSchema),
    settings: v.optional(ProjectSettingsDataSchema),
    pg_version: PgVersionSchema,
    proxy_host: v.pipe(
      v.string(),
      v.description(
        'The proxy host for the project. This value combines the `region_id`, the `platform_id`, and the Neon domain (`neon.tech`).\n',
      ),
    ),
    branch_logical_size_limit: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The logical size limit for a branch. The value is in MiB.\n'),
    ),
    branch_logical_size_limit_bytes: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The logical size limit for a branch. The value is in B.\n'),
    ),
    store_passwords: v.pipe(
      v.boolean(),
      v.description(
        'Whether or not passwords are stored for roles in the Neon project. Storing passwords facilitates access to Neon features that require authorization.\n',
      ),
    ),
    active_time: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.description(
        'Control plane observed endpoints of this project being active this amount of wall-clock time.\n',
      ),
    ),
    cpu_used_sec: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('DEPRECATED. Use data from the getProject endpoint instead.\n'),
      v.metadata({ deprecated: true }),
    ),
    maintenance_starts_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'A timestamp indicating when project maintenance begins. If set, the project is placed into maintenance mode at this time.\n',
        ),
      ),
    ),
    creation_source: v.pipe(v.string(), v.description('The project creation source\n')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('A timestamp indicating when the project was created\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('A timestamp indicating when the project was last updated\n'),
    ),
    synthetic_storage_size: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The current space occupied by the project in storage, in bytes. Synthetic storage size combines the logical data size and Write-Ahead Log (WAL) size for all branches in a project.\n',
        ),
      ),
    ),
    quota_reset_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'DEPRECATED. Use `consumption_period_end` from the getProject endpoint instead.\nA timestamp indicating when the project quota resets\n',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    owner_id: v.string(),
    compute_last_active_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The most recent time when any endpoint of this project was active.\n\nOmitted when observed no actitivy for endpoints of this project.\n',
        ),
      ),
    ),
    org_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        v.description(
          'Organization id if a project belongs to organization.\nPermissions for the project will be given to organization members as defined by the organization admins.\nThe permissions of the project do not depend on the user that created the project if a project belongs to an organization.\n',
        ),
      ),
    ),
  }),
  v.description(
    'Essential data about the project. Full data is available at the getProject endpoint.\n',
  ),
  v.metadata({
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
  }),
)

export type ProjectListItem = v.InferOutput<typeof ProjectListItemSchema>

export const BillingSubscriptionTypeSchema = v.pipe(
  v.picklist([
    'UNKNOWN',
    'direct_sales',
    'aws_marketplace',
    'free_v2',
    'launch',
    'scale',
    'business',
    'vercel_pg_legacy',
  ]),
  v.description(
    'Type of subscription to Neon Cloud.\nNotice that for users without billing account this will be "UNKNOWN"\n',
  ),
)

export type BillingSubscriptionType = v.InferOutput<typeof BillingSubscriptionTypeSchema>

export const ProjectOwnerDataSchema = v.object({
  email: v.string(),
  name: v.string(),
  branches_limit: v.pipe(v.number(), v.integer()),
  subscription_type: BillingSubscriptionTypeSchema,
})

export type ProjectOwnerData = v.InferOutput<typeof ProjectOwnerDataSchema>

export const ProjectSchema = v.pipe(
  v.object({
    data_storage_bytes_hour: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.description(
        'Bytes-Hour. Project consumed that much storage hourly during the billing period. The value has some lag.\nThe value is reset at the beginning of each billing period.\n',
      ),
    ),
    data_transfer_bytes: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.description(
        'Bytes. Egress traffic from the Neon cloud to the client for given project over the billing period.\nIncludes deleted endpoints. The value has some lag. The value is reset at the beginning of each billing period.\n',
      ),
    ),
    written_data_bytes: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.description(
        'Bytes. Amount of WAL that travelled through storage for given project across all branches.\nThe value has some lag. The value is reset at the beginning of each billing period.\n',
      ),
    ),
    compute_time_seconds: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.description(
        "Seconds. The number of CPU seconds used by the project's compute endpoints, including compute endpoints that have been deleted.\nThe value has some lag. The value is reset at the beginning of each billing period.\nExamples:\n1. An endpoint that uses 1 CPU for 1 second is equal to `compute_time=1`.\n2. An endpoint that uses 2 CPUs simultaneously for 1 second is equal to `compute_time=2`.\n",
      ),
    ),
    active_time_seconds: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.description(
        'Seconds. Control plane observed endpoints of this project being active this amount of wall-clock time.\nThe value has some lag.\nThe value is reset at the beginning of each billing period.\n',
      ),
    ),
    cpu_used_sec: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('DEPRECATED, use compute_time instead.\n'),
      v.metadata({ deprecated: true }),
    ),
    id: v.pipe(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)), v.description('The project ID')),
    platform_id: v.pipe(
      v.string(),
      v.description(
        'The cloud platform identifier. Currently, only AWS is supported, for which the identifier is `aws`.\n',
      ),
    ),
    region_id: v.pipe(v.string(), v.description('The region identifier\n')),
    name: v.pipe(v.string(), v.description('The project name\n')),
    provisioner: ProvisionerSchema,
    default_endpoint_settings: v.optional(DefaultEndpointSettingsSchema),
    settings: v.optional(ProjectSettingsDataSchema),
    pg_version: PgVersionSchema,
    proxy_host: v.pipe(
      v.string(),
      v.description(
        'The proxy host for the project. This value combines the `region_id`, the `platform_id`, and the Neon domain (`neon.tech`).\n',
      ),
    ),
    branch_logical_size_limit: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The logical size limit for a branch. The value is in MiB.\n'),
    ),
    branch_logical_size_limit_bytes: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The logical size limit for a branch. The value is in B.\n'),
    ),
    store_passwords: v.pipe(
      v.boolean(),
      v.description(
        'Whether or not passwords are stored for roles in the Neon project. Storing passwords facilitates access to Neon features that require authorization.\n',
      ),
    ),
    maintenance_starts_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'A timestamp indicating when project maintenance begins. If set, the project is placed into maintenance mode at this time.\n',
        ),
      ),
    ),
    creation_source: v.pipe(v.string(), v.description('The project creation source\n')),
    history_retention_seconds: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The number of seconds to retain the shared history for all branches in this project. The default for all plans is 1 day (86400 seconds).\n',
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('A timestamp indicating when the project was created\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('A timestamp indicating when the project was last updated\n'),
    ),
    synthetic_storage_size: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The current space occupied by the project in storage, in bytes. Synthetic storage size combines the logical data size and Write-Ahead Log (WAL) size for all branches in a project.\n',
        ),
      ),
    ),
    consumption_period_start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'A date-time indicating when Neon Cloud started measuring consumption for current consumption period.\n',
      ),
    ),
    consumption_period_end: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'A date-time indicating when Neon Cloud plans to stop measuring consumption for current consumption period.\n',
      ),
    ),
    quota_reset_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'DEPRECATED. Use `consumption_period_end` from the getProject endpoint instead.\nA timestamp indicating when the project quota resets.\n',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    owner_id: v.string(),
    owner: v.optional(ProjectOwnerDataSchema),
    compute_last_active_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The most recent time when any endpoint of this project was active.\n\nOmitted when observed no actitivy for endpoints of this project.\n',
        ),
      ),
    ),
    org_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
  }),
  v.metadata({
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
  }),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const ProjectCreateRequestSchema = v.object({
  project: v.partial(
    v.object({
      settings: ProjectSettingsDataSchema,
      name: v.pipe(v.string(), v.description('The project name')),
      branch: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description(
              'The default branch name. If not specified, the default branch name, `main`, will be used.\n',
            ),
          ),
          role_name: v.pipe(
            v.string(),
            v.description(
              'The role name. If not specified, the default role name, `{database_name}_owner`, will be used.\n',
            ),
          ),
          database_name: v.pipe(
            v.string(),
            v.description(
              'The database name. If not specified, the default database name, `neondb`, will be used.\n',
            ),
          ),
        }),
      ),
      autoscaling_limit_min_cu: v.pipe(
        ComputeUnitSchema,
        v.description(
          'DEPRECATED, use default_endpoint_settings.autoscaling_limit_min_cu instead.\n\nThe minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
        ),
        v.metadata({ deprecated: true }),
      ),
      autoscaling_limit_max_cu: v.pipe(
        ComputeUnitSchema,
        v.description(
          'DEPRECATED, use default_endpoint_settings.autoscaling_limit_max_cu instead.\n\nThe maximum number of Compute Units. See [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
        ),
        v.metadata({ deprecated: true }),
      ),
      provisioner: ProvisionerSchema,
      region_id: v.pipe(
        v.string(),
        v.description(
          'The region identifier. Refer to our [Regions](https://neon.tech/docs/introduction/regions) documentation for supported regions. Values are specified in this format: `aws-us-east-1`\n',
        ),
      ),
      default_endpoint_settings: DefaultEndpointSettingsSchema,
      pg_version: PgVersionSchema,
      store_passwords: v.pipe(
        v.boolean(),
        v.description(
          'Whether or not passwords are stored for roles in the Neon project. Storing passwords facilitates access to Neon features that require authorization.\n',
        ),
      ),
      history_retention_seconds: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(2592000),
        ),
        v.description(
          'The number of seconds to retain the shared history for all branches in this project.\nThe default is 1 day (86400 seconds).\n',
        ),
      ),
      org_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        v.description(
          'Organization id in case the project created belongs to an organization.\nIf not present, project is owned by a user and not by org.\n',
        ),
      ),
    }),
  ),
})

export type ProjectCreateRequest = v.InferOutput<typeof ProjectCreateRequestSchema>

export const ProjectUpdateRequestSchema = v.object({
  project: v.partial(
    v.object({
      settings: ProjectSettingsDataSchema,
      name: v.pipe(v.string(), v.description('The project name')),
      default_endpoint_settings: DefaultEndpointSettingsSchema,
      history_retention_seconds: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(2592000),
        ),
        v.description(
          'The number of seconds to retain the shared history for all branches in this project.\nThe default is 1 day (604800 seconds).\n',
        ),
      ),
    }),
  ),
})

export type ProjectUpdateRequest = v.InferOutput<typeof ProjectUpdateRequestSchema>

export const ProjectResponseSchema = v.object({ project: ProjectSchema })

export type ProjectResponse = v.InferOutput<typeof ProjectResponseSchema>

export const ProjectsResponseSchema = v.object({
  projects: v.array(ProjectListItemSchema),
  unavailable_project_ids: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
      v.description(
        'A list of project IDs indicating which projects are known to exist, but whose details could not\nbe fetched within the requested (or implicit) time limit\n',
      ),
    ),
  ),
})

export type ProjectsResponse = v.InferOutput<typeof ProjectsResponseSchema>

export const ProjectPermissionSchema = v.object({
  id: v.string(),
  granted_to_email: v.string(),
  granted_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  revoked_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type ProjectPermission = v.InferOutput<typeof ProjectPermissionSchema>

export const ProjectPermissionsSchema = v.object({
  project_permissions: v.array(ProjectPermissionSchema),
})

export type ProjectPermissions = v.InferOutput<typeof ProjectPermissionsSchema>

export const GrantPermissionToProjectRequestSchema = v.object({ email: v.string() })

export type GrantPermissionToProjectRequest = v.InferOutput<
  typeof GrantPermissionToProjectRequestSchema
>

export const ConsumptionHistoryPerTimeframeSchema = v.object({
  timeframe_start: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The specified start date-time for the reported consumption.\n'),
  ),
  timeframe_end: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The specified end date-time for the reported consumption.\n'),
  ),
  active_time_seconds: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
    ),
    v.description('Seconds. The amount of time the compute endpoints have been active.\n'),
  ),
  compute_time_seconds: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
    ),
    v.description(
      'Seconds. The number of CPU seconds used by compute endpoints, including compute endpoints that have been deleted.\n',
    ),
  ),
  written_data_bytes: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
    ),
    v.description('Bytes. The amount of written data for all branches.\n'),
  ),
  synthetic_storage_size_bytes: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
    ),
    v.description(
      'Bytes. The space occupied in storage. Synthetic storage size combines the logical data size and Write-Ahead Log (WAL) size for all branches.\n',
    ),
  ),
  data_storage_bytes_hour: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      v.description('Bytes-Hour. The amount of storage consumed hourly.\n'),
    ),
  ),
})

export type ConsumptionHistoryPerTimeframe = v.InferOutput<
  typeof ConsumptionHistoryPerTimeframeSchema
>

export const ConsumptionHistoryPerPeriodSchema = v.pipe(
  v.object({
    period_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID assigned to the specified billing period.'),
    ),
    period_plan: v.pipe(
      v.string(),
      v.description('The billing plan applicable during the billing period.'),
    ),
    period_start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start date-time of the billing period.\n'),
    ),
    period_end: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The end date-time of the billing period, available for the past periods only.\n',
        ),
      ),
    ),
    consumption: v.array(ConsumptionHistoryPerTimeframeSchema),
  }),
  v.metadata({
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
  }),
)

export type ConsumptionHistoryPerPeriod = v.InferOutput<typeof ConsumptionHistoryPerPeriodSchema>

export const ConsumptionHistoryPerAccountResponseSchema = v.object({
  periods: v.array(ConsumptionHistoryPerPeriodSchema),
})

export type ConsumptionHistoryPerAccountResponse = v.InferOutput<
  typeof ConsumptionHistoryPerAccountResponseSchema
>

export const ConsumptionHistoryPerProjectSchema = v.object({
  project_id: v.pipe(
    v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    v.description('The project ID'),
  ),
  periods: v.array(ConsumptionHistoryPerPeriodSchema),
})

export type ConsumptionHistoryPerProject = v.InferOutput<typeof ConsumptionHistoryPerProjectSchema>

export const ConsumptionHistoryPerProjectResponseSchema = v.object({
  projects: v.array(ConsumptionHistoryPerProjectSchema),
})

export type ConsumptionHistoryPerProjectResponse = v.InferOutput<
  typeof ConsumptionHistoryPerProjectResponseSchema
>

export const ConsumptionHistoryGranularitySchema = v.picklist(['hourly', 'daily', 'monthly'])

export type ConsumptionHistoryGranularity = v.InferOutput<
  typeof ConsumptionHistoryGranularitySchema
>

export const LimitsSchema = v.object({
  active_time: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  max_projects: v.pipe(v.number(), v.integer()),
  max_branches: v.pipe(v.number(), v.integer()),
  max_protected_branches: v.pipe(v.number(), v.integer()),
  max_autoscaling_cu: v.number(),
  max_fixed_size_cu: v.number(),
  cpu_seconds: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  max_compute_time_non_primary: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  max_active_endpoints: v.pipe(v.number(), v.integer()),
  max_read_only_endpoints: v.pipe(v.number(), v.integer()),
  max_allowed_ips: v.pipe(v.number(), v.integer()),
  max_vpc_endpoints_per_region: v.pipe(v.number(), v.integer()),
  max_monitoring_retention_hours: v.pipe(v.number(), v.integer()),
  max_history_retention_seconds: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  min_autosuspend_seconds: v.pipe(v.number(), v.integer()),
  max_data_transfer: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  min_idle_seconds_to_autoarchive: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  min_age_seconds_to_autoarchive: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  max_branch_roles: v.pipe(v.number(), v.integer()),
  max_branch_databases: v.pipe(v.number(), v.integer()),
  max_concurrent_scheduled_operation_chains_per_project: v.pipe(v.number(), v.integer()),
  max_concurrent_executing_operation_chains_per_project: v.pipe(v.number(), v.integer()),
})

export type Limits = v.InferOutput<typeof LimitsSchema>

export const ProjectLimitsSchema = v.object({ limits: LimitsSchema, features: FeaturesSchema })

export type ProjectLimits = v.InferOutput<typeof ProjectLimitsSchema>

export const BranchStateSchema = v.pipe(
  v.string(),
  v.description(
    "The branch’s state, indicating if it is initializing, ready for use, or archived.\n  * 'init' - the branch is being created but is not available for querying.\n  * 'ready' - the branch is fully operational and ready for querying. Expect normal query response times.\n  * 'archived' - the branch is stored in cost-effective archival storage. Expect slow query response times.\n",
  ),
)

export type BranchState = v.InferOutput<typeof BranchStateSchema>

export const BranchSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      v.description(
        'The branch ID. This value is generated when a branch is created. A `branch_id` value has a `br` prefix. For example: `br-small-term-683261`.\n',
      ),
    ),
    project_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      v.description('The ID of the project to which the branch belongs\n'),
    ),
    parent_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        v.description('The `branch_id` of the parent branch\n'),
      ),
    ),
    parent_lsn: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Log Sequence Number (LSN) on the parent branch from which this branch was created\n',
        ),
      ),
    ),
    parent_timestamp: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The point in time on the parent branch from which this branch was created\n',
        ),
      ),
    ),
    name: v.pipe(v.string(), v.description('The branch name\n')),
    current_state: BranchStateSchema,
    pending_state: v.optional(BranchStateSchema),
    state_changed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('A UTC timestamp indicating when the `current_state` began\n'),
    ),
    logical_size: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The logical size of the branch, in bytes\n'),
      ),
    ),
    creation_source: v.pipe(v.string(), v.description('The branch creation source\n')),
    primary: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "DEPRECATED. Use `default` field.\nWhether the branch is the project's primary branch\n",
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    default: v.pipe(
      v.boolean(),
      v.description("Whether the branch is the project's default branch\n"),
    ),
    protected: v.pipe(v.boolean(), v.description('Whether the branch is protected\n')),
    cpu_used_sec: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        "CPU seconds used by all of the branch's compute endpoints, including deleted ones.\nThis value is reset at the beginning of each billing period.\nExamples:\n1. A branch that uses 1 CPU for 1 second is equal to `cpu_used_sec=1`.\n2. A branch that uses 2 CPUs simultaneously for 1 second is equal to `cpu_used_sec=2`.\n",
      ),
      v.metadata({ deprecated: true }),
    ),
    compute_time_seconds: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    active_time_seconds: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    written_data_bytes: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    data_transfer_bytes: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('A timestamp indicating when the branch was created\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('A timestamp indicating when the branch was last updated\n'),
    ),
    last_reset_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('A timestamp indicating when the branch was last reset\n'),
      ),
    ),
    created_by: v.optional(
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('The name of the user.')),
            image: v.pipe(v.string(), v.description("The URL to the user's avatar image.")),
          }),
        ),
        v.description(
          'The resolved user model that contains details of the user/org/integration/api_key used for branch creation. This field is filled only in listing/get/create/get/update/delete methods, if it is empty when calling other handlers, it does not mean that it is empty in the system.\n',
        ),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type Branch = v.InferOutput<typeof BranchSchema>

export const EndpointTypeSchema = v.pipe(
  v.picklist(['read_only', 'read_write']),
  v.description('The compute endpoint type. Either `read_write` or `read_only`.\n'),
)

export type EndpointType = v.InferOutput<typeof EndpointTypeSchema>

export const BranchCreateRequestEndpointOptionsSchema = v.object({
  type: EndpointTypeSchema,
  autoscaling_limit_min_cu: v.optional(
    v.pipe(
      ComputeUnitSchema,
      v.description(
        'The minimum number of Compute Units. The minimum value is `0.25`.\n    See [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\n    for more information.\n',
      ),
    ),
  ),
  autoscaling_limit_max_cu: v.optional(
    v.pipe(
      ComputeUnitSchema,
      v.description(
        'The maximum number of Compute Units.\n    See [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\n    for more information.\n',
      ),
    ),
  ),
  provisioner: v.optional(ProvisionerSchema),
  suspend_timeout_seconds: v.optional(SuspendTimeoutSecondsSchema),
})

export type BranchCreateRequestEndpointOptions = v.InferOutput<
  typeof BranchCreateRequestEndpointOptionsSchema
>

export const BranchCreateRequestSchema = v.partial(
  v.object({
    endpoints: v.array(BranchCreateRequestEndpointOptionsSchema),
    branch: v.partial(
      v.object({
        parent_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
          v.description(
            "The `branch_id` of the parent branch. If omitted or empty, the branch will be created from the project's default branch.\n",
          ),
        ),
        name: v.pipe(v.string(), v.description('The branch name\n')),
        parent_lsn: v.pipe(
          v.string(),
          v.description(
            'A Log Sequence Number (LSN) on the parent branch. The branch will be created with data from this LSN.\n',
          ),
        ),
        parent_timestamp: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'A timestamp identifying a point in time on the parent branch. The branch will be created with data starting from this point in time.\nThe timestamp must be provided in ISO 8601 format; for example: `2024-02-26T12:00:00Z`.\n',
          ),
        ),
        protected: v.pipe(v.boolean(), v.description('Whether the branch is protected\n')),
        archived: v.pipe(v.boolean(), v.description('Whether to create the branch as archived\n')),
        init_source: v.pipe(
          v.string(),
          v.description(
            'The initialization source type for the branch. Valid values are `import`, `empty`, `schema` and `parent-data`.\nThis parameter is under active development and may change its semantics in the future.\n',
          ),
        ),
      }),
    ),
  }),
)

export type BranchCreateRequest = v.InferOutput<typeof BranchCreateRequestSchema>

export const BranchUpdateRequestSchema = v.object({
  branch: v.partial(v.object({ name: v.string(), protected: v.boolean() })),
})

export type BranchUpdateRequest = v.InferOutput<typeof BranchUpdateRequestSchema>

export const BranchRestoreRequestSchema = v.object({
  source_branch_id: v.pipe(
    v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    v.description(
      "The `branch_id` of the restore source branch.\nIf `source_timestamp` and `source_lsn` are omitted, the branch will be restored to head.\nIf `source_branch_id` is equal to the branch's id, `source_timestamp` or `source_lsn` is required.\n",
    ),
  ),
  source_lsn: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A Log Sequence Number (LSN) on the source branch. The branch will be restored with data from this LSN.\n',
      ),
    ),
  ),
  source_timestamp: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'A timestamp identifying a point in time on the source branch. The branch will be restored with data starting from this point in time.\nThe timestamp must be provided in ISO 8601 format; for example: `2024-02-26T12:00:00Z`.\n',
      ),
    ),
  ),
  preserve_under_name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'If not empty, the previous state of the branch will be saved to a branch with this name.\nIf the branch has children or the `source_branch_id` is equal to the branch id, this field is required. All existing child branches will be moved to the newly created branch under the name `preserve_under_name`.\n',
      ),
    ),
  ),
})

export type BranchRestoreRequest = v.InferOutput<typeof BranchRestoreRequestSchema>

export const BranchResponseSchema = v.object({ branch: BranchSchema })

export type BranchResponse = v.InferOutput<typeof BranchResponseSchema>

export const BranchSchemaResponseSchema = v.partial(v.object({ sql: v.string() }))

export type BranchSchemaResponse = v.InferOutput<typeof BranchSchemaResponseSchema>

export const BranchSchemaCompareResponseSchema = v.partial(v.object({ diff: v.string() }))

export type BranchSchemaCompareResponse = v.InferOutput<typeof BranchSchemaCompareResponseSchema>

export const BranchesResponseSchema = v.object({ branches: v.array(BranchSchema) })

export type BranchesResponse = v.InferOutput<typeof BranchesResponseSchema>

export const BranchesCountResponseSchema = v.object({ count: v.pipe(v.number(), v.integer()) })

export type BranchesCountResponse = v.InferOutput<typeof BranchesCountResponseSchema>

export const ConnectionParametersSchema = v.object({
  database: v.pipe(v.string(), v.description('Database name\n')),
  password: v.pipe(v.string(), v.description('Password for the role\n')),
  role: v.pipe(v.string(), v.description('Role name\n')),
  host: v.pipe(v.string(), v.description('Hostname\n')),
  pooler_host: v.pipe(v.string(), v.description('Pooler hostname\n')),
})

export type ConnectionParameters = v.InferOutput<typeof ConnectionParametersSchema>

export const ConnectionDetailsSchema = v.object({
  connection_uri: v.pipe(
    v.string(),
    v.description(
      'The connection URI is defined as specified here: [Connection URIs](https://www.postgresql.org/docs/current/libpq-connect.html#LIBPQ-CONNSTRING-URIS)\nThe connection URI can be used to connect to a Postgres database with psql or defined in a DATABASE_URL environment variable.\nWhen creating a branch from a parent with more than one role or database, the response body does not include a connection URI.\n',
    ),
  ),
  connection_parameters: ConnectionParametersSchema,
})

export type ConnectionDetails = v.InferOutput<typeof ConnectionDetailsSchema>

export const ConnectionURIResponseSchema = v.object({
  uri: v.pipe(v.string(), v.description('The connection URI.\n')),
})

export type ConnectionURIResponse = v.InferOutput<typeof ConnectionURIResponseSchema>

export const EndpointStateSchema = v.pipe(
  v.picklist(['init', 'active', 'idle']),
  v.description('The state of the compute endpoint\n'),
)

export type EndpointState = v.InferOutput<typeof EndpointStateSchema>

export const EndpointSettingsDataSchema = v.pipe(
  v.partial(
    v.object({
      pg_settings: PgSettingsDataSchema,
      pgbouncer_settings: PgbouncerSettingsDataSchema,
    }),
  ),
  v.description('A collection of settings for a compute endpoint'),
)

export type EndpointSettingsData = v.InferOutput<typeof EndpointSettingsDataSchema>

export const EndpointPoolerModeSchema = v.pipe(
  v.literal('transaction'),
  v.description(
    'The connection pooler mode. Neon supports PgBouncer in `transaction` mode only.\n',
  ),
)

export type EndpointPoolerMode = v.InferOutput<typeof EndpointPoolerModeSchema>

export const EndpointSchema = v.pipe(
  v.object({
    host: v.pipe(
      v.string(),
      v.description(
        'The hostname of the compute endpoint. This is the hostname specified when connecting to a Neon database.\n',
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      v.description(
        'The compute endpoint ID. Compute endpoint IDs have an `ep-` prefix. For example: `ep-little-smoke-851426`\n',
      ),
    ),
    project_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      v.description('The ID of the project to which the compute endpoint belongs\n'),
    ),
    branch_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      v.description('The ID of the branch that the compute endpoint is associated with\n'),
    ),
    autoscaling_limit_min_cu: v.pipe(
      ComputeUnitSchema,
      v.description('The minimum number of Compute Units\n'),
    ),
    autoscaling_limit_max_cu: v.pipe(
      ComputeUnitSchema,
      v.description('The maximum number of Compute Units\n'),
    ),
    region_id: v.pipe(v.string(), v.description('The region identifier\n')),
    type: EndpointTypeSchema,
    current_state: EndpointStateSchema,
    pending_state: v.optional(EndpointStateSchema),
    settings: EndpointSettingsDataSchema,
    pooler_enabled: v.pipe(
      v.boolean(),
      v.description('Whether connection pooling is enabled for the compute endpoint\n'),
    ),
    pooler_mode: EndpointPoolerModeSchema,
    disabled: v.pipe(
      v.boolean(),
      v.description(
        'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
      ),
    ),
    passwordless_access: v.pipe(
      v.boolean(),
      v.description('Whether to permit passwordless access to the compute endpoint\n'),
    ),
    last_active: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('A timestamp indicating when the compute endpoint was last active\n'),
      ),
    ),
    creation_source: v.pipe(v.string(), v.description('The compute endpoint creation source\n')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('A timestamp indicating when the compute endpoint was created\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('A timestamp indicating when the compute endpoint was last updated\n'),
    ),
    proxy_host: v.pipe(v.string(), v.description('DEPRECATED. Use the "host" property instead.\n')),
    suspend_timeout_seconds: SuspendTimeoutSecondsSchema,
    provisioner: ProvisionerSchema,
    compute_release_version: v.optional(
      v.pipe(v.string(), v.description("Attached compute's release version number.\n")),
    ),
  }),
  v.metadata({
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
  }),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const EndpointCreateRequestSchema = v.object({
  endpoint: v.object({
    branch_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      v.description('The ID of the branch the compute endpoint will be associated with\n'),
    ),
    region_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The region where the compute endpoint will be created. Only the project's `region_id` is permitted.\n",
        ),
      ),
    ),
    type: EndpointTypeSchema,
    settings: v.optional(EndpointSettingsDataSchema),
    autoscaling_limit_min_cu: v.optional(
      v.pipe(
        ComputeUnitSchema,
        v.description(
          'The minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
        ),
      ),
    ),
    autoscaling_limit_max_cu: v.optional(
      v.pipe(
        ComputeUnitSchema,
        v.description(
          'The maximum number of Compute Units.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
        ),
      ),
    ),
    provisioner: v.optional(ProvisionerSchema),
    pooler_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether to enable connection pooling for the compute endpoint\n'),
        v.metadata({ deprecated: true }),
      ),
    ),
    pooler_mode: v.optional(EndpointPoolerModeSchema),
    disabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
        ),
      ),
    ),
    passwordless_access: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'NOT YET IMPLEMENTED. Whether to permit passwordless access to the compute endpoint.\n',
        ),
      ),
    ),
    suspend_timeout_seconds: v.optional(SuspendTimeoutSecondsSchema),
  }),
})

export type EndpointCreateRequest = v.InferOutput<typeof EndpointCreateRequestSchema>

export const EndpointUpdateRequestSchema = v.object({
  endpoint: v.partial(
    v.object({
      branch_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        v.description(
          'DEPRECATED: This field will be removed in a future release.\nThe destination branch ID. The destination branch must not have an exsiting read-write endpoint.\n',
        ),
        v.metadata({ deprecated: true }),
      ),
      autoscaling_limit_min_cu: v.pipe(
        ComputeUnitSchema,
        v.description(
          'The minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
        ),
      ),
      autoscaling_limit_max_cu: v.pipe(
        ComputeUnitSchema,
        v.description(
          'The maximum number of Compute Units.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
        ),
      ),
      provisioner: ProvisionerSchema,
      settings: EndpointSettingsDataSchema,
      pooler_enabled: v.pipe(
        v.boolean(),
        v.description('Whether to enable connection pooling for the compute endpoint\n'),
        v.metadata({ deprecated: true }),
      ),
      pooler_mode: EndpointPoolerModeSchema,
      disabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
        ),
      ),
      passwordless_access: v.pipe(
        v.boolean(),
        v.description(
          'NOT YET IMPLEMENTED. Whether to permit passwordless access to the compute endpoint.\n',
        ),
      ),
      suspend_timeout_seconds: SuspendTimeoutSecondsSchema,
    }),
  ),
})

export type EndpointUpdateRequest = v.InferOutput<typeof EndpointUpdateRequestSchema>

export const EndpointResponseSchema = v.object({ endpoint: EndpointSchema })

export type EndpointResponse = v.InferOutput<typeof EndpointResponseSchema>

export const ConnectionURIsResponseSchema = v.object({
  connection_uris: v.array(ConnectionDetailsSchema),
})

export type ConnectionURIsResponse = v.InferOutput<typeof ConnectionURIsResponseSchema>

export const ConnectionURIsOptionalResponseSchema = v.partial(
  v.object({ connection_uris: v.array(ConnectionDetailsSchema) }),
)

export type ConnectionURIsOptionalResponse = v.InferOutput<
  typeof ConnectionURIsOptionalResponseSchema
>

export const VPCEndpointSchema = v.object({ vpc_endpoint_id: v.string(), label: v.string() })

export type VPCEndpoint = v.InferOutput<typeof VPCEndpointSchema>

export const VPCEndpointsResponseSchema = v.object({ endpoints: v.array(VPCEndpointSchema) })

export type VPCEndpointsResponse = v.InferOutput<typeof VPCEndpointsResponseSchema>

export const VPCEndpointDetailsSchema = v.object({
  vpc_endpoint_id: v.pipe(v.string(), v.description('The ID of the VPC endpoint')),
  label: v.pipe(v.string(), v.description('The custom descriptive label for the VPC endpoint')),
  state: v.pipe(
    v.string(),
    v.description(
      'The current state of the VPC endpoint. Possible values are\n`new` (just configured, pending acceptance) or `accepted`\n(VPC connection was accepted by Neon).\n',
    ),
  ),
  num_restricted_projects: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The number of projects that are restricted to use this VPC endpoint.\n'),
  ),
  example_restricted_projects: v.pipe(
    v.array(v.string()),
    v.description(
      'A list of example projects that are restricted to use this VPC endpoint.\nThere are at most 3 projects in the list, even if more projects are restricted.\n',
    ),
  ),
})

export type VPCEndpointDetails = v.InferOutput<typeof VPCEndpointDetailsSchema>

export const VPCEndpointAssignmentSchema = v.object({ label: v.string() })

export type VPCEndpointAssignment = v.InferOutput<typeof VPCEndpointAssignmentSchema>

export const EndpointsResponseSchema = v.object({ endpoints: v.array(EndpointSchema) })

export type EndpointsResponse = v.InferOutput<typeof EndpointsResponseSchema>

export const EndpointPasswordlessSessionAuthRequestSchema = v.object({ session_id: v.string() })

export type EndpointPasswordlessSessionAuthRequest = v.InferOutput<
  typeof EndpointPasswordlessSessionAuthRequestSchema
>

export const DurationSchema = v.pipe(
  v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  v.description(
    'A Duration represents the elapsed time between two instants\nas an int64 nanosecond count. The representation limits the\nlargest representable duration to approximately 290 years.',
  ),
)

export type Duration = v.InferOutput<typeof DurationSchema>

export const StatementDataSchema = v.object({
  fields: v.optional(v.array(v.string())),
  rows: v.optional(v.array(v.array(v.string()))),
  truncated: v.boolean(),
})

export type StatementData = v.InferOutput<typeof StatementDataSchema>

export const ExplainDataSchema = v.object({ 'QUERY PLAN': v.string() })

export type ExplainData = v.InferOutput<typeof ExplainDataSchema>

export const StatementResultSchema = v.object({
  data: v.optional(StatementDataSchema),
  error: v.optional(v.string()),
  explain_data: v.optional(v.array(ExplainDataSchema)),
  query: v.string(),
})

export type StatementResult = v.InferOutput<typeof StatementResultSchema>

export const RoleSchema = v.pipe(
  v.object({
    branch_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      v.description('The ID of the branch to which the role belongs\n'),
    ),
    name: v.pipe(v.string(), v.description('The role name\n')),
    password: v.optional(v.pipe(v.string(), v.description('The role password\n'))),
    protected: v.optional(
      v.pipe(v.boolean(), v.description('Whether or not the role is system-protected\n')),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('A timestamp indicating when the role was created\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('A timestamp indicating when the role was last updated\n'),
    ),
  }),
  v.metadata({
    examples: [
      {
        branch_id: 'br-wispy-meadow-118737',
        name: 'casey',
        protected: false,
        created_at: '2022-11-23T17:42:25Z',
        updated_at: '2022-11-23T17:42:25Z',
      },
    ],
  }),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const RoleCreateRequestSchema = v.object({
  role: v.object({
    name: v.pipe(v.string(), v.description('The role name. Cannot exceed 63 bytes in length.\n')),
  }),
})

export type RoleCreateRequest = v.InferOutput<typeof RoleCreateRequestSchema>

export const RoleResponseSchema = v.object({ role: RoleSchema })

export type RoleResponse = v.InferOutput<typeof RoleResponseSchema>

export const JWKSResponseSchema = v.object({ jwks: JWKSSchema })

export type JWKSResponse = v.InferOutput<typeof JWKSResponseSchema>

export const RolesResponseSchema = v.object({ roles: v.array(RoleSchema) })

export type RolesResponse = v.InferOutput<typeof RolesResponseSchema>

export const RolePasswordResponseSchema = v.object({
  password: v.pipe(v.string(), v.description('The role password\n')),
})

export type RolePasswordResponse = v.InferOutput<typeof RolePasswordResponseSchema>

export const PaymentSourceBankCardSchema = v.object({
  last4: v.pipe(v.string(), v.description('Last 4 digits of the card.\n')),
  brand: v.optional(
    v.pipe(
      v.picklist([
        'amex',
        'diners',
        'discover',
        'jcb',
        'mastercard',
        'unionpay',
        'unknown',
        'visa',
      ]),
      v.description('Brand of credit card.\n'),
    ),
  ),
  exp_month: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Credit card expiration month\n'),
    ),
  ),
  exp_year: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Credit card expiration year\n'),
    ),
  ),
})

export type PaymentSourceBankCard = v.InferOutput<typeof PaymentSourceBankCardSchema>

export const PaymentSourceSchema = v.object({
  type: v.pipe(v.string(), v.description('Type of payment source. E.g. "card".\n')),
  card: v.optional(PaymentSourceBankCardSchema),
})

export type PaymentSource = v.InferOutput<typeof PaymentSourceSchema>

export const BillingAccountStateSchema = v.pipe(
  v.picklist(['UNKNOWN', 'active', 'suspended', 'deactivated', 'deleted']),
  v.description('State of the billing account.\n'),
)

export type BillingAccountState = v.InferOutput<typeof BillingAccountStateSchema>

export const BillingPaymentMethodSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Indicates whether and how an account makes payments.\n'),
)

export type BillingPaymentMethod = v.InferOutput<typeof BillingPaymentMethodSchema>

export const BillingAccountSchema = v.object({
  state: BillingAccountStateSchema,
  payment_source: PaymentSourceSchema,
  subscription_type: BillingSubscriptionTypeSchema,
  payment_method: BillingPaymentMethodSchema,
  quota_reset_at_last: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The last time the quota was reset. Defaults to the date-time the account is created.\n',
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description(
      'The full name of the individual or entity that owns the billing account. This name appears on invoices.',
    ),
  ),
  email: v.pipe(
    v.string(),
    v.description('Billing email, to receive emails related to invoices and subscriptions.\n'),
  ),
  address_city: v.pipe(v.string(), v.description('Billing address city.\n')),
  address_country: v.pipe(
    v.string(),
    v.description('Billing address country code defined by ISO 3166-1 alpha-2.\n'),
  ),
  address_country_name: v.optional(
    v.pipe(v.string(), v.description('Billing address country name.\n')),
  ),
  address_line1: v.pipe(v.string(), v.description('Billing address line 1.\n')),
  address_line2: v.pipe(v.string(), v.description('Billing address line 2.\n')),
  address_postal_code: v.pipe(v.string(), v.description('Billing address postal code.\n')),
  address_state: v.pipe(v.string(), v.description('Billing address state or region.\n')),
  orb_portal_url: v.optional(v.pipe(v.string(), v.description('Orb user portal url\n'))),
  tax_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The tax identification number for the billing account, displayed on invoices.\n',
      ),
    ),
  ),
  tax_id_type: v.optional(
    v.pipe(
      v.string(),
      v.description('The type of the tax identification number based on the country.\n'),
    ),
  ),
})

export type BillingAccount = v.InferOutput<typeof BillingAccountSchema>

export const DatabaseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The database ID\n'),
    ),
    branch_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      v.description('The ID of the branch to which the database belongs\n'),
    ),
    name: v.pipe(v.string(), v.description('The database name\n')),
    owner_name: v.pipe(v.string(), v.description('The name of role that owns the database\n')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('A timestamp indicating when the database was created\n'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('A timestamp indicating when the database was last updated\n'),
    ),
  }),
  v.metadata({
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
  }),
)

export type Database = v.InferOutput<typeof DatabaseSchema>

export const DatabaseCreateRequestSchema = v.object({
  database: v.object({
    name: v.pipe(v.string(), v.description('The name of the datbase\n')),
    owner_name: v.pipe(v.string(), v.description('The name of the role that owns the database\n')),
  }),
})

export type DatabaseCreateRequest = v.InferOutput<typeof DatabaseCreateRequestSchema>

export const DatabaseUpdateRequestSchema = v.object({
  database: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the database\n')),
      owner_name: v.pipe(
        v.string(),
        v.description('The name of the role that owns the database\n'),
      ),
    }),
  ),
})

export type DatabaseUpdateRequest = v.InferOutput<typeof DatabaseUpdateRequestSchema>

export const DatabaseResponseSchema = v.object({ database: DatabaseSchema })

export type DatabaseResponse = v.InferOutput<typeof DatabaseResponseSchema>

export const DatabasesResponseSchema = v.object({ databases: v.array(DatabaseSchema) })

export type DatabasesResponse = v.InferOutput<typeof DatabasesResponseSchema>

export const MemberRoleSchema = v.pipe(
  v.picklist(['admin', 'member']),
  v.description('The role of the organization member'),
)

export type MemberRole = v.InferOutput<typeof MemberRoleSchema>

export const InvitationSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  email: v.pipe(v.pipe(v.string(), v.email()), v.description('Email of the invited user')),
  org_id: v.pipe(
    v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    v.description('Organization id as it is stored in Neon'),
  ),
  invited_by: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('UUID for the user_id who extended the invitation'),
  ),
  invited_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Timestamp when the invitation was created'),
  ),
  role: MemberRoleSchema,
})

export type Invitation = v.InferOutput<typeof InvitationSchema>

export const MemberSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  user_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
  role: MemberRoleSchema,
  joined_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type Member = v.InferOutput<typeof MemberSchema>

export const MemberUserInfoSchema = v.object({ email: v.string() })

export type MemberUserInfo = v.InferOutput<typeof MemberUserInfoSchema>

export const MemberWithUserSchema = v.object({ member: MemberSchema, user: MemberUserInfoSchema })

export type MemberWithUser = v.InferOutput<typeof MemberWithUserSchema>

export const OrganizationSchema = v.object({
  id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
  name: v.string(),
  handle: v.string(),
  plan: v.string(),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('A timestamp indicting when the organization was created\n'),
  ),
  managed_by: v.pipe(
    v.string(),
    v.description(
      "Organizations created via the Console or the API are managed by `console`.\nOrganizations created by other methods can't be deleted via the Console or the API.\n",
    ),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('A timestamp indicating when the organization was updated\n'),
  ),
})

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const OrganizationsResponseSchema = v.object({ organizations: v.array(OrganizationSchema) })

export type OrganizationsResponse = v.InferOutput<typeof OrganizationsResponseSchema>

export const OrganizationsUpdateRequestSchema = v.object({
  name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type OrganizationsUpdateRequest = v.InferOutput<typeof OrganizationsUpdateRequestSchema>

export const OrganizationInvitationsResponseSchema = v.object({
  invitations: v.array(InvitationSchema),
})

export type OrganizationInvitationsResponse = v.InferOutput<
  typeof OrganizationInvitationsResponseSchema
>

export const OrganizationInviteCreateRequestSchema = v.object({
  email: v.pipe(v.string(), v.email(), v.minCodePoints(1), v.maxCodePoints(500)),
  role: MemberRoleSchema,
})

export type OrganizationInviteCreateRequest = v.InferOutput<
  typeof OrganizationInviteCreateRequestSchema
>

export const OrganizationInvitesCreateRequestSchema = v.object({
  invitations: v.array(OrganizationInviteCreateRequestSchema),
})

export type OrganizationInvitesCreateRequest = v.InferOutput<
  typeof OrganizationInvitesCreateRequestSchema
>

export const OrganizationInviteUpdateRequestSchema = v.partial(
  v.object({ email: v.pipe(v.string(), v.email()), role: MemberRoleSchema, resend: v.boolean() }),
)

export type OrganizationInviteUpdateRequest = v.InferOutput<
  typeof OrganizationInviteUpdateRequestSchema
>

export const OrganizationGuestSchema = v.pipe(
  v.object({
    permission_id: v.string(),
    user_email: v.string(),
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    project_name: v.string(),
  }),
  v.description(
    'Details of an organization guest, who is not directly a member of\nan organization but has been shared one of the projects it owns\n',
  ),
)

export type OrganizationGuest = v.InferOutput<typeof OrganizationGuestSchema>

export const OrganizationGuestsResponseSchema = v.pipe(
  v.array(OrganizationGuestSchema),
  v.description('A list of details for guests of an organization\n'),
)

export type OrganizationGuestsResponse = v.InferOutput<typeof OrganizationGuestsResponseSchema>

export const OrganizationMemberUpdateRequestSchema = v.object({ role: MemberRoleSchema })

export type OrganizationMemberUpdateRequest = v.InferOutput<
  typeof OrganizationMemberUpdateRequestSchema
>

export const OrganizationMembersResponseSchema = v.object({
  members: v.array(MemberWithUserSchema),
})

export type OrganizationMembersResponse = v.InferOutput<typeof OrganizationMembersResponseSchema>

export const InvitationCreateRequestSchema = v.object({
  email: v.pipe(v.string(), v.description('Email to invite')),
  role: MemberRoleSchema,
})

export type InvitationCreateRequest = v.InferOutput<typeof InvitationCreateRequestSchema>

export const OrganizationCreateRequestSchema = v.object({
  organization: v.partial(
    v.object({
      name: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('The organization name')),
      invitations: v.pipe(
        v.array(InvitationCreateRequestSchema),
        v.description('Emails with roles to invite to the organization'),
      ),
    }),
  ),
  subscription_type: BillingSubscriptionTypeSchema,
})

export type OrganizationCreateRequest = v.InferOutput<typeof OrganizationCreateRequestSchema>

export const OrganizationLimitsSchema = v.object({ limits: LimitsSchema, features: FeaturesSchema })

export type OrganizationLimits = v.InferOutput<typeof OrganizationLimitsSchema>

export const RegionResponseSchema = v.object({
  region_id: v.pipe(v.string(), v.description('The region ID as used in other API endpoints')),
  name: v.pipe(v.string(), v.description('A short description of the region.')),
  default: v.pipe(
    v.boolean(),
    v.description('Whether this region is used by default in new projects.'),
  ),
  geo_lat: v.pipe(
    v.string(),
    v.description('The geographical latitude (approximate) for the region. Empty if unknown.'),
  ),
  geo_long: v.pipe(
    v.string(),
    v.description('The geographical longitude (approximate) for the region. Empty if unknown.'),
  ),
})

export type RegionResponse = v.InferOutput<typeof RegionResponseSchema>

export const ActiveRegionsResponseSchema = v.object({
  regions: v.pipe(v.array(RegionResponseSchema), v.description('The list of active regions')),
})

export type ActiveRegionsResponse = v.InferOutput<typeof ActiveRegionsResponseSchema>

export const IdentityProviderIdSchema = v.pipe(
  v.picklist([
    'github',
    'google',
    'hasura',
    'microsoft',
    'microsoftv2',
    'vercelmp',
    'keycloak',
    'test',
  ]),
  v.description('Identity provider id from keycloak'),
)

export type IdentityProviderId = v.InferOutput<typeof IdentityProviderIdSchema>

export const CurrentUserAuthAccountSchema = v.object({
  email: v.string(),
  image: v.string(),
  login: v.pipe(
    v.string(),
    v.description('DEPRECATED. Use `email` field.\n'),
    v.metadata({ deprecated: true }),
  ),
  name: v.string(),
  provider: IdentityProviderIdSchema,
})

export type CurrentUserAuthAccount = v.InferOutput<typeof CurrentUserAuthAccountSchema>

export const LinkedAuthAccountSchema = v.object({
  provider: IdentityProviderIdSchema,
  provider_display_name: v.string(),
  username: v.string(),
})

export type LinkedAuthAccount = v.InferOutput<typeof LinkedAuthAccountSchema>

export const UpdateUserInfoRequestSchema = v.object({
  email: v.optional(v.string()),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  image: v.optional(
    v.pipe(
      v.string(),
      v.description('DEPRECATED. This field is ignored.\n'),
      v.metadata({ deprecated: true }),
    ),
  ),
  first_name: v.optional(v.string()),
  last_name: v.optional(v.string()),
  password: v.optional(v.string()),
  new_password: v.optional(v.string()),
})

export type UpdateUserInfoRequest = v.InferOutput<typeof UpdateUserInfoRequestSchema>

export const CurrentUserInfoResponseSchema = v.object({
  active_seconds_limit: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'Control plane observes active endpoints of a user this amount of wall-clock time.\n',
    ),
  ),
  billing_account: BillingAccountSchema,
  auth_accounts: v.array(CurrentUserAuthAccountSchema),
  email: v.string(),
  id: v.string(),
  image: v.string(),
  login: v.pipe(
    v.string(),
    v.description('DEPRECATED. Use `email` field.\n'),
    v.metadata({ deprecated: true }),
  ),
  name: v.string(),
  last_name: v.string(),
  projects_limit: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  branches_limit: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  max_autoscaling_limit: ComputeUnitSchema,
  compute_seconds_limit: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  plan: v.string(),
})

export type CurrentUserInfoResponse = v.InferOutput<typeof CurrentUserInfoResponseSchema>

export const ConvertUserToOrgRequestSchema = v.object({
  name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type ConvertUserToOrgRequest = v.InferOutput<typeof ConvertUserToOrgRequestSchema>

export const CurrentUserInfoAuthResponseSchema = v.object({
  password_stored: v.boolean(),
  auth_accounts: v.array(CurrentUserAuthAccountSchema),
  linked_accounts: v.array(LinkedAuthAccountSchema),
  provider: v.string(),
})

export type CurrentUserInfoAuthResponse = v.InferOutput<typeof CurrentUserInfoAuthResponseSchema>

export const TransferProjectsToOrganizationRequestSchema = v.object({
  org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
  project_ids: v.pipe(
    v.pipe(
      v.array(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
      v.minLength(1),
      v.maxLength(400),
    ),
    v.description('The list of projects ids to transfer. Maximum of 400 project ids'),
  ),
})

export type TransferProjectsToOrganizationRequest = v.InferOutput<
  typeof TransferProjectsToOrganizationRequestSchema
>

export const VerifyUserPasswordRequestSchema = v.object({ password: v.string() })

export type VerifyUserPasswordRequest = v.InferOutput<typeof VerifyUserPasswordRequestSchema>

export const HealthCheckSchema = v.pipe(
  v.object({ status: v.pipe(v.string(), v.description('Service status')) }),
  v.metadata({ examples: [{ status: 'ok' }] }),
)

export type HealthCheck = v.InferOutput<typeof HealthCheckSchema>

export const LimitsUnsatisfiedResponseSchema = v.pipe(
  v.object({
    limits: v.array(v.object({ name: v.string(), expected: v.string(), actual: v.string() })),
  }),
  v.metadata({
    examples: [
      {
        limits: [
          { name: 'projects_count', actual: '2', expected: '1' },
          { name: 'subscription_type', actual: 'launch', expected: 'scale' },
        ],
      },
    ],
  }),
)

export type LimitsUnsatisfiedResponse = v.InferOutput<typeof LimitsUnsatisfiedResponseSchema>

export const ProjectsWithIntegrationResponseSchema = v.pipe(
  v.object({
    projects: v.array(
      v.object({ id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)), integration: v.string() }),
    ),
  }),
  v.metadata({
    examples: [
      {
        projects: [
          { id: 'round-frog-53611540', integration: 'github' },
          { id: 'long-leaf-72329067', integration: 'vercel' },
          { id: 'shrill-bush-06966719', integration: 'outerbase' },
        ],
      },
    ],
  }),
)

export type ProjectsWithIntegrationResponse = v.InferOutput<
  typeof ProjectsWithIntegrationResponseSchema
>

export const UserDeletionConditionNameSchema = v.picklist([
  'project_count',
  'org_admin_membership_count',
  'subscription_type',
])

export type UserDeletionConditionName = v.InferOutput<typeof UserDeletionConditionNameSchema>

export const OrgDeletionConditionNameSchema = v.literal('project_count')

export type OrgDeletionConditionName = v.InferOutput<typeof OrgDeletionConditionNameSchema>

export const IdentitySupportedAuthProviderSchema = v.picklist(['mock', 'stack'])

export type IdentitySupportedAuthProvider = v.InferOutput<
  typeof IdentitySupportedAuthProviderSchema
>

export const IdentityIntegrationSchema = v.object({
  auth_provider: v.string(),
  auth_provider_project_id: v.string(),
  branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
  db_name: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type IdentityIntegration = v.InferOutput<typeof IdentityIntegrationSchema>

export const ListProjectIdentityIntegrationsResponseSchema = v.object({
  data: v.array(IdentityIntegrationSchema),
})

export type ListProjectIdentityIntegrationsResponse = v.InferOutput<
  typeof ListProjectIdentityIntegrationsResponseSchema
>

export const ErrorCodeSchema = v.string()

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const GeneralErrorSchema = v.pipe(
  v.object({
    request_id: v.optional(v.string()),
    code: ErrorCodeSchema,
    message: v.pipe(v.string(), v.description('Error message')),
  }),
  v.description('General Error'),
)

export type GeneralError = v.InferOutput<typeof GeneralErrorSchema>

export const BranchOperationsSchema = v.intersect([BranchResponseSchema, OperationsResponseSchema])

export type BranchOperations = v.InferOutput<typeof BranchOperationsSchema>

export const EndpointOperationsSchema = v.intersect([
  EndpointResponseSchema,
  OperationsResponseSchema,
])

export type EndpointOperations = v.InferOutput<typeof EndpointOperationsSchema>

export const DatabaseOperationsSchema = v.intersect([
  DatabaseResponseSchema,
  OperationsResponseSchema,
])

export type DatabaseOperations = v.InferOutput<typeof DatabaseOperationsSchema>

export const RoleOperationsSchema = v.intersect([RoleResponseSchema, OperationsResponseSchema])

export type RoleOperations = v.InferOutput<typeof RoleOperationsSchema>

export const JWKSCreationOperationSchema = v.intersect([
  JWKSResponseSchema,
  OperationsResponseSchema,
])

export type JWKSCreationOperation = v.InferOutput<typeof JWKSCreationOperationSchema>

export const SupportTicketSeveritySchema = v.picklist(['low', 'normal', 'high', 'critical'])

export type SupportTicketSeverity = v.InferOutput<typeof SupportTicketSeveritySchema>

export const AnnotationObjectDataSchema = v.object({ type: v.string(), id: v.string() })

export type AnnotationObjectData = v.InferOutput<typeof AnnotationObjectDataSchema>

export const AnnotationValueDataSchema = v.pipe(
  v.record(
    v.string(),
    v.pipe(v.string(), v.metadata({ examples: [{ 'github-commit-ref': 'github-branch-name' }] })),
  ),
  v.description('Annotation properties.'),
)

export type AnnotationValueData = v.InferOutput<typeof AnnotationValueDataSchema>

export const AnnotationDataSchema = v.object({
  object: AnnotationObjectDataSchema,
  value: AnnotationValueDataSchema,
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updated_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type AnnotationData = v.InferOutput<typeof AnnotationDataSchema>

export const AnnotationCreateValueRequestSchema = v.partial(
  v.object({ annotation_value: AnnotationValueDataSchema }),
)

export type AnnotationCreateValueRequest = v.InferOutput<typeof AnnotationCreateValueRequestSchema>

export const AnnotationResponseSchema = v.object({ annotation: AnnotationDataSchema })

export type AnnotationResponse = v.InferOutput<typeof AnnotationResponseSchema>

export const AnnotationsMapResponseSchema = v.object({
  annotations: v.record(v.string(), AnnotationDataSchema),
})

export type AnnotationsMapResponse = v.InferOutput<typeof AnnotationsMapResponseSchema>

export const ProjectsApplicationsMapResponseSchema = v.pipe(
  v.object({
    applications: v.record(v.string(), v.array(v.picklist(['vercel', 'github', 'datadog']))),
  }),
  v.description(
    'A map where key is a project ID and a value is a list of installed applications.\n',
  ),
  v.metadata({ examples: [{ 'winter-boat-259881': ['vercel', 'github', 'datadog'] }] }),
)

export type ProjectsApplicationsMapResponse = v.InferOutput<
  typeof ProjectsApplicationsMapResponseSchema
>

export const ProjectsIntegrationsMapResponseSchema = v.pipe(
  v.object({
    integrations: v.record(v.string(), v.array(v.picklist(['vercel', 'github', 'datadog']))),
  }),
  v.description(
    'A map where key is a project ID and a value is a list of installed integrations.\n',
  ),
  v.metadata({ examples: [{ 'winter-boat-259881': ['vercel', 'github', 'datadog'] }] }),
)

export type ProjectsIntegrationsMapResponse = v.InferOutput<
  typeof ProjectsIntegrationsMapResponseSchema
>

export const CursorPaginationSchema = v.pipe(
  v.partial(
    v.object({
      next: v.string(),
      previous: v.string(),
      sort_by: v.string(),
      sort_order: v.string(),
    }),
  ),
  v.description(
    'To paginate the response, issue an initial request with `limit` value. Then, add the value returned in the response `.pagination.next` attribute into the request under the `cursor` query parameter to the subsequent request to retrieve next page in pagination. Using `.pagination.previous` as cursor will return the previous page. The contents on cursor `next` and `previous` are opaque, clients are not expected to make any assumptions on the format of the data inside the cursor.',
  ),
)

export type CursorPagination = v.InferOutput<typeof CursorPaginationSchema>

export const CursorPaginationResponseSchema = v.partial(
  v.object({ pagination: CursorPaginationSchema }),
)

export type CursorPaginationResponse = v.InferOutput<typeof CursorPaginationResponseSchema>

export const CursorParamParamsSchema = v.string()
export const LimitParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(1),
  v.maxValue(10000),
)
export const SortOrderParamParamsSchema = v.optional(v.picklist(['asc', 'desc']), 'desc')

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
      schema: v.intersect([OperationsResponseSchema, PaginationResponseSchema]),
    },
  },
}
export const CreatedProjectResponse = {
  description:
    'Created a project.\nThe project includes a connection URI with a database, password, and role.\nAt least one non-protected role is created with a password.\nWait until the operations are finished before attempting to connect to a project database.\n',
  content: {
    'application/json': {
      schema: v.intersect([
        ProjectResponseSchema,
        ConnectionURIsResponseSchema,
        RolesResponseSchema,
        DatabasesResponseSchema,
        OperationsResponseSchema,
        BranchResponseSchema,
        EndpointsResponseSchema,
      ]),
    },
  },
}
export const CreatedBranchResponse = {
  description: 'Created a branch. An endpoint is only created if it was specified in the request.',
  content: {
    'application/json': {
      schema: v.intersect([
        BranchResponseSchema,
        EndpointsResponseSchema,
        OperationsResponseSchema,
        RolesResponseSchema,
        DatabasesResponseSchema,
        ConnectionURIsOptionalResponseSchema,
      ]),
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
  response: v.pipe(
    v.array(ApiKeysListResponseItemSchema),
    v.metadata({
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
  ),
})

export const postApiKeysHandler = defineHandler({
  json: ApiKeyCreateRequestSchema,
  response: ApiKeyCreateResponseSchema,
})

export const deleteApiKeysKeyIdHandler = defineHandler({
  param: v.object({
    key_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ApiKeyRevokeResponseSchema,
})

export const getProjectsProjectIdOperationsOperationIdHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    operation_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationResponseSchema,
})

export const getProjectsHandler = defineHandler({
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 400 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(400),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    search: v.optional(v.string()),
    org_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
    timeout: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: v.intersect([
    ProjectsResponseSchema,
    PaginationResponseSchema,
    ProjectsApplicationsMapResponseSchema,
    ProjectsIntegrationsMapResponseSchema,
  ]),
})

export const postProjectsHandler = defineHandler({
  json: ProjectCreateRequestSchema,
  response: v.intersect([
    ProjectResponseSchema,
    ConnectionURIsResponseSchema,
    RolesResponseSchema,
    DatabasesResponseSchema,
    OperationsResponseSchema,
    BranchResponseSchema,
    EndpointsResponseSchema,
  ]),
})

export const getProjectsSharedHandler = defineHandler({
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 400 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(400),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    search: v.optional(v.string()),
  }),
  response: v.intersect([ProjectsResponseSchema, PaginationResponseSchema]),
})

export const getProjectsProjectIdHandler = defineHandler({
  param: v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }),
  response: ProjectResponseSchema,
})

export const deleteProjectsProjectIdHandler = defineHandler({
  param: v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }),
  response: ProjectResponseSchema,
})

export const patchProjectsProjectIdHandler = defineHandler({
  param: v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }),
  json: ProjectUpdateRequestSchema,
  response: v.intersect([ProjectResponseSchema, OperationsResponseSchema]),
})

export const getProjectsProjectIdOperationsHandler = defineHandler({
  param: v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }),
  query: v.partial(
    v.object({
      cursor: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    }),
  ),
  response: v.intersect([OperationsResponseSchema, PaginationResponseSchema]),
})

export const getProjectsProjectIdPermissionsHandler = defineHandler({
  param: v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }),
  response: ProjectPermissionsSchema,
})

export const postProjectsProjectIdPermissionsHandler = defineHandler({
  param: v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }),
  json: GrantPermissionToProjectRequestSchema,
  response: ProjectPermissionSchema,
})

export const deleteProjectsProjectIdPermissionsPermissionIdHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    permission_id: v.string(),
  }),
  response: ProjectPermissionSchema,
})

export const getProjectsProjectIdJwksHandler = defineHandler({
  param: v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }),
  response: ProjectJWKSResponseSchema,
})

export const postProjectsProjectIdJwksHandler = defineHandler({
  param: v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }),
  json: AddProjectJWKSRequestSchema,
  response: JWKSCreationOperationSchema,
})

export const deleteProjectsProjectIdJwksJwksIdHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    jwks_id: v.string(),
  }),
  response: JWKSSchema,
})

export const getProjectsProjectIdConnectionUriHandler = defineHandler({
  param: v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }),
  query: v.object({
    branch_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
    endpoint_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
    database_name: v.string(),
    role_name: v.string(),
    pooled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: ConnectionURIResponseSchema,
})

export const getProjectsProjectIdBranchesHandler = defineHandler({
  param: v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }),
  query: v.object({
    search: v.optional(v.string()),
    sort_by: v.optional(v.picklist(['name', 'created_at', 'updated_at']), 'updated_at'),
    cursor: v.optional(v.string()),
    sort_order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(10000),
      ),
    ),
  }),
  response: v.intersect([
    BranchesResponseSchema,
    AnnotationsMapResponseSchema,
    CursorPaginationResponseSchema,
  ]),
})

export const postProjectsProjectIdBranchesHandler = defineHandler({
  param: v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }),
  json: v.intersect([BranchCreateRequestSchema, AnnotationCreateValueRequestSchema]),
  response: v.intersect([
    BranchResponseSchema,
    EndpointsResponseSchema,
    OperationsResponseSchema,
    RolesResponseSchema,
    DatabasesResponseSchema,
    ConnectionURIsOptionalResponseSchema,
  ]),
})

export const getProjectsProjectIdBranchesCountHandler = defineHandler({
  param: v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }),
  query: v.partial(v.object({ search: v.string() })),
  response: BranchesCountResponseSchema,
})

export const getProjectsProjectIdBranchesBranchIdHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
  }),
  response: v.intersect([BranchResponseSchema, AnnotationResponseSchema]),
})

export const deleteProjectsProjectIdBranchesBranchIdHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
  }),
  response: BranchOperationsSchema,
})

export const patchProjectsProjectIdBranchesBranchIdHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
  }),
  json: BranchUpdateRequestSchema,
  response: BranchOperationsSchema,
})

export const postProjectsProjectIdBranchesBranchIdRestoreHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
  }),
  json: BranchRestoreRequestSchema,
  response: BranchOperationsSchema,
})

export const getProjectsProjectIdBranchesBranchIdSchemaHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
  }),
  query: v.object({
    db_name: v.string(),
    lsn: v.optional(v.string()),
    timestamp: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-11-30T20:09:48Z'] }),
      ),
    ),
  }),
  response: BranchSchemaResponseSchema,
})

export const getProjectsProjectIdBranchesBranchIdCompareSchemaHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
  }),
  query: v.object({
    base_branch_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
    db_name: v.string(),
    lsn: v.optional(v.string()),
    timestamp: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-11-30T20:09:48Z'] }),
      ),
    ),
    base_lsn: v.optional(v.string()),
    base_timestamp: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-11-30T20:09:48Z'] }),
      ),
    ),
  }),
  response: BranchSchemaCompareResponseSchema,
})

export const postProjectsProjectIdBranchesBranchIdSetAsDefaultHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
  }),
  response: BranchOperationsSchema,
})

export const getProjectsProjectIdBranchesBranchIdEndpointsHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
  }),
  response: EndpointsResponseSchema,
})

export const getProjectsProjectIdBranchesBranchIdDatabasesHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
  }),
  response: DatabasesResponseSchema,
})

export const postProjectsProjectIdBranchesBranchIdDatabasesHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
  }),
  json: DatabaseCreateRequestSchema,
  response: DatabaseOperationsSchema,
})

export const getProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    database_name: v.string(),
  }),
  response: DatabaseResponseSchema,
})

export const deleteProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    database_name: v.string(),
  }),
  response: DatabaseOperationsSchema,
})

export const patchProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    database_name: v.string(),
  }),
  json: DatabaseUpdateRequestSchema,
  response: DatabaseOperationsSchema,
})

export const getProjectsProjectIdBranchesBranchIdRolesHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
  }),
  response: RolesResponseSchema,
})

export const postProjectsProjectIdBranchesBranchIdRolesHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
  }),
  json: RoleCreateRequestSchema,
  response: RoleOperationsSchema,
})

export const getProjectsProjectIdBranchesBranchIdRolesRoleNameHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    role_name: v.string(),
  }),
  response: RoleResponseSchema,
})

export const deleteProjectsProjectIdBranchesBranchIdRolesRoleNameHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    role_name: v.string(),
  }),
  response: RoleOperationsSchema,
})

export const getProjectsProjectIdBranchesBranchIdRolesRoleNameRevealPasswordHandler = defineHandler(
  {
    param: v.object({
      project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      role_name: v.string(),
    }),
    response: RolePasswordResponseSchema,
  },
)

export const postProjectsProjectIdBranchesBranchIdRolesRoleNameResetPasswordHandler = defineHandler(
  {
    param: v.object({
      project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      role_name: v.string(),
    }),
    response: RoleOperationsSchema,
  },
)

export const getProjectsProjectIdVpcEndpointsHandler = defineHandler({
  param: v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }),
  response: VPCEndpointsResponseSchema,
})

export const postProjectsProjectIdVpcEndpointsVpcEndpointIdHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    vpc_endpoint_id: v.string(),
  }),
  json: VPCEndpointAssignmentSchema,
})

export const deleteProjectsProjectIdVpcEndpointsVpcEndpointIdHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    vpc_endpoint_id: v.string(),
  }),
})

export const getProjectsProjectIdEndpointsHandler = defineHandler({
  param: v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }),
  response: EndpointsResponseSchema,
})

export const postProjectsProjectIdEndpointsHandler = defineHandler({
  param: v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }),
  json: EndpointCreateRequestSchema,
  response: EndpointOperationsSchema,
})

export const getProjectsProjectIdEndpointsEndpointIdHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
  }),
  response: EndpointResponseSchema,
})

export const deleteProjectsProjectIdEndpointsEndpointIdHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
  }),
  response: EndpointOperationsSchema,
})

export const patchProjectsProjectIdEndpointsEndpointIdHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
  }),
  json: EndpointUpdateRequestSchema,
  response: EndpointOperationsSchema,
})

export const postProjectsProjectIdEndpointsEndpointIdStartHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
  }),
  response: EndpointOperationsSchema,
})

export const postProjectsProjectIdEndpointsEndpointIdSuspendHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
  }),
  response: EndpointOperationsSchema,
})

export const postProjectsProjectIdEndpointsEndpointIdRestartHandler = defineHandler({
  param: v.object({
    project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
  }),
  response: EndpointOperationsSchema,
})

export const getConsumptionHistoryAccountHandler = defineHandler({
  query: v.object({
    from: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    to: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    granularity: ConsumptionHistoryGranularitySchema,
    org_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
    include_v1_metrics: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: ConsumptionHistoryPerAccountResponseSchema,
})

export const getConsumptionHistoryProjectsHandler = defineHandler({
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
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
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    project_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.regex(/^([a-z0-9-]{1,60}(,[a-z0-9-]{1,60}){0,99})?$/))),
        v.minLength(0),
        v.maxLength(100),
      ),
    ),
    from: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    to: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    granularity: ConsumptionHistoryGranularitySchema,
    org_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
    include_v1_metrics: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: v.intersect([ConsumptionHistoryPerProjectResponseSchema, PaginationResponseSchema]),
})

export const getOrganizationsOrgIdHandler = defineHandler({
  param: v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }),
  response: OrganizationSchema,
})

export const getOrganizationsOrgIdApiKeysHandler = defineHandler({
  param: v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }),
  response: v.pipe(
    v.array(OrgApiKeysListResponseItemSchema),
    v.metadata({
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
  ),
})

export const postOrganizationsOrgIdApiKeysHandler = defineHandler({
  param: v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }),
  json: OrgApiKeyCreateRequestSchema,
  response: OrgApiKeyCreateResponseSchema,
})

export const deleteOrganizationsOrgIdApiKeysKeyIdHandler = defineHandler({
  param: v.object({
    org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    key_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: OrgApiKeyRevokeResponseSchema,
})

export const getOrganizationsOrgIdMembersHandler = defineHandler({
  param: v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }),
  response: OrganizationMembersResponseSchema,
})

export const getOrganizationsOrgIdMembersMemberIdHandler = defineHandler({
  param: v.object({
    org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    member_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: MemberSchema,
})

export const deleteOrganizationsOrgIdMembersMemberIdHandler = defineHandler({
  param: v.object({
    org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    member_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: EmptyResponseSchema,
})

export const patchOrganizationsOrgIdMembersMemberIdHandler = defineHandler({
  param: v.object({
    org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    member_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: OrganizationMemberUpdateRequestSchema,
  response: MemberSchema,
})

export const getOrganizationsOrgIdInvitationsHandler = defineHandler({
  param: v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }),
  response: OrganizationInvitationsResponseSchema,
})

export const postOrganizationsOrgIdInvitationsHandler = defineHandler({
  param: v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }),
  json: OrganizationInvitesCreateRequestSchema,
  response: OrganizationInvitationsResponseSchema,
})

export const getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsHandler = defineHandler({
  param: v.object({
    org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
    region_id: v.string(),
  }),
  response: VPCEndpointsResponseSchema,
})

export const getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdHandler = defineHandler(
  {
    param: v.object({
      org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      region_id: v.string(),
      vpc_endpoint_id: v.string(),
    }),
    response: VPCEndpointDetailsSchema,
  },
)

export const postOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdHandler =
  defineHandler({
    param: v.object({
      org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      region_id: v.string(),
      vpc_endpoint_id: v.string(),
    }),
    json: VPCEndpointAssignmentSchema,
  })

export const deleteOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdHandler =
  defineHandler({
    param: v.object({
      org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      region_id: v.string(),
      vpc_endpoint_id: v.string(),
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
