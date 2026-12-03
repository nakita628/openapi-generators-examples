import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const FeaturesSchema = Schema.Record(Schema.String, Schema.Boolean)

export type Features = Schema.Schema.Type<typeof FeaturesSchema>

export const FeatureFlagsSchema = Schema.Record(
  Schema.String,
  Schema.Union([Schema.Boolean, Schema.String]),
)

export type FeatureFlags = Schema.Schema.Type<typeof FeatureFlagsSchema>

export const ComputeUnitSchema = Schema.Number.check(Schema.isGreaterThanOrEqualTo(0.25))

export type ComputeUnit = Schema.Schema.Type<typeof ComputeUnitSchema>

export const ProvisionerSchema = Schema.String.annotate({
  description:
    'The Neon compute provisioner.\nSpecify the `k8s-neonvm` provisioner to create a compute endpoint that supports Autoscaling.\n\nProvisioner can be one of the following values:\n* k8s-pod\n* k8s-neonvm\n\nClients must expect, that any string value that is not documented in the description above should be treated as a error. UNKNOWN value if safe to treat as an error too.\n',
})

export type Provisioner = Schema.Schema.Type<typeof ProvisionerSchema>

export const PaginationSchema = Schema.StructWithRest(
  Schema.Struct({
    cursor: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['limit'].every((key) => key in input)))
  .annotate({
    description:
      'Cursor based pagination is used. The user must pass the cursor as is to the backend.\nFor more information about cursor based pagination, see\nhttps://learn.microsoft.com/en-us/ef/core/querying/pagination#keyset-pagination\n',
    jsonSchemaExamples: [{ cursor: '2022-12-07T00:45:05.262011Z' }],
  })

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const PaginationResponseSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
})

export type PaginationResponse = Schema.Schema.Type<typeof PaginationResponseSchema>

export const EmptyResponseSchema = Schema.Struct({}).annotate({ description: 'Empty response.' })

export type EmptyResponse = Schema.Schema.Type<typeof EmptyResponseSchema>

export const AddProjectJWKSRequestSchema = Schema.Struct({
  jwks_url: Schema.String.annotate({ description: 'The URL that lists the JWKS' }),
  provider_name: Schema.String.annotate({
    description: 'The name of the authentication provider (e.g., Clerk, Stytch, Auth0)',
  }),
  branch_id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
      description: 'Branch ID',
    }),
  ),
  jwt_audience: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the required JWT Audience to be used' }),
  ),
  role_names: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1), Schema.isMaxLength(10))
    .annotate({ description: 'The roles the JWKS should be mapped to' }),
}).annotate({ description: 'Add a new JWKS to a specific endpoint of a project' })

export type AddProjectJWKSRequest = Schema.Schema.Type<typeof AddProjectJWKSRequestSchema>

export const JWKSSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'JWKS ID' }),
  project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
    description: 'Project ID',
  }),
  branch_id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
      description: 'Branch ID',
    }),
  ),
  jwks_url: Schema.String.annotate({ description: 'The URL that lists the JWKS' }),
  provider_name: Schema.String.annotate({
    description: 'The name of the authentication provider (e.g., Clerk, Stytch, Auth0)',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time when the JWKS was created' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time when the JWKS was last modified' }),
  jwt_audience: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the required JWT Audience to be used' }),
  ),
})

export type JWKS = Schema.Schema.Type<typeof JWKSSchema>

export const ProjectJWKSResponseSchema = Schema.Struct({ jwks: Schema.Array(JWKSSchema) }).annotate(
  { description: 'The list of configured JWKS definitions for a project' },
)

export type ProjectJWKSResponse = Schema.Schema.Type<typeof ProjectJWKSResponseSchema>

export const ApiKeyCreateRequestSchema = Schema.Struct({
  key_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description: 'A user-specified API key name. This value is required when creating an API key.',
  }),
})

export type ApiKeyCreateRequest = Schema.Schema.Type<typeof ApiKeyCreateRequestSchema>

export const OrgApiKeyCreateRequestSchema = (() => {
  const M0 = ApiKeyCreateRequestSchema
  const M1 = Schema.Struct({
    project_id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
        description: 'If set, the API key can access only this project',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type OrgApiKeyCreateRequest = Schema.Schema.Type<typeof OrgApiKeyCreateRequestSchema>

export const ApiKeyCreateResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The API key ID' }),
  key: Schema.String.annotate({
    description: 'The generated 64-bit token required to access the Neon API',
  }),
  name: Schema.String.annotate({ description: 'The user-specified API key name' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'A timestamp indicating when the API key was created' }),
  created_by: Schema.String.check(Schema.isUUID()).annotate({
    description: 'ID of the user who created this API key',
  }),
})

export type ApiKeyCreateResponse = Schema.Schema.Type<typeof ApiKeyCreateResponseSchema>

export const OrgApiKeyCreateResponseSchema = (() => {
  const M0 = ApiKeyCreateResponseSchema
  const M1 = Schema.Struct({
    project_id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
        description: 'If set, the API key can access only this project',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type OrgApiKeyCreateResponse = Schema.Schema.Type<typeof OrgApiKeyCreateResponseSchema>

export const ApiKeyRevokeResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The API key ID' }),
  name: Schema.String.annotate({ description: 'The user-specified API key name' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'A timestamp indicating when the API key was created' }),
  created_by: Schema.String.check(Schema.isUUID()).annotate({
    description: 'ID of the user who created this API key',
  }),
  last_used_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'A timestamp indicating when the API was last used' }),
  ),
  last_used_from_addr: Schema.String.annotate({
    description: 'The IP address from which the API key was last used',
  }),
  revoked: Schema.Boolean.annotate({
    description: 'A `true` or `false` value indicating whether the API key is revoked',
  }),
})

export type ApiKeyRevokeResponse = Schema.Schema.Type<typeof ApiKeyRevokeResponseSchema>

export const OrgApiKeyRevokeResponseSchema = (() => {
  const M0 = ApiKeyRevokeResponseSchema
  const M1 = Schema.Struct({
    project_id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
        description: 'If set, the API key can access only this project',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type OrgApiKeyRevokeResponse = Schema.Schema.Type<typeof OrgApiKeyRevokeResponseSchema>

export const ApiKeyCreatorDataSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'ID of the user who created this API key',
  }),
  name: Schema.String.annotate({ description: 'The name of the user.' }),
  image: Schema.String.annotate({ description: "The URL to the user's avatar image." }),
}).annotate({ description: 'The user data of the user that created this API key.' })

export type ApiKeyCreatorData = Schema.Schema.Type<typeof ApiKeyCreatorDataSchema>

export const ApiKeysListResponseItemSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The API key ID' }),
  name: Schema.String.annotate({ description: 'The user-specified API key name' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'A timestamp indicating when the API key was created' }),
  created_by: ApiKeyCreatorDataSchema,
  last_used_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'A timestamp indicating when the API was last used' }),
  ),
  last_used_from_addr: Schema.String.annotate({
    description: 'The IP address from which the API key was last used',
  }),
})

export type ApiKeysListResponseItem = Schema.Schema.Type<typeof ApiKeysListResponseItemSchema>

export const OrgApiKeysListResponseItemSchema = (() => {
  const M0 = ApiKeysListResponseItemSchema
  const M1 = Schema.Struct({
    project_id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
        description: 'If set, the API key can access only this project',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type OrgApiKeysListResponseItem = Schema.Schema.Type<typeof OrgApiKeysListResponseItemSchema>

export const OperationActionSchema = Schema.Literals([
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
]).annotate({ description: 'The action performed by the operation' })

export type OperationAction = Schema.Schema.Type<typeof OperationActionSchema>

export const OperationStatusSchema = Schema.Literals([
  'scheduling',
  'running',
  'finished',
  'failed',
  'error',
  'cancelling',
  'cancelled',
  'skipped',
]).annotate({ description: 'The status of the operation' })

export type OperationStatus = Schema.Schema.Type<typeof OperationStatusSchema>

export const OperationSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The operation ID' }),
  project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
    description: 'The Neon project ID',
  }),
  branch_id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
      description: 'The branch ID',
    }),
  ),
  endpoint_id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
      description: 'The endpoint ID',
    }),
  ),
  action: OperationActionSchema,
  status: OperationStatusSchema,
  error: Schema.optionalKey(Schema.String.annotate({ description: 'The error that occured' })),
  failures_count: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of times the operation failed',
  }),
  retry_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'A timestamp indicating when the operation was last retried' }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'A timestamp indicating when the operation was created' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'A timestamp indicating when the operation status was last updated' }),
  total_duration_ms: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The total duration of the operation in milliseconds',
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const OperationResponseSchema = Schema.Struct({ operation: OperationSchema })

export type OperationResponse = Schema.Schema.Type<typeof OperationResponseSchema>

export const OperationsResponseSchema = Schema.Struct({ operations: Schema.Array(OperationSchema) })

export type OperationsResponse = Schema.Schema.Type<typeof OperationsResponseSchema>

export const PgSettingsDataSchema = Schema.Record(Schema.String, Schema.String).annotate({
  description: 'A raw representation of Postgres settings',
})

export type PgSettingsData = Schema.Schema.Type<typeof PgSettingsDataSchema>

export const PgbouncerSettingsDataSchema = Schema.Record(Schema.String, Schema.String).annotate({
  description: 'A raw representation of PgBouncer settings',
})

export type PgbouncerSettingsData = Schema.Schema.Type<typeof PgbouncerSettingsDataSchema>

export const SuspendTimeoutSecondsSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(
    Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    Schema.isGreaterThanOrEqualToBigInt(-1n),
    Schema.isLessThanOrEqualToBigInt(604800n),
  )
  .annotate({
    description:
      'Duration of inactivity in seconds after which the compute endpoint is\nautomatically suspended. The value `0` means use the default value.\nThe value `-1` means never suspend. The default value is `300` seconds (5 minutes).\nThe minimum value is `60` seconds (1 minute).\nThe maximum value is `604800` seconds (1 week). For more information, see\n[Scale to zero configuration](https://neon.tech/docs/manage/endpoints#scale-to-zero-configuration).\n',
  })

export type SuspendTimeoutSeconds = Schema.Schema.Type<typeof SuspendTimeoutSecondsSchema>

export const DefaultEndpointSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    pg_settings: Schema.optionalKey(PgSettingsDataSchema),
    pgbouncer_settings: Schema.optionalKey(PgbouncerSettingsDataSchema),
    autoscaling_limit_min_cu: Schema.optionalKey(
      ComputeUnitSchema.annotate({
        description:
          'The minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
      }),
    ),
    autoscaling_limit_max_cu: Schema.optionalKey(
      ComputeUnitSchema.annotate({
        description:
          'The maximum number of Compute Units. See [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
      }),
    ),
    suspend_timeout_seconds: Schema.optionalKey(SuspendTimeoutSecondsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          [
            'pg_settings',
            'pgbouncer_settings',
            'autoscaling_limit_min_cu',
            'autoscaling_limit_max_cu',
            'suspend_timeout_seconds',
          ].includes(key) || Schema.is(Schema.toEncoded(Schema.String))(value),
      ),
    ),
  )
  .annotate({ description: 'A collection of settings for a Neon endpoint' })

export type DefaultEndpointSettings = Schema.Schema.Type<typeof DefaultEndpointSettingsSchema>

export const ProjectQuotaSchema = Schema.Struct({
  active_time_seconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({
        description:
          "The total amount of wall-clock time allowed to be spent by the project's compute endpoints.\n",
      }),
  ),
  compute_time_seconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({
        description:
          "The total amount of CPU seconds allowed to be spent by the project's compute endpoints.\n",
      }),
  ),
  written_data_bytes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({ description: "Total amount of data written to all of a project's branches.\n" }),
  ),
  data_transfer_bytes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({
        description:
          "Total amount of data transferred from all of a project's branches using the proxy.\n",
      }),
  ),
  logical_size_bytes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({ description: "Limit on the logical size of every project's branch.\n" }),
  ),
}).annotate({
  description:
    "Per-project consumption quota. If the quota is exceeded, all active computes\nare automatically suspended and it will not be possible to start them with\nan API method call or incoming proxy connections. The only exception is\n`logical_size_bytes`, which is applied on per-branch basis, i.e., only the\ncompute on the branch that exceeds the `logical_size` quota will be suspended.\n\nQuotas are enforced based on per-project consumption metrics with the same names,\nwhich are reset at the end of each billing period (the first day of the month).\nLogical size is also an exception in this case, as it represents the total size\nof data stored in a branch, so it is not reset.\n\nA zero or empty quota value means 'unlimited'.\n",
})

export type ProjectQuota = Schema.Schema.Type<typeof ProjectQuotaSchema>

export const AllowedIpsSchema = Schema.Struct({
  ips: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of IP addresses that are allowed to connect to the endpoint.',
    }),
  ),
  protected_branches_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, the list will be applied only to protected branches.',
    }),
  ),
}).annotate({
  description:
    'A list of IP addresses that are allowed to connect to the compute endpoint.\nIf the list is empty or not set, all IP addresses are allowed.\nIf protected_branches_only is true, the list will be applied only to protected branches.\n',
})

export type AllowedIps = Schema.Schema.Type<typeof AllowedIpsSchema>

export const MaintenanceWindowSchema = Schema.Struct({
  weekdays: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
    description:
      'A list of weekdays when the maintenance window is active.\nEncoded as ints, where 1 - Monday, and 7 - Sunday.\n',
  }),
  start_time: Schema.String.annotate({
    description: 'Start time of the maintenance window, in the format of "HH:MM". Uses UTC.\n',
  }),
  end_time: Schema.String.annotate({
    description: 'End time of the maintenance window, in the format of "HH:MM". Uses UTC.\n',
  }),
}).annotate({
  description:
    "A maintenance window is a time period during which Neon may perform maintenance on the project's infrastructure.\nDuring this time, the project's compute endpoints may be unavailable and existing connections can be\ninterrupted.\n",
})

export type MaintenanceWindow = Schema.Schema.Type<typeof MaintenanceWindowSchema>

export const ProjectSettingsDataSchema = Schema.Struct({
  quota: Schema.optionalKey(ProjectQuotaSchema),
  allowed_ips: Schema.optionalKey(AllowedIpsSchema),
  enable_logical_replication: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Sets wal_level=logical for all compute endpoints in this project.\nAll active endpoints will be suspended.\nOnce enabled, logical replication cannot be disabled.\n',
    }),
  ),
  maintenance_window: Schema.optionalKey(MaintenanceWindowSchema),
  block_public_connections: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When set, connections from the public internet\nare disallowed. This supersedes the AllowedIPs list.\nThis parameter is under active development and its semantics may change in the future.\n',
    }),
  ),
  block_vpc_connections: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When set, connections using VPC endpoints are disallowed.\nThis parameter is under active development and its semantics may change in the future.\n',
    }),
  ),
})

export type ProjectSettingsData = Schema.Schema.Type<typeof ProjectSettingsDataSchema>

export const PgVersionSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(14),
  Schema.isLessThanOrEqualTo(17),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed(17)))
  .annotate({
    description:
      'The major Postgres version number. Currently supported versions are `14`, `15`, `16`, and `17`.',
  })

export type PgVersion = Schema.Schema.Type<typeof PgVersionSchema>

export const ProjectListItemSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
    description: 'The project ID',
  }),
  platform_id: Schema.String.annotate({
    description:
      'The cloud platform identifier. Currently, only AWS is supported, for which the identifier is `aws`.\n',
  }),
  region_id: Schema.String.annotate({ description: 'The region identifier\n' }),
  name: Schema.String.annotate({ description: 'The project name\n' }),
  provisioner: ProvisionerSchema,
  default_endpoint_settings: Schema.optionalKey(DefaultEndpointSettingsSchema),
  settings: Schema.optionalKey(ProjectSettingsDataSchema),
  pg_version: PgVersionSchema,
  proxy_host: Schema.String.annotate({
    description:
      'The proxy host for the project. This value combines the `region_id`, the `platform_id`, and the Neon domain (`neon.tech`).\n',
  }),
  branch_logical_size_limit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The logical size limit for a branch. The value is in MiB.\n' }),
  branch_logical_size_limit_bytes: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The logical size limit for a branch. The value is in B.\n' }),
  store_passwords: Schema.Boolean.annotate({
    description:
      'Whether or not passwords are stored for roles in the Neon project. Storing passwords facilitates access to Neon features that require authorization.\n',
  }),
  active_time: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({
      description:
        'Control plane observed endpoints of this project being active this amount of wall-clock time.\n',
    }),
  cpu_used_sec: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'DEPRECATED. Use data from the getProject endpoint instead.\n',
      jsonSchemaDeprecated: true,
    }),
  maintenance_starts_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'A timestamp indicating when project maintenance begins. If set, the project is placed into maintenance mode at this time.\n',
    }),
  ),
  creation_source: Schema.String.annotate({ description: 'The project creation source\n' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'A timestamp indicating when the project was created\n' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'A timestamp indicating when the project was last updated\n' }),
  synthetic_storage_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The current space occupied by the project in storage, in bytes. Synthetic storage size combines the logical data size and Write-Ahead Log (WAL) size for all branches in a project.\n',
      }),
  ),
  quota_reset_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'DEPRECATED. Use `consumption_period_end` from the getProject endpoint instead.\nA timestamp indicating when the project quota resets\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  owner_id: Schema.String,
  compute_last_active_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The most recent time when any endpoint of this project was active.\n\nOmitted when observed no actitivy for endpoints of this project.\n',
    }),
  ),
  org_id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
      description:
        'Organization id if a project belongs to organization.\nPermissions for the project will be given to organization members as defined by the organization admins.\nThe permissions of the project do not depend on the user that created the project if a project belongs to an organization.\n',
    }),
  ),
}).annotate({
  description:
    'Essential data about the project. Full data is available at the getProject endpoint.\n',
  jsonSchemaExamples: [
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

export type ProjectListItem = Schema.Schema.Type<typeof ProjectListItemSchema>

export const BillingSubscriptionTypeSchema = Schema.Literals([
  'UNKNOWN',
  'direct_sales',
  'aws_marketplace',
  'free_v2',
  'launch',
  'scale',
  'business',
  'vercel_pg_legacy',
]).annotate({
  description:
    'Type of subscription to Neon Cloud.\nNotice that for users without billing account this will be "UNKNOWN"\n',
})

export type BillingSubscriptionType = Schema.Schema.Type<typeof BillingSubscriptionTypeSchema>

export const ProjectOwnerDataSchema = Schema.Struct({
  email: Schema.String,
  name: Schema.String,
  branches_limit: Schema.Number.check(Schema.isInt()),
  subscription_type: BillingSubscriptionTypeSchema,
})

export type ProjectOwnerData = Schema.Schema.Type<typeof ProjectOwnerDataSchema>

export const ProjectSchema = Schema.Struct({
  data_storage_bytes_hour: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({
      description:
        'Bytes-Hour. Project consumed that much storage hourly during the billing period. The value has some lag.\nThe value is reset at the beginning of each billing period.\n',
    }),
  data_transfer_bytes: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({
      description:
        'Bytes. Egress traffic from the Neon cloud to the client for given project over the billing period.\nIncludes deleted endpoints. The value has some lag. The value is reset at the beginning of each billing period.\n',
    }),
  written_data_bytes: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({
      description:
        'Bytes. Amount of WAL that travelled through storage for given project across all branches.\nThe value has some lag. The value is reset at the beginning of each billing period.\n',
    }),
  compute_time_seconds: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({
      description:
        "Seconds. The number of CPU seconds used by the project's compute endpoints, including compute endpoints that have been deleted.\nThe value has some lag. The value is reset at the beginning of each billing period.\nExamples:\n1. An endpoint that uses 1 CPU for 1 second is equal to `compute_time=1`.\n2. An endpoint that uses 2 CPUs simultaneously for 1 second is equal to `compute_time=2`.\n",
    }),
  active_time_seconds: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({
      description:
        'Seconds. Control plane observed endpoints of this project being active this amount of wall-clock time.\nThe value has some lag.\nThe value is reset at the beginning of each billing period.\n',
    }),
  cpu_used_sec: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'DEPRECATED, use compute_time instead.\n',
      jsonSchemaDeprecated: true,
    }),
  id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
    description: 'The project ID',
  }),
  platform_id: Schema.String.annotate({
    description:
      'The cloud platform identifier. Currently, only AWS is supported, for which the identifier is `aws`.\n',
  }),
  region_id: Schema.String.annotate({ description: 'The region identifier\n' }),
  name: Schema.String.annotate({ description: 'The project name\n' }),
  provisioner: ProvisionerSchema,
  default_endpoint_settings: Schema.optionalKey(DefaultEndpointSettingsSchema),
  settings: Schema.optionalKey(ProjectSettingsDataSchema),
  pg_version: PgVersionSchema,
  proxy_host: Schema.String.annotate({
    description:
      'The proxy host for the project. This value combines the `region_id`, the `platform_id`, and the Neon domain (`neon.tech`).\n',
  }),
  branch_logical_size_limit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The logical size limit for a branch. The value is in MiB.\n' }),
  branch_logical_size_limit_bytes: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The logical size limit for a branch. The value is in B.\n' }),
  store_passwords: Schema.Boolean.annotate({
    description:
      'Whether or not passwords are stored for roles in the Neon project. Storing passwords facilitates access to Neon features that require authorization.\n',
  }),
  maintenance_starts_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'A timestamp indicating when project maintenance begins. If set, the project is placed into maintenance mode at this time.\n',
    }),
  ),
  creation_source: Schema.String.annotate({ description: 'The project creation source\n' }),
  history_retention_seconds: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The number of seconds to retain the shared history for all branches in this project. The default for all plans is 1 day (86400 seconds).\n',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'A timestamp indicating when the project was created\n' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'A timestamp indicating when the project was last updated\n' }),
  synthetic_storage_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The current space occupied by the project in storage, in bytes. Synthetic storage size combines the logical data size and Write-Ahead Log (WAL) size for all branches in a project.\n',
      }),
  ),
  consumption_period_start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'A date-time indicating when Neon Cloud started measuring consumption for current consumption period.\n',
  }),
  consumption_period_end: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'A date-time indicating when Neon Cloud plans to stop measuring consumption for current consumption period.\n',
  }),
  quota_reset_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'DEPRECATED. Use `consumption_period_end` from the getProject endpoint instead.\nA timestamp indicating when the project quota resets.\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  owner_id: Schema.String,
  owner: Schema.optionalKey(ProjectOwnerDataSchema),
  compute_last_active_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The most recent time when any endpoint of this project was active.\n\nOmitted when observed no actitivy for endpoints of this project.\n',
    }),
  ),
  org_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/))),
}).annotate({
  jsonSchemaExamples: [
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

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const ProjectCreateRequestSchema = Schema.Struct({
  project: Schema.Struct({
    settings: Schema.optionalKey(ProjectSettingsDataSchema),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The project name' })),
    branch: Schema.optionalKey(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The default branch name. If not specified, the default branch name, `main`, will be used.\n',
          }),
        ),
        role_name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The role name. If not specified, the default role name, `{database_name}_owner`, will be used.\n',
          }),
        ),
        database_name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The database name. If not specified, the default database name, `neondb`, will be used.\n',
          }),
        ),
      }),
    ),
    autoscaling_limit_min_cu: Schema.optionalKey(
      ComputeUnitSchema.annotate({
        description:
          'DEPRECATED, use default_endpoint_settings.autoscaling_limit_min_cu instead.\n\nThe minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
        jsonSchemaDeprecated: true,
      }),
    ),
    autoscaling_limit_max_cu: Schema.optionalKey(
      ComputeUnitSchema.annotate({
        description:
          'DEPRECATED, use default_endpoint_settings.autoscaling_limit_max_cu instead.\n\nThe maximum number of Compute Units. See [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
        jsonSchemaDeprecated: true,
      }),
    ),
    provisioner: Schema.optionalKey(ProvisionerSchema),
    region_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The region identifier. Refer to our [Regions](https://neon.tech/docs/introduction/regions) documentation for supported regions. Values are specified in this format: `aws-us-east-1`\n',
      }),
    ),
    default_endpoint_settings: Schema.optionalKey(DefaultEndpointSettingsSchema),
    pg_version: Schema.optionalKey(PgVersionSchema),
    store_passwords: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether or not passwords are stored for roles in the Neon project. Storing passwords facilitates access to Neon features that require authorization.\n',
      }),
    ),
    history_retention_seconds: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2592000),
      ).annotate({
        description:
          'The number of seconds to retain the shared history for all branches in this project.\nThe default is 1 day (86400 seconds).\n',
      }),
    ),
    org_id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
        description:
          'Organization id in case the project created belongs to an organization.\nIf not present, project is owned by a user and not by org.\n',
      }),
    ),
  }),
})

export type ProjectCreateRequest = Schema.Schema.Type<typeof ProjectCreateRequestSchema>

export const ProjectUpdateRequestSchema = Schema.Struct({
  project: Schema.Struct({
    settings: Schema.optionalKey(ProjectSettingsDataSchema),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The project name' })),
    default_endpoint_settings: Schema.optionalKey(DefaultEndpointSettingsSchema),
    history_retention_seconds: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2592000),
      ).annotate({
        description:
          'The number of seconds to retain the shared history for all branches in this project.\nThe default is 1 day (604800 seconds).\n',
      }),
    ),
  }),
})

export type ProjectUpdateRequest = Schema.Schema.Type<typeof ProjectUpdateRequestSchema>

export const ProjectResponseSchema = Schema.Struct({ project: ProjectSchema })

export type ProjectResponse = Schema.Schema.Type<typeof ProjectResponseSchema>

export const ProjectsResponseSchema = Schema.Struct({
  projects: Schema.Array(ProjectListItemSchema),
  unavailable_project_ids: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/))).annotate({
      description:
        'A list of project IDs indicating which projects are known to exist, but whose details could not\nbe fetched within the requested (or implicit) time limit\n',
    }),
  ),
})

export type ProjectsResponse = Schema.Schema.Type<typeof ProjectsResponseSchema>

export const ProjectPermissionSchema = Schema.Struct({
  id: Schema.String,
  granted_to_email: Schema.String,
  granted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  revoked_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type ProjectPermission = Schema.Schema.Type<typeof ProjectPermissionSchema>

export const ProjectPermissionsSchema = Schema.Struct({
  project_permissions: Schema.Array(ProjectPermissionSchema),
})

export type ProjectPermissions = Schema.Schema.Type<typeof ProjectPermissionsSchema>

export const GrantPermissionToProjectRequestSchema = Schema.Struct({ email: Schema.String })

export type GrantPermissionToProjectRequest = Schema.Schema.Type<
  typeof GrantPermissionToProjectRequestSchema
>

export const ConsumptionHistoryPerTimeframeSchema = Schema.Struct({
  timeframe_start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The specified start date-time for the reported consumption.\n' }),
  timeframe_end: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The specified end date-time for the reported consumption.\n' }),
  active_time_seconds: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .annotate({
      description: 'Seconds. The amount of time the compute endpoints have been active.\n',
    }),
  compute_time_seconds: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .annotate({
      description:
        'Seconds. The number of CPU seconds used by compute endpoints, including compute endpoints that have been deleted.\n',
    }),
  written_data_bytes: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .annotate({ description: 'Bytes. The amount of written data for all branches.\n' }),
  synthetic_storage_size_bytes: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .annotate({
      description:
        'Bytes. The space occupied in storage. Synthetic storage size combines the logical data size and Write-Ahead Log (WAL) size for all branches.\n',
    }),
  data_storage_bytes_hour: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
      .annotate({ description: 'Bytes-Hour. The amount of storage consumed hourly.\n' }),
  ),
})

export type ConsumptionHistoryPerTimeframe = Schema.Schema.Type<
  typeof ConsumptionHistoryPerTimeframeSchema
>

export const ConsumptionHistoryPerPeriodSchema = Schema.Struct({
  period_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID assigned to the specified billing period.',
  }),
  period_plan: Schema.String.annotate({
    description: 'The billing plan applicable during the billing period.',
  }),
  period_start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The start date-time of the billing period.\n' }),
  period_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The end date-time of the billing period, available for the past periods only.\n',
    }),
  ),
  consumption: Schema.Array(ConsumptionHistoryPerTimeframeSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type ConsumptionHistoryPerPeriod = Schema.Schema.Type<
  typeof ConsumptionHistoryPerPeriodSchema
>

export const ConsumptionHistoryPerAccountResponseSchema = Schema.Struct({
  periods: Schema.Array(ConsumptionHistoryPerPeriodSchema),
})

export type ConsumptionHistoryPerAccountResponse = Schema.Schema.Type<
  typeof ConsumptionHistoryPerAccountResponseSchema
>

export const ConsumptionHistoryPerProjectSchema = Schema.Struct({
  project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
    description: 'The project ID',
  }),
  periods: Schema.Array(ConsumptionHistoryPerPeriodSchema),
})

export type ConsumptionHistoryPerProject = Schema.Schema.Type<
  typeof ConsumptionHistoryPerProjectSchema
>

export const ConsumptionHistoryPerProjectResponseSchema = Schema.Struct({
  projects: Schema.Array(ConsumptionHistoryPerProjectSchema),
})

export type ConsumptionHistoryPerProjectResponse = Schema.Schema.Type<
  typeof ConsumptionHistoryPerProjectResponseSchema
>

export const ConsumptionHistoryGranularitySchema = Schema.Literals(['hourly', 'daily', 'monthly'])

export type ConsumptionHistoryGranularity = Schema.Schema.Type<
  typeof ConsumptionHistoryGranularitySchema
>

export const LimitsSchema = Schema.Struct({
  active_time: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  max_projects: Schema.Number.check(Schema.isInt()),
  max_branches: Schema.Number.check(Schema.isInt()),
  max_protected_branches: Schema.Number.check(Schema.isInt()),
  max_autoscaling_cu: Schema.Number,
  max_fixed_size_cu: Schema.Number,
  cpu_seconds: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  max_compute_time_non_primary: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  max_active_endpoints: Schema.Number.check(Schema.isInt()),
  max_read_only_endpoints: Schema.Number.check(Schema.isInt()),
  max_allowed_ips: Schema.Number.check(Schema.isInt()),
  max_vpc_endpoints_per_region: Schema.Number.check(Schema.isInt()),
  max_monitoring_retention_hours: Schema.Number.check(Schema.isInt()),
  max_history_retention_seconds: Schema.Number.check(Schema.isInt32()),
  min_autosuspend_seconds: Schema.Number.check(Schema.isInt()),
  max_data_transfer: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  min_idle_seconds_to_autoarchive: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  min_age_seconds_to_autoarchive: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  max_branch_roles: Schema.Number.check(Schema.isInt()),
  max_branch_databases: Schema.Number.check(Schema.isInt()),
  max_concurrent_scheduled_operation_chains_per_project: Schema.Number.check(Schema.isInt()),
  max_concurrent_executing_operation_chains_per_project: Schema.Number.check(Schema.isInt()),
})

export type Limits = Schema.Schema.Type<typeof LimitsSchema>

export const ProjectLimitsSchema = Schema.Struct({ limits: LimitsSchema, features: FeaturesSchema })

export type ProjectLimits = Schema.Schema.Type<typeof ProjectLimitsSchema>

export const BranchStateSchema = Schema.String.annotate({
  description:
    "The branch’s state, indicating if it is initializing, ready for use, or archived.\n  * 'init' - the branch is being created but is not available for querying.\n  * 'ready' - the branch is fully operational and ready for querying. Expect normal query response times.\n  * 'archived' - the branch is stored in cost-effective archival storage. Expect slow query response times.\n",
})

export type BranchState = Schema.Schema.Type<typeof BranchStateSchema>

export const BranchSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
    description:
      'The branch ID. This value is generated when a branch is created. A `branch_id` value has a `br` prefix. For example: `br-small-term-683261`.\n',
  }),
  project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
    description: 'The ID of the project to which the branch belongs\n',
  }),
  parent_id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
      description: 'The `branch_id` of the parent branch\n',
    }),
  ),
  parent_lsn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Log Sequence Number (LSN) on the parent branch from which this branch was created\n',
    }),
  ),
  parent_timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The point in time on the parent branch from which this branch was created\n',
    }),
  ),
  name: Schema.String.annotate({ description: 'The branch name\n' }),
  current_state: BranchStateSchema,
  pending_state: Schema.optionalKey(BranchStateSchema),
  state_changed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'A UTC timestamp indicating when the `current_state` began\n' }),
  logical_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The logical size of the branch, in bytes\n' }),
  ),
  creation_source: Schema.String.annotate({ description: 'The branch creation source\n' }),
  primary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "DEPRECATED. Use `default` field.\nWhether the branch is the project's primary branch\n",
      jsonSchemaDeprecated: true,
    }),
  ),
  default: Schema.Boolean.annotate({
    description: "Whether the branch is the project's default branch\n",
  }),
  protected: Schema.Boolean.annotate({ description: 'Whether the branch is protected\n' }),
  cpu_used_sec: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        "CPU seconds used by all of the branch's compute endpoints, including deleted ones.\nThis value is reset at the beginning of each billing period.\nExamples:\n1. A branch that uses 1 CPU for 1 second is equal to `cpu_used_sec=1`.\n2. A branch that uses 2 CPUs simultaneously for 1 second is equal to `cpu_used_sec=2`.\n",
      jsonSchemaDeprecated: true,
    }),
  compute_time_seconds: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  active_time_seconds: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  written_data_bytes: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  data_transfer_bytes: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'A timestamp indicating when the branch was created\n' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'A timestamp indicating when the branch was last updated\n' }),
  last_reset_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'A timestamp indicating when the branch was last reset\n' }),
  ),
  created_by: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the user.' })),
      image: Schema.optionalKey(
        Schema.String.annotate({ description: "The URL to the user's avatar image." }),
      ),
    }).annotate({
      description:
        'The resolved user model that contains details of the user/org/integration/api_key used for branch creation. This field is filled only in listing/get/create/get/update/delete methods, if it is empty when calling other handlers, it does not mean that it is empty in the system.\n',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type Branch = Schema.Schema.Type<typeof BranchSchema>

export const EndpointTypeSchema = Schema.Literals(['read_only', 'read_write']).annotate({
  description: 'The compute endpoint type. Either `read_write` or `read_only`.\n',
})

export type EndpointType = Schema.Schema.Type<typeof EndpointTypeSchema>

export const BranchCreateRequestEndpointOptionsSchema = Schema.Struct({
  type: EndpointTypeSchema,
  autoscaling_limit_min_cu: Schema.optionalKey(
    ComputeUnitSchema.annotate({
      description:
        'The minimum number of Compute Units. The minimum value is `0.25`.\n    See [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\n    for more information.\n',
    }),
  ),
  autoscaling_limit_max_cu: Schema.optionalKey(
    ComputeUnitSchema.annotate({
      description:
        'The maximum number of Compute Units.\n    See [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\n    for more information.\n',
    }),
  ),
  provisioner: Schema.optionalKey(ProvisionerSchema),
  suspend_timeout_seconds: Schema.optionalKey(SuspendTimeoutSecondsSchema),
})

export type BranchCreateRequestEndpointOptions = Schema.Schema.Type<
  typeof BranchCreateRequestEndpointOptionsSchema
>

export const BranchCreateRequestSchema = Schema.Struct({
  endpoints: Schema.optionalKey(Schema.Array(BranchCreateRequestEndpointOptionsSchema)),
  branch: Schema.optionalKey(
    Schema.Struct({
      parent_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
          description:
            "The `branch_id` of the parent branch. If omitted or empty, the branch will be created from the project's default branch.\n",
        }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'The branch name\n' })),
      parent_lsn: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A Log Sequence Number (LSN) on the parent branch. The branch will be created with data from this LSN.\n',
        }),
      ),
      parent_timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'A timestamp identifying a point in time on the parent branch. The branch will be created with data starting from this point in time.\nThe timestamp must be provided in ISO 8601 format; for example: `2024-02-26T12:00:00Z`.\n',
        }),
      ),
      protected: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether the branch is protected\n' }),
      ),
      archived: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether to create the branch as archived\n' }),
      ),
      init_source: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The initialization source type for the branch. Valid values are `import`, `empty`, `schema` and `parent-data`.\nThis parameter is under active development and may change its semantics in the future.\n',
        }),
      ),
    }),
  ),
})

export type BranchCreateRequest = Schema.Schema.Type<typeof BranchCreateRequestSchema>

export const BranchUpdateRequestSchema = Schema.Struct({
  branch: Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    protected: Schema.optionalKey(Schema.Boolean),
  }),
})

export type BranchUpdateRequest = Schema.Schema.Type<typeof BranchUpdateRequestSchema>

export const BranchRestoreRequestSchema = Schema.Struct({
  source_branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
    description:
      "The `branch_id` of the restore source branch.\nIf `source_timestamp` and `source_lsn` are omitted, the branch will be restored to head.\nIf `source_branch_id` is equal to the branch's id, `source_timestamp` or `source_lsn` is required.\n",
  }),
  source_lsn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A Log Sequence Number (LSN) on the source branch. The branch will be restored with data from this LSN.\n',
    }),
  ),
  source_timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'A timestamp identifying a point in time on the source branch. The branch will be restored with data starting from this point in time.\nThe timestamp must be provided in ISO 8601 format; for example: `2024-02-26T12:00:00Z`.\n',
    }),
  ),
  preserve_under_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If not empty, the previous state of the branch will be saved to a branch with this name.\nIf the branch has children or the `source_branch_id` is equal to the branch id, this field is required. All existing child branches will be moved to the newly created branch under the name `preserve_under_name`.\n',
    }),
  ),
})

export type BranchRestoreRequest = Schema.Schema.Type<typeof BranchRestoreRequestSchema>

export const BranchResponseSchema = Schema.Struct({ branch: BranchSchema })

export type BranchResponse = Schema.Schema.Type<typeof BranchResponseSchema>

export const BranchSchemaResponseSchema = Schema.Struct({ sql: Schema.optionalKey(Schema.String) })

export type BranchSchemaResponse = Schema.Schema.Type<typeof BranchSchemaResponseSchema>

export const BranchSchemaCompareResponseSchema = Schema.Struct({
  diff: Schema.optionalKey(Schema.String),
})

export type BranchSchemaCompareResponse = Schema.Schema.Type<
  typeof BranchSchemaCompareResponseSchema
>

export const BranchesResponseSchema = Schema.Struct({ branches: Schema.Array(BranchSchema) })

export type BranchesResponse = Schema.Schema.Type<typeof BranchesResponseSchema>

export const BranchesCountResponseSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()),
})

export type BranchesCountResponse = Schema.Schema.Type<typeof BranchesCountResponseSchema>

export const ConnectionParametersSchema = Schema.Struct({
  database: Schema.String.annotate({ description: 'Database name\n' }),
  password: Schema.String.annotate({ description: 'Password for the role\n' }),
  role: Schema.String.annotate({ description: 'Role name\n' }),
  host: Schema.String.annotate({ description: 'Hostname\n' }),
  pooler_host: Schema.String.annotate({ description: 'Pooler hostname\n' }),
})

export type ConnectionParameters = Schema.Schema.Type<typeof ConnectionParametersSchema>

export const ConnectionDetailsSchema = Schema.Struct({
  connection_uri: Schema.String.annotate({
    description:
      'The connection URI is defined as specified here: [Connection URIs](https://www.postgresql.org/docs/current/libpq-connect.html#LIBPQ-CONNSTRING-URIS)\nThe connection URI can be used to connect to a Postgres database with psql or defined in a DATABASE_URL environment variable.\nWhen creating a branch from a parent with more than one role or database, the response body does not include a connection URI.\n',
  }),
  connection_parameters: ConnectionParametersSchema,
})

export type ConnectionDetails = Schema.Schema.Type<typeof ConnectionDetailsSchema>

export const ConnectionURIResponseSchema = Schema.Struct({
  uri: Schema.String.annotate({ description: 'The connection URI.\n' }),
})

export type ConnectionURIResponse = Schema.Schema.Type<typeof ConnectionURIResponseSchema>

export const EndpointStateSchema = Schema.Literals(['init', 'active', 'idle']).annotate({
  description: 'The state of the compute endpoint\n',
})

export type EndpointState = Schema.Schema.Type<typeof EndpointStateSchema>

export const EndpointSettingsDataSchema = Schema.Struct({
  pg_settings: Schema.optionalKey(PgSettingsDataSchema),
  pgbouncer_settings: Schema.optionalKey(PgbouncerSettingsDataSchema),
}).annotate({ description: 'A collection of settings for a compute endpoint' })

export type EndpointSettingsData = Schema.Schema.Type<typeof EndpointSettingsDataSchema>

export const EndpointPoolerModeSchema = Schema.Literal('transaction').annotate({
  description: 'The connection pooler mode. Neon supports PgBouncer in `transaction` mode only.\n',
})

export type EndpointPoolerMode = Schema.Schema.Type<typeof EndpointPoolerModeSchema>

export const EndpointSchema = Schema.Struct({
  host: Schema.String.annotate({
    description:
      'The hostname of the compute endpoint. This is the hostname specified when connecting to a Neon database.\n',
  }),
  id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
    description:
      'The compute endpoint ID. Compute endpoint IDs have an `ep-` prefix. For example: `ep-little-smoke-851426`\n',
  }),
  project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
    description: 'The ID of the project to which the compute endpoint belongs\n',
  }),
  branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
    description: 'The ID of the branch that the compute endpoint is associated with\n',
  }),
  autoscaling_limit_min_cu: ComputeUnitSchema.annotate({
    description: 'The minimum number of Compute Units\n',
  }),
  autoscaling_limit_max_cu: ComputeUnitSchema.annotate({
    description: 'The maximum number of Compute Units\n',
  }),
  region_id: Schema.String.annotate({ description: 'The region identifier\n' }),
  type: EndpointTypeSchema,
  current_state: EndpointStateSchema,
  pending_state: Schema.optionalKey(EndpointStateSchema),
  settings: EndpointSettingsDataSchema,
  pooler_enabled: Schema.Boolean.annotate({
    description: 'Whether connection pooling is enabled for the compute endpoint\n',
  }),
  pooler_mode: EndpointPoolerModeSchema,
  disabled: Schema.Boolean.annotate({
    description:
      'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
  }),
  passwordless_access: Schema.Boolean.annotate({
    description: 'Whether to permit passwordless access to the compute endpoint\n',
  }),
  last_active: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'A timestamp indicating when the compute endpoint was last active\n',
    }),
  ),
  creation_source: Schema.String.annotate({
    description: 'The compute endpoint creation source\n',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'A timestamp indicating when the compute endpoint was created\n' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'A timestamp indicating when the compute endpoint was last updated\n',
  }),
  proxy_host: Schema.String.annotate({
    description: 'DEPRECATED. Use the "host" property instead.\n',
  }),
  suspend_timeout_seconds: SuspendTimeoutSecondsSchema,
  provisioner: ProvisionerSchema,
  compute_release_version: Schema.optionalKey(
    Schema.String.annotate({ description: "Attached compute's release version number.\n" }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type Endpoint = Schema.Schema.Type<typeof EndpointSchema>

export const EndpointCreateRequestSchema = Schema.Struct({
  endpoint: Schema.Struct({
    branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
      description: 'The ID of the branch the compute endpoint will be associated with\n',
    }),
    region_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The region where the compute endpoint will be created. Only the project's `region_id` is permitted.\n",
      }),
    ),
    type: EndpointTypeSchema,
    settings: Schema.optionalKey(EndpointSettingsDataSchema),
    autoscaling_limit_min_cu: Schema.optionalKey(
      ComputeUnitSchema.annotate({
        description:
          'The minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
      }),
    ),
    autoscaling_limit_max_cu: Schema.optionalKey(
      ComputeUnitSchema.annotate({
        description:
          'The maximum number of Compute Units.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
      }),
    ),
    provisioner: Schema.optionalKey(ProvisionerSchema),
    pooler_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether to enable connection pooling for the compute endpoint\n',
        jsonSchemaDeprecated: true,
      }),
    ),
    pooler_mode: Schema.optionalKey(EndpointPoolerModeSchema),
    disabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
      }),
    ),
    passwordless_access: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'NOT YET IMPLEMENTED. Whether to permit passwordless access to the compute endpoint.\n',
      }),
    ),
    suspend_timeout_seconds: Schema.optionalKey(SuspendTimeoutSecondsSchema),
  }),
})

export type EndpointCreateRequest = Schema.Schema.Type<typeof EndpointCreateRequestSchema>

export const EndpointUpdateRequestSchema = Schema.Struct({
  endpoint: Schema.Struct({
    branch_id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
        description:
          'DEPRECATED: This field will be removed in a future release.\nThe destination branch ID. The destination branch must not have an exsiting read-write endpoint.\n',
        jsonSchemaDeprecated: true,
      }),
    ),
    autoscaling_limit_min_cu: Schema.optionalKey(
      ComputeUnitSchema.annotate({
        description:
          'The minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
      }),
    ),
    autoscaling_limit_max_cu: Schema.optionalKey(
      ComputeUnitSchema.annotate({
        description:
          'The maximum number of Compute Units.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
      }),
    ),
    provisioner: Schema.optionalKey(ProvisionerSchema),
    settings: Schema.optionalKey(EndpointSettingsDataSchema),
    pooler_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether to enable connection pooling for the compute endpoint\n',
        jsonSchemaDeprecated: true,
      }),
    ),
    pooler_mode: Schema.optionalKey(EndpointPoolerModeSchema),
    disabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
      }),
    ),
    passwordless_access: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'NOT YET IMPLEMENTED. Whether to permit passwordless access to the compute endpoint.\n',
      }),
    ),
    suspend_timeout_seconds: Schema.optionalKey(SuspendTimeoutSecondsSchema),
  }),
})

export type EndpointUpdateRequest = Schema.Schema.Type<typeof EndpointUpdateRequestSchema>

export const EndpointResponseSchema = Schema.Struct({ endpoint: EndpointSchema })

export type EndpointResponse = Schema.Schema.Type<typeof EndpointResponseSchema>

export const ConnectionURIsResponseSchema = Schema.Struct({
  connection_uris: Schema.Array(ConnectionDetailsSchema),
})

export type ConnectionURIsResponse = Schema.Schema.Type<typeof ConnectionURIsResponseSchema>

export const ConnectionURIsOptionalResponseSchema = Schema.Struct({
  connection_uris: Schema.optionalKey(Schema.Array(ConnectionDetailsSchema)),
})

export type ConnectionURIsOptionalResponse = Schema.Schema.Type<
  typeof ConnectionURIsOptionalResponseSchema
>

export const VPCEndpointSchema = Schema.Struct({
  vpc_endpoint_id: Schema.String,
  label: Schema.String,
})

export type VPCEndpoint = Schema.Schema.Type<typeof VPCEndpointSchema>

export const VPCEndpointsResponseSchema = Schema.Struct({
  endpoints: Schema.Array(VPCEndpointSchema),
})

export type VPCEndpointsResponse = Schema.Schema.Type<typeof VPCEndpointsResponseSchema>

export const VPCEndpointDetailsSchema = Schema.Struct({
  vpc_endpoint_id: Schema.String.annotate({ description: 'The ID of the VPC endpoint' }),
  label: Schema.String.annotate({
    description: 'The custom descriptive label for the VPC endpoint',
  }),
  state: Schema.String.annotate({
    description:
      'The current state of the VPC endpoint. Possible values are\n`new` (just configured, pending acceptance) or `accepted`\n(VPC connection was accepted by Neon).\n',
  }),
  num_restricted_projects: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of projects that are restricted to use this VPC endpoint.\n',
  }),
  example_restricted_projects: Schema.Array(Schema.String).annotate({
    description:
      'A list of example projects that are restricted to use this VPC endpoint.\nThere are at most 3 projects in the list, even if more projects are restricted.\n',
  }),
})

export type VPCEndpointDetails = Schema.Schema.Type<typeof VPCEndpointDetailsSchema>

export const VPCEndpointAssignmentSchema = Schema.Struct({ label: Schema.String })

export type VPCEndpointAssignment = Schema.Schema.Type<typeof VPCEndpointAssignmentSchema>

export const EndpointsResponseSchema = Schema.Struct({ endpoints: Schema.Array(EndpointSchema) })

export type EndpointsResponse = Schema.Schema.Type<typeof EndpointsResponseSchema>

export const EndpointPasswordlessSessionAuthRequestSchema = Schema.Struct({
  session_id: Schema.String,
})

export type EndpointPasswordlessSessionAuthRequest = Schema.Schema.Type<
  typeof EndpointPasswordlessSessionAuthRequestSchema
>

export const DurationSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))
  .annotate({
    description:
      'A Duration represents the elapsed time between two instants\nas an int64 nanosecond count. The representation limits the\nlargest representable duration to approximately 290 years.',
  })

export type Duration = Schema.Schema.Type<typeof DurationSchema>

export const StatementDataSchema = Schema.Struct({
  fields: Schema.optionalKey(Schema.Array(Schema.String)),
  rows: Schema.optionalKey(Schema.Array(Schema.Array(Schema.String))),
  truncated: Schema.Boolean,
})

export type StatementData = Schema.Schema.Type<typeof StatementDataSchema>

export const ExplainDataSchema = Schema.Struct({ 'QUERY PLAN': Schema.String })

export type ExplainData = Schema.Schema.Type<typeof ExplainDataSchema>

export const StatementResultSchema = Schema.Struct({
  data: Schema.optionalKey(StatementDataSchema),
  error: Schema.optionalKey(Schema.String),
  explain_data: Schema.optionalKey(Schema.Array(ExplainDataSchema)),
  query: Schema.String,
})

export type StatementResult = Schema.Schema.Type<typeof StatementResultSchema>

export const RoleSchema = Schema.Struct({
  branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
    description: 'The ID of the branch to which the role belongs\n',
  }),
  name: Schema.String.annotate({ description: 'The role name\n' }),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'The role password\n' })),
  protected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not the role is system-protected\n' }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'A timestamp indicating when the role was created\n' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'A timestamp indicating when the role was last updated\n' }),
}).annotate({
  jsonSchemaExamples: [
    {
      branch_id: 'br-wispy-meadow-118737',
      name: 'casey',
      protected: false,
      created_at: '2022-11-23T17:42:25Z',
      updated_at: '2022-11-23T17:42:25Z',
    },
  ],
})

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const RoleCreateRequestSchema = Schema.Struct({
  role: Schema.Struct({
    name: Schema.String.annotate({
      description: 'The role name. Cannot exceed 63 bytes in length.\n',
    }),
  }),
})

export type RoleCreateRequest = Schema.Schema.Type<typeof RoleCreateRequestSchema>

export const RoleResponseSchema = Schema.Struct({ role: RoleSchema })

export type RoleResponse = Schema.Schema.Type<typeof RoleResponseSchema>

export const JWKSResponseSchema = Schema.Struct({ jwks: JWKSSchema })

export type JWKSResponse = Schema.Schema.Type<typeof JWKSResponseSchema>

export const RolesResponseSchema = Schema.Struct({ roles: Schema.Array(RoleSchema) })

export type RolesResponse = Schema.Schema.Type<typeof RolesResponseSchema>

export const RolePasswordResponseSchema = Schema.Struct({
  password: Schema.String.annotate({ description: 'The role password\n' }),
})

export type RolePasswordResponse = Schema.Schema.Type<typeof RolePasswordResponseSchema>

export const PaymentSourceBankCardSchema = Schema.Struct({
  last4: Schema.String.annotate({ description: 'Last 4 digits of the card.\n' }),
  brand: Schema.optionalKey(
    Schema.Literals([
      'amex',
      'diners',
      'discover',
      'jcb',
      'mastercard',
      'unionpay',
      'unknown',
      'visa',
    ]).annotate({ description: 'Brand of credit card.\n' }),
  ),
  exp_month: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Credit card expiration month\n' }),
  ),
  exp_year: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Credit card expiration year\n' }),
  ),
})

export type PaymentSourceBankCard = Schema.Schema.Type<typeof PaymentSourceBankCardSchema>

export const PaymentSourceSchema = Schema.Struct({
  type: Schema.String.annotate({ description: 'Type of payment source. E.g. "card".\n' }),
  card: Schema.optionalKey(PaymentSourceBankCardSchema),
})

export type PaymentSource = Schema.Schema.Type<typeof PaymentSourceSchema>

export const BillingAccountStateSchema = Schema.Literals([
  'UNKNOWN',
  'active',
  'suspended',
  'deactivated',
  'deleted',
]).annotate({ description: 'State of the billing account.\n' })

export type BillingAccountState = Schema.Schema.Type<typeof BillingAccountStateSchema>

export const BillingPaymentMethodSchema = Schema.Literals([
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
]).annotate({ description: 'Indicates whether and how an account makes payments.\n' })

export type BillingPaymentMethod = Schema.Schema.Type<typeof BillingPaymentMethodSchema>

export const BillingAccountSchema = Schema.Struct({
  state: BillingAccountStateSchema,
  payment_source: PaymentSourceSchema,
  subscription_type: BillingSubscriptionTypeSchema,
  payment_method: BillingPaymentMethodSchema,
  quota_reset_at_last: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The last time the quota was reset. Defaults to the date-time the account is created.\n',
  }),
  name: Schema.String.annotate({
    description:
      'The full name of the individual or entity that owns the billing account. This name appears on invoices.',
  }),
  email: Schema.String.annotate({
    description: 'Billing email, to receive emails related to invoices and subscriptions.\n',
  }),
  address_city: Schema.String.annotate({ description: 'Billing address city.\n' }),
  address_country: Schema.String.annotate({
    description: 'Billing address country code defined by ISO 3166-1 alpha-2.\n',
  }),
  address_country_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Billing address country name.\n' }),
  ),
  address_line1: Schema.String.annotate({ description: 'Billing address line 1.\n' }),
  address_line2: Schema.String.annotate({ description: 'Billing address line 2.\n' }),
  address_postal_code: Schema.String.annotate({ description: 'Billing address postal code.\n' }),
  address_state: Schema.String.annotate({ description: 'Billing address state or region.\n' }),
  orb_portal_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Orb user portal url\n' }),
  ),
  tax_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The tax identification number for the billing account, displayed on invoices.\n',
    }),
  ),
  tax_id_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the tax identification number based on the country.\n',
    }),
  ),
})

export type BillingAccount = Schema.Schema.Type<typeof BillingAccountSchema>

export const DatabaseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The database ID\n' }),
  branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
    description: 'The ID of the branch to which the database belongs\n',
  }),
  name: Schema.String.annotate({ description: 'The database name\n' }),
  owner_name: Schema.String.annotate({ description: 'The name of role that owns the database\n' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'A timestamp indicating when the database was created\n' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'A timestamp indicating when the database was last updated\n' }),
}).annotate({
  jsonSchemaExamples: [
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

export type Database = Schema.Schema.Type<typeof DatabaseSchema>

export const DatabaseCreateRequestSchema = Schema.Struct({
  database: Schema.Struct({
    name: Schema.String.annotate({ description: 'The name of the datbase\n' }),
    owner_name: Schema.String.annotate({
      description: 'The name of the role that owns the database\n',
    }),
  }),
})

export type DatabaseCreateRequest = Schema.Schema.Type<typeof DatabaseCreateRequestSchema>

export const DatabaseUpdateRequestSchema = Schema.Struct({
  database: Schema.Struct({
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the database\n' })),
    owner_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the role that owns the database\n' }),
    ),
  }),
})

export type DatabaseUpdateRequest = Schema.Schema.Type<typeof DatabaseUpdateRequestSchema>

export const DatabaseResponseSchema = Schema.Struct({ database: DatabaseSchema })

export type DatabaseResponse = Schema.Schema.Type<typeof DatabaseResponseSchema>

export const DatabasesResponseSchema = Schema.Struct({ databases: Schema.Array(DatabaseSchema) })

export type DatabasesResponse = Schema.Schema.Type<typeof DatabasesResponseSchema>

export const MemberRoleSchema = Schema.Literals(['admin', 'member']).annotate({
  description: 'The role of the organization member',
})

export type MemberRole = Schema.Schema.Type<typeof MemberRoleSchema>

export const InvitationSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'Email of the invited user' }),
  org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
    description: 'Organization id as it is stored in Neon',
  }),
  invited_by: Schema.String.check(Schema.isUUID()).annotate({
    description: 'UUID for the user_id who extended the invitation',
  }),
  invited_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp when the invitation was created' }),
  role: MemberRoleSchema,
})

export type Invitation = Schema.Schema.Type<typeof InvitationSchema>

export const MemberSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  user_id: Schema.String.check(Schema.isUUID()),
  org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
  role: MemberRoleSchema,
  joined_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const MemberUserInfoSchema = Schema.Struct({ email: Schema.String })

export type MemberUserInfo = Schema.Schema.Type<typeof MemberUserInfoSchema>

export const MemberWithUserSchema = Schema.Struct({
  member: MemberSchema,
  user: MemberUserInfoSchema,
})

export type MemberWithUser = Schema.Schema.Type<typeof MemberWithUserSchema>

export const OrganizationSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
  name: Schema.String,
  handle: Schema.String,
  plan: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'A timestamp indicting when the organization was created\n' }),
  managed_by: Schema.String.annotate({
    description:
      "Organizations created via the Console or the API are managed by `console`.\nOrganizations created by other methods can't be deleted via the Console or the API.\n",
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'A timestamp indicating when the organization was updated\n' }),
})

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const OrganizationsResponseSchema = Schema.Struct({
  organizations: Schema.Array(OrganizationSchema),
})

export type OrganizationsResponse = Schema.Schema.Type<typeof OrganizationsResponseSchema>

export const OrganizationsUpdateRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
})

export type OrganizationsUpdateRequest = Schema.Schema.Type<typeof OrganizationsUpdateRequestSchema>

export const OrganizationInvitationsResponseSchema = Schema.Struct({
  invitations: Schema.Array(InvitationSchema),
})

export type OrganizationInvitationsResponse = Schema.Schema.Type<
  typeof OrganizationInvitationsResponseSchema
>

export const OrganizationInviteCreateRequestSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  role: MemberRoleSchema,
})

export type OrganizationInviteCreateRequest = Schema.Schema.Type<
  typeof OrganizationInviteCreateRequestSchema
>

export const OrganizationInvitesCreateRequestSchema = Schema.Struct({
  invitations: Schema.Array(OrganizationInviteCreateRequestSchema),
})

export type OrganizationInvitesCreateRequest = Schema.Schema.Type<
  typeof OrganizationInvitesCreateRequestSchema
>

export const OrganizationInviteUpdateRequestSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  role: Schema.optionalKey(MemberRoleSchema),
  resend: Schema.optionalKey(Schema.Boolean),
})

export type OrganizationInviteUpdateRequest = Schema.Schema.Type<
  typeof OrganizationInviteUpdateRequestSchema
>

export const OrganizationGuestSchema = Schema.Struct({
  permission_id: Schema.String,
  user_email: Schema.String,
  project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
  project_name: Schema.String,
}).annotate({
  description:
    'Details of an organization guest, who is not directly a member of\nan organization but has been shared one of the projects it owns\n',
})

export type OrganizationGuest = Schema.Schema.Type<typeof OrganizationGuestSchema>

export const OrganizationGuestsResponseSchema = Schema.Array(OrganizationGuestSchema).annotate({
  description: 'A list of details for guests of an organization\n',
})

export type OrganizationGuestsResponse = Schema.Schema.Type<typeof OrganizationGuestsResponseSchema>

export const OrganizationMemberUpdateRequestSchema = Schema.Struct({ role: MemberRoleSchema })

export type OrganizationMemberUpdateRequest = Schema.Schema.Type<
  typeof OrganizationMemberUpdateRequestSchema
>

export const OrganizationMembersResponseSchema = Schema.Struct({
  members: Schema.Array(MemberWithUserSchema),
})

export type OrganizationMembersResponse = Schema.Schema.Type<
  typeof OrganizationMembersResponseSchema
>

export const InvitationCreateRequestSchema = Schema.Struct({
  email: Schema.String.annotate({ description: 'Email to invite' }),
  role: MemberRoleSchema,
})

export type InvitationCreateRequest = Schema.Schema.Type<typeof InvitationCreateRequestSchema>

export const OrganizationCreateRequestSchema = Schema.Struct({
  organization: Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({ description: 'The organization name' }),
    ),
    invitations: Schema.optionalKey(
      Schema.Array(InvitationCreateRequestSchema).annotate({
        description: 'Emails with roles to invite to the organization',
      }),
    ),
  }),
  subscription_type: BillingSubscriptionTypeSchema,
})

export type OrganizationCreateRequest = Schema.Schema.Type<typeof OrganizationCreateRequestSchema>

export const OrganizationLimitsSchema = Schema.Struct({
  limits: LimitsSchema,
  features: FeaturesSchema,
})

export type OrganizationLimits = Schema.Schema.Type<typeof OrganizationLimitsSchema>

export const RegionResponseSchema = Schema.Struct({
  region_id: Schema.String.annotate({
    description: 'The region ID as used in other API endpoints',
  }),
  name: Schema.String.annotate({ description: 'A short description of the region.' }),
  default: Schema.Boolean.annotate({
    description: 'Whether this region is used by default in new projects.',
  }),
  geo_lat: Schema.String.annotate({
    description: 'The geographical latitude (approximate) for the region. Empty if unknown.',
  }),
  geo_long: Schema.String.annotate({
    description: 'The geographical longitude (approximate) for the region. Empty if unknown.',
  }),
})

export type RegionResponse = Schema.Schema.Type<typeof RegionResponseSchema>

export const ActiveRegionsResponseSchema = Schema.Struct({
  regions: Schema.Array(RegionResponseSchema).annotate({
    description: 'The list of active regions',
  }),
})

export type ActiveRegionsResponse = Schema.Schema.Type<typeof ActiveRegionsResponseSchema>

export const IdentityProviderIdSchema = Schema.Literals([
  'github',
  'google',
  'hasura',
  'microsoft',
  'microsoftv2',
  'vercelmp',
  'keycloak',
  'test',
]).annotate({ description: 'Identity provider id from keycloak' })

export type IdentityProviderId = Schema.Schema.Type<typeof IdentityProviderIdSchema>

export const CurrentUserAuthAccountSchema = Schema.Struct({
  email: Schema.String,
  image: Schema.String,
  login: Schema.String.annotate({
    description: 'DEPRECATED. Use `email` field.\n',
    jsonSchemaDeprecated: true,
  }),
  name: Schema.String,
  provider: IdentityProviderIdSchema,
})

export type CurrentUserAuthAccount = Schema.Schema.Type<typeof CurrentUserAuthAccountSchema>

export const LinkedAuthAccountSchema = Schema.Struct({
  provider: IdentityProviderIdSchema,
  provider_display_name: Schema.String,
  username: Schema.String,
})

export type LinkedAuthAccount = Schema.Schema.Type<typeof LinkedAuthAccountSchema>

export const UpdateUserInfoRequestSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  id: Schema.String.check(Schema.isUUID()),
  image: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DEPRECATED. This field is ignored.\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  first_name: Schema.optionalKey(Schema.String),
  last_name: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  new_password: Schema.optionalKey(Schema.String),
})

export type UpdateUserInfoRequest = Schema.Schema.Type<typeof UpdateUserInfoRequestSchema>

export const CurrentUserInfoResponseSchema = Schema.Struct({
  active_seconds_limit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'Control plane observes active endpoints of a user this amount of wall-clock time.\n',
    }),
  billing_account: BillingAccountSchema,
  auth_accounts: Schema.Array(CurrentUserAuthAccountSchema),
  email: Schema.String,
  id: Schema.String,
  image: Schema.String,
  login: Schema.String.annotate({
    description: 'DEPRECATED. Use `email` field.\n',
    jsonSchemaDeprecated: true,
  }),
  name: Schema.String,
  last_name: Schema.String,
  projects_limit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  branches_limit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  max_autoscaling_limit: ComputeUnitSchema,
  compute_seconds_limit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  plan: Schema.String,
})

export type CurrentUserInfoResponse = Schema.Schema.Type<typeof CurrentUserInfoResponseSchema>

export const ConvertUserToOrgRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
})

export type ConvertUserToOrgRequest = Schema.Schema.Type<typeof ConvertUserToOrgRequestSchema>

export const CurrentUserInfoAuthResponseSchema = Schema.Struct({
  password_stored: Schema.Boolean,
  auth_accounts: Schema.Array(CurrentUserAuthAccountSchema),
  linked_accounts: Schema.Array(LinkedAuthAccountSchema),
  provider: Schema.String,
})

export type CurrentUserInfoAuthResponse = Schema.Schema.Type<
  typeof CurrentUserInfoAuthResponseSchema
>

export const TransferProjectsToOrganizationRequestSchema = Schema.Struct({
  org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
  project_ids: Schema.Array(Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)))
    .check(Schema.isMinLength(1), Schema.isMaxLength(400))
    .annotate({ description: 'The list of projects ids to transfer. Maximum of 400 project ids' }),
})

export type TransferProjectsToOrganizationRequest = Schema.Schema.Type<
  typeof TransferProjectsToOrganizationRequestSchema
>

export const VerifyUserPasswordRequestSchema = Schema.Struct({ password: Schema.String })

export type VerifyUserPasswordRequest = Schema.Schema.Type<typeof VerifyUserPasswordRequestSchema>

export const HealthCheckSchema = Schema.Struct({
  status: Schema.String.annotate({ description: 'Service status' }),
}).annotate({ jsonSchemaExamples: [{ status: 'ok' }] })

export type HealthCheck = Schema.Schema.Type<typeof HealthCheckSchema>

export const LimitsUnsatisfiedResponseSchema = Schema.Struct({
  limits: Schema.Array(
    Schema.Struct({ name: Schema.String, expected: Schema.String, actual: Schema.String }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      limits: [
        { name: 'projects_count', actual: '2', expected: '1' },
        { name: 'subscription_type', actual: 'launch', expected: 'scale' },
      ],
    },
  ],
})

export type LimitsUnsatisfiedResponse = Schema.Schema.Type<typeof LimitsUnsatisfiedResponseSchema>

export const ProjectsWithIntegrationResponseSchema = Schema.Struct({
  projects: Schema.Array(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      integration: Schema.String,
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      projects: [
        { id: 'round-frog-53611540', integration: 'github' },
        { id: 'long-leaf-72329067', integration: 'vercel' },
        { id: 'shrill-bush-06966719', integration: 'outerbase' },
      ],
    },
  ],
})

export type ProjectsWithIntegrationResponse = Schema.Schema.Type<
  typeof ProjectsWithIntegrationResponseSchema
>

export const UserDeletionConditionNameSchema = Schema.Literals([
  'project_count',
  'org_admin_membership_count',
  'subscription_type',
])

export type UserDeletionConditionName = Schema.Schema.Type<typeof UserDeletionConditionNameSchema>

export const OrgDeletionConditionNameSchema = Schema.Literal('project_count')

export type OrgDeletionConditionName = Schema.Schema.Type<typeof OrgDeletionConditionNameSchema>

export const IdentitySupportedAuthProviderSchema = Schema.Literals(['mock', 'stack'])

export type IdentitySupportedAuthProvider = Schema.Schema.Type<
  typeof IdentitySupportedAuthProviderSchema
>

export const IdentityIntegrationSchema = Schema.Struct({
  auth_provider: Schema.String,
  auth_provider_project_id: Schema.String,
  branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
  db_name: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type IdentityIntegration = Schema.Schema.Type<typeof IdentityIntegrationSchema>

export const ListProjectIdentityIntegrationsResponseSchema = Schema.Struct({
  data: Schema.Array(IdentityIntegrationSchema),
})

export type ListProjectIdentityIntegrationsResponse = Schema.Schema.Type<
  typeof ListProjectIdentityIntegrationsResponseSchema
>

export const ErrorCodeSchema = Schema.String

export type ErrorCode = Schema.Schema.Type<typeof ErrorCodeSchema>

export const GeneralErrorSchema = Schema.Struct({
  request_id: Schema.optionalKey(Schema.String),
  code: ErrorCodeSchema,
  message: Schema.String.annotate({ description: 'Error message' }),
}).annotate({ description: 'General Error' })

export type GeneralError = Schema.Schema.Type<typeof GeneralErrorSchema>

export const BranchOperationsSchema = (() => {
  const M0 = BranchResponseSchema
  const M1 = OperationsResponseSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BranchOperations = Schema.Schema.Type<typeof BranchOperationsSchema>

export const EndpointOperationsSchema = (() => {
  const M0 = EndpointResponseSchema
  const M1 = OperationsResponseSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EndpointOperations = Schema.Schema.Type<typeof EndpointOperationsSchema>

export const DatabaseOperationsSchema = (() => {
  const M0 = DatabaseResponseSchema
  const M1 = OperationsResponseSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DatabaseOperations = Schema.Schema.Type<typeof DatabaseOperationsSchema>

export const RoleOperationsSchema = (() => {
  const M0 = RoleResponseSchema
  const M1 = OperationsResponseSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type RoleOperations = Schema.Schema.Type<typeof RoleOperationsSchema>

export const JWKSCreationOperationSchema = (() => {
  const M0 = JWKSResponseSchema
  const M1 = OperationsResponseSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type JWKSCreationOperation = Schema.Schema.Type<typeof JWKSCreationOperationSchema>

export const SupportTicketSeveritySchema = Schema.Literals(['low', 'normal', 'high', 'critical'])

export type SupportTicketSeverity = Schema.Schema.Type<typeof SupportTicketSeveritySchema>

export const AnnotationObjectDataSchema = Schema.Struct({ type: Schema.String, id: Schema.String })

export type AnnotationObjectData = Schema.Schema.Type<typeof AnnotationObjectDataSchema>

export const AnnotationValueDataSchema = Schema.Record(
  Schema.String,
  Schema.String.annotate({ jsonSchemaExamples: [{ 'github-commit-ref': 'github-branch-name' }] }),
).annotate({ description: 'Annotation properties.' })

export type AnnotationValueData = Schema.Schema.Type<typeof AnnotationValueDataSchema>

export const AnnotationDataSchema = Schema.Struct({
  object: AnnotationObjectDataSchema,
  value: AnnotationValueDataSchema,
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type AnnotationData = Schema.Schema.Type<typeof AnnotationDataSchema>

export const AnnotationCreateValueRequestSchema = Schema.Struct({
  annotation_value: Schema.optionalKey(AnnotationValueDataSchema),
})

export type AnnotationCreateValueRequest = Schema.Schema.Type<
  typeof AnnotationCreateValueRequestSchema
>

export const AnnotationResponseSchema = Schema.Struct({ annotation: AnnotationDataSchema })

export type AnnotationResponse = Schema.Schema.Type<typeof AnnotationResponseSchema>

export const AnnotationsMapResponseSchema = Schema.Struct({
  annotations: Schema.Record(Schema.String, AnnotationDataSchema),
})

export type AnnotationsMapResponse = Schema.Schema.Type<typeof AnnotationsMapResponseSchema>

export const ProjectsApplicationsMapResponseSchema = Schema.Struct({
  applications: Schema.Record(
    Schema.String,
    Schema.Array(Schema.Literals(['vercel', 'github', 'datadog'])),
  ),
}).annotate({
  description: 'A map where key is a project ID and a value is a list of installed applications.\n',
  jsonSchemaExamples: [{ 'winter-boat-259881': ['vercel', 'github', 'datadog'] }],
})

export type ProjectsApplicationsMapResponse = Schema.Schema.Type<
  typeof ProjectsApplicationsMapResponseSchema
>

export const ProjectsIntegrationsMapResponseSchema = Schema.Struct({
  integrations: Schema.Record(
    Schema.String,
    Schema.Array(Schema.Literals(['vercel', 'github', 'datadog'])),
  ),
}).annotate({
  description: 'A map where key is a project ID and a value is a list of installed integrations.\n',
  jsonSchemaExamples: [{ 'winter-boat-259881': ['vercel', 'github', 'datadog'] }],
})

export type ProjectsIntegrationsMapResponse = Schema.Schema.Type<
  typeof ProjectsIntegrationsMapResponseSchema
>

export const CursorPaginationSchema = Schema.Struct({
  next: Schema.optionalKey(Schema.String),
  previous: Schema.optionalKey(Schema.String),
  sort_by: Schema.optionalKey(Schema.String),
  sort_order: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'To paginate the response, issue an initial request with `limit` value. Then, add the value returned in the response `.pagination.next` attribute into the request under the `cursor` query parameter to the subsequent request to retrieve next page in pagination. Using `.pagination.previous` as cursor will return the previous page. The contents on cursor `next` and `previous` are opaque, clients are not expected to make any assumptions on the format of the data inside the cursor.',
})

export type CursorPagination = Schema.Schema.Type<typeof CursorPaginationSchema>

export const CursorPaginationResponseSchema = Schema.Struct({
  pagination: Schema.optionalKey(CursorPaginationSchema),
})

export type CursorPaginationResponse = Schema.Schema.Type<typeof CursorPaginationResponseSchema>

export const CursorParamParamsSchema = Schema.String
export const LimitParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(10000))
export const SortOrderParamParamsSchema = Schema.Literals(['asc', 'desc']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('desc')),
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
      schema: (() => {
        const M0 = OperationsResponseSchema
        const M1 = PaginationResponseSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    },
  },
}
export const CreatedProjectResponse = {
  description:
    'Created a project.\nThe project includes a connection URI with a database, password, and role.\nAt least one non-protected role is created with a password.\nWait until the operations are finished before attempting to connect to a project database.\n',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = ProjectResponseSchema
        const M1 = ConnectionURIsResponseSchema
        const M2 = RolesResponseSchema
        const M3 = DatabasesResponseSchema
        const M4 = OperationsResponseSchema
        const M5 = BranchResponseSchema
        const M6 = EndpointsResponseSchema
        const isAll = (
          input: unknown,
        ): input is typeof M0.Type &
          typeof M1.Type &
          typeof M2.Type &
          typeof M3.Type &
          typeof M4.Type &
          typeof M5.Type &
          typeof M6.Type =>
          Schema.is(M0)(input) &&
          Schema.is(M1)(input) &&
          Schema.is(M2)(input) &&
          Schema.is(M3)(input) &&
          Schema.is(M4)(input) &&
          Schema.is(M5)(input) &&
          Schema.is(M6)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
                Schema.decodeUnknownEffect(M3)(input),
                Schema.decodeUnknownEffect(M4)(input),
                Schema.decodeUnknownEffect(M5)(input),
                Schema.decodeUnknownEffect(M6)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    },
  },
}
export const CreatedBranchResponse = {
  description: 'Created a branch. An endpoint is only created if it was specified in the request.',
  content: {
    'application/json': {
      schema: (() => {
        const M0 = BranchResponseSchema
        const M1 = EndpointsResponseSchema
        const M2 = OperationsResponseSchema
        const M3 = RolesResponseSchema
        const M4 = DatabasesResponseSchema
        const M5 = ConnectionURIsOptionalResponseSchema
        const isAll = (
          input: unknown,
        ): input is typeof M0.Type &
          typeof M1.Type &
          typeof M2.Type &
          typeof M3.Type &
          typeof M4.Type &
          typeof M5.Type =>
          Schema.is(M0)(input) &&
          Schema.is(M1)(input) &&
          Schema.is(M2)(input) &&
          Schema.is(M3)(input) &&
          Schema.is(M4)(input) &&
          Schema.is(M5)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
                Schema.decodeUnknownEffect(M3)(input),
                Schema.decodeUnknownEffect(M4)(input),
                Schema.decodeUnknownEffect(M5)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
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
  response: Schema.toStandardSchemaV1(
    Schema.Array(ApiKeysListResponseItemSchema).annotate({
      jsonSchemaExamples: [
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
  json: Schema.toStandardSchemaV1(ApiKeyCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ApiKeyCreateResponseSchema),
})

export const deleteApiKeysKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      key_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiKeyRevokeResponseSchema),
})

export const getProjectsProjectIdOperationsOperationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      operation_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationResponseSchema),
})

export const getProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(400))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      search: Schema.optionalKey(Schema.String),
      org_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/))),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ProjectsResponseSchema
      const M1 = PaginationResponseSchema
      const M2 = ProjectsApplicationsMapResponseSchema
      const M3 = ProjectsIntegrationsMapResponseSchema
      const isAll = (
        input: unknown,
      ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
              Schema.decodeUnknownEffect(M3)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postProjectsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProjectCreateRequestSchema),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ProjectResponseSchema
      const M1 = ConnectionURIsResponseSchema
      const M2 = RolesResponseSchema
      const M3 = DatabasesResponseSchema
      const M4 = OperationsResponseSchema
      const M5 = BranchResponseSchema
      const M6 = EndpointsResponseSchema
      const isAll = (
        input: unknown,
      ): input is typeof M0.Type &
        typeof M1.Type &
        typeof M2.Type &
        typeof M3.Type &
        typeof M4.Type &
        typeof M5.Type &
        typeof M6.Type =>
        Schema.is(M0)(input) &&
        Schema.is(M1)(input) &&
        Schema.is(M2)(input) &&
        Schema.is(M3)(input) &&
        Schema.is(M4)(input) &&
        Schema.is(M5)(input) &&
        Schema.is(M6)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
              Schema.decodeUnknownEffect(M3)(input),
              Schema.decodeUnknownEffect(M4)(input),
              Schema.decodeUnknownEffect(M5)(input),
              Schema.decodeUnknownEffect(M6)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getProjectsSharedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(400))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ProjectsResponseSchema
      const M1 = PaginationResponseSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(ProjectResponseSchema),
})

export const deleteProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(ProjectResponseSchema),
})

export const patchProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
  ),
  json: Schema.toStandardSchemaV1(ProjectUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ProjectResponseSchema
      const M1 = OperationsResponseSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getProjectsProjectIdOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = OperationsResponseSchema
      const M1 = PaginationResponseSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getProjectsProjectIdPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(ProjectPermissionsSchema),
})

export const postProjectsProjectIdPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
  ),
  json: Schema.toStandardSchemaV1(GrantPermissionToProjectRequestSchema),
  response: Schema.toStandardSchemaV1(ProjectPermissionSchema),
})

export const deleteProjectsProjectIdPermissionsPermissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      permission_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectPermissionSchema),
})

export const getProjectsProjectIdJwksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(ProjectJWKSResponseSchema),
})

export const postProjectsProjectIdJwksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
  ),
  json: Schema.toStandardSchemaV1(AddProjectJWKSRequestSchema),
  response: Schema.toStandardSchemaV1(JWKSCreationOperationSchema),
})

export const deleteProjectsProjectIdJwksJwksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      jwks_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(JWKSSchema),
})

export const getProjectsProjectIdConnectionUriHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      branch_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/))),
      endpoint_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/))),
      database_name: Schema.String,
      role_name: Schema.String,
      pooled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectionURIResponseSchema),
})

export const getProjectsProjectIdBranchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      sort_by: Schema.Literals(['name', 'created_at', 'updated_at']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('updated_at')),
      ),
      cursor: Schema.optionalKey(Schema.String),
      sort_order: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = BranchesResponseSchema
      const M1 = AnnotationsMapResponseSchema
      const M2 = CursorPaginationResponseSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postProjectsProjectIdBranchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
  ),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = BranchCreateRequestSchema
      const M1 = AnnotationCreateValueRequestSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = BranchResponseSchema
      const M1 = EndpointsResponseSchema
      const M2 = OperationsResponseSchema
      const M3 = RolesResponseSchema
      const M4 = DatabasesResponseSchema
      const M5 = ConnectionURIsOptionalResponseSchema
      const isAll = (
        input: unknown,
      ): input is typeof M0.Type &
        typeof M1.Type &
        typeof M2.Type &
        typeof M3.Type &
        typeof M4.Type &
        typeof M5.Type =>
        Schema.is(M0)(input) &&
        Schema.is(M1)(input) &&
        Schema.is(M2)(input) &&
        Schema.is(M3)(input) &&
        Schema.is(M4)(input) &&
        Schema.is(M5)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
              Schema.decodeUnknownEffect(M3)(input),
              Schema.decodeUnknownEffect(M4)(input),
              Schema.decodeUnknownEffect(M5)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getProjectsProjectIdBranchesCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(BranchesCountResponseSchema),
})

export const getProjectsProjectIdBranchesBranchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = BranchResponseSchema
      const M1 = AnnotationResponseSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const deleteProjectsProjectIdBranchesBranchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(BranchOperationsSchema),
})

export const patchProjectsProjectIdBranchesBranchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
    }),
  ),
  json: Schema.toStandardSchemaV1(BranchUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(BranchOperationsSchema),
})

export const postProjectsProjectIdBranchesBranchIdRestoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
    }),
  ),
  json: Schema.toStandardSchemaV1(BranchRestoreRequestSchema),
  response: Schema.toStandardSchemaV1(BranchOperationsSchema),
})

export const getProjectsProjectIdBranchesBranchIdSchemaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      db_name: Schema.String,
      lsn: Schema.optionalKey(Schema.String),
      timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2022-11-30T20:09:48Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BranchSchemaResponseSchema),
})

export const getProjectsProjectIdBranchesBranchIdCompareSchemaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      base_branch_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      ),
      db_name: Schema.String,
      lsn: Schema.optionalKey(Schema.String),
      timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2022-11-30T20:09:48Z'] }),
      ),
      base_lsn: Schema.optionalKey(Schema.String),
      base_timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2022-11-30T20:09:48Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BranchSchemaCompareResponseSchema),
})

export const postProjectsProjectIdBranchesBranchIdSetAsDefaultHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(BranchOperationsSchema),
})

export const getProjectsProjectIdBranchesBranchIdEndpointsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointsResponseSchema),
})

export const getProjectsProjectIdBranchesBranchIdDatabasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatabasesResponseSchema),
})

export const postProjectsProjectIdBranchesBranchIdDatabasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
    }),
  ),
  json: Schema.toStandardSchemaV1(DatabaseCreateRequestSchema),
  response: Schema.toStandardSchemaV1(DatabaseOperationsSchema),
})

export const getProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      database_name: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(DatabaseResponseSchema),
})

export const deleteProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      database_name: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(DatabaseOperationsSchema),
})

export const patchProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      database_name: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(DatabaseUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(DatabaseOperationsSchema),
})

export const getProjectsProjectIdBranchesBranchIdRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(RolesResponseSchema),
})

export const postProjectsProjectIdBranchesBranchIdRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
    }),
  ),
  json: Schema.toStandardSchemaV1(RoleCreateRequestSchema),
  response: Schema.toStandardSchemaV1(RoleOperationsSchema),
})

export const getProjectsProjectIdBranchesBranchIdRolesRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      role_name: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(RoleResponseSchema),
})

export const deleteProjectsProjectIdBranchesBranchIdRolesRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      role_name: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(RoleOperationsSchema),
})

export const getProjectsProjectIdBranchesBranchIdRolesRoleNameRevealPasswordHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        role_name: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(RolePasswordResponseSchema),
  },
)

export const postProjectsProjectIdBranchesBranchIdRolesRoleNameResetPasswordHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        role_name: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(RoleOperationsSchema),
  },
)

export const getProjectsProjectIdVpcEndpointsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(VPCEndpointsResponseSchema),
})

export const postProjectsProjectIdVpcEndpointsVpcEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      vpc_endpoint_id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(VPCEndpointAssignmentSchema),
})

export const deleteProjectsProjectIdVpcEndpointsVpcEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      vpc_endpoint_id: Schema.String,
    }),
  ),
})

export const getProjectsProjectIdEndpointsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(EndpointsResponseSchema),
})

export const postProjectsProjectIdEndpointsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
  ),
  json: Schema.toStandardSchemaV1(EndpointCreateRequestSchema),
  response: Schema.toStandardSchemaV1(EndpointOperationsSchema),
})

export const getProjectsProjectIdEndpointsEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointResponseSchema),
})

export const deleteProjectsProjectIdEndpointsEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointOperationsSchema),
})

export const patchProjectsProjectIdEndpointsEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
    }),
  ),
  json: Schema.toStandardSchemaV1(EndpointUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(EndpointOperationsSchema),
})

export const postProjectsProjectIdEndpointsEndpointIdStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointOperationsSchema),
})

export const postProjectsProjectIdEndpointsEndpointIdSuspendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointOperationsSchema),
})

export const postProjectsProjectIdEndpointsEndpointIdRestartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointOperationsSchema),
})

export const getConsumptionHistoryAccountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      to: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      granularity: ConsumptionHistoryGranularitySchema,
      org_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/))),
      include_v1_metrics: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConsumptionHistoryPerAccountResponseSchema),
})

export const getConsumptionHistoryProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      project_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^([a-z0-9-]{1,60}(,[a-z0-9-]{1,60}){0,99})?$/)),
            ).check(Schema.isMinLength(0), Schema.isMaxLength(100)),
          ),
        ),
      ),
      from: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      to: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      granularity: ConsumptionHistoryGranularitySchema,
      org_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/))),
      include_v1_metrics: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ConsumptionHistoryPerProjectResponseSchema
      const M1 = PaginationResponseSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getOrganizationsOrgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const getOrganizationsOrgIdApiKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(OrgApiKeysListResponseItemSchema).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
  ),
  json: Schema.toStandardSchemaV1(OrgApiKeyCreateRequestSchema),
  response: Schema.toStandardSchemaV1(OrgApiKeyCreateResponseSchema),
})

export const deleteOrganizationsOrgIdApiKeysKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      key_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrgApiKeyRevokeResponseSchema),
})

export const getOrganizationsOrgIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationMembersResponseSchema),
})

export const getOrganizationsOrgIdMembersMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      member_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(MemberSchema),
})

export const deleteOrganizationsOrgIdMembersMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      member_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptyResponseSchema),
})

export const patchOrganizationsOrgIdMembersMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      member_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrganizationMemberUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(MemberSchema),
})

export const getOrganizationsOrgIdInvitationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationInvitationsResponseSchema),
})

export const postOrganizationsOrgIdInvitationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
  ),
  json: Schema.toStandardSchemaV1(OrganizationInvitesCreateRequestSchema),
  response: Schema.toStandardSchemaV1(OrganizationInvitationsResponseSchema),
})

export const getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
      region_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(VPCEndpointsResponseSchema),
})

export const getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        region_id: Schema.String,
        vpc_endpoint_id: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(VPCEndpointDetailsSchema),
  },
)

export const postOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        region_id: Schema.String,
        vpc_endpoint_id: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(VPCEndpointAssignmentSchema),
  })

export const deleteOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        region_id: Schema.String,
        vpc_endpoint_id: Schema.String,
      }),
    ),
  })

export const getRegionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ActiveRegionsResponseSchema),
})

export const getUsersMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CurrentUserInfoResponseSchema),
})

export const getUsersMeOrganizationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OrganizationsResponseSchema),
})

export const postUsersMeProjectsTransferHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TransferProjectsToOrganizationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptyResponseSchema),
})
