import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const FusionUsageWindowSchema = Schema.Struct({
  limit: Schema.NullOr(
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
      ),
  ).annotate({ description: 'Resolved allowance; null means unlimited.' }),
  used: Schema.NullOr(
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
      ),
  ).annotate({
    description:
      'Best-effort enforcement counter; null means unavailable. Unlimited windows do not accumulate counts.',
  }),
  windowStart: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Start of the UTC calendar window.' }),
  resetsAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Exclusive end of the UTC calendar window.' }),
}).annotate({ identifier: 'FusionUsageWindow' })

export type FusionUsageWindow = Schema.Schema.Type<typeof FusionUsageWindowSchema>

export const FusionUsageReadSchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  freeCapsApplicable: Schema.Boolean.annotate({
    description: 'Whether free tool-call allowances apply to this organization.',
  }),
  day: FusionUsageWindowSchema,
  month: FusionUsageWindowSchema,
}).annotate({ identifier: 'FusionUsageRead' })

export type FusionUsageRead = Schema.Schema.Type<typeof FusionUsageReadSchema>

export const FusionSourceEnablementStateSchema = Schema.StructWithRest(
  Schema.Struct({ enable_agent_access: Schema.Boolean, enable_indexing: Schema.Boolean }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['enable_agent_access', 'enable_indexing'].includes(key)),
    ),
  )
  .annotate({ identifier: 'FusionSourceEnablementState' })

export type FusionSourceEnablementState = Schema.Schema.Type<
  typeof FusionSourceEnablementStateSchema
>

export const FusionSourceEnablementCreateSchema = Schema.StructWithRest(
  Schema.Struct({ enable_agent_access: Schema.Boolean, enable_indexing: Schema.Boolean }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['enable_agent_access', 'enable_indexing'].includes(key)),
    ),
  )
  .annotate({ identifier: 'FusionSourceEnablementCreate' })

export type FusionSourceEnablementCreate = Schema.Schema.Type<
  typeof FusionSourceEnablementCreateSchema
>

export const FusionSourceEnablementUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    enable_agent_access: Schema.Boolean,
    enable_indexing: Schema.Boolean,
    expectedState: FusionSourceEnablementStateSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['enable_agent_access', 'enable_indexing', 'expectedState'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'FusionSourceEnablementUpdate' })

export type FusionSourceEnablementUpdate = Schema.Schema.Type<
  typeof FusionSourceEnablementUpdateSchema
>

export const ActorTypeSchema = Schema.Literals(['source', 'destination']).annotate({
  identifier: 'ActorType',
})

export type ActorType = Schema.Schema.Type<typeof ActorTypeSchema>

export const FusionSourceEnablementReadSchema = Schema.StructWithRest(
  Schema.Struct({
    organizationId: Schema.String.check(Schema.isUUID()),
    workspaceId: Schema.String.check(Schema.isUUID()),
    actorId: Schema.String.check(Schema.isUUID()),
    actorType: ActorTypeSchema,
    enable_agent_access: Schema.Boolean,
    enable_indexing: Schema.Boolean,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'organizationId',
          'workspaceId',
          'actorId',
          'actorType',
          'enable_agent_access',
          'enable_indexing',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'FusionSourceEnablementRead' })

export type FusionSourceEnablementRead = Schema.Schema.Type<typeof FusionSourceEnablementReadSchema>

export const FusionDestinationEnablementStateSchema = Schema.StructWithRest(
  Schema.Struct({
    enable_agent_access: Schema.Boolean,
    enable_indexing: Schema.Boolean,
    enable_backfill: Schema.Boolean,
    backfill_start_time: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'enable_agent_access',
          'enable_indexing',
          'enable_backfill',
          'backfill_start_time',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'FusionDestinationEnablementState' })

export type FusionDestinationEnablementState = Schema.Schema.Type<
  typeof FusionDestinationEnablementStateSchema
>

export const FusionDestinationEnablementCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    enable_agent_access: Schema.Boolean,
    enable_indexing: Schema.Boolean,
    enable_backfill: Schema.Boolean,
    backfill_start_time: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'enable_agent_access',
          'enable_indexing',
          'enable_backfill',
          'backfill_start_time',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'FusionDestinationEnablementCreate' })

export type FusionDestinationEnablementCreate = Schema.Schema.Type<
  typeof FusionDestinationEnablementCreateSchema
>

export const FusionDestinationEnablementUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    enable_agent_access: Schema.Boolean,
    enable_indexing: Schema.Boolean,
    enable_backfill: Schema.Boolean,
    backfill_start_time: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
      }),
    ),
    expectedState: FusionDestinationEnablementStateSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'enable_agent_access',
          'enable_indexing',
          'enable_backfill',
          'backfill_start_time',
          'expectedState',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'FusionDestinationEnablementUpdate' })

export type FusionDestinationEnablementUpdate = Schema.Schema.Type<
  typeof FusionDestinationEnablementUpdateSchema
>

export const FusionDestinationEnablementReadSchema = Schema.StructWithRest(
  Schema.Struct({
    organizationId: Schema.String.check(Schema.isUUID()),
    workspaceId: Schema.String.check(Schema.isUUID()),
    actorId: Schema.String.check(Schema.isUUID()),
    actorType: ActorTypeSchema,
    enable_agent_access: Schema.Boolean,
    enable_indexing: Schema.Boolean,
    enable_backfill: Schema.Boolean,
    backfill_start_time: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'organizationId',
          'workspaceId',
          'actorId',
          'actorType',
          'enable_agent_access',
          'enable_indexing',
          'enable_backfill',
          'backfill_start_time',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'FusionDestinationEnablementRead' })

export type FusionDestinationEnablementRead = Schema.Schema.Type<
  typeof FusionDestinationEnablementReadSchema
>

export const FusionConnectionEnablementStateSchema = Schema.StructWithRest(
  Schema.Struct({ enable_indexing: Schema.Boolean }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['enable_indexing'].includes(key)),
    ),
  )
  .annotate({ identifier: 'FusionConnectionEnablementState' })

export type FusionConnectionEnablementState = Schema.Schema.Type<
  typeof FusionConnectionEnablementStateSchema
>

export const FusionConnectionEnablementCreateSchema = Schema.StructWithRest(
  Schema.Struct({ enable_indexing: Schema.Boolean }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['enable_indexing'].includes(key)),
    ),
  )
  .annotate({ identifier: 'FusionConnectionEnablementCreate' })

export type FusionConnectionEnablementCreate = Schema.Schema.Type<
  typeof FusionConnectionEnablementCreateSchema
>

export const FusionConnectionEnablementUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    enable_indexing: Schema.Boolean,
    expectedState: FusionConnectionEnablementStateSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['enable_indexing', 'expectedState'].includes(key)),
    ),
  )
  .annotate({ identifier: 'FusionConnectionEnablementUpdate' })

export type FusionConnectionEnablementUpdate = Schema.Schema.Type<
  typeof FusionConnectionEnablementUpdateSchema
>

export const FusionConnectionEnablementReadSchema = Schema.StructWithRest(
  Schema.Struct({
    organizationId: Schema.String.check(Schema.isUUID()),
    workspaceId: Schema.String.check(Schema.isUUID()),
    connectionId: Schema.String.check(Schema.isUUID()),
    enable_indexing: Schema.Boolean,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['organizationId', 'workspaceId', 'connectionId', 'enable_indexing'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'FusionConnectionEnablementRead' })

export type FusionConnectionEnablementRead = Schema.Schema.Type<
  typeof FusionConnectionEnablementReadSchema
>

export const FusionEnablementResolveRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    organizationId: Schema.String.check(Schema.isUUID()),
    workspaceId: Schema.String.check(Schema.isUUID()),
    connectionId: Schema.String.check(Schema.isUUID()),
    sourceId: Schema.String.check(Schema.isUUID()),
    destinationId: Schema.String.check(Schema.isUUID()),
    dataplaneGroupId: Schema.String.check(Schema.isUUID()),
    workloadId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'organizationId',
          'workspaceId',
          'connectionId',
          'sourceId',
          'destinationId',
          'dataplaneGroupId',
          'workloadId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'FusionEnablementResolveRequest' })

export type FusionEnablementResolveRequest = Schema.Schema.Type<
  typeof FusionEnablementResolveRequestSchema
>

export const FusionEnablementResolveResponseSchema = Schema.Struct({
  destinationEnvironment: Schema.Record(Schema.String, Schema.String),
  injectAwsBootstrapCredentials: Schema.Boolean,
  reason: Schema.Literals(['rollout_disabled', 'not_enabled', 'enabled']),
}).annotate({ identifier: 'FusionEnablementResolveResponse' })

export type FusionEnablementResolveResponse = Schema.Schema.Type<
  typeof FusionEnablementResolveResponseSchema
>

export const PrivateLinkStatusSchema = Schema.Literals([
  'creating',
  'pending_acceptance',
  'configuring',
  'available',
  'create_failed',
  'deleting',
  'delete_failed',
  'deleted',
]).annotate({ identifier: 'PrivateLinkStatus' })

export type PrivateLinkStatus = Schema.Schema.Type<typeof PrivateLinkStatusSchema>

export const PrivateLinkServiceTypeSchema = Schema.Literals(['endpoint', 'storage']).annotate({
  identifier: 'PrivateLinkServiceType',
})

export type PrivateLinkServiceType = Schema.Schema.Type<typeof PrivateLinkServiceTypeSchema>

export const WorkspaceIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  identifier: 'WorkspaceId',
})

export type WorkspaceId = Schema.Schema.Type<typeof WorkspaceIdSchema>

export const EndpointPrivateLinkServiceConfigSchema = Schema.Struct({
  type: Schema.Literal('endpoint'),
  name: Schema.String.check(
    Schema.isPattern(/^com\.amazonaws\.vpce\.[a-z0-9-]+\.vpce-svc-[a-z0-9]+$/),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  region: Schema.String.check(
    Schema.isPattern(/^[a-z]{2,3}-[a-z]+(-[a-z]+)?-\d+$/),
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ),
}).annotate({ identifier: 'EndpointPrivateLinkServiceConfig' })

export type EndpointPrivateLinkServiceConfig = Schema.Schema.Type<
  typeof EndpointPrivateLinkServiceConfigSchema
>

export const StoragePrivateLinkServiceConfigSchema = Schema.Struct({
  type: Schema.Literal('storage'),
  region: Schema.String.check(
    Schema.isPattern(/^[a-z]{2,3}-[a-z]+(-[a-z]+)?-\d+$/),
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ),
  bucket: Schema.String.check(
    Schema.isPattern(/^(?!.*\.\.)(?!\d+\.\d+\.\d+\.\d+$)[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/),
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 63, {
      expected: 'a string of at most 63 characters',
    }),
  ),
}).annotate({ identifier: 'StoragePrivateLinkServiceConfig' })

export type StoragePrivateLinkServiceConfig = Schema.Schema.Type<
  typeof StoragePrivateLinkServiceConfigSchema
>

export const PrivateLinkServiceConfigSchema = Schema.Union([
  EndpointPrivateLinkServiceConfigSchema,
  StoragePrivateLinkServiceConfigSchema,
])
  .annotate({ description: 'Variant config selected by the `type` field (endpoint or storage).' })
  .annotate({ identifier: 'PrivateLinkServiceConfig' })

export type PrivateLinkServiceConfig = Schema.Schema.Type<typeof PrivateLinkServiceConfigSchema>

export const PrivateLinkCreateRequestBodySchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  name: Schema.String.check(
    Schema.isPattern(/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/),
    Schema.makeFilter((input) => [...input].length <= 63, {
      expected: 'a string of at most 63 characters',
    }),
  ),
  serviceConfig: PrivateLinkServiceConfigSchema,
}).annotate({ identifier: 'PrivateLinkCreateRequestBody' })

export type PrivateLinkCreateRequestBody = Schema.Schema.Type<
  typeof PrivateLinkCreateRequestBodySchema
>

export const PrivateLinkListRequestBodySchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
}).annotate({ identifier: 'PrivateLinkListRequestBody' })

export type PrivateLinkListRequestBody = Schema.Schema.Type<typeof PrivateLinkListRequestBodySchema>

export const PrivateLinkListByStatusRequestBodySchema = Schema.Struct({
  status: PrivateLinkStatusSchema,
}).annotate({ identifier: 'PrivateLinkListByStatusRequestBody' })

export type PrivateLinkListByStatusRequestBody = Schema.Schema.Type<
  typeof PrivateLinkListByStatusRequestBodySchema
>

export const PrivateLinkIdRequestBodySchema = Schema.Struct({
  privateLinkId: Schema.String.check(Schema.isUUID()),
  workspaceId: WorkspaceIdSchema,
}).annotate({ identifier: 'PrivateLinkIdRequestBody' })

export type PrivateLinkIdRequestBody = Schema.Schema.Type<typeof PrivateLinkIdRequestBodySchema>

export const PrivateLinkInternalIdRequestBodySchema = Schema.Struct({
  privateLinkId: Schema.String.check(Schema.isUUID()),
})
  .annotate({
    description:
      'Internal-only — admin-authenticated lookups by private link id (e.g. infra-worker).',
  })
  .annotate({ identifier: 'PrivateLinkInternalIdRequestBody' })

export type PrivateLinkInternalIdRequestBody = Schema.Schema.Type<
  typeof PrivateLinkInternalIdRequestBodySchema
>

export const PrivateLinkUpdateRequestBodySchema = Schema.Struct({
  privateLinkId: Schema.String.check(Schema.isUUID()),
  status: Schema.optionalKey(PrivateLinkStatusSchema),
  endpointId: Schema.optionalKey(Schema.String),
  dnsName: Schema.optionalKey(Schema.String),
  scopedConfigurationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  clearScopedConfigurationId: Schema.optionalKey(Schema.Boolean),
})
  .annotate({
    description:
      'Internal-only — partial update used by infra-worker activities. Only the supplied fields are written.\nSet `clearScopedConfigurationId: true` to null out the existing scoped configuration reference\n(mutually exclusive with `scopedConfigurationId`).\n',
  })
  .annotate({ identifier: 'PrivateLinkUpdateRequestBody' })

export type PrivateLinkUpdateRequestBody = Schema.Schema.Type<
  typeof PrivateLinkUpdateRequestBodySchema
>

export const PrivateLinkReadSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  workspaceId: WorkspaceIdSchema,
  dataplaneGroupId: Schema.String.check(Schema.isUUID()),
  dataplaneRegion: Schema.optionalKey(
    Schema.String.annotate({
      description: "Region where the private link's VPC endpoint is deployed.",
    }),
  ),
  name: Schema.String,
  status: PrivateLinkStatusSchema,
  serviceConfig: PrivateLinkServiceConfigSchema,
  endpointId: Schema.optionalKey(Schema.String),
  dnsName: Schema.optionalKey(Schema.String),
  scopedConfigurationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'PrivateLinkRead' })

export type PrivateLinkRead = Schema.Schema.Type<typeof PrivateLinkReadSchema>

export const PrivateLinkReadListSchema = Schema.Struct({
  privateLinks: Schema.Array(PrivateLinkReadSchema),
}).annotate({ identifier: 'PrivateLinkReadList' })

export type PrivateLinkReadList = Schema.Schema.Type<typeof PrivateLinkReadListSchema>

export const ScopedConfigurationReadSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
  value_name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  reference_url: Schema.optionalKey(Schema.String),
  config_key: Schema.optionalKey(Schema.String),
  resource_id: Schema.optionalKey(Schema.String),
  resource_name: Schema.optionalKey(Schema.String),
  resource_type: Schema.optionalKey(Schema.String),
  scope_id: Schema.optionalKey(Schema.String),
  scope_type: Schema.optionalKey(Schema.String),
  scope_name: Schema.optionalKey(Schema.String),
  origin: Schema.optionalKey(Schema.String),
  origin_type: Schema.optionalKey(Schema.String),
  origin_name: Schema.optionalKey(Schema.String),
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
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'ScopedConfigurationRead' })

export type ScopedConfigurationRead = Schema.Schema.Type<typeof ScopedConfigurationReadSchema>

export const ScopedConfigurationListRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    config_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'Key of the configuration to filter by' }),
    ),
    origin_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Type of origin to filter by' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) => Object.keys(input).length <= 1),
  )
  .annotate({ identifier: 'ScopedConfigurationListRequestBody' })

export type ScopedConfigurationListRequestBody = Schema.Schema.Type<
  typeof ScopedConfigurationListRequestBodySchema
>

export const ScopedConfigurationListResponseSchema = Schema.Struct({
  scopedConfigurations: Schema.optionalKey(Schema.Array(ScopedConfigurationReadSchema)),
}).annotate({ identifier: 'ScopedConfigurationListResponse' })

export type ScopedConfigurationListResponse = Schema.Schema.Type<
  typeof ScopedConfigurationListResponseSchema
>

export const ScopedConfigurationCreateRequestBodySchema = Schema.Struct({
  value: Schema.String,
  description: Schema.optionalKey(Schema.String),
  reference_url: Schema.optionalKey(Schema.String),
  config_key: Schema.String,
  resource_id: Schema.optionalKey(Schema.String),
  resource_type: Schema.optionalKey(Schema.String),
  scope_id: Schema.String,
  scope_type: Schema.String,
  origin: Schema.String,
  origin_type: Schema.String,
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'ScopedConfigurationCreateRequestBody' })

export type ScopedConfigurationCreateRequestBody = Schema.Schema.Type<
  typeof ScopedConfigurationCreateRequestBodySchema
>

export const ScopedConfigurationCreateResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ScopedConfigurationReadSchema),
}).annotate({ identifier: 'ScopedConfigurationCreateResponse' })

export type ScopedConfigurationCreateResponse = Schema.Schema.Type<
  typeof ScopedConfigurationCreateResponseSchema
>

export const ScopedConfigurationContextRequestBodySchema = Schema.Struct({
  config_key: Schema.String,
  resource_id: Schema.String.check(Schema.isUUID()),
  resource_type: Schema.String,
  scope_id: Schema.String.check(Schema.isUUID()),
  scope_type: Schema.String,
}).annotate({ identifier: 'ScopedConfigurationContextRequestBody' })

export type ScopedConfigurationContextRequestBody = Schema.Schema.Type<
  typeof ScopedConfigurationContextRequestBodySchema
>

export const ScopedConfigurationContextResponseSchema = Schema.Struct({
  activeConfiguration: Schema.optionalKey(ScopedConfigurationReadSchema),
  ancestorConfigurations: Schema.optionalKey(
    Schema.Array(ScopedConfigurationReadSchema).annotate({
      description:
        'List of configurations that have been created that will get overridden by the scope currently being configured.',
    }),
  ),
  descendantConfigurations: Schema.optionalKey(
    Schema.Array(ScopedConfigurationReadSchema).annotate({
      description:
        'List of configurations that have been created that will override the scope currently being configured.',
    }),
  ),
}).annotate({ identifier: 'ScopedConfigurationContextResponse' })

export type ScopedConfigurationContextResponse = Schema.Schema.Type<
  typeof ScopedConfigurationContextResponseSchema
>

export const ScopedConfigurationReadRequestBodySchema = Schema.Struct({
  scopedConfigurationId: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'ScopedConfigurationReadRequestBody' })

export type ScopedConfigurationReadRequestBody = Schema.Schema.Type<
  typeof ScopedConfigurationReadRequestBodySchema
>

export const ScopedConfigurationReadResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ScopedConfigurationReadSchema),
}).annotate({ identifier: 'ScopedConfigurationReadResponse' })

export type ScopedConfigurationReadResponse = Schema.Schema.Type<
  typeof ScopedConfigurationReadResponseSchema
>

export const ScopedConfigurationUpdateRequestBodySchema = Schema.Struct({
  scopedConfigurationId: Schema.String.check(Schema.isUUID()),
  data: ScopedConfigurationCreateRequestBodySchema,
}).annotate({ identifier: 'ScopedConfigurationUpdateRequestBody' })

export type ScopedConfigurationUpdateRequestBody = Schema.Schema.Type<
  typeof ScopedConfigurationUpdateRequestBodySchema
>

export const ScopedConfigurationUpdateResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ScopedConfigurationReadSchema),
}).annotate({ identifier: 'ScopedConfigurationUpdateResponse' })

export type ScopedConfigurationUpdateResponse = Schema.Schema.Type<
  typeof ScopedConfigurationUpdateResponseSchema
>

export const ScopedConfigurationDeleteRequestBodySchema = Schema.Struct({
  scopedConfigurationId: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'ScopedConfigurationDeleteRequestBody' })

export type ScopedConfigurationDeleteRequestBody = Schema.Schema.Type<
  typeof ScopedConfigurationDeleteRequestBodySchema
>

export const ScopedConfigurationDeleteResponseSchema = Schema.Struct({
  scopedConfigurationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ identifier: 'ScopedConfigurationDeleteResponse' })

export type ScopedConfigurationDeleteResponse = Schema.Schema.Type<
  typeof ScopedConfigurationDeleteResponseSchema
>

export const ConnectorRolloutStateSchema = Schema.Literals([
  'initialized',
  'workflow_started',
  'in_progress',
  'paused',
  'finalizing',
  'succeeded',
  'errored',
  'failed_rolled_back',
  'canceled',
]).annotate({ identifier: 'ConnectorRolloutState' })

export type ConnectorRolloutState = Schema.Schema.Type<typeof ConnectorRolloutStateSchema>

export const ConnectorRolloutStrategySchema = Schema.Literals([
  'manual',
  'automated',
  'overridden',
]).annotate({ identifier: 'ConnectorRolloutStrategy' })

export type ConnectorRolloutStrategy = Schema.Schema.Type<typeof ConnectorRolloutStrategySchema>

export const ConnectorRolloutActorSelectionInfoSchema = Schema.Struct({
  num_actors: Schema.Number.check(Schema.isInt()),
  num_actors_eligible_or_already_pinned: Schema.Number.check(Schema.isInt()),
  num_pinned_to_connector_rollout: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'ConnectorRolloutActorSelectionInfo' })

export type ConnectorRolloutActorSelectionInfo = Schema.Schema.Type<
  typeof ConnectorRolloutActorSelectionInfoSchema
>

export const ConnectorRolloutActorSyncInfoSchema = Schema.Struct({
  actor_id: Schema.String.check(Schema.isUUID()),
  num_succeeded: Schema.Number.check(Schema.isInt()),
  num_failed: Schema.Number.check(Schema.isInt()),
  num_connections: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'ConnectorRolloutActorSyncInfo' })

export type ConnectorRolloutActorSyncInfo = Schema.Schema.Type<
  typeof ConnectorRolloutActorSyncInfoSchema
>

export const CustomerTierSchema = Schema.Literals(['TIER_0', 'TIER_1', 'TIER_2', 'ALL']).annotate({
  identifier: 'CustomerTier',
})

export type CustomerTier = Schema.Schema.Type<typeof CustomerTierSchema>

export const ConnectorRolloutReadSchema = Schema.Struct({
  docker_repository: Schema.optionalKey(Schema.String),
  docker_image_tag: Schema.optionalKey(Schema.String),
  id: Schema.String.check(Schema.isUUID()),
  workflow_run_id: Schema.optionalKey(Schema.String),
  actor_definition_id: Schema.String.check(Schema.isUUID()),
  release_candidate_version_id: Schema.String.check(Schema.isUUID()),
  initial_version_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  state: ConnectorRolloutStateSchema,
  initial_rollout_pct: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  current_target_rollout_pct: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  final_target_rollout_pct: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  has_breaking_changes: Schema.optionalKey(Schema.Boolean),
  max_step_wait_time_mins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  updated_by: Schema.optionalKey(Schema.String),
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
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  error_msg: Schema.optionalKey(Schema.String),
  failed_reason: Schema.optionalKey(Schema.String),
  paused_reason: Schema.optionalKey(Schema.String),
  rollout_strategy: Schema.optionalKey(ConnectorRolloutStrategySchema),
  actor_selection_info: Schema.optionalKey(ConnectorRolloutActorSelectionInfoSchema),
  actor_syncs: Schema.optionalKey(
    Schema.Record(Schema.String, ConnectorRolloutActorSyncInfoSchema),
  ),
  tier: Schema.optionalKey(CustomerTierSchema),
  tag: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ConnectorRolloutRead' })

export type ConnectorRolloutRead = Schema.Schema.Type<typeof ConnectorRolloutReadSchema>

export const ConnectorRolloutStateTerminalSchema = Schema.Literals([
  'succeeded',
  'failed_rolled_back',
  'canceled',
]).annotate({ identifier: 'ConnectorRolloutStateTerminal' })

export type ConnectorRolloutStateTerminal = Schema.Schema.Type<
  typeof ConnectorRolloutStateTerminalSchema
>

export const ConnectorRolloutTierFilterSchema = Schema.Struct({
  tier: Schema.optionalKey(CustomerTierSchema),
}).annotate({ identifier: 'ConnectorRolloutTierFilter' })

export type ConnectorRolloutTierFilter = Schema.Schema.Type<typeof ConnectorRolloutTierFilterSchema>

export const ConnectorRolloutJobBypassFilterSchema = Schema.Struct({
  shouldIgnoreJobs: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'ConnectorRolloutJobBypassFilter' })

export type ConnectorRolloutJobBypassFilter = Schema.Schema.Type<
  typeof ConnectorRolloutJobBypassFilterSchema
>

export const ConnectorRolloutFiltersSchema = Schema.Struct({
  tierFilter: Schema.optionalKey(ConnectorRolloutTierFilterSchema),
  jobBypassFilter: Schema.optionalKey(ConnectorRolloutJobBypassFilterSchema),
}).annotate({ identifier: 'ConnectorRolloutFilters' })

export type ConnectorRolloutFilters = Schema.Schema.Type<typeof ConnectorRolloutFiltersSchema>

export const ConnectorRolloutListRequestBodySchema = Schema.Struct({
  docker_repository: Schema.optionalKey(Schema.String),
  docker_image_tag: Schema.String,
  actor_definition_id: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'ConnectorRolloutListRequestBody' })

export type ConnectorRolloutListRequestBody = Schema.Schema.Type<
  typeof ConnectorRolloutListRequestBodySchema
>

export const ConnectorRolloutListByActorDefinitionIdRequestBodySchema = Schema.Struct({
  actor_definition_id: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'ConnectorRolloutListByActorDefinitionIdRequestBody' })

export type ConnectorRolloutListByActorDefinitionIdRequestBody = Schema.Schema.Type<
  typeof ConnectorRolloutListByActorDefinitionIdRequestBodySchema
>

export const ConnectorRolloutListResponseSchema = Schema.Struct({
  connectorRollouts: Schema.optionalKey(Schema.Array(ConnectorRolloutReadSchema)),
}).annotate({ identifier: 'ConnectorRolloutListResponse' })

export type ConnectorRolloutListResponse = Schema.Schema.Type<
  typeof ConnectorRolloutListResponseSchema
>

export const ConnectorRolloutReadRequestBodySchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'ConnectorRolloutReadRequestBody' })

export type ConnectorRolloutReadRequestBody = Schema.Schema.Type<
  typeof ConnectorRolloutReadRequestBodySchema
>

export const ConnectorRolloutReadResponseSchema = Schema.Struct({
  data: ConnectorRolloutReadSchema,
}).annotate({ identifier: 'ConnectorRolloutReadResponse' })

export type ConnectorRolloutReadResponse = Schema.Schema.Type<
  typeof ConnectorRolloutReadResponseSchema
>

export const ConnectorRolloutStartRequestBodySchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  workflow_run_id: Schema.String,
  rollout_strategy: ConnectorRolloutStrategySchema,
  updated_by: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  migrate_pins: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
}).annotate({ identifier: 'ConnectorRolloutStartRequestBody' })

export type ConnectorRolloutStartRequestBody = Schema.Schema.Type<
  typeof ConnectorRolloutStartRequestBodySchema
>

export const ConnectorRolloutStartResponseSchema = Schema.Struct({
  data: ConnectorRolloutReadSchema,
}).annotate({ identifier: 'ConnectorRolloutStartResponse' })

export type ConnectorRolloutStartResponse = Schema.Schema.Type<
  typeof ConnectorRolloutStartResponseSchema
>

export const ActorIdSchema = Schema.String.check(Schema.isUUID())
  .annotate({ description: 'A unique identifier for an actor.' })
  .annotate({ identifier: 'ActorId' })

export type ActorId = Schema.Schema.Type<typeof ActorIdSchema>

export const ConnectorRolloutRequestBodySchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  actor_ids: Schema.optionalKey(Schema.Array(ActorIdSchema)),
  target_percentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  rollout_strategy: ConnectorRolloutStrategySchema,
  updated_by: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ identifier: 'ConnectorRolloutRequestBody' })

export type ConnectorRolloutRequestBody = Schema.Schema.Type<
  typeof ConnectorRolloutRequestBodySchema
>

export const ConnectorRolloutResponseSchema = Schema.Struct({
  data: ConnectorRolloutReadSchema,
}).annotate({ identifier: 'ConnectorRolloutResponse' })

export type ConnectorRolloutResponse = Schema.Schema.Type<typeof ConnectorRolloutResponseSchema>

export const ConnectorRolloutUpdateStateRequestBodySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  docker_repository: Schema.optionalKey(Schema.String),
  docker_image_tag: Schema.optionalKey(Schema.String),
  actor_definition_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  state: ConnectorRolloutStateSchema,
  error_msg: Schema.optionalKey(Schema.String),
  failed_reason: Schema.optionalKey(Schema.String),
  paused_reason: Schema.optionalKey(Schema.String),
  updated_by: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ identifier: 'ConnectorRolloutUpdateStateRequestBody' })

export type ConnectorRolloutUpdateStateRequestBody = Schema.Schema.Type<
  typeof ConnectorRolloutUpdateStateRequestBodySchema
>

export const ConnectorRolloutFinalizeRequestBodySchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  state: ConnectorRolloutStateTerminalSchema,
  error_msg: Schema.optionalKey(Schema.String),
  failed_reason: Schema.optionalKey(Schema.String),
  rollout_strategy: ConnectorRolloutStrategySchema,
  updated_by: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  retain_pins_on_cancellation: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ),
}).annotate({ identifier: 'ConnectorRolloutFinalizeRequestBody' })

export type ConnectorRolloutFinalizeRequestBody = Schema.Schema.Type<
  typeof ConnectorRolloutFinalizeRequestBodySchema
>

export const ConnectorRolloutGetActorSyncInfoRequestBodySchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'ConnectorRolloutGetActorSyncInfoRequestBody' })

export type ConnectorRolloutGetActorSyncInfoRequestBody = Schema.Schema.Type<
  typeof ConnectorRolloutGetActorSyncInfoRequestBodySchema
>

export const ConnectorRolloutActorSyncInfoResponseSchema = Schema.Struct({
  data: Schema.Struct({
    actor_selection_info: Schema.optionalKey(ConnectorRolloutActorSelectionInfoSchema),
    syncs: Schema.optionalKey(Schema.Record(Schema.String, ConnectorRolloutActorSyncInfoSchema)),
  }),
}).annotate({ identifier: 'ConnectorRolloutActorSyncInfoResponse' })

export type ConnectorRolloutActorSyncInfoResponse = Schema.Schema.Type<
  typeof ConnectorRolloutActorSyncInfoResponseSchema
>

export const ConnectorRolloutManualRolloutResponseSchema = Schema.StructWithRest(
  Schema.Struct({ status: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['data'].every((key) => key in input)))
  .annotate({ identifier: 'ConnectorRolloutManualRolloutResponse' })

export type ConnectorRolloutManualRolloutResponse = Schema.Schema.Type<
  typeof ConnectorRolloutManualRolloutResponseSchema
>

export const ConnectorRolloutManualFinalizeResponseSchema = Schema.StructWithRest(
  Schema.Struct({ status: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['data'].every((key) => key in input)))
  .annotate({ identifier: 'ConnectorRolloutManualFinalizeResponse' })

export type ConnectorRolloutManualFinalizeResponse = Schema.Schema.Type<
  typeof ConnectorRolloutManualFinalizeResponseSchema
>

export const ConnectorRolloutFinalizeResponseSchema = Schema.Struct({
  data: ConnectorRolloutReadSchema,
}).annotate({ identifier: 'ConnectorRolloutFinalizeResponse' })

export type ConnectorRolloutFinalizeResponse = Schema.Schema.Type<
  typeof ConnectorRolloutFinalizeResponseSchema
>

export const ConnectorRolloutManualStartRequestBodySchema = Schema.Struct({
  docker_repository: Schema.String,
  docker_image_tag: Schema.String,
  actor_definition_id: Schema.String.check(Schema.isUUID()),
  updated_by: Schema.String.check(Schema.isUUID()),
  rollout_strategy: ConnectorRolloutStrategySchema,
  initial_rollout_pct: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  final_target_rollout_pct: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  migrate_pins: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  filters: Schema.optionalKey(ConnectorRolloutFiltersSchema),
}).annotate({ identifier: 'ConnectorRolloutManualStartRequestBody' })

export type ConnectorRolloutManualStartRequestBody = Schema.Schema.Type<
  typeof ConnectorRolloutManualStartRequestBodySchema
>

export const ConnectorRolloutManualRolloutRequestBodySchema = Schema.Struct({
  docker_repository: Schema.String,
  docker_image_tag: Schema.String,
  actor_definition_id: Schema.String.check(Schema.isUUID()),
  id: Schema.String.check(Schema.isUUID()),
  updated_by: Schema.String.check(Schema.isUUID()),
  actor_ids: Schema.optionalKey(Schema.Array(ActorIdSchema)),
  target_percentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  migrate_pins: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  filters: Schema.optionalKey(ConnectorRolloutFiltersSchema),
}).annotate({ identifier: 'ConnectorRolloutManualRolloutRequestBody' })

export type ConnectorRolloutManualRolloutRequestBody = Schema.Schema.Type<
  typeof ConnectorRolloutManualRolloutRequestBodySchema
>

export const ConnectorRolloutManualFinalizeRequestBodySchema = Schema.Struct({
  docker_repository: Schema.String,
  docker_image_tag: Schema.String,
  actor_definition_id: Schema.String.check(Schema.isUUID()),
  id: Schema.String.check(Schema.isUUID()),
  updated_by: Schema.String.check(Schema.isUUID()),
  state: ConnectorRolloutStateTerminalSchema,
  error_msg: Schema.optionalKey(Schema.String),
  failed_reason: Schema.optionalKey(Schema.String),
  retain_pins_on_cancellation: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ),
}).annotate({ identifier: 'ConnectorRolloutManualFinalizeRequestBody' })

export type ConnectorRolloutManualFinalizeRequestBody = Schema.Schema.Type<
  typeof ConnectorRolloutManualFinalizeRequestBodySchema
>

export const OrganizationIsEntitledRequestBodySchema = Schema.Struct({
  organization_id: Schema.String.check(Schema.isUUID()),
  feature_id: Schema.String,
}).annotate({ identifier: 'OrganizationIsEntitledRequestBody' })

export type OrganizationIsEntitledRequestBody = Schema.Schema.Type<
  typeof OrganizationIsEntitledRequestBodySchema
>

export const OrganizationIsEntitledResponseSchema = Schema.Struct({
  feature_id: Schema.String,
  is_entitled: Schema.Boolean,
  access_denied_reason: Schema.optionalKey(Schema.String),
  feature_name: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(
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
          'The numeric value of a numeric entitlement with a finite value. Null for boolean entitlements, unlimited numeric entitlements, and entitlements that are not granted.',
      }),
  ),
  is_unlimited: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True when the entitlement is a granted numeric entitlement that is unlimited.',
    }),
  ),
}).annotate({ identifier: 'OrganizationIsEntitledResponse' })

export type OrganizationIsEntitledResponse = Schema.Schema.Type<
  typeof OrganizationIsEntitledResponseSchema
>

export const GetEntitlementsByOrganizationIdRequestBodySchema = Schema.Struct({
  organization_id: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'GetEntitlementsByOrganizationIdRequestBody' })

export type GetEntitlementsByOrganizationIdRequestBody = Schema.Schema.Type<
  typeof GetEntitlementsByOrganizationIdRequestBodySchema
>

export const GetEntitlementsByOrganizationIdResponseSchema = Schema.Struct({
  entitlements: Schema.Array(OrganizationIsEntitledResponseSchema),
}).annotate({ identifier: 'GetEntitlementsByOrganizationIdResponse' })

export type GetEntitlementsByOrganizationIdResponse = Schema.Schema.Type<
  typeof GetEntitlementsByOrganizationIdResponseSchema
>

export const EntitlementPlanInfoSchema = Schema.Struct({
  plan_id: Schema.String,
  plan_name: Schema.String,
}).annotate({ identifier: 'EntitlementPlanInfo' })

export type EntitlementPlanInfo = Schema.Schema.Type<typeof EntitlementPlanInfoSchema>

export const ListAllEntitlementPlansResponseSchema = Schema.Struct({
  plans: Schema.Array(EntitlementPlanInfoSchema),
}).annotate({ identifier: 'ListAllEntitlementPlansResponse' })

export type ListAllEntitlementPlansResponse = Schema.Schema.Type<
  typeof ListAllEntitlementPlansResponseSchema
>

export const UpdateOrganizationEntitlementPlanRequestBodySchema = Schema.Struct({
  organization_id: Schema.String.check(Schema.isUUID()),
  plan_name: Schema.Literals([
    'CORE',
    'STANDARD',
    'STANDARD_TRIAL',
    'PRO',
    'PARTNER',
    'POV',
    'FLEX',
    'EMBEDDED_PAYG',
    'EMBEDDED_ANNUAL_COMMITMENT',
  ]),
}).annotate({ identifier: 'UpdateOrganizationEntitlementPlanRequestBody' })

export type UpdateOrganizationEntitlementPlanRequestBody = Schema.Schema.Type<
  typeof UpdateOrganizationEntitlementPlanRequestBodySchema
>

export const UpdateOrganizationEntitlementPlanResponseSchema = Schema.Struct({
  organization_id: Schema.String.check(Schema.isUUID()),
  plan_name: Schema.String,
}).annotate({ identifier: 'UpdateOrganizationEntitlementPlanResponse' })

export type UpdateOrganizationEntitlementPlanResponse = Schema.Schema.Type<
  typeof UpdateOrganizationEntitlementPlanResponseSchema
>

export const DomainVerificationCreateRequestBodySchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  domain: Schema.String,
}).annotate({ identifier: 'DomainVerificationCreateRequestBody' })

export type DomainVerificationCreateRequestBody = Schema.Schema.Type<
  typeof DomainVerificationCreateRequestBodySchema
>

export const DomainVerificationResponseSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  organizationId: Schema.String.check(Schema.isUUID()),
  domain: Schema.String,
  verificationMethod: Schema.Literals(['DNS_TXT', 'LEGACY']),
  status: Schema.Literals(['PENDING', 'VERIFIED', 'FAILED', 'EXPIRED']),
  dnsRecordName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  dnsRecordValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  attempts: Schema.Number.check(Schema.isInt()),
  expiresAt: Schema.optionalKey(
    Schema.NullOr(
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
  ),
  verifiedAt: Schema.optionalKey(
    Schema.NullOr(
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
  ),
  lastCheckedAt: Schema.optionalKey(
    Schema.NullOr(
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
  ),
  createdAt: Schema.Union([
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
}).annotate({ identifier: 'DomainVerificationResponse' })

export type DomainVerificationResponse = Schema.Schema.Type<typeof DomainVerificationResponseSchema>

export const DomainVerificationListResponseSchema = Schema.Struct({
  domainVerifications: Schema.Array(DomainVerificationResponseSchema),
}).annotate({ identifier: 'DomainVerificationListResponse' })

export type DomainVerificationListResponse = Schema.Schema.Type<
  typeof DomainVerificationListResponseSchema
>

export const AirbyteReleaseCreateRequestBodySchema = Schema.Struct({
  version: Schema.String.annotate({ description: 'Published application version, such as 2.1.0.' }),
  sourceCommit: Schema.String.annotate({
    description: 'Full commit SHA the release was built from.',
  }),
  publishedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When chart publication completed.' }),
}).annotate({ identifier: 'AirbyteReleaseCreateRequestBody' })

export type AirbyteReleaseCreateRequestBody = Schema.Schema.Type<
  typeof AirbyteReleaseCreateRequestBodySchema
>

export const AirbyteReleaseReadSchema = Schema.Struct({
  version: Schema.String.annotate({ description: 'Published application version, such as 2.1.0.' }),
  sourceCommit: Schema.String.annotate({
    description: 'Full commit SHA the release was built from.',
  }),
  publishedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When chart publication completed.' }),
}).annotate({ identifier: 'AirbyteReleaseRead' })

export type AirbyteReleaseRead = Schema.Schema.Type<typeof AirbyteReleaseReadSchema>

export const CustomerIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  identifier: 'CustomerId',
})

export type CustomerId = Schema.Schema.Type<typeof CustomerIdSchema>

export const NotificationTypeSchema = Schema.Literals(['slack', 'customerio']).annotate({
  identifier: 'NotificationType',
})

export type NotificationType = Schema.Schema.Type<typeof NotificationTypeSchema>

export const SlackNotificationConfigurationSchema = Schema.Struct({
  webhook: Schema.String,
}).annotate({ identifier: 'SlackNotificationConfiguration' })

export type SlackNotificationConfiguration = Schema.Schema.Type<
  typeof SlackNotificationConfigurationSchema
>

export const CustomerioNotificationConfigurationSchema = Schema.Struct({}).annotate({
  identifier: 'CustomerioNotificationConfiguration',
})

export type CustomerioNotificationConfiguration = Schema.Schema.Type<
  typeof CustomerioNotificationConfigurationSchema
>

export const NotificationSchema = Schema.Struct({
  notificationType: NotificationTypeSchema,
  sendOnSuccess: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  sendOnFailure: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  slackConfiguration: Schema.optionalKey(SlackNotificationConfigurationSchema),
  customerioConfiguration: Schema.optionalKey(CustomerioNotificationConfigurationSchema),
}).annotate({ identifier: 'Notification' })

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const NotificationItemSchema = Schema.Struct({
  notificationType: Schema.optionalKey(Schema.Array(NotificationTypeSchema)),
  slackConfiguration: Schema.optionalKey(SlackNotificationConfigurationSchema),
  customerioConfiguration: Schema.optionalKey(CustomerioNotificationConfigurationSchema),
}).annotate({ identifier: 'NotificationItem' })

export type NotificationItem = Schema.Schema.Type<typeof NotificationItemSchema>

export const NotificationSettingsSchema = Schema.Struct({
  sendOnSuccess: Schema.optionalKey(NotificationItemSchema),
  sendOnFailure: Schema.optionalKey(NotificationItemSchema),
  sendOnSyncDisabled: Schema.optionalKey(NotificationItemSchema),
  sendOnSyncDisabledWarning: Schema.optionalKey(NotificationItemSchema),
  sendOnConnectionUpdate: Schema.optionalKey(NotificationItemSchema),
  sendOnConnectionUpdateActionRequired: Schema.optionalKey(NotificationItemSchema),
  sendOnBreakingChangeWarning: Schema.optionalKey(NotificationItemSchema),
  sendOnBreakingChangeSyncsDisabled: Schema.optionalKey(NotificationItemSchema),
  sendOnConnectionSyncQueued: Schema.optionalKey(NotificationItemSchema),
}).annotate({ identifier: 'NotificationSettings' })

export type NotificationSettings = Schema.Schema.Type<typeof NotificationSettingsSchema>

export const WebhookConfigWriteSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'ID of an existing webhook configuration in this workspace. Omit when creating a configuration.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'human readable name for this webhook e.g. for UI display.',
    }),
  ),
  authToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'an auth token, to be passed as the value for an HTTP Authorization header. Omit when updating to preserve the existing token.',
    }),
  ),
  validationUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'if supplied, the webhook config will be validated by checking that this URL returns a 2xx response.',
    }),
  ),
  customDbtHost: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'if the webhook is of type DBT_CLOUD, this value will be used to construct the execution URL',
    }),
  ),
}).annotate({ identifier: 'WebhookConfigWrite' })

export type WebhookConfigWrite = Schema.Schema.Type<typeof WebhookConfigWriteSchema>

export const OrganizationIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  identifier: 'OrganizationId',
})

export type OrganizationId = Schema.Schema.Type<typeof OrganizationIdSchema>

export const WorkspaceCreateSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  anonymousDataCollection: Schema.optionalKey(Schema.Boolean),
  name: Schema.String,
  news: Schema.optionalKey(Schema.Boolean),
  securityUpdates: Schema.optionalKey(Schema.Boolean),
  notifications: Schema.optionalKey(Schema.Array(NotificationSchema)),
  notificationSettings: Schema.optionalKey(NotificationSettingsSchema),
  displaySetupWizard: Schema.optionalKey(Schema.Boolean),
  dataplaneGroupId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  webhookConfigs: Schema.optionalKey(Schema.Array(WebhookConfigWriteSchema)),
  organizationId: OrganizationIdSchema,
}).annotate({ identifier: 'WorkspaceCreate' })

export type WorkspaceCreate = Schema.Schema.Type<typeof WorkspaceCreateSchema>

export const WorkspaceCreateWithIdSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  anonymousDataCollection: Schema.optionalKey(Schema.Boolean),
  name: Schema.String,
  news: Schema.optionalKey(Schema.Boolean),
  securityUpdates: Schema.optionalKey(Schema.Boolean),
  notifications: Schema.optionalKey(Schema.Array(NotificationSchema)),
  notificationSettings: Schema.optionalKey(NotificationSettingsSchema),
  displaySetupWizard: Schema.optionalKey(Schema.Boolean),
  dataplaneGroupId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  webhookConfigs: Schema.optionalKey(Schema.Array(WebhookConfigWriteSchema)),
  organizationId: Schema.optionalKey(
    OrganizationIdSchema.annotate({
      description:
        "Required by create_if_not_exist. Absent when bootstrapping a new user's first workspace, which finds or creates the user's organization.",
    }),
  ),
}).annotate({ identifier: 'WorkspaceCreateWithId' })

export type WorkspaceCreateWithId = Schema.Schema.Type<typeof WorkspaceCreateWithIdSchema>

export const NotificationTriggerSchema = Schema.Literals([
  'sync_success',
  'sync_failure',
  'sync_disabled',
  'sync_disabled_warning',
  'connection_update',
  'connection_update_action_required',
  'breaking_change_warning',
  'breaking_change_syncs_disabled',
  'connection_sync_queued',
]).annotate({ identifier: 'NotificationTrigger' })

export type NotificationTrigger = Schema.Schema.Type<typeof NotificationTriggerSchema>

export const NotificationReadSchema = Schema.Struct({
  status: Schema.Literals(['succeeded', 'failed']),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'NotificationRead' })

export type NotificationRead = Schema.Schema.Type<typeof NotificationReadSchema>

export const WorkspaceIdRequestBodySchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  includeTombstone: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'WorkspaceIdRequestBody' })

export type WorkspaceIdRequestBody = Schema.Schema.Type<typeof WorkspaceIdRequestBodySchema>

export const WorkspaceIdActorDefinitionRequestBodySchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  includeTombstone: Schema.optionalKey(Schema.Boolean),
  filterByUsed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ identifier: 'WorkspaceIdActorDefinitionRequestBody' })

export type WorkspaceIdActorDefinitionRequestBody = Schema.Schema.Type<
  typeof WorkspaceIdActorDefinitionRequestBodySchema
>

export const PaginationSchema = Schema.Struct({
  pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rowOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'Pagination' })

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const TagIdSchema = Schema.String.check(Schema.isUUID()).annotate({ identifier: 'TagId' })

export type TagId = Schema.Schema.Type<typeof TagIdSchema>

export const ListConnectionsForWorkspacesRequestBodySchema = Schema.Struct({
  workspaceIds: Schema.Array(WorkspaceIdSchema),
  userId: Schema.String.check(Schema.isUUID()),
  pagination: Schema.optionalKey(PaginationSchema),
  includeDeleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  tagIds: Schema.optionalKey(Schema.Array(TagIdSchema)),
}).annotate({ identifier: 'ListConnectionsForWorkspacesRequestBody' })

export type ListConnectionsForWorkspacesRequestBody = Schema.Schema.Type<
  typeof ListConnectionsForWorkspacesRequestBodySchema
>

export const ListResourcesForWorkspacesRequestBodySchema = Schema.Struct({
  workspaceIds: Schema.Array(WorkspaceIdSchema),
  includeDeleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  pagination: PaginationSchema,
  nameContains: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ListResourcesForWorkspacesRequestBody' })

export type ListResourcesForWorkspacesRequestBody = Schema.Schema.Type<
  typeof ListResourcesForWorkspacesRequestBodySchema
>

export const WebhookConfigReadSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'human-readable name e.g. for display in UI' }),
  ),
  customDbtHost: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If this is a dbt Cloud webhook, this is the custom host',
    }),
  ),
})
  .annotate({
    description: 'the readable info for a webhook config; omits sensitive info e.g. auth token',
  })
  .annotate({ identifier: 'WebhookConfigRead' })

export type WebhookConfigRead = Schema.Schema.Type<typeof WebhookConfigReadSchema>

export const LimitSchema = Schema.Struct({
  current: Schema.Union([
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
  max: Schema.optionalKey(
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
      .annotate({ description: 'Absent when the dimension has no limit.' }),
  ),
}).annotate({ identifier: 'Limit' })

export type Limit = Schema.Schema.Type<typeof LimitSchema>

export const WorkspaceLimitsSchema = Schema.Struct({
  sources: LimitSchema,
  destinations: LimitSchema,
  activeConnections: LimitSchema,
}).annotate({ identifier: 'WorkspaceLimits' })

export type WorkspaceLimits = Schema.Schema.Type<typeof WorkspaceLimitsSchema>

export const WorkspaceReadSchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  customerId: CustomerIdSchema,
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  name: Schema.String,
  slug: Schema.String,
  initialSetupComplete: Schema.Boolean,
  displaySetupWizard: Schema.optionalKey(Schema.Boolean),
  anonymousDataCollection: Schema.optionalKey(Schema.Boolean),
  news: Schema.optionalKey(Schema.Boolean),
  securityUpdates: Schema.optionalKey(Schema.Boolean),
  notifications: Schema.optionalKey(Schema.Array(NotificationSchema)),
  notificationSettings: Schema.optionalKey(NotificationSettingsSchema),
  firstCompletedSync: Schema.optionalKey(Schema.Boolean),
  feedbackDone: Schema.optionalKey(Schema.Boolean),
  dataplaneGroupId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  webhookConfigs: Schema.optionalKey(Schema.Array(WebhookConfigReadSchema)),
  organizationId: OrganizationIdSchema,
  tombstone: Schema.optionalKey(Schema.Boolean),
  workspaceLimits: Schema.optionalKey(WorkspaceLimitsSchema),
}).annotate({ identifier: 'WorkspaceRead' })

export type WorkspaceRead = Schema.Schema.Type<typeof WorkspaceReadSchema>

export const WorkspaceReadListSchema = Schema.Struct({
  workspaces: Schema.Array(WorkspaceReadSchema),
  total_workspace_count: Schema.optionalKey(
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
          'The total number of non-deleted workspaces in the organization, ignoring pagination and keyword filtering. Only populated by organization-scoped list operations.',
      }),
  ),
}).annotate({ identifier: 'WorkspaceReadList' })

export type WorkspaceReadList = Schema.Schema.Type<typeof WorkspaceReadListSchema>

export const TimeWindowRequestBodySchema = Schema.Struct({
  timeWindowInHours: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Time window value (in hours), e.g. 48',
  }),
})
  .annotate({
    description:
      'Input to filter workspaces with most recently running jobs within the given time window',
  })
  .annotate({ identifier: 'TimeWindowRequestBody' })

export type TimeWindowRequestBody = Schema.Schema.Type<typeof TimeWindowRequestBodySchema>

export const WorkspaceIdListSchema = Schema.Struct({
  workspaceIds: Schema.Array(WorkspaceIdSchema),
})
  .annotate({ description: 'List of workspace IDs' })
  .annotate({ identifier: 'WorkspaceIdList' })

export type WorkspaceIdList = Schema.Schema.Type<typeof WorkspaceIdListSchema>

export const WorkspaceUpdateNameSchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  name: Schema.String,
}).annotate({ identifier: 'WorkspaceUpdateName' })

export type WorkspaceUpdateName = Schema.Schema.Type<typeof WorkspaceUpdateNameSchema>

export const WorkspaceUpdateOrganizationSchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  organizationId: OrganizationIdSchema,
}).annotate({ identifier: 'WorkspaceUpdateOrganization' })

export type WorkspaceUpdateOrganization = Schema.Schema.Type<
  typeof WorkspaceUpdateOrganizationSchema
>

export const EmailNotificationConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
})
  .annotate({ description: 'Configures an email notification.' })
  .annotate({ identifier: 'EmailNotificationConfig' })

export type EmailNotificationConfig = Schema.Schema.Type<typeof EmailNotificationConfigSchema>

export const WebhookNotificationConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  url: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Configures a webhook notification.' })
  .annotate({ identifier: 'WebhookNotificationConfig' })

export type WebhookNotificationConfig = Schema.Schema.Type<typeof WebhookNotificationConfigSchema>

export const NotificationConfigSchema = Schema.Struct({
  email: Schema.optionalKey(EmailNotificationConfigSchema),
  webhook: Schema.optionalKey(WebhookNotificationConfigSchema),
})
  .annotate({ description: 'Configures a notification.' })
  .annotate({ identifier: 'NotificationConfig' })

export type NotificationConfig = Schema.Schema.Type<typeof NotificationConfigSchema>

export const NotificationsConfigSchema = Schema.Struct({
  failure: Schema.optionalKey(NotificationConfigSchema),
  success: Schema.optionalKey(NotificationConfigSchema),
  connectionUpdate: Schema.optionalKey(NotificationConfigSchema),
  connectionUpdateActionRequired: Schema.optionalKey(NotificationConfigSchema),
  syncDisabled: Schema.optionalKey(NotificationConfigSchema),
  syncDisabledWarning: Schema.optionalKey(NotificationConfigSchema),
})
  .annotate({ description: 'Configures workspace notifications.' })
  .annotate({ identifier: 'NotificationsConfig' })

export type NotificationsConfig = Schema.Schema.Type<typeof NotificationsConfigSchema>

export const WorkspaceUpdateSchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  name: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  initialSetupComplete: Schema.optionalKey(Schema.Boolean),
  displaySetupWizard: Schema.optionalKey(Schema.Boolean),
  anonymousDataCollection: Schema.optionalKey(Schema.Boolean),
  news: Schema.optionalKey(Schema.Boolean),
  securityUpdates: Schema.optionalKey(Schema.Boolean),
  notifications: Schema.optionalKey(Schema.Array(NotificationSchema)),
  notificationSettings: Schema.optionalKey(NotificationSettingsSchema),
  notificationsConfig: Schema.optionalKey(NotificationsConfigSchema),
  dataplaneGroupId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  webhookConfigs: Schema.optionalKey(
    Schema.NullOr(Schema.Array(WebhookConfigWriteSchema)).annotate({
      description:
        'Omit or set to null to preserve current webhook configurations. An empty list removes all configurations.',
    }),
  ),
})
  .annotate({
    description:
      'Used to apply a patch-style update to a workspace, which means that null properties remain unchanged',
  })
  .annotate({ identifier: 'WorkspaceUpdate' })

export type WorkspaceUpdate = Schema.Schema.Type<typeof WorkspaceUpdateSchema>

export const WorkspaceGetDbtJobsRequestSchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  dbtConfigId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'The config id associated with the dbt Cloud config, references the webhookConfigId in the core API.',
  }),
})
  .annotate({
    description: 'Get the available dbt Cloud jobs associated with the given workspace config.',
  })
  .annotate({ identifier: 'WorkspaceGetDbtJobsRequest' })

export type WorkspaceGetDbtJobsRequest = Schema.Schema.Type<typeof WorkspaceGetDbtJobsRequestSchema>

export const DbtCloudJobInfoSchema = Schema.Struct({
  accountId: Schema.Union([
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
    .annotate({ description: 'The account id associated with the job' }),
  jobId: Schema.Union([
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
    .annotate({ description: 'The the specific job id returned by the dbt Cloud API' }),
  jobName: Schema.String.annotate({
    description: 'The human-readable name of the job returned by the dbt Cloud API',
  }),
})
  .annotate({ description: 'A dbt Cloud job' })
  .annotate({ identifier: 'DbtCloudJobInfo' })

export type DbtCloudJobInfo = Schema.Schema.Type<typeof DbtCloudJobInfoSchema>

export const WorkspaceGetDbtJobsResponseSchema = Schema.Struct({
  availableDbtJobs: Schema.Array(DbtCloudJobInfoSchema),
})
  .annotate({ description: 'The available dbt Cloud jobs for the requested workspace config' })
  .annotate({ identifier: 'WorkspaceGetDbtJobsResponse' })

export type WorkspaceGetDbtJobsResponse = Schema.Schema.Type<
  typeof WorkspaceGetDbtJobsResponseSchema
>

export const ConsumptionTimeWindowSchema = Schema.Literals([
  'lastMonth',
  'lastSixMonths',
  'lastYear',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('lastMonth')))
  .annotate({ identifier: 'ConsumptionTimeWindow' })

export type ConsumptionTimeWindow = Schema.Schema.Type<typeof ConsumptionTimeWindowSchema>

export const WorkspaceUsageRequestBodySchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  timeWindow: ConsumptionTimeWindowSchema,
}).annotate({ identifier: 'WorkspaceUsageRequestBody' })

export type WorkspaceUsageRequestBody = Schema.Schema.Type<typeof WorkspaceUsageRequestBodySchema>

export const ConnectionIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  identifier: 'ConnectionId',
})

export type ConnectionId = Schema.Schema.Type<typeof ConnectionIdSchema>

export const NamespaceDefinitionTypeSchema = Schema.Literals([
  'source',
  'destination',
  'customformat',
])
  .annotate({ description: 'Method used for computing final namespace in destination' })
  .annotate({ identifier: 'NamespaceDefinitionType' })

export type NamespaceDefinitionType = Schema.Schema.Type<typeof NamespaceDefinitionTypeSchema>

export const SourceIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  identifier: 'SourceId',
})

export type SourceId = Schema.Schema.Type<typeof SourceIdSchema>

export const DestinationIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  identifier: 'DestinationId',
})

export type DestinationId = Schema.Schema.Type<typeof DestinationIdSchema>

export const OperationIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  identifier: 'OperationId',
})

export type OperationId = Schema.Schema.Type<typeof OperationIdSchema>

export const StreamJsonSchemaSchema = Schema.Struct({})
  .annotate({ description: 'Stream schema using Json Schema specs.' })
  .annotate({ identifier: 'StreamJsonSchema' })

export type StreamJsonSchema = Schema.Schema.Type<typeof StreamJsonSchemaSchema>

export const SyncModeSchema = Schema.Literals(['full_refresh', 'incremental']).annotate({
  identifier: 'SyncMode',
})

export type SyncMode = Schema.Schema.Type<typeof SyncModeSchema>

export const AirbyteStreamSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({ description: "Stream's name." }),
    jsonSchema: Schema.optionalKey(StreamJsonSchemaSchema),
    supportedSyncModes: Schema.optionalKey(Schema.Array(SyncModeSchema)),
    sourceDefinedCursor: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If the source defines the cursor field, then any other cursor field inputs will be ignored. If it does not, either the user_provided one is used, or the default one is used as a backup.',
      }),
    ),
    defaultCursorField: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Path to the field that will be used to determine if a record is new or modified since the last sync. If not provided by the source, the end user will have to specify the comparable themselves.',
      }),
    ),
    sourceDefinedPrimaryKey: Schema.optionalKey(
      Schema.Array(Schema.Array(Schema.String)).annotate({
        description:
          'If the source defines the primary key, paths to the fields that will be used as a primary key. If not provided by the source, the end user will have to specify the primary key themselves.',
      }),
    ),
    namespace: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Optional Source-defined namespace. Airbyte streams from the same sources should have the same namespace. Currently only used by JDBC destinations to determine what schema to write to.',
      }),
    ),
    isResumable: Schema.optionalKey(Schema.Boolean),
    isFileBased: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'If the stream supports FileReference.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => ['json_schema'].every((key) => key in input)),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'jsonSchema',
          'supportedSyncModes',
          'sourceDefinedCursor',
          'defaultCursorField',
          'sourceDefinedPrimaryKey',
          'namespace',
          'isResumable',
          'isFileBased',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'the immutable schema defined by the source' })
  .annotate({ identifier: 'AirbyteStream' })

export type AirbyteStream = Schema.Schema.Type<typeof AirbyteStreamSchema>

export const DestinationSyncModeSchema = Schema.Literals([
  'append',
  'overwrite',
  'append_dedup',
  'overwrite_dedup',
  'update',
  'soft_delete',
]).annotate({ identifier: 'DestinationSyncMode' })

export type DestinationSyncMode = Schema.Schema.Type<typeof DestinationSyncModeSchema>

export const SelectedFieldInfoSchema = Schema.Struct({
  fieldPath: Schema.optionalKey(Schema.Array(Schema.String)),
})
  .annotate({
    description:
      'Path to a field/column/property in a stream to be selected. For example, if the field to be selected is a database column called "foo", this will be ["foo"]. Use multiple path elements for nested schemas.',
  })
  .annotate({ identifier: 'SelectedFieldInfo' })

export type SelectedFieldInfo = Schema.Schema.Type<typeof SelectedFieldInfoSchema>

export const SelectedFieldsSchema = Schema.Array(SelectedFieldInfoSchema)
  .annotate({ description: 'Paths to the fields that will be included in the configured catalog.' })
  .annotate({ identifier: 'SelectedFields' })

export type SelectedFields = Schema.Schema.Type<typeof SelectedFieldsSchema>

export const StreamMapperTypeSchema = Schema.Literals([
  'hashing',
  'field-renaming',
  'row-filtering',
  'encryption',
  'field-filtering',
]).annotate({ identifier: 'StreamMapperType' })

export type StreamMapperType = Schema.Schema.Type<typeof StreamMapperTypeSchema>

export const HashingMapperConfigurationSchema = Schema.Struct({
  fieldNameSuffix: Schema.String.annotate({
    description: 'The suffix to append to the field name after hashing.',
  }),
  method: Schema.Literals([
    'MD2',
    'MD5',
    'SHA-1',
    'SHA-224',
    'SHA-256',
    'SHA-384',
    'SHA-512',
  ]).annotate({ description: 'The hashing algorithm to use.' }),
  targetField: Schema.String.annotate({ description: 'The name of the field to be hashed.' }),
}).annotate({ identifier: 'HashingMapperConfiguration' })

export type HashingMapperConfiguration = Schema.Schema.Type<typeof HashingMapperConfigurationSchema>

export const FieldFilteringMapperConfigurationSchema = Schema.Struct({
  targetField: Schema.String.annotate({ description: 'The name of the field to filter.' }),
}).annotate({ identifier: 'FieldFilteringMapperConfiguration' })

export type FieldFilteringMapperConfiguration = Schema.Schema.Type<
  typeof FieldFilteringMapperConfigurationSchema
>

export const FieldRenamingMapperConfigurationSchema = Schema.Struct({
  newFieldName: Schema.String.annotate({
    description: 'The new name for the field after renaming.',
  }),
  originalFieldName: Schema.String.annotate({
    description: 'The current name of the field to rename.',
  }),
}).annotate({ identifier: 'FieldRenamingMapperConfiguration' })

export type FieldRenamingMapperConfiguration = Schema.Schema.Type<
  typeof FieldRenamingMapperConfigurationSchema
>

export const RowFilteringOperationTypeSchema = Schema.Literals(['EQUAL', 'NOT']).annotate({
  identifier: 'RowFilteringOperationType',
})

export type RowFilteringOperationType = Schema.Schema.Type<typeof RowFilteringOperationTypeSchema>

export const RowFilteringOperationEqualSchema = Schema.Struct({
  comparisonValue: Schema.String.annotate({
    description: 'The value to compare the field against.',
  }),
  fieldName: Schema.String.annotate({
    description: 'The name of the field to apply the operation on.',
  }),
  type: RowFilteringOperationTypeSchema,
}).annotate({ identifier: 'RowFilteringOperationEqual' })

export type RowFilteringOperationEqual = Schema.Schema.Type<typeof RowFilteringOperationEqualSchema>

type RowFilteringOperationType2 =
  | Schema.Schema.Type<typeof RowFilteringOperationEqualSchema>
  | Schema.Schema.Type<typeof RowFilteringOperationNotSchema>

export const RowFilteringOperationSchema: Schema.Codec<RowFilteringOperationType2, unknown> =
  Schema.Union([
    (() => {
      const M0 = RowFilteringOperationEqualSchema
      const M1 = Schema.Struct({ type: Schema.Literal('EQUAL') })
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
    (() => {
      const M0 = Schema.suspend(() => RowFilteringOperationNotSchema)
      const M1 = Schema.Struct({ type: Schema.Literal('NOT') })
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
  ]).annotate({ identifier: 'RowFilteringOperation' })

export type RowFilteringOperation = Schema.Schema.Type<typeof RowFilteringOperationSchema>

type RowFilteringOperationNotType = {
  conditions: readonly Schema.Schema.Type<typeof RowFilteringOperationSchema>[]
  type: Schema.Schema.Type<typeof RowFilteringOperationTypeSchema>
}

export const RowFilteringOperationNotSchema: Schema.Codec<RowFilteringOperationNotType, unknown> =
  Schema.Struct({
    conditions: Schema.Array(Schema.suspend(() => RowFilteringOperationSchema))
      .check(Schema.isMinLength(1))
      .annotate({ description: 'Conditions to evaluate with the NOT operator.' }),
    type: RowFilteringOperationTypeSchema,
  }).annotate({ identifier: 'RowFilteringOperationNot' })

export type RowFilteringOperationNot = Schema.Schema.Type<typeof RowFilteringOperationNotSchema>

export const RowFilteringMapperConfigurationSchema = Schema.Struct({
  conditions: RowFilteringOperationSchema,
}).annotate({ identifier: 'RowFilteringMapperConfiguration' })

export type RowFilteringMapperConfiguration = Schema.Schema.Type<
  typeof RowFilteringMapperConfigurationSchema
>

export const EncryptionMapperAlgorithmSchema = Schema.Literals(['RSA', 'AES']).annotate({
  identifier: 'EncryptionMapperAlgorithm',
})

export type EncryptionMapperAlgorithm = Schema.Schema.Type<typeof EncryptionMapperAlgorithmSchema>

export const EncryptionMapperRSAConfigurationSchema = Schema.Struct({
  algorithm: EncryptionMapperAlgorithmSchema,
  fieldNameSuffix: Schema.String,
  publicKey: Schema.String,
  targetField: Schema.String,
}).annotate({ identifier: 'EncryptionMapperRSAConfiguration' })

export type EncryptionMapperRSAConfiguration = Schema.Schema.Type<
  typeof EncryptionMapperRSAConfigurationSchema
>

export const EncryptionMapperAESConfigurationSchema = Schema.Struct({
  algorithm: EncryptionMapperAlgorithmSchema,
  fieldNameSuffix: Schema.String,
  key: Schema.String,
  mode: Schema.Literals(['CBC', 'CFB', 'OFB', 'CTR', 'GCM', 'ECB']),
  padding: Schema.Literals(['NoPadding', 'PKCS5Padding']),
  targetField: Schema.String,
}).annotate({ identifier: 'EncryptionMapperAESConfiguration' })

export type EncryptionMapperAESConfiguration = Schema.Schema.Type<
  typeof EncryptionMapperAESConfigurationSchema
>

export const EncryptionMapperConfigurationSchema = Schema.Union([
  (() => {
    const M0 = EncryptionMapperRSAConfigurationSchema
    const M1 = Schema.Struct({ algorithm: Schema.Literal('RSA') })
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
  (() => {
    const M0 = EncryptionMapperAESConfigurationSchema
    const M1 = Schema.Struct({ algorithm: Schema.Literal('AES') })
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
]).annotate({ identifier: 'EncryptionMapperConfiguration' })

export type EncryptionMapperConfiguration = Schema.Schema.Type<
  typeof EncryptionMapperConfigurationSchema
>

export const MapperConfigurationSchema = Schema.Union([
  HashingMapperConfigurationSchema,
  FieldFilteringMapperConfigurationSchema,
  FieldRenamingMapperConfigurationSchema,
  RowFilteringMapperConfigurationSchema,
  EncryptionMapperConfigurationSchema,
])
  .annotate({ description: 'The values required to configure the mapper.' })
  .annotate({ identifier: 'MapperConfiguration' })

export type MapperConfiguration = Schema.Schema.Type<typeof MapperConfigurationSchema>

export const ConfiguredStreamMapperSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: StreamMapperTypeSchema,
  mapperConfiguration: MapperConfigurationSchema,
}).annotate({ identifier: 'ConfiguredStreamMapper' })

export type ConfiguredStreamMapper = Schema.Schema.Type<typeof ConfiguredStreamMapperSchema>

export const AirbyteStreamConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    syncMode: SyncModeSchema,
    cursorField: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if `sync_mode` is `incremental`. Otherwise it is ignored.',
      }),
    ),
    destinationSyncMode: DestinationSyncModeSchema,
    namespace: Schema.optionalKey(
      Schema.String.annotate({ description: 'Namespace of the stream.' }),
    ),
    primaryKey: Schema.optionalKey(
      Schema.Array(Schema.Array(Schema.String)).annotate({
        description:
          'Paths to the fields that will be used as primary key. This field is REQUIRED if `destination_sync_mode` is `*_dedup`. Otherwise it is ignored.',
      }),
    ),
    aliasName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Alias name to the stream to be used in the destination',
      }),
    ),
    selected: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If this is true, the stream is selected with all of its properties. For new connections, this considers if the stream is suggested or not',
      }),
    ),
    suggested: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Does the connector suggest that this stream be enabled by default?',
      }),
    ),
    destinationObjectName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the destination object that this stream will be written to. This is used for data activation destinations.',
      }),
    ),
    includeFiles: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Should the sync move raw files from the source to the destination?',
      }),
    ),
    fieldSelectionEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether field selection should be enabled. If this is true, only the properties in `selectedFields` will be included.',
      }),
    ),
    selectedFields: Schema.optionalKey(
      SelectedFieldsSchema.annotate({
        description:
          'This must be set if `fieldSelectedEnabled` is set. An empty list indicates that no properties will be included.',
      }),
    ),
    hashedFields: Schema.optionalKey(
      SelectedFieldsSchema.annotate({
        description:
          'Fields that should be hashed before being written to the destination. Deprecated, use `mappers` instead.',
      }),
    ),
    mappers: Schema.optionalKey(
      Schema.Array(ConfiguredStreamMapperSchema).annotate({
        description:
          'Mappers that should be applied to the stream before writing to the destination.',
      }),
    ),
    minimumGenerationId: Schema.optionalKey(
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
        .annotate({ description: 'The minimum generation Id of the stream' }),
    ),
    generationId: Schema.optionalKey(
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
        .annotate({ description: 'Generation Id of the stream' }),
    ),
    syncId: Schema.optionalKey(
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
        .annotate({ description: 'Sync id of the stream.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'syncMode',
          'cursorField',
          'destinationSyncMode',
          'namespace',
          'primaryKey',
          'aliasName',
          'selected',
          'suggested',
          'destinationObjectName',
          'includeFiles',
          'fieldSelectionEnabled',
          'selectedFields',
          'hashedFields',
          'mappers',
          'minimumGenerationId',
          'generationId',
          'syncId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'the mutable part of the stream to configure the destination' })
  .annotate({ identifier: 'AirbyteStreamConfiguration' })

export type AirbyteStreamConfiguration = Schema.Schema.Type<typeof AirbyteStreamConfigurationSchema>

export const AirbyteStreamAndConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    stream: Schema.optionalKey(AirbyteStreamSchema),
    config: Schema.optionalKey(AirbyteStreamConfigurationSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['stream', 'config'].includes(key)),
    ),
  )
  .annotate({
    description:
      'each stream is split in two parts; the immutable schema from source and mutable configuration for destination',
  })
  .annotate({ identifier: 'AirbyteStreamAndConfiguration' })

export type AirbyteStreamAndConfiguration = Schema.Schema.Type<
  typeof AirbyteStreamAndConfigurationSchema
>

export const AirbyteCatalogSchema = Schema.Struct({
  streams: Schema.Array(AirbyteStreamAndConfigurationSchema),
})
  .annotate({ description: 'describes the available schema (catalog).' })
  .annotate({ identifier: 'AirbyteCatalog' })

export type AirbyteCatalog = Schema.Schema.Type<typeof AirbyteCatalogSchema>

export const ConnectionScheduleSchema = Schema.Struct({
  units: Schema.Union([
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
  timeUnit: Schema.Literals(['minutes', 'hours', 'days', 'weeks', 'months']),
})
  .annotate({ description: 'if null, then no schedule is set.' })
  .annotate({ identifier: 'ConnectionSchedule' })

export type ConnectionSchedule = Schema.Schema.Type<typeof ConnectionScheduleSchema>

export const ConnectionScheduleTypeSchema = Schema.Literals(['manual', 'basic', 'cron'])
  .annotate({ description: 'determine how the schedule data should be interpreted' })
  .annotate({ identifier: 'ConnectionScheduleType' })

export type ConnectionScheduleType = Schema.Schema.Type<typeof ConnectionScheduleTypeSchema>

export const ConnectionScheduleDataSchema = Schema.Struct({
  basicSchedule: Schema.optionalKey(
    Schema.Struct({
      timeUnit: Schema.Literals(['minutes', 'hours', 'days', 'weeks', 'months']),
      units: Schema.Union([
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
    }),
  ),
  cron: Schema.optionalKey(
    Schema.Struct({ cronExpression: Schema.String, cronTimeZone: Schema.String }),
  ),
})
  .annotate({
    description: 'schedule for when the the connection should run, per the schedule type',
  })
  .annotate({ identifier: 'ConnectionScheduleData' })

export type ConnectionScheduleData = Schema.Schema.Type<typeof ConnectionScheduleDataSchema>

export const ConnectionStatusSchema = Schema.Literals([
  'active',
  'inactive',
  'deprecated',
  'locked',
])
  .annotate({
    description:
      'Active means that data is flowing through the connection. Inactive means it is not. Deprecated means the connection is off and cannot be re-activated. Locked means the connection is temporarily disabled due to external factors (e.g., payment issues). The schema field describes the elements of the schema that will be synced.',
  })
  .annotate({ identifier: 'ConnectionStatus' })

export type ConnectionStatus = Schema.Schema.Type<typeof ConnectionStatusSchema>

export const ResourceRequirementsSchema = Schema.Struct({
  cpu_request: Schema.optionalKey(Schema.String),
  cpu_limit: Schema.optionalKey(Schema.String),
  memory_request: Schema.optionalKey(Schema.String),
  memory_limit: Schema.optionalKey(Schema.String),
  ephemeral_storage_request: Schema.optionalKey(Schema.String),
  ephemeral_storage_limit: Schema.optionalKey(Schema.String),
})
  .annotate({
    description: 'optional resource requirements to run workers (blank for unbounded allocations)',
  })
  .annotate({ identifier: 'ResourceRequirements' })

export type ResourceRequirements = Schema.Schema.Type<typeof ResourceRequirementsSchema>

export const NonBreakingChangesPreferenceSchema = Schema.Literals([
  'ignore',
  'disable',
  'propagate_columns',
  'propagate_fully',
]).annotate({ identifier: 'NonBreakingChangesPreference' })

export type NonBreakingChangesPreference = Schema.Schema.Type<
  typeof NonBreakingChangesPreferenceSchema
>

export const SchemaChangeBackfillPreferenceSchema = Schema.Literals([
  'enabled',
  'disabled',
]).annotate({ identifier: 'SchemaChangeBackfillPreference' })

export type SchemaChangeBackfillPreference = Schema.Schema.Type<
  typeof SchemaChangeBackfillPreferenceSchema
>

export const TagSchema = Schema.Struct({
  tagId: TagIdSchema,
  workspaceId: WorkspaceIdSchema,
  name: Schema.String,
  color: Schema.String,
})
  .annotate({
    description:
      'A tag that can be associated with a connection. Useful for grouping and organizing connections in a workspace.',
  })
  .annotate({ identifier: 'Tag' })

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const ConnectionReadSchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
  name: Schema.String,
  namespaceDefinition: Schema.optionalKey(NamespaceDefinitionTypeSchema),
  namespaceFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      jsonSchemaExamples: ['${SOURCE_NAMESPACE}'],
    }),
  ),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  operationIds: Schema.optionalKey(Schema.Array(OperationIdSchema)),
  syncCatalog: AirbyteCatalogSchema,
  schedule: Schema.optionalKey(ConnectionScheduleSchema),
  scheduleType: Schema.optionalKey(ConnectionScheduleTypeSchema),
  scheduleData: Schema.optionalKey(ConnectionScheduleDataSchema),
  status: ConnectionStatusSchema,
  statusReason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Optional reason explaining the current status of the connection',
    }),
  ),
  resourceRequirements: Schema.optionalKey(ResourceRequirementsSchema),
  sourceCatalogId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  destinationCatalogId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  breakingChange: Schema.Boolean,
  notifySchemaChanges: Schema.optionalKey(Schema.Boolean),
  notifySchemaChangesByEmail: Schema.optionalKey(Schema.Boolean),
  nonBreakingChangesPreference: Schema.optionalKey(NonBreakingChangesPreferenceSchema),
  created_at: Schema.optionalKey(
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
  backfillPreference: Schema.optionalKey(SchemaChangeBackfillPreferenceSchema),
  workspaceId: Schema.optionalKey(WorkspaceIdSchema),
  dataplaneGroupId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  tags: Schema.optionalKey(Schema.Array(TagSchema)),
  onDemandEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
    }),
  ),
  enableIndexing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether Fusion indexing is enabled for this connection.',
    }),
  ),
}).annotate({ identifier: 'ConnectionRead' })

export type ConnectionRead = Schema.Schema.Type<typeof ConnectionReadSchema>

export const SourceDefinitionIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  identifier: 'SourceDefinitionId',
})

export type SourceDefinitionId = Schema.Schema.Type<typeof SourceDefinitionIdSchema>

export const SourceConfigurationSchema = Schema.Struct({})
  .annotate({
    description:
      'The values required to configure the source. The schema for this must match the schema return by source_definition_specifications/get for the source.',
    jsonSchemaExamples: [{ user: 'charles' }],
  })
  .annotate({ identifier: 'SourceConfiguration' })

export type SourceConfiguration = Schema.Schema.Type<typeof SourceConfigurationSchema>

export const DeadlineActionSchema = Schema.Literals(['auto_upgrade', 'disable']).annotate({
  identifier: 'DeadlineAction',
})

export type DeadlineAction = Schema.Schema.Type<typeof DeadlineActionSchema>

export const ActorDefinitionBreakingChangeSchema = Schema.Struct({
  version: Schema.String,
  message: Schema.String,
  upgradeDeadline: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  migrationDocumentationUrl: Schema.String,
  deadlineAction: Schema.optionalKey(DeadlineActionSchema),
}).annotate({ identifier: 'ActorDefinitionBreakingChange' })

export type ActorDefinitionBreakingChange = Schema.Schema.Type<
  typeof ActorDefinitionBreakingChangeSchema
>

export const ActorDefinitionVersionBreakingChangesSchema = Schema.Struct({
  upcomingBreakingChanges: Schema.Array(ActorDefinitionBreakingChangeSchema),
  minUpgradeDeadline: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  deadlineAction: Schema.optionalKey(DeadlineActionSchema),
}).annotate({ identifier: 'ActorDefinitionVersionBreakingChanges' })

export type ActorDefinitionVersionBreakingChanges = Schema.Schema.Type<
  typeof ActorDefinitionVersionBreakingChangesSchema
>

export const SupportStateSchema = Schema.Literals([
  'supported',
  'unsupported',
  'deprecated',
]).annotate({ identifier: 'SupportState' })

export type SupportState = Schema.Schema.Type<typeof SupportStateSchema>

export const ActorStatusSchema = Schema.Literals(['active', 'inactive'])
  .annotate({
    description:
      'An actor(source/destination) is active if it has at least one active or manual connection.',
  })
  .annotate({ identifier: 'ActorStatus' })

export type ActorStatus = Schema.Schema.Type<typeof ActorStatusSchema>

export const JobTypeSchema = Schema.Literals([
  'get_spec',
  'check_connection',
  'discover_schema',
  'sync',
  'reset_connection',
  'connection_updater',
  'replicate',
])
  .annotate({
    description: 'enum that describes the different types of jobs that the platform runs.',
  })
  .annotate({ identifier: 'JobType' })

export type JobType = Schema.Schema.Type<typeof JobTypeSchema>

export const JobTypeResourceLimitSchema = Schema.StructWithRest(
  Schema.Struct({ jobType: JobTypeSchema, resourceRequirements: ResourceRequirementsSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['jobType', 'resourceRequirements'].includes(key)),
    ),
  )
  .annotate({
    description:
      'sets resource requirements for a specific job type for an actor or actor definition. these values override the default, if both are set.',
  })
  .annotate({ identifier: 'JobTypeResourceLimit' })

export type JobTypeResourceLimit = Schema.Schema.Type<typeof JobTypeResourceLimitSchema>

export const ScopedResourceRequirementsSchema = Schema.StructWithRest(
  Schema.Struct({
    default: Schema.optionalKey(ResourceRequirementsSchema),
    jobSpecific: Schema.optionalKey(Schema.Array(JobTypeResourceLimitSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['default', 'jobSpecific'].includes(key)),
    ),
  )
  .annotate({
    description:
      'actor or actor definition specific resource requirements. if default is set, these are the requirements that should be set for ALL jobs run for this actor definition. it is overriden by the job type specific configurations. if not set, the platform will use defaults. these values will be overriden by configuration at the connection level.',
  })
  .annotate({ identifier: 'ScopedResourceRequirements' })

export type ScopedResourceRequirements = Schema.Schema.Type<typeof ScopedResourceRequirementsSchema>

export const SourceReadSchema = Schema.Struct({
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema,
  workspaceId: WorkspaceIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  name: Schema.String,
  sourceName: Schema.String,
  icon: Schema.optionalKey(Schema.String),
  isVersionOverrideApplied: Schema.optionalKey(Schema.Boolean),
  isEntitled: Schema.optionalKey(Schema.Boolean),
  breakingChanges: Schema.optionalKey(ActorDefinitionVersionBreakingChangesSchema),
  supportState: Schema.optionalKey(SupportStateSchema),
  status: Schema.optionalKey(ActorStatusSchema),
  createdAt: Schema.Union([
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
  isDraft: Schema.optionalKey(Schema.Boolean),
  resourceAllocation: Schema.optionalKey(ScopedResourceRequirementsSchema),
  numConnections: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lastSync: Schema.optionalKey(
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
  connectionJobStatuses: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())).annotate({
      description: 'Map of job status to count of connections whose latest job has that status',
    }),
  ),
}).annotate({ identifier: 'SourceRead' })

export type SourceRead = Schema.Schema.Type<typeof SourceReadSchema>

export const SupportLevelSchema = Schema.Literals([
  'community',
  'certified',
  'archived',
  'none',
]).annotate({ identifier: 'SupportLevel' })

export type SupportLevel = Schema.Schema.Type<typeof SupportLevelSchema>

export const ReleaseStageSchema = Schema.Literals([
  'alpha',
  'beta',
  'generally_available',
  'custom',
]).annotate({ identifier: 'ReleaseStage' })

export type ReleaseStage = Schema.Schema.Type<typeof ReleaseStageSchema>

export const ISO8601DateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ identifier: 'ISO8601DateTime' })

export type ISO8601DateTime = Schema.Schema.Type<typeof ISO8601DateTimeSchema>

export const SourceDefinitionReadSchema = Schema.Struct({
  sourceDefinitionId: SourceDefinitionIdSchema,
  name: Schema.String,
  dockerRepository: Schema.String,
  dockerImageTag: Schema.String,
  documentationUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  icon: Schema.optionalKey(Schema.String),
  protocolVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Airbyte Protocol version supported by the connector',
    }),
  ),
  custom: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the connector is custom or not',
  }),
  enterprise: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the connector is an enterprise connector',
  }),
  supportLevel: Schema.optionalKey(SupportLevelSchema),
  releaseStage: Schema.optionalKey(ReleaseStageSchema),
  releaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The date when this connector was first released, in yyyy-mm-dd format.',
    }),
  ),
  sourceType: Schema.optionalKey(Schema.Literals(['api', 'file', 'database', 'custom'])),
  resourceRequirements: Schema.optionalKey(ScopedResourceRequirementsSchema),
  maxSecondsBetweenMessages: Schema.optionalKey(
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
          'Number of seconds allowed between 2 airbyte protocol messages. The source will timeout if this delay is reach',
      }),
  ),
  lastPublished: Schema.optionalKey(
    ISO8601DateTimeSchema.annotate({
      description: 'The time the connector was modified in the codebase.',
    }),
  ),
  cdkVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Public metrics for the connector' }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({ description: 'The language the connector is written in' }),
  ),
}).annotate({ identifier: 'SourceDefinitionRead' })

export type SourceDefinitionRead = Schema.Schema.Type<typeof SourceDefinitionReadSchema>

export const DestinationDefinitionIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  identifier: 'DestinationDefinitionId',
})

export type DestinationDefinitionId = Schema.Schema.Type<typeof DestinationDefinitionIdSchema>

export const DestinationConfigurationSchema = Schema.Struct({})
  .annotate({
    description:
      'The values required to configure the destination. The schema for this must match the schema return by destination_definition_specifications/get for the destinationDefinition.',
    jsonSchemaExamples: [{ user: 'charles' }],
  })
  .annotate({ identifier: 'DestinationConfiguration' })

export type DestinationConfiguration = Schema.Schema.Type<typeof DestinationConfigurationSchema>

export const DestinationReadSchema = Schema.Struct({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema,
  workspaceId: WorkspaceIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  name: Schema.String,
  destinationName: Schema.String,
  icon: Schema.optionalKey(Schema.String),
  isVersionOverrideApplied: Schema.optionalKey(Schema.Boolean),
  isEntitled: Schema.optionalKey(Schema.Boolean),
  breakingChanges: Schema.optionalKey(ActorDefinitionVersionBreakingChangesSchema),
  supportState: Schema.optionalKey(SupportStateSchema),
  status: Schema.optionalKey(ActorStatusSchema),
  createdAt: Schema.Union([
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
  isDraft: Schema.optionalKey(Schema.Boolean),
  resourceAllocation: Schema.optionalKey(ScopedResourceRequirementsSchema),
  numConnections: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lastSync: Schema.optionalKey(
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
  connectionJobStatuses: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())).annotate({
      description: 'Map of job status to count of connections whose latest job has that status',
    }),
  ),
}).annotate({ identifier: 'DestinationRead' })

export type DestinationRead = Schema.Schema.Type<typeof DestinationReadSchema>

export const DestinationDefinitionReadSchema = Schema.Struct({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  name: Schema.String,
  dockerRepository: Schema.String,
  dockerImageTag: Schema.String,
  documentationUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  icon: Schema.optionalKey(Schema.String),
  protocolVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Airbyte Protocol version supported by the connector',
    }),
  ),
  custom: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the connector is custom or not',
  }),
  enterprise: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the connector is an enterprise connector',
  }),
  supportLevel: Schema.optionalKey(SupportLevelSchema),
  releaseStage: Schema.optionalKey(ReleaseStageSchema),
  releaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The date when this connector was first released, in yyyy-mm-dd format.',
    }),
  ),
  resourceRequirements: Schema.optionalKey(ScopedResourceRequirementsSchema),
  lastPublished: Schema.optionalKey(
    ISO8601DateTimeSchema.annotate({
      description: 'The time the connector was modified in the codebase.',
    }),
  ),
  cdkVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Public metrics for the connector' }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({ description: 'The language the connector is written in' }),
  ),
  supportsDataActivation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the connector supports data activation' }),
  ),
}).annotate({ identifier: 'DestinationDefinitionRead' })

export type DestinationDefinitionRead = Schema.Schema.Type<typeof DestinationDefinitionReadSchema>

export const TimeframeUsageSchema = Schema.Struct({
  timeframeStart: Schema.String,
  timeframeEnd: Schema.String,
  quantity: Schema.Number,
}).annotate({ identifier: 'TimeframeUsage' })

export type TimeframeUsage = Schema.Schema.Type<typeof TimeframeUsageSchema>

export const UsageBucketSchema = Schema.Struct({
  free: Schema.Array(TimeframeUsageSchema),
  regular: Schema.Array(TimeframeUsageSchema),
  internal: Schema.Array(TimeframeUsageSchema),
}).annotate({ identifier: 'UsageBucket' })

export type UsageBucket = Schema.Schema.Type<typeof UsageBucketSchema>

export const ConnectionUsageReadSchema = Schema.Struct({
  connection: ConnectionReadSchema,
  source: SourceReadSchema,
  sourceDefinition: SourceDefinitionReadSchema,
  destination: DestinationReadSchema,
  destinationDefinition: DestinationDefinitionReadSchema,
  usage: UsageBucketSchema,
}).annotate({ identifier: 'ConnectionUsageRead' })

export type ConnectionUsageRead = Schema.Schema.Type<typeof ConnectionUsageReadSchema>

export const WorkspaceUsageReadSchema = Schema.Struct({
  data: Schema.Array(ConnectionUsageReadSchema),
}).annotate({ identifier: 'WorkspaceUsageRead' })

export type WorkspaceUsageRead = Schema.Schema.Type<typeof WorkspaceUsageReadSchema>

export const WorkspaceDataWorkerAvailabilityRequestBodySchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  organizationId: OrganizationIdSchema,
}).annotate({ identifier: 'WorkspaceDataWorkerAvailabilityRequestBody' })

export type WorkspaceDataWorkerAvailabilityRequestBody = Schema.Schema.Type<
  typeof WorkspaceDataWorkerAvailabilityRequestBodySchema
>

export const WorkspaceDataWorkerAvailabilityReadSchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  organizationId: OrganizationIdSchema,
  outOfDataWorkers: Schema.Boolean.annotate({
    description: 'Whether the Data Worker capacity available to this workspace is exhausted.',
  }),
  enforcementEnabled: Schema.Boolean.annotate({
    description:
      "Whether Data Worker capacity enforcement is enabled for the workspace's organization.",
  }),
  currentDataWorkers: Schema.Number.annotate({
    description: 'Data Worker usage counted against the committed capacity below.',
  }),
  committedDataWorkers: Schema.Number.annotate({
    description: 'Committed Data Worker capacity available to this workspace.',
  }),
}).annotate({ identifier: 'WorkspaceDataWorkerAvailabilityRead' })

export type WorkspaceDataWorkerAvailabilityRead = Schema.Schema.Type<
  typeof WorkspaceDataWorkerAvailabilityReadSchema
>

export const WorkspaceGiveFeedbackSchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
}).annotate({ identifier: 'WorkspaceGiveFeedback' })

export type WorkspaceGiveFeedback = Schema.Schema.Type<typeof WorkspaceGiveFeedbackSchema>

export const WebBackendWorkspaceStateSchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
}).annotate({ identifier: 'WebBackendWorkspaceState' })

export type WebBackendWorkspaceState = Schema.Schema.Type<typeof WebBackendWorkspaceStateSchema>

export const WebBackendWorkspaceStateResultSchema = Schema.Struct({
  hasConnections: Schema.Boolean,
  hasSources: Schema.Boolean,
  hasDestinations: Schema.Boolean,
}).annotate({ identifier: 'WebBackendWorkspaceStateResult' })

export type WebBackendWorkspaceStateResult = Schema.Schema.Type<
  typeof WebBackendWorkspaceStateResultSchema
>

export const WebBackendConnectionStatusCountsSchema = Schema.Struct({
  running: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of connections currently running/syncing',
  }),
  queued: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of connections currently queued and waiting to start',
  }),
  healthy: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of connections with last sync succeeded',
  }),
  failed: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of connections with last sync failed/cancelled/incomplete',
  }),
  paused: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of connections that are inactive',
  }),
  notSynced: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of connections that have not yet synced',
  }),
}).annotate({ identifier: 'WebBackendConnectionStatusCounts' })

export type WebBackendConnectionStatusCounts = Schema.Schema.Type<
  typeof WebBackendConnectionStatusCountsSchema
>

export const SlugRequestBodySchema = Schema.Struct({ slug: Schema.String }).annotate({
  identifier: 'SlugRequestBody',
})

export type SlugRequestBody = Schema.Schema.Type<typeof SlugRequestBodySchema>

export const ConnectorBuilderProjectIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  identifier: 'ConnectorBuilderProjectId',
})

export type ConnectorBuilderProjectId = Schema.Schema.Type<typeof ConnectorBuilderProjectIdSchema>

export const DeclarativeManifestSchema = Schema.Struct({})
  .annotate({ description: 'Low code CDK manifest JSON object' })
  .annotate({ identifier: 'DeclarativeManifest' })

export type DeclarativeManifest = Schema.Schema.Type<typeof DeclarativeManifestSchema>

export const DeclarativeManifestBaseImageReadSchema = Schema.Struct({
  baseImage: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Base image associated with a declarative manifest' })
  .annotate({ identifier: 'DeclarativeManifestBaseImageRead' })

export type DeclarativeManifestBaseImageRead = Schema.Schema.Type<
  typeof DeclarativeManifestBaseImageReadSchema
>

export const ManifestVersionSchema = Schema.Union([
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
  .annotate({ identifier: 'ManifestVersion' })

export type ManifestVersion = Schema.Schema.Type<typeof ManifestVersionSchema>

export const DeclarativeManifestReadSchema = Schema.Struct({
  manifest: Schema.optionalKey(DeclarativeManifestSchema),
  isDraft: Schema.optionalKey(Schema.Boolean),
  version: Schema.optionalKey(ManifestVersionSchema),
  description: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DeclarativeManifestRead' })

export type DeclarativeManifestRead = Schema.Schema.Type<typeof DeclarativeManifestReadSchema>

export const DeclarativeManifestRequestBodySchema = Schema.Struct({
  manifest: DeclarativeManifestSchema,
}).annotate({ identifier: 'DeclarativeManifestRequestBody' })

export type DeclarativeManifestRequestBody = Schema.Schema.Type<
  typeof DeclarativeManifestRequestBodySchema
>

export const NullableActorDefinitionVersionIdSchema = Schema.NullOr(
  Schema.String.check(Schema.isUUID()),
).annotate({ identifier: 'NullableActorDefinitionVersionId' })

export type NullableActorDefinitionVersionId = Schema.Schema.Type<
  typeof NullableActorDefinitionVersionIdSchema
>

export const ConnectorBuilderProjectDetailsSchema = Schema.Struct({
  name: Schema.String,
  draftManifest: Schema.optionalKey(DeclarativeManifestSchema),
  yamlManifest: Schema.optionalKey(Schema.String),
  componentsFileContent: Schema.optionalKey(Schema.String),
  baseActorDefinitionVersionId: Schema.optionalKey(NullableActorDefinitionVersionIdSchema),
  contributionPullRequestUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  contributionActorDefinitionId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())),
  ),
}).annotate({ identifier: 'ConnectorBuilderProjectDetails' })

export type ConnectorBuilderProjectDetails = Schema.Schema.Type<
  typeof ConnectorBuilderProjectDetailsSchema
>

export const ActorDefinitionIdSchema = Schema.String.check(Schema.isUUID())
  .annotate({ description: 'A unique identifier for an actor definition.' })
  .annotate({ identifier: 'ActorDefinitionId' })

export type ActorDefinitionId = Schema.Schema.Type<typeof ActorDefinitionIdSchema>

export const BaseActorDefinitionVersionInfoSchema = Schema.Struct({
  name: Schema.String,
  dockerRepository: Schema.String,
  dockerImageTag: Schema.String,
  actorDefinitionId: ActorDefinitionIdSchema,
  icon: Schema.optionalKey(Schema.String),
  documentationUrl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BaseActorDefinitionVersionInfo' })

export type BaseActorDefinitionVersionInfo = Schema.Schema.Type<
  typeof BaseActorDefinitionVersionInfoSchema
>

export const ContributionInfoSchema = Schema.Struct({
  pullRequestUrl: Schema.String,
  actorDefinitionId: ActorDefinitionIdSchema,
}).annotate({ identifier: 'ContributionInfo' })

export type ContributionInfo = Schema.Schema.Type<typeof ContributionInfoSchema>

export const ConnectorBuilderProjectDetailsReadSchema = Schema.Struct({
  name: Schema.String,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  sourceDefinitionId: Schema.optionalKey(SourceDefinitionIdSchema),
  activeDeclarativeManifestVersion: Schema.optionalKey(ManifestVersionSchema),
  hasDraft: Schema.Boolean,
  updatedAt: Schema.optionalKey(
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
      .annotate({ description: 'Absent when reading a specific manifest version of the project.' }),
  ),
  baseActorDefinitionVersionInfo: Schema.optionalKey(BaseActorDefinitionVersionInfoSchema),
  contributionInfo: Schema.optionalKey(ContributionInfoSchema),
  componentsFileContent: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ConnectorBuilderProjectDetailsRead' })

export type ConnectorBuilderProjectDetailsRead = Schema.Schema.Type<
  typeof ConnectorBuilderProjectDetailsReadSchema
>

export const ConnectorBuilderProjectIdWithWorkspaceIdSchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  version: Schema.optionalKey(ManifestVersionSchema),
}).annotate({ identifier: 'ConnectorBuilderProjectIdWithWorkspaceId' })

export type ConnectorBuilderProjectIdWithWorkspaceId = Schema.Schema.Type<
  typeof ConnectorBuilderProjectIdWithWorkspaceIdSchema
>

export const ConnectorBuilderProjectForkRequestBodySchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  baseActorDefinitionId: SourceDefinitionIdSchema,
}).annotate({ identifier: 'ConnectorBuilderProjectForkRequestBody' })

export type ConnectorBuilderProjectForkRequestBody = Schema.Schema.Type<
  typeof ConnectorBuilderProjectForkRequestBodySchema
>

export const ExistingConnectorBuilderProjectWithWorkspaceIdSchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  builderProject: ConnectorBuilderProjectDetailsSchema,
}).annotate({ identifier: 'ExistingConnectorBuilderProjectWithWorkspaceId' })

export type ExistingConnectorBuilderProjectWithWorkspaceId = Schema.Schema.Type<
  typeof ExistingConnectorBuilderProjectWithWorkspaceIdSchema
>

export const ConnectorBuilderProjectWithWorkspaceIdSchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  builderProject: ConnectorBuilderProjectDetailsSchema,
}).annotate({ identifier: 'ConnectorBuilderProjectWithWorkspaceId' })

export type ConnectorBuilderProjectWithWorkspaceId = Schema.Schema.Type<
  typeof ConnectorBuilderProjectWithWorkspaceIdSchema
>

export const BuilderProjectForDefinitionRequestBodySchema = Schema.Struct({
  actorDefinitionId: ActorDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
}).annotate({ identifier: 'BuilderProjectForDefinitionRequestBody' })

export type BuilderProjectForDefinitionRequestBody = Schema.Schema.Type<
  typeof BuilderProjectForDefinitionRequestBodySchema
>

export const BuilderProjectForDefinitionResponseSchema = Schema.Struct({
  builderProjectId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  workspaceId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
}).annotate({ identifier: 'BuilderProjectForDefinitionResponse' })

export type BuilderProjectForDefinitionResponse = Schema.Schema.Type<
  typeof BuilderProjectForDefinitionResponseSchema
>

export const ConnectorBuilderProjectTestingValuesSchema = Schema.Struct({})
  .annotate({ description: 'The config blob containing the user inputs for testing' })
  .annotate({ identifier: 'ConnectorBuilderProjectTestingValues' })

export type ConnectorBuilderProjectTestingValues = Schema.Schema.Type<
  typeof ConnectorBuilderProjectTestingValuesSchema
>

export const ConnectorBuilderProjectReadSchema = Schema.Struct({
  builderProject: ConnectorBuilderProjectDetailsReadSchema,
  declarativeManifest: Schema.optionalKey(DeclarativeManifestReadSchema),
  testingValues: Schema.optionalKey(ConnectorBuilderProjectTestingValuesSchema),
}).annotate({ identifier: 'ConnectorBuilderProjectRead' })

export type ConnectorBuilderProjectRead = Schema.Schema.Type<
  typeof ConnectorBuilderProjectReadSchema
>

export const ConnectorBuilderProjectReadListSchema = Schema.Struct({
  projects: Schema.Array(ConnectorBuilderProjectDetailsReadSchema),
}).annotate({ identifier: 'ConnectorBuilderProjectReadList' })

export type ConnectorBuilderProjectReadList = Schema.Schema.Type<
  typeof ConnectorBuilderProjectReadListSchema
>

export const SourceDefinitionSpecificationSchema = Schema.Struct({})
  .annotate({
    description:
      'The specification for what values are required to configure the sourceDefinition.',
    jsonSchemaExamples: [{ user: { type: 'string' } }],
  })
  .annotate({ identifier: 'SourceDefinitionSpecification' })

export type SourceDefinitionSpecification = Schema.Schema.Type<
  typeof SourceDefinitionSpecificationSchema
>

export const DeclarativeSourceManifestSchema = Schema.Struct({
  description: Schema.String,
  manifest: DeclarativeManifestSchema,
  spec: SourceDefinitionSpecificationSchema,
  version: ManifestVersionSchema,
}).annotate({ identifier: 'DeclarativeSourceManifest' })

export type DeclarativeSourceManifest = Schema.Schema.Type<typeof DeclarativeSourceManifestSchema>

export const ConnectorBuilderPublishRequestBodySchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  name: Schema.String,
  initialDeclarativeManifest: DeclarativeSourceManifestSchema,
  componentsFileContent: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ConnectorBuilderPublishRequestBody' })

export type ConnectorBuilderPublishRequestBody = Schema.Schema.Type<
  typeof ConnectorBuilderPublishRequestBodySchema
>

export const ConnectorBuilderProjectTestingValuesUpdateSchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  spec: SourceDefinitionSpecificationSchema,
  testingValues: ConnectorBuilderProjectTestingValuesSchema,
}).annotate({ identifier: 'ConnectorBuilderProjectTestingValuesUpdate' })

export type ConnectorBuilderProjectTestingValuesUpdate = Schema.Schema.Type<
  typeof ConnectorBuilderProjectTestingValuesUpdateSchema
>

export const ConnectorBuilderProjectStreamReadRequestBodySchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  manifest: DeclarativeManifestSchema,
  streamName: Schema.String.annotate({ description: 'Name of the stream to read' }),
  customComponentsCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom components python code to use during source execution',
    }),
  ),
  formGeneratedManifest: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Indicates if the manifest was auto-generated from the form-based Connector Builder UI',
  }),
  recordLimit: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(10000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1000)))
    .annotate({
      description:
        'Maximum number of records that will be returned to the client from connector builder test reads',
    }),
  pageLimit: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(20),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
    .annotate({
      description:
        'Maximum number of pages that will be returned to the client from connector builder test reads',
    }),
  sliceLimit: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(20),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
    .annotate({
      description:
        'Maximum number of slices that will be returned to the client from connector builder test reads',
    }),
  state: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({}).annotate({
        description: 'The AirbyteStateMessage object to use as the starting state for this read',
      }),
    ),
  ),
}).annotate({ identifier: 'ConnectorBuilderProjectStreamReadRequestBody' })

export type ConnectorBuilderProjectStreamReadRequestBody = Schema.Schema.Type<
  typeof ConnectorBuilderProjectStreamReadRequestBodySchema
>

export const ConnectorBuilderHttpRequestSchema = Schema.Struct({
  url: Schema.String.annotate({ description: 'URL that the request was sent to' }),
  parameters: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The request parameters that were set on the HTTP request, if any',
    }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({ description: 'The body of the HTTP request, if present' }),
  ),
  headers: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The headers of the HTTP request, if any' }),
  ),
  http_method: Schema.Literals(['GET', 'POST', 'PUT', 'PATCH']).annotate({
    description: 'The http method of the request ("GET", "POST", "PUT", or "PATCH")',
  }),
}).annotate({ identifier: 'ConnectorBuilderHttpRequest' })

export type ConnectorBuilderHttpRequest = Schema.Schema.Type<
  typeof ConnectorBuilderHttpRequestSchema
>

export const ConnectorBuilderHttpResponseSchema = Schema.Struct({
  status: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The status of the response',
  }),
  body: Schema.optionalKey(
    Schema.String.annotate({ description: 'The body of the HTTP response, if present' }),
  ),
  headers: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The headers of the HTTP response, if any' }),
  ),
}).annotate({ identifier: 'ConnectorBuilderHttpResponse' })

export type ConnectorBuilderHttpResponse = Schema.Schema.Type<
  typeof ConnectorBuilderHttpResponseSchema
>

export const ConnectorBuilderAuxiliaryRequestSchema = Schema.Struct({
  description: Schema.String,
  request: ConnectorBuilderHttpRequestSchema,
  response: ConnectorBuilderHttpResponseSchema,
  title: Schema.String,
  type: Schema.Literals([
    'HTTP',
    'AUTH',
    'PARENT_STREAM',
    'ASYNC_CREATE',
    'ASYNC_POLL',
    'ASYNC_ABORT',
    'ASYNC_DELETE',
  ]),
}).annotate({ identifier: 'ConnectorBuilderAuxiliaryRequest' })

export type ConnectorBuilderAuxiliaryRequest = Schema.Schema.Type<
  typeof ConnectorBuilderAuxiliaryRequestSchema
>

export const ConnectorBuilderProjectStreamReadSchema = Schema.Struct({
  logs: Schema.Array(
    Schema.Struct({
      message: Schema.String,
      level: Schema.Literals(['INFO', 'WARN', 'ERROR', 'FATAL']),
      internal_message: Schema.optionalKey(Schema.String),
      stacktrace: Schema.optionalKey(Schema.String),
    }),
  ).annotate({
    description: 'The LOG AirbyteMessages that were emitted during the read of this slice',
  }),
  slices: Schema.Array(
    Schema.Struct({
      pages: Schema.Array(
        Schema.Struct({
          records: Schema.Array(Schema.Struct({})).annotate({
            description: 'The RECORD AirbyteMessages coming from the read operation for this page',
          }),
          request: Schema.optionalKey(ConnectorBuilderHttpRequestSchema),
          response: Schema.optionalKey(ConnectorBuilderHttpResponseSchema),
        }),
      ).annotate({
        description:
          'The pages returned from the read command. If no pagination is configured, this should contain a single item containing all of the results.',
      }),
      slice_descriptor: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'An object describing the current slice. This can be omitted if a stream slicer is not configured.',
        }),
      ),
      state: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({}).annotate({
            description:
              'The STATE AirbyteMessage emitted at the end of this slice. This can be omitted if a stream slicer is not configured.',
          }),
        ),
      ),
      auxiliary_requests: Schema.optionalKey(
        Schema.Array(ConnectorBuilderAuxiliaryRequestSchema).annotate({
          description:
            'Non-data requests made at the slice level, e.g. creation / polling requests for async stream slices',
        }),
      ),
    }),
  ).annotate({
    description:
      'The stream slices returned from the read command. If no stream slicer is configured, this should contain a single item containing all of the results.',
  }),
  test_read_limit_reached: Schema.Boolean.annotate({
    description:
      'Whether the maximum number of request per slice or the maximum number of slices queried has been reached',
  }),
  auxiliary_requests: Schema.optionalKey(Schema.Array(ConnectorBuilderAuxiliaryRequestSchema)),
  inferred_schema: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'The narrowest JSON Schema against which every AirbyteRecord in the slices can validate successfully. This is inferred from reading every record in the output slices.',
    }),
  ),
  inferred_datetime_formats: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Fields that match the given datetime format in every encountered record. The property names are the fields, the property values are the datetime formats.',
    }),
  ),
  latest_config_update: Schema.optionalKey(
    ConnectorBuilderProjectTestingValuesSchema.annotate({
      description:
        'The latest configuration emitted by the platform. The connector builder uses this to update its state when a new configuration is generated, to ensure that the user always work with the latest configuration.',
    }),
  ),
}).annotate({ identifier: 'ConnectorBuilderProjectStreamRead' })

export type ConnectorBuilderProjectStreamRead = Schema.Schema.Type<
  typeof ConnectorBuilderProjectStreamReadSchema
>

export const ConnectorBuilderProjectFullResolveRequestBodySchema = Schema.Struct({
  workspaceId: Schema.optionalKey(WorkspaceIdSchema),
  builderProjectId: Schema.optionalKey(ConnectorBuilderProjectIdSchema),
  streamLimit: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
    .annotate({
      description:
        'Maximum number of generated streams that will be returned to the client from connector builder test reads',
    }),
  manifest: DeclarativeManifestSchema,
}).annotate({ identifier: 'ConnectorBuilderProjectFullResolveRequestBody' })

export type ConnectorBuilderProjectFullResolveRequestBody = Schema.Schema.Type<
  typeof ConnectorBuilderProjectFullResolveRequestBodySchema
>

export const ConnectorBuilderResolvedManifestSchema = Schema.Struct({
  manifest: Schema.Struct({}).annotate({
    description: 'The config-based connector manifest contents with $refs and $parameters resolved',
  }),
}).annotate({ identifier: 'ConnectorBuilderResolvedManifest' })

export type ConnectorBuilderResolvedManifest = Schema.Schema.Type<
  typeof ConnectorBuilderResolvedManifestSchema
>

export const ConnectorBuilderProjectResolveRequestBodySchema = Schema.Struct({
  workspaceId: Schema.optionalKey(WorkspaceIdSchema),
  builderProjectId: Schema.optionalKey(ConnectorBuilderProjectIdSchema),
  manifest: DeclarativeManifestSchema,
}).annotate({ identifier: 'ConnectorBuilderProjectResolveRequestBody' })

export type ConnectorBuilderProjectResolveRequestBody = Schema.Schema.Type<
  typeof ConnectorBuilderProjectResolveRequestBodySchema
>

export const ConnectorBuilderCapabilitiesSchema = Schema.Struct({
  customCodeExecution: Schema.Boolean.annotate({
    description: 'Whether custom code execution is supported',
  }),
}).annotate({ identifier: 'ConnectorBuilderCapabilities' })

export type ConnectorBuilderCapabilities = Schema.Schema.Type<
  typeof ConnectorBuilderCapabilitiesSchema
>

export const CheckContributionRequestBodySchema = Schema.Struct({
  connector_image_name: Schema.String.annotate({
    description: 'The id of the connector being submitted for contribution',
  }),
}).annotate({ identifier: 'CheckContributionRequestBody' })

export type CheckContributionRequestBody = Schema.Schema.Type<
  typeof CheckContributionRequestBodySchema
>

export const CheckContributionReadSchema = Schema.Struct({
  connector_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the connector in Github, if it exists' }),
  ),
  connector_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The text description of the connector in Github, if it exists',
    }),
  ),
  github_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Github URL of the connector in the airbyte repository, if it exists',
    }),
  ),
  connector_exists: Schema.Boolean.annotate({
    description: 'Indicates whether a connector already exists with the provided image name',
  }),
}).annotate({ identifier: 'CheckContributionRead' })

export type CheckContributionRead = Schema.Schema.Type<typeof CheckContributionReadSchema>

export const GenerateContributionRequestBodySchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the connector being contributed, e.g. Google Sheets',
  }),
  connector_image_name: Schema.String.annotate({
    description: 'The name of the connector module, e.g. source-google-sheets',
  }),
  connector_description: Schema.String.annotate({
    description: 'Brief description of the connector and the API it integrates',
  }),
  github_token: Schema.String.annotate({
    description: 'Github Personal Access Token that should be used to create the PR',
  }),
  manifest_yaml: Schema.String.annotate({ description: 'The connector manifest in YAML form' }),
  custom_components: Schema.optionalKey(
    Schema.String.annotate({
      description: '(Optional) The file contents for any custom python CDK components',
    }),
  ),
  base_image: Schema.String.annotate({ description: 'The base image to use for the connector' }),
  contribution_description: Schema.String.annotate({
    description:
      'Message describing the content of the contribution, including any changes to the connector',
  }),
}).annotate({ identifier: 'GenerateContributionRequestBody' })

export type GenerateContributionRequestBody = Schema.Schema.Type<
  typeof GenerateContributionRequestBodySchema
>

export const GenerateContributionResponseSchema = Schema.Struct({
  pull_request_url: Schema.String.annotate({
    description: 'URL of the PR that was created or updated',
  }),
  actor_definition_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The definition ID of the connector that was contributed to',
  }),
}).annotate({ identifier: 'GenerateContributionResponse' })

export type GenerateContributionResponse = Schema.Schema.Type<
  typeof GenerateContributionResponseSchema
>

export const AssistV1ProcessRequestBodySchema = Schema.Unknown.annotate({
  identifier: 'AssistV1ProcessRequestBody',
})

export type AssistV1ProcessRequestBody = Schema.Schema.Type<typeof AssistV1ProcessRequestBodySchema>

export const AssistV1ProcessSchema = Schema.Unknown.annotate({ identifier: 'AssistV1Process' })

export type AssistV1Process = Schema.Schema.Type<typeof AssistV1ProcessSchema>

export const SourceDefinitionIdBodySchema = Schema.Struct({
  sourceDefinitionId: SourceDefinitionIdSchema,
}).annotate({ identifier: 'SourceDefinitionIdBody' })

export type SourceDefinitionIdBody = Schema.Schema.Type<typeof SourceDefinitionIdBodySchema>

export const ConnectorDocumentationRequestBodySchema = Schema.Struct({
  actorType: ActorTypeSchema,
  actorDefinitionId: ActorDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  actorId: Schema.optionalKey(ActorIdSchema),
}).annotate({ identifier: 'ConnectorDocumentationRequestBody' })

export type ConnectorDocumentationRequestBody = Schema.Schema.Type<
  typeof ConnectorDocumentationRequestBodySchema
>

export const ConnectorDocumentationReadSchema = Schema.Struct({ doc: Schema.String }).annotate({
  identifier: 'ConnectorDocumentationRead',
})

export type ConnectorDocumentationRead = Schema.Schema.Type<typeof ConnectorDocumentationReadSchema>

export const SourceDefinitionIdRequestBodySchema = Schema.Struct({
  sourceDefinitionId: SourceDefinitionIdSchema,
}).annotate({ identifier: 'SourceDefinitionIdRequestBody' })

export type SourceDefinitionIdRequestBody = Schema.Schema.Type<
  typeof SourceDefinitionIdRequestBodySchema
>

export const SourceDefinitionCreateSchema = Schema.Struct({
  name: Schema.String,
  dockerRepository: Schema.String,
  dockerImageTag: Schema.String,
  documentationUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  icon: Schema.optionalKey(Schema.String),
  resourceRequirements: Schema.optionalKey(ScopedResourceRequirementsSchema),
  connectorSpecification: Schema.optionalKey(
    SourceDefinitionSpecificationSchema.annotate({
      description:
        'Optional pre-fetched connector specification. If provided, the backend will skip fetching the spec.',
    }),
  ),
}).annotate({ identifier: 'SourceDefinitionCreate' })

export type SourceDefinitionCreate = Schema.Schema.Type<typeof SourceDefinitionCreateSchema>

export const SourceDefinitionUpdateSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  sourceDefinitionId: SourceDefinitionIdSchema,
  dockerImageTag: Schema.String,
  resourceRequirements: Schema.optionalKey(ScopedResourceRequirementsSchema),
  workspaceId: WorkspaceIdSchema,
})
  .annotate({
    description:
      'Update the SourceDefinition. Currently, the only allowed attribute to update is the default docker image version.',
  })
  .annotate({ identifier: 'SourceDefinitionUpdate' })

export type SourceDefinitionUpdate = Schema.Schema.Type<typeof SourceDefinitionUpdateSchema>

export const SourceDefinitionReadListSchema = Schema.Struct({
  sourceDefinitions: Schema.Array(SourceDefinitionReadSchema),
}).annotate({ identifier: 'SourceDefinitionReadList' })

export type SourceDefinitionReadList = Schema.Schema.Type<typeof SourceDefinitionReadListSchema>

export const EnterpriseConnectorStubSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The id of the enterprise source connector stub. We use "source-<name>-enterprise" as the ID since these connectors do not necessarily exist yet, and do not have a guaranteed definitionId',
  }),
  definitionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the source definition associated with the enterprise connector, if one exists',
    }),
  ),
  name: Schema.String.annotate({ description: 'The name of the enterprise connector' }),
  url: Schema.String.annotate({
    description:
      'A url associated with the Enterprise connector. Currently represents a link to the documentation.',
  }),
  icon: Schema.String.annotate({ description: "The url of the connector's icon" }),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'The connector\'s label (ie, "enterprise")' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The connector\'s type (ie, "enterprise_source")' }),
  ),
}).annotate({ identifier: 'EnterpriseConnectorStub' })

export type EnterpriseConnectorStub = Schema.Schema.Type<typeof EnterpriseConnectorStubSchema>

export const EnterpriseConnectorStubsReadListSchema = Schema.Struct({
  enterpriseConnectorStubs: Schema.Array(EnterpriseConnectorStubSchema).annotate({
    description: 'A list of source stubs fetched from a JSON file.',
  }),
}).annotate({ identifier: 'EnterpriseConnectorStubsReadList' })

export type EnterpriseConnectorStubsReadList = Schema.Schema.Type<
  typeof EnterpriseConnectorStubsReadListSchema
>

export const ScopeIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  identifier: 'ScopeId',
})

export type ScopeId = Schema.Schema.Type<typeof ScopeIdSchema>

export const ScopeTypeSchema = Schema.Literals(['workspace', 'organization']).annotate({
  identifier: 'ScopeType',
})

export type ScopeType = Schema.Schema.Type<typeof ScopeTypeSchema>

export const CustomSourceDefinitionCreateSchema = Schema.Struct({
  workspaceId: Schema.optionalKey(WorkspaceIdSchema),
  scopeId: Schema.optionalKey(ScopeIdSchema),
  scopeType: Schema.optionalKey(ScopeTypeSchema),
  sourceDefinition: SourceDefinitionCreateSchema,
}).annotate({ identifier: 'CustomSourceDefinitionCreate' })

export type CustomSourceDefinitionCreate = Schema.Schema.Type<
  typeof CustomSourceDefinitionCreateSchema
>

export const SourceDefinitionIdWithWorkspaceIdSchema = Schema.Struct({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
}).annotate({ identifier: 'SourceDefinitionIdWithWorkspaceId' })

export type SourceDefinitionIdWithWorkspaceId = Schema.Schema.Type<
  typeof SourceDefinitionIdWithWorkspaceIdSchema
>

export const ActorDefinitionIdWithScopeSchema = Schema.Struct({
  actorDefinitionId: ActorDefinitionIdSchema,
  scopeId: ScopeIdSchema,
  scopeType: ScopeTypeSchema,
}).annotate({ identifier: 'ActorDefinitionIdWithScope' })

export type ActorDefinitionIdWithScope = Schema.Schema.Type<typeof ActorDefinitionIdWithScopeSchema>

export const ActorDefinitionSpecSchema = Schema.Struct({
  name: Schema.String,
  dockerRepository: Schema.String,
  dockerImageTag: Schema.String,
  documentationUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  icon: Schema.optionalKey(Schema.String),
  resourceRequirements: Schema.optionalKey(ScopedResourceRequirementsSchema),
}).annotate({ identifier: 'ActorDefinitionSpec' })

export type ActorDefinitionSpec = Schema.Schema.Type<typeof ActorDefinitionSpecSchema>

export const ActorUpdateRequestSchema = Schema.Struct({
  actorType: ActorTypeSchema,
  actorDefinitionId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The actor definition ID (null for create operations, required for updates)',
    }),
  ),
  imageName: Schema.String.annotate({ description: 'The Docker image name/repository' }),
  imageTag: Schema.String.annotate({ description: 'The Docker image tag' }),
}).annotate({ identifier: 'ActorUpdateRequest' })

export type ActorUpdateRequest = Schema.Schema.Type<typeof ActorUpdateRequestSchema>

export const ActorDefinitionMetadataSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the actor definition' }),
  ),
  icon: Schema.optionalKey(Schema.String.annotate({ description: 'URL or path to the icon' })),
  documentationUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to the connector documentation' }),
  ),
  resourceRequirements: Schema.optionalKey(ScopedResourceRequirementsSchema),
}).annotate({ identifier: 'ActorDefinitionMetadata' })

export type ActorDefinitionMetadata = Schema.Schema.Type<typeof ActorDefinitionMetadataSchema>

export const ActorDefinitionFinishRequestSchema = Schema.Struct({
  actorUpdateRequest: ActorUpdateRequestSchema,
  metadata: ActorDefinitionMetadataSchema,
  commandId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The command ID from the spec command that was executed',
    }),
  ),
  workspaceId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The workspace ID' }),
}).annotate({ identifier: 'ActorDefinitionFinishRequest' })

export type ActorDefinitionFinishRequest = Schema.Schema.Type<
  typeof ActorDefinitionFinishRequestSchema
>

export const ResolveActorDefinitionVersionRequestBodySchema = Schema.Struct({
  actorDefinitionId: ActorDefinitionIdSchema,
  actorType: ActorTypeSchema,
  dockerImageTag: Schema.String,
}).annotate({ identifier: 'ResolveActorDefinitionVersionRequestBody' })

export type ResolveActorDefinitionVersionRequestBody = Schema.Schema.Type<
  typeof ResolveActorDefinitionVersionRequestBodySchema
>

export const GetActorDefinitionVersionDefaultRequestBodySchema = Schema.Struct({
  actorDefinitionId: ActorDefinitionIdSchema,
}).annotate({ identifier: 'GetActorDefinitionVersionDefaultRequestBody' })

export type GetActorDefinitionVersionDefaultRequestBody = Schema.Schema.Type<
  typeof GetActorDefinitionVersionDefaultRequestBodySchema
>

export const ListDeclarativeManifestsRequestBodySchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
}).annotate({ identifier: 'ListDeclarativeManifestsRequestBody' })

export type ListDeclarativeManifestsRequestBody = Schema.Schema.Type<
  typeof ListDeclarativeManifestsRequestBodySchema
>

export const DeclarativeManifestVersionReadSchema = Schema.Struct({
  version: Schema.Union([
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
  isActive: Schema.Boolean,
  description: Schema.String,
}).annotate({ identifier: 'DeclarativeManifestVersionRead' })

export type DeclarativeManifestVersionRead = Schema.Schema.Type<
  typeof DeclarativeManifestVersionReadSchema
>

export const DeclarativeManifestsReadListSchema = Schema.Struct({
  manifestVersions: Schema.Array(DeclarativeManifestVersionReadSchema),
}).annotate({ identifier: 'DeclarativeManifestsReadList' })

export type DeclarativeManifestsReadList = Schema.Schema.Type<
  typeof DeclarativeManifestsReadListSchema
>

export const DeclarativeSourceDefinitionCreateManifestRequestBodySchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  setAsActiveManifest: Schema.Boolean,
  declarativeManifest: DeclarativeSourceManifestSchema,
  componentsFileContent: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DeclarativeSourceDefinitionCreateManifestRequestBody' })

export type DeclarativeSourceDefinitionCreateManifestRequestBody = Schema.Schema.Type<
  typeof DeclarativeSourceDefinitionCreateManifestRequestBodySchema
>

export const UpdateActiveManifestRequestBodySchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  version: ManifestVersionSchema,
}).annotate({ identifier: 'UpdateActiveManifestRequestBody' })

export type UpdateActiveManifestRequestBody = Schema.Schema.Type<
  typeof UpdateActiveManifestRequestBodySchema
>

export const PrivateSourceDefinitionReadSchema = Schema.Struct({
  sourceDefinition: SourceDefinitionReadSchema,
  granted: Schema.Boolean,
}).annotate({ identifier: 'PrivateSourceDefinitionRead' })

export type PrivateSourceDefinitionRead = Schema.Schema.Type<
  typeof PrivateSourceDefinitionReadSchema
>

export const PrivateSourceDefinitionReadListSchema = Schema.Struct({
  sourceDefinitions: Schema.Array(PrivateSourceDefinitionReadSchema),
}).annotate({ identifier: 'PrivateSourceDefinitionReadList' })

export type PrivateSourceDefinitionReadList = Schema.Schema.Type<
  typeof PrivateSourceDefinitionReadListSchema
>

export const OAuthConfigurationSchema = Schema.Unknown.annotate({
  description:
    'The values required to configure OAuth flows. The schema for this must match the `OAuthConfigSpecification.oauthUserInputFromConnectorConfigSpecification` schema.',
}).annotate({ identifier: 'OAuthConfiguration' })

export type OAuthConfiguration = Schema.Schema.Type<typeof OAuthConfigurationSchema>

export const OAuthConfigSpecificationSchema = Schema.Struct({
  oauthUserInputFromConnectorConfigSpecification: Schema.optionalKey(
    OAuthConfigurationSchema.annotate({
      description:
        "OAuth specific blob. This is a Json Schema used to validate Json configurations used as input to OAuth.\nMust be a valid non-nested JSON that refers to properties from ConnectorSpecification.connectionSpecification\nusing special annotation 'path_in_connector_config'.\nThese are input values the user is entering through the UI to authenticate to the connector, that might also shared\nas inputs for syncing data via the connector.\n\nExamples:\n\nif no connector values is shared during oauth flow, oauth_user_input_from_connector_config_specification=[]\nif connector values such as 'app_id' inside the top level are used to generate the API url for the oauth flow,\n  oauth_user_input_from_connector_config_specification={\n    app_id: {\n      type: string\n      path_in_connector_config: ['app_id']\n    }\n  }\nif connector values such as 'info.app_id' nested inside another object are used to generate the API url for the oauth flow,\n  oauth_user_input_from_connector_config_specification={\n    app_id: {\n      type: string\n      path_in_connector_config: ['info', 'app_id']\n    }\n  }",
    }),
  ),
  completeOAuthOutputSpecification: Schema.optionalKey(
    OAuthConfigurationSchema.annotate({
      description:
        "OAuth specific blob. This is a Json Schema used to validate Json configurations produced by the OAuth flows as they are\nreturned by the distant OAuth APIs.\nMust be a valid JSON describing the fields to merge back to `ConnectorSpecification.connectionSpecification`.\nFor each field, a special annotation `path_in_connector_config` can be specified to determine where to merge it,\n\nExamples:\n\n    complete_oauth_output_specification={\n      refresh_token: {\n        type: string,\n        path_in_connector_config: ['credentials', 'refresh_token']\n      }\n    }",
    }),
  ),
  completeOAuthServerInputSpecification: Schema.optionalKey(
    OAuthConfigurationSchema.annotate({
      description:
        'OAuth specific blob. This is a Json Schema used to validate Json configurations persisted as Airbyte Server configurations.\nMust be a valid non-nested JSON describing additional fields configured by the Airbyte Instance or Workspace Admins to be used by the\nserver when completing an OAuth flow (typically exchanging an auth code for refresh token).\n\nExamples:\n\n    complete_oauth_server_input_specification={\n      client_id: {\n        type: string\n      },\n      client_secret: {\n        type: string\n      }\n    }',
    }),
  ),
  completeOAuthServerOutputSpecification: Schema.optionalKey(
    OAuthConfigurationSchema.annotate({
      description:
        "OAuth specific blob. This is a Json Schema used to validate Json configurations persisted as Airbyte Server configurations that\nalso need to be merged back into the connector configuration at runtime.\nThis is a subset configuration of `complete_oauth_server_input_specification` that filters fields out to retain only the ones that\nare necessary for the connector to function with OAuth. (some fields could be used during oauth flows but not needed afterwards, therefore\nthey would be listed in the `complete_oauth_server_input_specification` but not `complete_oauth_server_output_specification`)\nMust be a valid non-nested JSON describing additional fields configured by the Airbyte Instance or Workspace Admins to be used by the\nconnector when using OAuth flow APIs.\nThese fields are to be merged back to `ConnectorSpecification.connectionSpecification`.\nFor each field, a special annotation `path_in_connector_config` can be specified to determine where to merge it,\n\nExamples:\n\n      complete_oauth_server_output_specification={\n        client_id: {\n          type: string,\n          path_in_connector_config: ['credentials', 'client_id']\n        },\n        client_secret: {\n          type: string,\n          path_in_connector_config: ['credentials', 'client_secret']\n        }\n      }",
    }),
  ),
}).annotate({ identifier: 'OAuthConfigSpecification' })

export type OAuthConfigSpecification = Schema.Schema.Type<typeof OAuthConfigSpecificationSchema>

export const AdvancedAuthSchema = Schema.Struct({
  authFlowType: Schema.optionalKey(Schema.Literals(['oauth2.0', 'oauth1.0'])),
  predicateKey: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Json Path to a field in the connectorSpecification that should exist for the advanced auth to be applicable.',
    }),
  ),
  predicateValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Value of the predicate_key fields for the advanced auth to be applicable.',
    }),
  ),
  oauthConfigSpecification: Schema.optionalKey(OAuthConfigSpecificationSchema),
}).annotate({ identifier: 'AdvancedAuth' })

export type AdvancedAuth = Schema.Schema.Type<typeof AdvancedAuthSchema>

export const JobConfigTypeSchema = Schema.Literals([
  'check_connection_source',
  'check_connection_destination',
  'discover_schema',
  'get_spec',
  'sync',
  'reset_connection',
  'refresh',
  'clear',
]).annotate({ identifier: 'JobConfigType' })

export type JobConfigType = Schema.Schema.Type<typeof JobConfigTypeSchema>

export const LogFormatTypeSchema = Schema.Literals(['formatted', 'structured']).annotate({
  identifier: 'LogFormatType',
})

export type LogFormatType = Schema.Schema.Type<typeof LogFormatTypeSchema>

export const LogLevelSchema = Schema.Literals(['debug', 'error', 'info', 'trace', 'warn']).annotate(
  { identifier: 'LogLevel' },
)

export type LogLevel = Schema.Schema.Type<typeof LogLevelSchema>

export const LogSourceSchema = Schema.Literals([
  'destination',
  'source',
  'platform',
  'replication-orchestrator',
]).annotate({ identifier: 'LogSource' })

export type LogSource = Schema.Schema.Type<typeof LogSourceSchema>

export const LogCallerSchema = Schema.Struct({
  className: Schema.optionalKey(Schema.String),
  methodName: Schema.optionalKey(Schema.String),
  lineNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  threadName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'LogCaller' })

export type LogCaller = Schema.Schema.Type<typeof LogCallerSchema>

export const LogEventSchema = Schema.Struct({
  timestamp: Schema.Union([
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
  message: Schema.String,
  level: LogLevelSchema,
  logSource: LogSourceSchema,
  caller: Schema.optionalKey(LogCallerSchema),
  stackTrace: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'LogEvent' })

export type LogEvent = Schema.Schema.Type<typeof LogEventSchema>

export const LogEventsSchema = Schema.Struct({
  events: Schema.Array(LogEventSchema),
  version: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'LogEvents' })

export type LogEvents = Schema.Schema.Type<typeof LogEventsSchema>

export const LogReadSchema = Schema.Struct({ logLines: Schema.Array(Schema.String) }).annotate({
  identifier: 'LogRead',
})

export type LogRead = Schema.Schema.Type<typeof LogReadSchema>

export const FailureOriginSchema = Schema.Literals([
  'source',
  'destination',
  'replication',
  'persistence',
  'airbyte_platform',
  'normalization',
  'dbt',
  'unknown',
])
  .annotate({
    description:
      'Indicates where the error originated. If not set, the origin of error is not well known.',
  })
  .annotate({ identifier: 'FailureOrigin' })

export type FailureOrigin = Schema.Schema.Type<typeof FailureOriginSchema>

export const FailureTypeSchema = Schema.Literals([
  'config_error',
  'system_error',
  'manual_cancellation',
  'refresh_schema',
  'heartbeat_timeout',
  'destination_timeout',
  'transient_error',
])
  .annotate({
    description:
      'Categorizes well known errors into types for programmatic handling. If not set, the type of error is not well known.',
  })
  .annotate({ identifier: 'FailureType' })

export type FailureType = Schema.Schema.Type<typeof FailureTypeSchema>

export const StreamDescriptorSchema = Schema.Struct({
  name: Schema.String,
  namespace: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'StreamDescriptor' })

export type StreamDescriptor = Schema.Schema.Type<typeof StreamDescriptorSchema>

export const FailureReasonSchema = Schema.Struct({
  failureOrigin: Schema.optionalKey(FailureOriginSchema),
  failureType: Schema.optionalKey(FailureTypeSchema),
  externalMessage: Schema.optionalKey(Schema.String),
  internalMessage: Schema.optionalKey(Schema.String),
  stacktrace: Schema.optionalKey(Schema.String),
  retryable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if it is known that retrying may succeed, e.g. for a transient failure. False if it is known that a retry will not succeed, e.g. for a configuration issue. If not set, retryable status is not well known.',
    }),
  ),
  timestamp: Schema.Union([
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
  fromTraceMessage: Schema.optionalKey(Schema.Boolean),
  streamDescriptor: Schema.optionalKey(StreamDescriptorSchema),
}).annotate({ identifier: 'FailureReason' })

export type FailureReason = Schema.Schema.Type<typeof FailureReasonSchema>

export const SynchronousJobReadSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  configType: JobConfigTypeSchema,
  configId: Schema.optionalKey(
    Schema.String.annotate({ description: 'only present if a config id was provided.' }),
  ),
  createdAt: Schema.Union([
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
  endedAt: Schema.Union([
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
  succeeded: Schema.Boolean,
  connectorConfigurationUpdated: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  logType: Schema.optionalKey(LogFormatTypeSchema),
  logs: Schema.optionalKey(Schema.Union([LogEventsSchema, LogReadSchema])),
  failureReason: Schema.optionalKey(FailureReasonSchema),
}).annotate({ identifier: 'SynchronousJobRead' })

export type SynchronousJobRead = Schema.Schema.Type<typeof SynchronousJobReadSchema>

export const SourceDefinitionSpecificationReadSchema = Schema.Struct({
  sourceDefinitionId: SourceDefinitionIdSchema,
  documentationUrl: Schema.optionalKey(Schema.String),
  connectionSpecification: Schema.optionalKey(SourceDefinitionSpecificationSchema),
  advancedAuth: Schema.optionalKey(AdvancedAuthSchema),
  advancedAuthGlobalCredentialsAvailable: Schema.optionalKey(Schema.Boolean),
  jobInfo: SynchronousJobReadSchema,
}).annotate({ identifier: 'SourceDefinitionSpecificationRead' })

export type SourceDefinitionSpecificationRead = Schema.Schema.Type<
  typeof SourceDefinitionSpecificationReadSchema
>

export const SourceIdRequestBodySchema = Schema.Struct({ sourceId: SourceIdSchema }).annotate({
  identifier: 'SourceIdRequestBody',
})

export type SourceIdRequestBody = Schema.Schema.Type<typeof SourceIdRequestBodySchema>

export const SourceIdWithSecretCoordinatesRequestBodySchema = Schema.Struct({
  sourceId: SourceIdSchema,
  includeSecretCoordinates: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Rather than return *** for secret properties include the secret coordinate information. Coordinates are opaque pointers, not secret values, and resolving one requires access to the secret storage that holds it. They are not stable: a coordinate changes when the secret is rewritten.',
  }),
}).annotate({ identifier: 'SourceIdWithSecretCoordinatesRequestBody' })

export type SourceIdWithSecretCoordinatesRequestBody = Schema.Schema.Type<
  typeof SourceIdWithSecretCoordinatesRequestBodySchema
>

export const SourceCloneConfigurationSchema = Schema.Struct({
  connectionConfiguration: Schema.optionalKey(SourceConfigurationSchema),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SourceCloneConfiguration' })

export type SourceCloneConfiguration = Schema.Schema.Type<typeof SourceCloneConfigurationSchema>

export const SourceCloneRequestBodySchema = Schema.Struct({
  sourceCloneId: SourceIdSchema,
  sourceConfiguration: Schema.optionalKey(SourceCloneConfigurationSchema),
})
  .annotate({
    description:
      'The values required to configure the source. The schema for this should have an id of the existing source along with the configuration you want to change in case.',
  })
  .annotate({ identifier: 'SourceCloneRequestBody' })

export type SourceCloneRequestBody = Schema.Schema.Type<typeof SourceCloneRequestBodySchema>

export const SourceCoreConfigSchema = Schema.Struct({
  sourceId: Schema.optionalKey(SourceIdSchema),
  sourceDefinitionId: SourceDefinitionIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
}).annotate({ identifier: 'SourceCoreConfig' })

export type SourceCoreConfig = Schema.Schema.Type<typeof SourceCoreConfigSchema>

export const SourceCreateSchema = Schema.Struct({
  sourceDefinitionId: SourceDefinitionIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
  name: Schema.String,
  secretId: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'airbyte_oauth_workspace_0509f049-d671-48cb-8105-0a23d47e6db6_secret_e0d38206-034e-4d75-9d21-da5a99b02826_v1',
      ],
    }),
  ),
  resourceAllocation: Schema.optionalKey(ScopedResourceRequirementsSchema),
  createAsDraft: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ identifier: 'SourceCreate' })

export type SourceCreate = Schema.Schema.Type<typeof SourceCreateSchema>

export const WorkloadPrioritySchema = Schema.Literals(['high', 'default']).annotate({
  identifier: 'WorkloadPriority',
})

export type WorkloadPriority = Schema.Schema.Type<typeof WorkloadPrioritySchema>

export const SourceDiscoverSchemaRequestBodySchema = Schema.Struct({
  sourceId: SourceIdSchema,
  connectionId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  disable_cache: Schema.optionalKey(Schema.Boolean),
  priority: Schema.optionalKey(WorkloadPrioritySchema),
}).annotate({ identifier: 'SourceDiscoverSchemaRequestBody' })

export type SourceDiscoverSchemaRequestBody = Schema.Schema.Type<
  typeof SourceDiscoverSchemaRequestBodySchema
>

export const DestinationDiscoverSchemaRequestBodySchema = Schema.Struct({
  destinationId: DestinationIdSchema,
  disableCache: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'DestinationDiscoverSchemaRequestBody' })

export type DestinationDiscoverSchemaRequestBody = Schema.Schema.Type<
  typeof DestinationDiscoverSchemaRequestBodySchema
>

export const PostprocessDiscoveredCatalogRequestBodySchema = Schema.Struct({
  catalogId: Schema.String.check(Schema.isUUID()),
  connectionId: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'PostprocessDiscoveredCatalogRequestBody' })

export type PostprocessDiscoveredCatalogRequestBody = Schema.Schema.Type<
  typeof PostprocessDiscoveredCatalogRequestBodySchema
>

export const FieldNameSchema = Schema.Array(Schema.String)
  .annotate({ description: 'A field name is a list of strings that form the path to the field.' })
  .annotate({ identifier: 'FieldName' })

export type FieldName = Schema.Schema.Type<typeof FieldNameSchema>

export const FieldSchemaSchema = Schema.Struct({})
  .annotate({ description: 'JSONSchema representation of the field' })
  .annotate({ identifier: 'FieldSchema' })

export type FieldSchema = Schema.Schema.Type<typeof FieldSchemaSchema>

export const FieldAddSchema = Schema.Struct({
  schema: Schema.optionalKey(FieldSchemaSchema),
}).annotate({ identifier: 'FieldAdd' })

export type FieldAdd = Schema.Schema.Type<typeof FieldAddSchema>

export const FieldRemoveSchema = Schema.Struct({
  schema: Schema.optionalKey(FieldSchemaSchema),
}).annotate({ identifier: 'FieldRemove' })

export type FieldRemove = Schema.Schema.Type<typeof FieldRemoveSchema>

export const FieldSchemaUpdateSchema = Schema.Struct({
  oldSchema: FieldSchemaSchema,
  newSchema: FieldSchemaSchema,
}).annotate({ identifier: 'FieldSchemaUpdate' })

export type FieldSchemaUpdate = Schema.Schema.Type<typeof FieldSchemaUpdateSchema>

export const FieldTransformSchema = Schema.Struct({
  transformType: Schema.Literals(['add_field', 'remove_field', 'update_field_schema']),
  fieldName: FieldNameSchema,
  breaking: Schema.Boolean,
  addField: Schema.optionalKey(FieldAddSchema),
  removeField: Schema.optionalKey(FieldRemoveSchema),
  updateFieldSchema: Schema.optionalKey(FieldSchemaUpdateSchema),
})
  .annotate({ description: 'Describes the difference in a field between two Streams.' })
  .annotate({ identifier: 'FieldTransform' })

export type FieldTransform = Schema.Schema.Type<typeof FieldTransformSchema>

export const StreamAttributePrimaryKeyUpdateSchema = Schema.Struct({
  oldPrimaryKey: Schema.optionalKey(Schema.Array(FieldNameSchema)),
  newPrimaryKey: Schema.optionalKey(Schema.Array(FieldNameSchema)),
}).annotate({ identifier: 'StreamAttributePrimaryKeyUpdate' })

export type StreamAttributePrimaryKeyUpdate = Schema.Schema.Type<
  typeof StreamAttributePrimaryKeyUpdateSchema
>

export const StreamAttributeTransformSchema = Schema.Struct({
  transformType: Schema.Literal('update_primary_key'),
  breaking: Schema.Boolean,
  updatePrimaryKey: Schema.optionalKey(StreamAttributePrimaryKeyUpdateSchema),
})
  .annotate({ description: 'Describes the difference in an attribute between two Streams.' })
  .annotate({ identifier: 'StreamAttributeTransform' })

export type StreamAttributeTransform = Schema.Schema.Type<typeof StreamAttributeTransformSchema>

export const StreamTransformSchema = Schema.Struct({
  transformType: Schema.Literals(['add_stream', 'remove_stream', 'update_stream']),
  streamDescriptor: StreamDescriptorSchema,
  updateStream: Schema.optionalKey(
    Schema.Struct({
      fieldTransforms: Schema.Array(FieldTransformSchema).annotate({
        description: 'list of field transformations. order does not matter.',
      }),
      streamAttributeTransforms: Schema.Array(StreamAttributeTransformSchema).annotate({
        description: 'list of stream attribute transformations. order does not matter.',
      }),
    }),
  ),
}).annotate({ identifier: 'StreamTransform' })

export type StreamTransform = Schema.Schema.Type<typeof StreamTransformSchema>

export const CatalogDiffSchema = Schema.Struct({
  transforms: Schema.Array(StreamTransformSchema).annotate({
    description: 'list of stream transformations. order does not matter.',
  }),
})
  .annotate({ description: 'Describes the difference between two Airbyte catalogs.' })
  .annotate({ identifier: 'CatalogDiff' })

export type CatalogDiff = Schema.Schema.Type<typeof CatalogDiffSchema>

export const PostprocessDiscoveredCatalogResultSchema = Schema.Struct({
  appliedDiff: Schema.optionalKey(CatalogDiffSchema),
}).annotate({ identifier: 'PostprocessDiscoveredCatalogResult' })

export type PostprocessDiscoveredCatalogResult = Schema.Schema.Type<
  typeof PostprocessDiscoveredCatalogResultSchema
>

export const PartialSourceUpdateSchema = Schema.Struct({
  sourceId: SourceIdSchema,
  connectionConfiguration: Schema.optionalKey(SourceConfigurationSchema),
  name: Schema.optionalKey(Schema.String),
  secretId: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'airbyte_oauth_workspace_0509f049-d671-48cb-8105-0a23d47e6db6_secret_e0d38206-034e-4d75-9d21-da5a99b02826_v1',
      ],
    }),
  ),
  resourceAllocation: Schema.optionalKey(ScopedResourceRequirementsSchema),
}).annotate({ identifier: 'PartialSourceUpdate' })

export type PartialSourceUpdate = Schema.Schema.Type<typeof PartialSourceUpdateSchema>

export const SourceUpdateSchema = Schema.Struct({
  sourceId: SourceIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  name: Schema.String,
  secretId: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'airbyte_oauth_workspace_0509f049-d671-48cb-8105-0a23d47e6db6_secret_e0d38206-034e-4d75-9d21-da5a99b02826_v1',
      ],
    }),
  ),
  resourceAllocation: Schema.optionalKey(ScopedResourceRequirementsSchema),
}).annotate({ identifier: 'SourceUpdate' })

export type SourceUpdate = Schema.Schema.Type<typeof SourceUpdateSchema>

export const SourceMetadataSchema = Schema.Struct({ workspaceName: Schema.String }).annotate({
  identifier: 'SourceMetadata',
})

export type SourceMetadata = Schema.Schema.Type<typeof SourceMetadataSchema>

export const SourceReadWithMetadataSchema = (() => {
  const M0 = SourceReadSchema
  const M1 = Schema.Struct({ metadata: SourceMetadataSchema })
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
})().annotate({ identifier: 'SourceReadWithMetadata' })

export type SourceReadWithMetadata = Schema.Schema.Type<typeof SourceReadWithMetadataSchema>

export const ActorListSortKeySchema = Schema.Literals([
  'actorName_asc',
  'actorName_desc',
  'actorDefinitionName_asc',
  'actorDefinitionName_desc',
  'lastSync_asc',
  'lastSync_desc',
])
  .annotate({ description: 'Available sort keys for actor list pagination' })
  .annotate({ identifier: 'ActorListSortKey' })

export type ActorListSortKey = Schema.Schema.Type<typeof ActorListSortKeySchema>

export const ActorListFiltersSchema = Schema.Struct({
  states: Schema.optionalKey(
    Schema.Array(ActorStatusSchema).annotate({
      description: 'Filter connections by their active/inactive state',
    }),
  ),
  searchTerm: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Search term to filter connections by name, source name, destination name, etc.',
    }),
  ),
}).annotate({ identifier: 'ActorListFilters' })

export type ActorListFilters = Schema.Schema.Type<typeof ActorListFiltersSchema>

export const ActorListCursorPaginatedRequestBodySchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  cursor: Schema.optionalKey(ConnectionIdSchema),
  sortKey: Schema.optionalKey(
    ActorListSortKeySchema.annotate({
      description: 'Sort key that determines the order of results',
    }),
  ),
  filters: Schema.optionalKey(
    ActorListFiltersSchema.annotate({ description: 'Filters for list of of results' }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of actors to return in the list',
    }),
  ),
}).annotate({ identifier: 'ActorListCursorPaginatedRequestBody' })

export type ActorListCursorPaginatedRequestBody = Schema.Schema.Type<
  typeof ActorListCursorPaginatedRequestBodySchema
>

export const SourceSnippetReadSchema = Schema.Struct({
  sourceId: SourceIdSchema,
  name: Schema.String,
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceName: Schema.String,
  icon: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SourceSnippetRead' })

export type SourceSnippetRead = Schema.Schema.Type<typeof SourceSnippetReadSchema>

export const SourceReadListSchema = Schema.Struct({
  sources: Schema.Array(SourceReadSchema),
  page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  num_connections: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'SourceReadList' })

export type SourceReadList = Schema.Schema.Type<typeof SourceReadListSchema>

export const SourceDiscoverSchemaWriteRequestBodySchema = Schema.Struct({
  catalog: AirbyteCatalogSchema,
  sourceId: Schema.optionalKey(SourceIdSchema),
  connectorVersion: Schema.optionalKey(Schema.String),
  configurationHash: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'to write this requested object to database.' })
  .annotate({ identifier: 'SourceDiscoverSchemaWriteRequestBody' })

export type SourceDiscoverSchemaWriteRequestBody = Schema.Schema.Type<
  typeof SourceDiscoverSchemaWriteRequestBodySchema
>

export const DestinationOperationSchema = Schema.Struct({
  objectName: Schema.String,
  syncMode: DestinationSyncModeSchema,
  schema: StreamJsonSchemaSchema,
  matchingKeys: Schema.optionalKey(Schema.Array(FieldNameSchema)),
}).annotate({ identifier: 'DestinationOperation' })

export type DestinationOperation = Schema.Schema.Type<typeof DestinationOperationSchema>

export const DestinationCatalogSchema = Schema.Struct({
  operations: Schema.Array(DestinationOperationSchema),
}).annotate({ identifier: 'DestinationCatalog' })

export type DestinationCatalog = Schema.Schema.Type<typeof DestinationCatalogSchema>

export const DestinationDiscoverSchemaWriteRequestBodySchema = Schema.Struct({
  catalog: DestinationCatalogSchema,
  destinationId: Schema.optionalKey(DestinationIdSchema),
  connectorVersion: Schema.optionalKey(Schema.String),
  configurationHash: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'write this requested object to the database' })
  .annotate({ identifier: 'DestinationDiscoverSchemaWriteRequestBody' })

export type DestinationDiscoverSchemaWriteRequestBody = Schema.Schema.Type<
  typeof DestinationDiscoverSchemaWriteRequestBodySchema
>

export const SourceDiscoverSchemaReadSchema = Schema.Struct({
  catalog: Schema.optionalKey(AirbyteCatalogSchema),
  jobInfo: Schema.optionalKey(SynchronousJobReadSchema),
  catalogId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  catalogDiff: Schema.optionalKey(CatalogDiffSchema),
  breakingChange: Schema.optionalKey(Schema.Boolean),
  connectionStatus: Schema.optionalKey(ConnectionStatusSchema),
})
  .annotate({
    description:
      'Returns the results of a discover catalog job. If the job was not successful, the catalog field will not be present. jobInfo is present when a discover job ran, and its status can be used to determine if the job was successful or not. It is absent when the catalog was diffed against a connection.',
  })
  .annotate({ identifier: 'SourceDiscoverSchemaRead' })

export type SourceDiscoverSchemaRead = Schema.Schema.Type<typeof SourceDiscoverSchemaReadSchema>

export const DestinationDiscoverReadSchema = Schema.Struct({
  catalog: DestinationCatalogSchema,
  catalogId: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'DestinationDiscoverRead' })

export type DestinationDiscoverRead = Schema.Schema.Type<typeof DestinationDiscoverReadSchema>

export const SourceAutoPropagateChangeSchema = Schema.Struct({
  catalog: AirbyteCatalogSchema,
  catalogId: Schema.String.check(Schema.isUUID()),
  sourceId: Schema.String.check(Schema.isUUID()),
  workspaceId: Schema.String.check(Schema.isUUID()),
})
  .annotate({
    description:
      'Input of the source propagation, it contains the discovered catalog and a list of diff that need to be applied to the existing catalog.',
  })
  .annotate({ identifier: 'SourceAutoPropagateChange' })

export type SourceAutoPropagateChange = Schema.Schema.Type<typeof SourceAutoPropagateChangeSchema>

export const SourceSearchSchema = Schema.Struct({
  sourceDefinitionId: Schema.optionalKey(SourceDefinitionIdSchema),
  sourceId: Schema.optionalKey(SourceIdSchema),
  workspaceId: Schema.optionalKey(WorkspaceIdSchema),
  connectionConfiguration: Schema.optionalKey(SourceConfigurationSchema),
  name: Schema.optionalKey(Schema.String),
  sourceName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SourceSearch' })

export type SourceSearch = Schema.Schema.Type<typeof SourceSearchSchema>

export const DestinationDefinitionIdRequestBodySchema = Schema.Struct({
  destinationDefinitionId: DestinationDefinitionIdSchema,
}).annotate({ identifier: 'DestinationDefinitionIdRequestBody' })

export type DestinationDefinitionIdRequestBody = Schema.Schema.Type<
  typeof DestinationDefinitionIdRequestBodySchema
>

export const DestinationDefinitionSpecificationSchema = Schema.Struct({})
  .annotate({
    description:
      'The specification for what values are required to configure the destinationDefinition.',
    jsonSchemaExamples: [{ user: { type: 'string' } }],
  })
  .annotate({ identifier: 'DestinationDefinitionSpecification' })

export type DestinationDefinitionSpecification = Schema.Schema.Type<
  typeof DestinationDefinitionSpecificationSchema
>

export const DestinationDefinitionCreateSchema = Schema.Struct({
  name: Schema.String,
  dockerRepository: Schema.String,
  dockerImageTag: Schema.String,
  documentationUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  icon: Schema.optionalKey(Schema.String),
  resourceRequirements: Schema.optionalKey(ScopedResourceRequirementsSchema),
  connectorSpecification: Schema.optionalKey(
    DestinationDefinitionSpecificationSchema.annotate({
      description:
        'Optional pre-fetched connector specification. If provided, the backend will skip fetching the spec.',
    }),
  ),
}).annotate({ identifier: 'DestinationDefinitionCreate' })

export type DestinationDefinitionCreate = Schema.Schema.Type<
  typeof DestinationDefinitionCreateSchema
>

export const DestinationDefinitionUpdateSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  destinationDefinitionId: DestinationDefinitionIdSchema,
  dockerImageTag: Schema.String,
  resourceRequirements: Schema.optionalKey(ScopedResourceRequirementsSchema),
  workspaceId: WorkspaceIdSchema,
}).annotate({ identifier: 'DestinationDefinitionUpdate' })

export type DestinationDefinitionUpdate = Schema.Schema.Type<
  typeof DestinationDefinitionUpdateSchema
>

export const DestinationDefinitionReadListSchema = Schema.Struct({
  destinationDefinitions: Schema.Array(DestinationDefinitionReadSchema),
}).annotate({ identifier: 'DestinationDefinitionReadList' })

export type DestinationDefinitionReadList = Schema.Schema.Type<
  typeof DestinationDefinitionReadListSchema
>

export const CustomDestinationDefinitionCreateSchema = Schema.Struct({
  workspaceId: Schema.optionalKey(WorkspaceIdSchema),
  destinationDefinition: DestinationDefinitionCreateSchema,
  scopeId: Schema.optionalKey(ScopeIdSchema),
  scopeType: Schema.optionalKey(ScopeTypeSchema),
}).annotate({ identifier: 'CustomDestinationDefinitionCreate' })

export type CustomDestinationDefinitionCreate = Schema.Schema.Type<
  typeof CustomDestinationDefinitionCreateSchema
>

export const DestinationDefinitionIdWithWorkspaceIdSchema = Schema.Struct({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
}).annotate({ identifier: 'DestinationDefinitionIdWithWorkspaceId' })

export type DestinationDefinitionIdWithWorkspaceId = Schema.Schema.Type<
  typeof DestinationDefinitionIdWithWorkspaceIdSchema
>

export const PrivateDestinationDefinitionReadSchema = Schema.Struct({
  destinationDefinition: DestinationDefinitionReadSchema,
  granted: Schema.Boolean,
}).annotate({ identifier: 'PrivateDestinationDefinitionRead' })

export type PrivateDestinationDefinitionRead = Schema.Schema.Type<
  typeof PrivateDestinationDefinitionReadSchema
>

export const PrivateDestinationDefinitionReadListSchema = Schema.Struct({
  destinationDefinitions: Schema.Array(PrivateDestinationDefinitionReadSchema),
}).annotate({ identifier: 'PrivateDestinationDefinitionReadList' })

export type PrivateDestinationDefinitionReadList = Schema.Schema.Type<
  typeof PrivateDestinationDefinitionReadListSchema
>

export const DestinationDefinitionSpecificationReadSchema = Schema.Struct({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  documentationUrl: Schema.optionalKey(Schema.String),
  connectionSpecification: Schema.optionalKey(DestinationDefinitionSpecificationSchema),
  advancedAuth: Schema.optionalKey(AdvancedAuthSchema),
  advancedAuthGlobalCredentialsAvailable: Schema.optionalKey(Schema.Boolean),
  jobInfo: SynchronousJobReadSchema,
  supportedDestinationSyncModes: Schema.optionalKey(Schema.Array(DestinationSyncModeSchema)),
}).annotate({ identifier: 'DestinationDefinitionSpecificationRead' })

export type DestinationDefinitionSpecificationRead = Schema.Schema.Type<
  typeof DestinationDefinitionSpecificationReadSchema
>

export const DestinationIdRequestBodySchema = Schema.Struct({
  destinationId: DestinationIdSchema,
}).annotate({ identifier: 'DestinationIdRequestBody' })

export type DestinationIdRequestBody = Schema.Schema.Type<typeof DestinationIdRequestBodySchema>

export const DestinationCoreConfigSchema = Schema.Struct({
  destinationId: Schema.optionalKey(DestinationIdSchema),
  destinationDefinitionId: DestinationDefinitionIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
}).annotate({ identifier: 'DestinationCoreConfig' })

export type DestinationCoreConfig = Schema.Schema.Type<typeof DestinationCoreConfigSchema>

export const DestinationCreateSchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  name: Schema.String,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  resourceAllocation: Schema.optionalKey(ScopedResourceRequirementsSchema),
  createAsDraft: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ identifier: 'DestinationCreate' })

export type DestinationCreate = Schema.Schema.Type<typeof DestinationCreateSchema>

export const DestinationUpdateSchema = Schema.Struct({
  destinationId: DestinationIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  name: Schema.String,
  resourceAllocation: Schema.optionalKey(ScopedResourceRequirementsSchema),
}).annotate({ identifier: 'DestinationUpdate' })

export type DestinationUpdate = Schema.Schema.Type<typeof DestinationUpdateSchema>

export const PartialDestinationUpdateSchema = Schema.Struct({
  destinationId: Schema.optionalKey(DestinationIdSchema),
  connectionConfiguration: Schema.optionalKey(DestinationConfigurationSchema),
  name: Schema.optionalKey(Schema.String),
  resourceAllocation: Schema.optionalKey(ScopedResourceRequirementsSchema),
}).annotate({ identifier: 'PartialDestinationUpdate' })

export type PartialDestinationUpdate = Schema.Schema.Type<typeof PartialDestinationUpdateSchema>

export const DestinationCloneConfigurationSchema = Schema.Struct({
  connectionConfiguration: Schema.optionalKey(DestinationConfigurationSchema),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DestinationCloneConfiguration' })

export type DestinationCloneConfiguration = Schema.Schema.Type<
  typeof DestinationCloneConfigurationSchema
>

export const DestinationCloneRequestBodySchema = Schema.Struct({
  destinationCloneId: DestinationIdSchema,
  destinationConfiguration: Schema.optionalKey(DestinationCloneConfigurationSchema),
})
  .annotate({
    description:
      'The values required to configure the destination. The schema for this should have an id of the existing destination along with the configuration you want to change in case.',
  })
  .annotate({ identifier: 'DestinationCloneRequestBody' })

export type DestinationCloneRequestBody = Schema.Schema.Type<
  typeof DestinationCloneRequestBodySchema
>

export const DestinationSnippetReadSchema = Schema.Struct({
  destinationId: DestinationIdSchema,
  name: Schema.String,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationName: Schema.String,
  icon: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DestinationSnippetRead' })

export type DestinationSnippetRead = Schema.Schema.Type<typeof DestinationSnippetReadSchema>

export const DestinationReadListSchema = Schema.Struct({
  destinations: Schema.Array(DestinationReadSchema),
  page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  num_connections: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'DestinationReadList' })

export type DestinationReadList = Schema.Schema.Type<typeof DestinationReadListSchema>

export const DestinationSearchSchema = Schema.Struct({
  destinationDefinitionId: Schema.optionalKey(DestinationDefinitionIdSchema),
  destinationId: Schema.optionalKey(DestinationIdSchema),
  workspaceId: Schema.optionalKey(WorkspaceIdSchema),
  connectionConfiguration: Schema.optionalKey(DestinationConfigurationSchema),
  name: Schema.optionalKey(Schema.String),
  destinationName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DestinationSearch' })

export type DestinationSearch = Schema.Schema.Type<typeof DestinationSearchSchema>

export const ActorDefinitionVersionIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  identifier: 'ActorDefinitionVersionId',
})

export type ActorDefinitionVersionId = Schema.Schema.Type<typeof ActorDefinitionVersionIdSchema>

export const ConnectorIPCOptionsSchema = Schema.Struct({})
  .annotate({ description: 'Connector IPC Options.' })
  .annotate({ identifier: 'ConnectorIPCOptions' })

export type ConnectorIPCOptions = Schema.Schema.Type<typeof ConnectorIPCOptionsSchema>

export const ActorDefinitionVersionReadSchema = Schema.Struct({
  dockerRepository: Schema.String,
  dockerImageTag: Schema.String,
  supportsRefreshes: Schema.Boolean,
  isVersionOverrideApplied: Schema.Boolean,
  supportLevel: Schema.optionalKey(SupportLevelSchema),
  supportState: SupportStateSchema,
  breakingChanges: Schema.optionalKey(ActorDefinitionVersionBreakingChangesSchema),
  lastPublished: Schema.optionalKey(
    ISO8601DateTimeSchema.annotate({
      description: 'The time the connector was modified in the codebase.',
    }),
  ),
  cdkVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
    }),
  ),
  supportsFileTransfer: Schema.Boolean,
  supportsDataActivation: Schema.Boolean,
  connectorIPCOptions: Schema.optionalKey(ConnectorIPCOptionsSchema),
}).annotate({ identifier: 'ActorDefinitionVersionRead' })

export type ActorDefinitionVersionRead = Schema.Schema.Type<typeof ActorDefinitionVersionReadSchema>

export const ResolveActorDefinitionVersionResponseSchema = Schema.Struct({
  versionId: ActorDefinitionVersionIdSchema,
  dockerRepository: Schema.String,
  dockerImageTag: Schema.String,
  supportRefreshes: Schema.Boolean,
  supportFileTransfer: Schema.Boolean,
  supportDataActivation: Schema.Boolean,
  connectorIPCOptions: Schema.optionalKey(ConnectorIPCOptionsSchema),
}).annotate({ identifier: 'ResolveActorDefinitionVersionResponse' })

export type ResolveActorDefinitionVersionResponse = Schema.Schema.Type<
  typeof ResolveActorDefinitionVersionResponseSchema
>

export const ConnectionIdRequestBodySchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
}).annotate({ identifier: 'ConnectionIdRequestBody' })

export type ConnectionIdRequestBody = Schema.Schema.Type<typeof ConnectionIdRequestBodySchema>

export const JobIdSchema = Schema.Union([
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
  .annotate({ identifier: 'JobId' })

export type JobId = Schema.Schema.Type<typeof JobIdSchema>

export const ConnectionAndJobIdRequestBodySchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
}).annotate({ identifier: 'ConnectionAndJobIdRequestBody' })

export type ConnectionAndJobIdRequestBody = Schema.Schema.Type<
  typeof ConnectionAndJobIdRequestBodySchema
>

export const ConnectionUptimeHistoryRequestBodySchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
  numberOfJobs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'ConnectionUptimeHistoryRequestBody' })

export type ConnectionUptimeHistoryRequestBody = Schema.Schema.Type<
  typeof ConnectionUptimeHistoryRequestBodySchema
>

export const ConnectionDataHistoryRequestBodySchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
  numberOfJobs: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'ConnectionDataHistoryRequestBody' })

export type ConnectionDataHistoryRequestBody = Schema.Schema.Type<
  typeof ConnectionDataHistoryRequestBodySchema
>

export const ConnectionStreamHistoryRequestBodySchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
  timezone: Schema.String,
}).annotate({ identifier: 'ConnectionStreamHistoryRequestBody' })

export type ConnectionStreamHistoryRequestBody = Schema.Schema.Type<
  typeof ConnectionStreamHistoryRequestBodySchema
>

export const ConnectionLastJobPerStreamRequestBodySchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
}).annotate({ identifier: 'ConnectionLastJobPerStreamRequestBody' })

export type ConnectionLastJobPerStreamRequestBody = Schema.Schema.Type<
  typeof ConnectionLastJobPerStreamRequestBodySchema
>

export const ConnectionStreamSchema = Schema.Struct({
  streamName: Schema.String,
  streamNamespace: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ConnectionStream' })

export type ConnectionStream = Schema.Schema.Type<typeof ConnectionStreamSchema>

export const ConnectionStreamRequestBodySchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
  streams: Schema.Array(ConnectionStreamSchema),
}).annotate({ identifier: 'ConnectionStreamRequestBody' })

export type ConnectionStreamRequestBody = Schema.Schema.Type<
  typeof ConnectionStreamRequestBodySchema
>

export const RefreshModeSchema = Schema.Literals(['Truncate', 'Merge']).annotate({
  identifier: 'RefreshMode',
})

export type RefreshMode = Schema.Schema.Type<typeof RefreshModeSchema>

export const ConnectionStreamRefreshRequestBodySchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
  refreshMode: RefreshModeSchema,
  streams: Schema.optionalKey(Schema.Array(ConnectionStreamSchema)),
}).annotate({ identifier: 'ConnectionStreamRefreshRequestBody' })

export type ConnectionStreamRefreshRequestBody = Schema.Schema.Type<
  typeof ConnectionStreamRefreshRequestBodySchema
>

export const DbMigrationRequestBodySchema = Schema.Struct({ database: Schema.String }).annotate({
  identifier: 'DbMigrationRequestBody',
})

export type DbMigrationRequestBody = Schema.Schema.Type<typeof DbMigrationRequestBodySchema>

export const WebBackendConnectionRequestBodySchema = Schema.Struct({
  withRefreshedCatalog: Schema.optionalKey(Schema.Boolean),
  connectionId: ConnectionIdSchema,
}).annotate({ identifier: 'WebBackendConnectionRequestBody' })

export type WebBackendConnectionRequestBody = Schema.Schema.Type<
  typeof WebBackendConnectionRequestBodySchema
>

export const ConnectionCreateSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional name of the connection' }),
  ),
  namespaceDefinition: Schema.optionalKey(NamespaceDefinitionTypeSchema),
  namespaceFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      jsonSchemaExamples: ['${SOURCE_NAMESPACE}'],
    }),
  ),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  operationIds: Schema.optionalKey(Schema.Array(OperationIdSchema)),
  syncCatalog: Schema.optionalKey(AirbyteCatalogSchema),
  schedule: Schema.optionalKey(ConnectionScheduleSchema),
  scheduleType: Schema.optionalKey(ConnectionScheduleTypeSchema),
  scheduleData: Schema.optionalKey(ConnectionScheduleDataSchema),
  status: ConnectionStatusSchema,
  resourceRequirements: Schema.optionalKey(ResourceRequirementsSchema),
  sourceCatalogId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  destinationCatalogId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  dataplaneGroupId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  notifySchemaChanges: Schema.optionalKey(Schema.Boolean),
  notifySchemaChangesByEmail: Schema.optionalKey(Schema.Boolean),
  nonBreakingChangesPreference: Schema.optionalKey(NonBreakingChangesPreferenceSchema),
  backfillPreference: Schema.optionalKey(SchemaChangeBackfillPreferenceSchema),
  tags: Schema.optionalKey(Schema.Array(TagSchema)),
  onDemandEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
  }),
  enableIndexing: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Enables Fusion indexing for this connection. Defaults to false. Setting this to true is validated the same way as POST /v1/connections/{connectionId}/enablement: an ineligible organization is rejected before anything is created. If eligible, the connection is created and indexing is then synced to Sonar/Agents; if that sync fails, the create still succeeds and the error is returned, but the connection is left with indexing disabled.',
  }),
}).annotate({ identifier: 'ConnectionCreate' })

export type ConnectionCreate = Schema.Schema.Type<typeof ConnectionCreateSchema>

export const OperatorTypeSchema = Schema.Literals(['normalization', 'dbt', 'webhook']).annotate({
  identifier: 'OperatorType',
})

export type OperatorType = Schema.Schema.Type<typeof OperatorTypeSchema>

export const OperatorWebhookSchema = Schema.Struct({
  webhookConfigId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The id of the webhook configs to use from the workspace.',
    }),
  ),
  webhookType: Schema.optionalKey(Schema.Literal('dbtCloud')),
  dbtCloud: Schema.optionalKey(
    Schema.Struct({
      accountId: Schema.Union([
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
        .annotate({ description: 'The account id associated with the job' }),
      jobId: Schema.Union([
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
        .annotate({ description: 'The job id associated with the job' }),
    }),
  ),
  executionUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DEPRECATED. Populate dbtCloud instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  executionBody: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DEPRECATED. Populate dbtCloud instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ identifier: 'OperatorWebhook' })

export type OperatorWebhook = Schema.Schema.Type<typeof OperatorWebhookSchema>

export const OperatorConfigurationSchema = Schema.Struct({
  operatorType: OperatorTypeSchema,
  webhook: Schema.optionalKey(OperatorWebhookSchema),
}).annotate({ identifier: 'OperatorConfiguration' })

export type OperatorConfiguration = Schema.Schema.Type<typeof OperatorConfigurationSchema>

export const OperationCreateSchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  name: Schema.String,
  operatorConfiguration: OperatorConfigurationSchema,
}).annotate({ identifier: 'OperationCreate' })

export type OperationCreate = Schema.Schema.Type<typeof OperationCreateSchema>

export const WebBackendConnectionCreateSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional name of the connection' }),
  ),
  namespaceDefinition: Schema.optionalKey(NamespaceDefinitionTypeSchema),
  namespaceFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      jsonSchemaExamples: ['${SOURCE_NAMESPACE}'],
    }),
  ),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  operationIds: Schema.optionalKey(Schema.Array(OperationIdSchema)),
  syncCatalog: Schema.optionalKey(AirbyteCatalogSchema),
  schedule: Schema.optionalKey(ConnectionScheduleSchema),
  scheduleType: Schema.optionalKey(ConnectionScheduleTypeSchema),
  scheduleData: Schema.optionalKey(ConnectionScheduleDataSchema),
  status: ConnectionStatusSchema,
  resourceRequirements: Schema.optionalKey(ResourceRequirementsSchema),
  operations: Schema.optionalKey(Schema.Array(OperationCreateSchema)),
  sourceCatalogId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  destinationCatalogId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  dataplaneGroupId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  notifySchemaChanges: Schema.optionalKey(Schema.Boolean),
  nonBreakingChangesPreference: Schema.optionalKey(NonBreakingChangesPreferenceSchema),
  backfillPreference: Schema.optionalKey(SchemaChangeBackfillPreferenceSchema),
  tags: Schema.optionalKey(Schema.Array(TagSchema)),
  onDemandEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
  }),
}).annotate({ identifier: 'WebBackendConnectionCreate' })

export type WebBackendConnectionCreate = Schema.Schema.Type<typeof WebBackendConnectionCreateSchema>

export const ConnectionStateTypeSchema = Schema.Literals([
  'global',
  'stream',
  'legacy',
  'not_set',
]).annotate({ identifier: 'ConnectionStateType' })

export type ConnectionStateType = Schema.Schema.Type<typeof ConnectionStateTypeSchema>

export const StateBlobSchema = Schema.Struct({}).annotate({ identifier: 'StateBlob' })

export type StateBlob = Schema.Schema.Type<typeof StateBlobSchema>

export const StreamStateSchema = Schema.Struct({
  streamDescriptor: StreamDescriptorSchema,
  streamState: Schema.optionalKey(StateBlobSchema),
}).annotate({ identifier: 'StreamState' })

export type StreamState = Schema.Schema.Type<typeof StreamStateSchema>

export const GlobalStateSchema = Schema.Struct({
  shared_state: Schema.optionalKey(StateBlobSchema),
  streamStates: Schema.Array(StreamStateSchema),
}).annotate({ identifier: 'GlobalState' })

export type GlobalState = Schema.Schema.Type<typeof GlobalStateSchema>

export const ConnectionStateSchema = Schema.Struct({
  stateType: ConnectionStateTypeSchema,
  connectionId: ConnectionIdSchema,
  state: Schema.optionalKey(StateBlobSchema),
  streamState: Schema.optionalKey(Schema.Array(StreamStateSchema)),
  globalState: Schema.optionalKey(GlobalStateSchema),
})
  .annotate({
    description:
      'Contains the state for a connection. The stateType field identifies what type of state it is. Only the field corresponding to that type will be set, the rest will be null. If stateType=not_set, then none of the fields will be set.',
  })
  .annotate({ identifier: 'ConnectionState' })

export type ConnectionState = Schema.Schema.Type<typeof ConnectionStateSchema>

export const ConnectionStateCreateOrUpdateSchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
  connectionState: ConnectionStateSchema,
}).annotate({ identifier: 'ConnectionStateCreateOrUpdate' })

export type ConnectionStateCreateOrUpdate = Schema.Schema.Type<
  typeof ConnectionStateCreateOrUpdateSchema
>

export const ConnectionUpdateSchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
  namespaceDefinition: Schema.optionalKey(NamespaceDefinitionTypeSchema),
  namespaceFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      jsonSchemaExamples: ['${SOURCE_NAMESPACE}'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name that will be set to this connection' }),
  ),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  operationIds: Schema.optionalKey(Schema.NullOr(Schema.Array(OperationIdSchema))),
  syncCatalog: Schema.optionalKey(AirbyteCatalogSchema),
  schedule: Schema.optionalKey(ConnectionScheduleSchema),
  scheduleType: Schema.optionalKey(ConnectionScheduleTypeSchema),
  scheduleData: Schema.optionalKey(ConnectionScheduleDataSchema),
  status: Schema.optionalKey(ConnectionStatusSchema),
  resourceRequirements: Schema.optionalKey(ResourceRequirementsSchema),
  sourceCatalogId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  destinationCatalogId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  dataplaneGroupId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  notifySchemaChanges: Schema.optionalKey(Schema.Boolean),
  notifySchemaChangesByEmail: Schema.optionalKey(Schema.Boolean),
  nonBreakingChangesPreference: Schema.optionalKey(NonBreakingChangesPreferenceSchema),
  backfillPreference: Schema.optionalKey(SchemaChangeBackfillPreferenceSchema),
  breakingChange: Schema.optionalKey(Schema.Boolean),
  tags: Schema.optionalKey(Schema.NullOr(Schema.Array(TagSchema))),
  onDemandEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
    }),
  ),
  enableIndexing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Enables or disables Fusion indexing for this connection. Omitted or null leaves the current value unchanged. A value that differs from the current one is validated and applied the same way as PUT /v1/connections/{connectionId}/enablement (organization eligibility, synced to Sonar/Agents); the rest of the update is applied first and stays applied even if this validation or sync then fails, in which case this field's error is returned instead of the update's.",
    }),
  ),
})
  .annotate({
    description:
      'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  })
  .annotate({ identifier: 'ConnectionUpdate' })

export type ConnectionUpdate = Schema.Schema.Type<typeof ConnectionUpdateSchema>

export const ConnectionUpdateWithReasonSchema = Schema.Struct({
  connectionUpdate: ConnectionUpdateSchema,
  updateReason: Schema.optionalKey(Schema.String),
  autoUpdate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ identifier: 'ConnectionUpdateWithReason' })

export type ConnectionUpdateWithReason = Schema.Schema.Type<typeof ConnectionUpdateWithReasonSchema>

export const WebBackendOperationCreateOrUpdateSchema = Schema.Struct({
  operationId: Schema.optionalKey(OperationIdSchema),
  workspaceId: WorkspaceIdSchema,
  name: Schema.String,
  operatorConfiguration: OperatorConfigurationSchema,
}).annotate({ identifier: 'WebBackendOperationCreateOrUpdate' })

export type WebBackendOperationCreateOrUpdate = Schema.Schema.Type<
  typeof WebBackendOperationCreateOrUpdateSchema
>

export const WebBackendConnectionUpdateSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name that will be set to the connection' }),
  ),
  connectionId: ConnectionIdSchema,
  namespaceDefinition: Schema.optionalKey(NamespaceDefinitionTypeSchema),
  namespaceFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      jsonSchemaExamples: ['${SOURCE_NAMESPACE}'],
    }),
  ),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  syncCatalog: Schema.optionalKey(AirbyteCatalogSchema),
  schedule: Schema.optionalKey(ConnectionScheduleSchema),
  scheduleType: Schema.optionalKey(ConnectionScheduleTypeSchema),
  scheduleData: Schema.optionalKey(ConnectionScheduleDataSchema),
  status: Schema.optionalKey(ConnectionStatusSchema),
  resourceRequirements: Schema.optionalKey(ResourceRequirementsSchema),
  skipReset: Schema.optionalKey(Schema.Boolean),
  operations: Schema.optionalKey(
    Schema.NullOr(Schema.Array(WebBackendOperationCreateOrUpdateSchema)),
  ),
  sourceCatalogId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  destinationCatalogId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  dataplaneGroupId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  notifySchemaChanges: Schema.optionalKey(Schema.Boolean),
  notifySchemaChangesByEmail: Schema.optionalKey(Schema.Boolean),
  nonBreakingChangesPreference: Schema.optionalKey(NonBreakingChangesPreferenceSchema),
  backfillPreference: Schema.optionalKey(SchemaChangeBackfillPreferenceSchema),
  tags: Schema.optionalKey(Schema.NullOr(Schema.Array(TagSchema))),
  onDemandEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
    }),
  ),
})
  .annotate({
    description:
      'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  })
  .annotate({ identifier: 'WebBackendConnectionUpdate' })

export type WebBackendConnectionUpdate = Schema.Schema.Type<typeof WebBackendConnectionUpdateSchema>

export const ConnectionStatusesRequestBodySchema = Schema.Struct({
  connectionIds: Schema.Array(ConnectionIdSchema),
}).annotate({ identifier: 'ConnectionStatusesRequestBody' })

export type ConnectionStatusesRequestBody = Schema.Schema.Type<
  typeof ConnectionStatusesRequestBodySchema
>

export const ConnectionSyncStatusSchema = Schema.Literals([
  'running',
  'queued',
  'failed',
  'paused',
  'pending',
  'incomplete',
  'synced',
])
  .annotate({
    description:
      "The first of the following that matches for a given connection:\n  * `RUNNING` - a job is currently running\n  * `QUEUED` - a job is currently queued and waiting to start\n  * `FAILED` - user action is required due to a breaking change or config error\n  * `PAUSED` - connection is not active (inactive or deprecated)\n  * `PENDING` - there is no previous sync job or the last completed job was a reset\n  * `INCOMPLETE` - the last sync job's status is `failed`, user is not expected to be able to fix the issue\n  * `SYNCED` - connection did not meet any of the above conditions, it has synced and is currently at rest\n",
  })
  .annotate({ identifier: 'ConnectionSyncStatus' })

export type ConnectionSyncStatus = Schema.Schema.Type<typeof ConnectionSyncStatusSchema>

export const JobStatusSchema = Schema.Literals([
  'pending',
  'queued',
  'running',
  'incomplete',
  'failed',
  'succeeded',
  'cancelled',
]).annotate({ identifier: 'JobStatus' })

export type JobStatus = Schema.Schema.Type<typeof JobStatusSchema>

export const ResetConfigSchema = Schema.Struct({
  streamsToReset: Schema.optionalKey(Schema.Array(StreamDescriptorSchema)),
})
  .annotate({
    description:
      'contains information about how a reset was configured. only populated if the job was a reset.',
  })
  .annotate({ identifier: 'ResetConfig' })

export type ResetConfig = Schema.Schema.Type<typeof ResetConfigSchema>

export const JobRefreshConfigSchema = Schema.Struct({
  streamsToRefresh: Schema.optionalKey(Schema.Array(StreamDescriptorSchema)),
})
  .annotate({
    description:
      'contains information about how a refresh was configured. only populated if the job was a refresh.',
  })
  .annotate({ identifier: 'JobRefreshConfig' })

export type JobRefreshConfig = Schema.Schema.Type<typeof JobRefreshConfigSchema>

export const JobAggregatedStatsSchema = Schema.Struct({
  recordsEmitted: Schema.Union([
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
  bytesEmitted: Schema.Union([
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
  recordsCommitted: Schema.Union([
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
  bytesCommitted: Schema.Union([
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
  recordsRejected: Schema.Union([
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
}).annotate({ identifier: 'JobAggregatedStats' })

export type JobAggregatedStats = Schema.Schema.Type<typeof JobAggregatedStatsSchema>

export const StreamStatsSchema = Schema.Struct({
  streamName: Schema.String,
  streamNamespace: Schema.optionalKey(Schema.String),
  recordsEmitted: Schema.Union([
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
  bytesEmitted: Schema.Union([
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
  recordsCommitted: Schema.Union([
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
  bytesCommitted: Schema.Union([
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
  recordsRejected: Schema.Union([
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
  wasBackfilled: Schema.optionalKey(Schema.Boolean),
  wasResumed: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'StreamStats' })

export type StreamStats = Schema.Schema.Type<typeof StreamStatsSchema>

export const StreamAggregatedStatsSchema = Schema.Array(StreamStatsSchema).annotate({
  identifier: 'StreamAggregatedStats',
})

export type StreamAggregatedStats = Schema.Schema.Type<typeof StreamAggregatedStatsSchema>

export const JobReadSchema = Schema.Struct({
  id: JobIdSchema,
  configType: JobConfigTypeSchema,
  configId: Schema.String,
  enabledStreams: Schema.optionalKey(Schema.Array(StreamDescriptorSchema)),
  createdAt: Schema.Union([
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
  updatedAt: Schema.Union([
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
  startedAt: Schema.optionalKey(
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
  status: JobStatusSchema,
  resetConfig: Schema.optionalKey(ResetConfigSchema),
  refreshConfig: Schema.optionalKey(JobRefreshConfigSchema),
  aggregatedStats: Schema.optionalKey(JobAggregatedStatsSchema),
  streamAggregatedStats: Schema.optionalKey(StreamAggregatedStatsSchema),
}).annotate({ identifier: 'JobRead' })

export type JobRead = Schema.Schema.Type<typeof JobReadSchema>

export const AttemptNumberSchema = Schema.Number.check(Schema.isInt32()).annotate({
  identifier: 'AttemptNumber',
})

export type AttemptNumber = Schema.Schema.Type<typeof AttemptNumberSchema>

export const ConnectionStatusReadSchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
  connectionSyncStatus: ConnectionSyncStatusSchema,
  scheduleData: Schema.optionalKey(ConnectionScheduleDataSchema),
  lastSuccessfulSync: Schema.optionalKey(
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
  activeJob: Schema.optionalKey(JobReadSchema),
  lastSyncJobId: Schema.optionalKey(JobIdSchema),
  lastSyncAttemptNumber: Schema.optionalKey(AttemptNumberSchema),
  lastSyncJobCreatedAt: Schema.optionalKey(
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
  failureReason: Schema.optionalKey(FailureReasonSchema),
}).annotate({ identifier: 'ConnectionStatusRead' })

export type ConnectionStatusRead = Schema.Schema.Type<typeof ConnectionStatusReadSchema>

export const ConnectionStatusesReadSchema = Schema.Array(ConnectionStatusReadSchema).annotate({
  identifier: 'ConnectionStatusesRead',
})

export type ConnectionStatusesRead = Schema.Schema.Type<typeof ConnectionStatusesReadSchema>

export const StreamSyncProgressReadItemSchema = Schema.Struct({
  streamName: Schema.String,
  streamNamespace: Schema.optionalKey(Schema.String),
  recordsEmitted: Schema.optionalKey(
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
  bytesEmitted: Schema.optionalKey(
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
  recordsCommitted: Schema.optionalKey(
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
  bytesCommitted: Schema.optionalKey(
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
  recordsRejected: Schema.optionalKey(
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
  configType: JobConfigTypeSchema,
}).annotate({ identifier: 'StreamSyncProgressReadItem' })

export type StreamSyncProgressReadItem = Schema.Schema.Type<typeof StreamSyncProgressReadItemSchema>

export const ConnectionSyncProgressReadSchema = Schema.Struct({
  connectionId: Schema.String.check(Schema.isUUID()),
  jobId: Schema.optionalKey(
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
  streams: Schema.Array(StreamSyncProgressReadItemSchema),
  recordsEmitted: Schema.optionalKey(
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
  recordsCommitted: Schema.optionalKey(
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
  recordsRejected: Schema.optionalKey(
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
  bytesEmitted: Schema.optionalKey(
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
  bytesCommitted: Schema.optionalKey(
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
  syncStartedAt: Schema.optionalKey(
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
  configType: Schema.optionalKey(JobConfigTypeSchema),
}).annotate({ identifier: 'ConnectionSyncProgressRead' })

export type ConnectionSyncProgressRead = Schema.Schema.Type<typeof ConnectionSyncProgressReadSchema>

export const ConnectionContextReadSchema = Schema.Struct({
  connectionId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the relevant connection.',
    }),
  ),
  sourceId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the relevant source.',
    }),
  ),
  destinationId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the relevant destination.',
    }),
  ),
  sourceDefinitionId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the relevant source definition.',
    }),
  ),
  destinationDefinitionId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the relevant destination definition.',
    }),
  ),
  workspaceId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the workspace related to this workflow',
    }),
  ),
  organizationId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the organization related to this workflow',
    }),
  ),
})
  .annotate({
    description: 'Ids of related contextual domain models for a connection given connection.',
  })
  .annotate({ identifier: 'ConnectionContextRead' })

export type ConnectionContextRead = Schema.Schema.Type<typeof ConnectionContextReadSchema>

export const ConnectionSyncResultReadSchema = Schema.Struct({
  status: JobStatusSchema,
  streamName: Schema.String,
  streamNamespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'Absent for streams without a namespace.' }),
  ),
}).annotate({ identifier: 'ConnectionSyncResultRead' })

export type ConnectionSyncResultRead = Schema.Schema.Type<typeof ConnectionSyncResultReadSchema>

export const JobSyncResultReadSchema = Schema.Struct({
  jobId: JobIdSchema,
  jobCreatedAt: Schema.Union([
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
  jobUpdatedAt: Schema.Union([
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
  streamStatuses: Schema.Array(ConnectionSyncResultReadSchema),
  configType: JobConfigTypeSchema,
  recordsEmitted: Schema.Union([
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
  recordsCommitted: Schema.Union([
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
  bytesEmitted: Schema.Union([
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
  bytesCommitted: Schema.Union([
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
  recordsRejected: Schema.Union([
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
}).annotate({ identifier: 'JobSyncResultRead' })

export type JobSyncResultRead = Schema.Schema.Type<typeof JobSyncResultReadSchema>

export const ConnectionUptimeHistoryReadSchema = Schema.Array(JobSyncResultReadSchema).annotate({
  identifier: 'ConnectionUptimeHistoryRead',
})

export type ConnectionUptimeHistoryRead = Schema.Schema.Type<
  typeof ConnectionUptimeHistoryReadSchema
>

export const ConnectionDataHistoryReadItemSchema = Schema.Struct({
  timestamp: Schema.Number.check(Schema.isInt()),
  recordsCommitted: Schema.Union([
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
  recordsEmitted: Schema.optionalKey(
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
  jobId: Schema.optionalKey(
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
}).annotate({ identifier: 'ConnectionDataHistoryReadItem' })

export type ConnectionDataHistoryReadItem = Schema.Schema.Type<
  typeof ConnectionDataHistoryReadItemSchema
>

export const ConnectionDataHistoryReadSchema = Schema.Array(
  ConnectionDataHistoryReadItemSchema,
).annotate({ identifier: 'ConnectionDataHistoryRead' })

export type ConnectionDataHistoryRead = Schema.Schema.Type<typeof ConnectionDataHistoryReadSchema>

export const ConnectionStreamHistoryReadItemSchema = Schema.Struct({
  timestamp: Schema.Number.check(Schema.isInt()),
  streamName: Schema.String,
  streamNamespace: Schema.String,
  recordsCommitted: Schema.Union([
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
}).annotate({ identifier: 'ConnectionStreamHistoryReadItem' })

export type ConnectionStreamHistoryReadItem = Schema.Schema.Type<
  typeof ConnectionStreamHistoryReadItemSchema
>

export const ConnectionStreamHistoryReadSchema = Schema.Array(
  ConnectionStreamHistoryReadItemSchema,
).annotate({ identifier: 'ConnectionStreamHistoryRead' })

export type ConnectionStreamHistoryRead = Schema.Schema.Type<
  typeof ConnectionStreamHistoryReadSchema
>

export const ConnectionEventIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  identifier: 'ConnectionEventId',
})

export type ConnectionEventId = Schema.Schema.Type<typeof ConnectionEventIdSchema>

export const ConnectionEventIdRequestBodySchema = Schema.Struct({
  connectionEventId: ConnectionEventIdSchema,
  connectionId: ConnectionIdSchema,
}).annotate({ identifier: 'ConnectionEventIdRequestBody' })

export type ConnectionEventIdRequestBody = Schema.Schema.Type<
  typeof ConnectionEventIdRequestBodySchema
>

export const ConnectionEventTypeSchema = Schema.Literals([
  'SYNC_STARTED',
  'SYNC_SUCCEEDED',
  'SYNC_INCOMPLETE',
  'SYNC_FAILED',
  'SYNC_CANCELLED',
  'REFRESH_STARTED',
  'REFRESH_SUCCEEDED',
  'REFRESH_INCOMPLETE',
  'REFRESH_FAILED',
  'REFRESH_CANCELLED',
  'CLEAR_STARTED',
  'CLEAR_SUCCEEDED',
  'CLEAR_INCOMPLETE',
  'CLEAR_FAILED',
  'CLEAR_CANCELLED',
  'CONNECTION_SETTINGS_UPDATE',
  'CONNECTION_ENABLED',
  'CONNECTION_DISABLED',
  'SCHEMA_UPDATE',
  'SCHEMA_CONFIG_UPDATE',
  'CONNECTOR_UPDATE',
  'UNKNOWN',
]).annotate({ identifier: 'ConnectionEventType' })

export type ConnectionEventType = Schema.Schema.Type<typeof ConnectionEventTypeSchema>

export const UserReadInConnectionEventSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  name: Schema.optionalKey(Schema.String),
  isDeleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ identifier: 'UserReadInConnectionEvent' })

export type UserReadInConnectionEvent = Schema.Schema.Type<typeof UserReadInConnectionEventSchema>

export const ConnectionEventSchema = Schema.StructWithRest(
  Schema.Struct({
    id: ConnectionEventIdSchema,
    connectionId: ConnectionIdSchema,
    eventType: ConnectionEventTypeSchema,
    summary: Schema.Struct({}).annotate({ description: 'JSON object without event details' }),
    createdAt: Schema.optionalKey(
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
    user: Schema.optionalKey(UserReadInConnectionEventSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['created_at'].every((key) => key in input)))
  .annotate({ identifier: 'ConnectionEvent' })

export type ConnectionEvent = Schema.Schema.Type<typeof ConnectionEventSchema>

export const ConnectionEventMinimalSchema = Schema.Struct({
  eventId: ConnectionEventIdSchema,
  connectionName: Schema.String,
  connectionId: ConnectionIdSchema,
  createdAt: ISO8601DateTimeSchema,
  eventType: ConnectionEventTypeSchema,
}).annotate({ identifier: 'ConnectionEventMinimal' })

export type ConnectionEventMinimal = Schema.Schema.Type<typeof ConnectionEventMinimalSchema>

export const ConnectionEventWithDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    id: ConnectionEventIdSchema,
    connectionId: ConnectionIdSchema,
    eventType: ConnectionEventTypeSchema,
    summary: Schema.Struct({}).annotate({ description: 'JSON object without event details' }),
    details: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'JSON object with event details. Not populated yet.',
      }),
    ),
    createdAt: Schema.optionalKey(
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
    user: Schema.optionalKey(UserReadInConnectionEventSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['created_at'].every((key) => key in input)))
  .annotate({ identifier: 'ConnectionEventWithDetails' })

export type ConnectionEventWithDetails = Schema.Schema.Type<typeof ConnectionEventWithDetailsSchema>

export const ConnectionEventListSchema = Schema.Struct({
  events: Schema.Array(ConnectionEventSchema),
}).annotate({ identifier: 'ConnectionEventList' })

export type ConnectionEventList = Schema.Schema.Type<typeof ConnectionEventListSchema>

export const ConnectionEventListMinimalSchema = Schema.Struct({
  events: Schema.Array(ConnectionEventMinimalSchema),
}).annotate({ identifier: 'ConnectionEventListMinimal' })

export type ConnectionEventListMinimal = Schema.Schema.Type<typeof ConnectionEventListMinimalSchema>

export const ConnectionEventsRequestBodySchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
  eventTypes: Schema.optionalKey(
    Schema.Array(ConnectionEventTypeSchema).annotate({
      description: 'filter events by event types (optional)',
    }),
  ),
  pagination: Schema.optionalKey(PaginationSchema),
  createdAtStart: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The start datetime of a time range to filter by' }),
  ),
  createdAtEnd: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The end datetime of a time range to filter by' }),
  ),
}).annotate({ identifier: 'ConnectionEventsRequestBody' })

export type ConnectionEventsRequestBody = Schema.Schema.Type<
  typeof ConnectionEventsRequestBodySchema
>

export const ConnectionEventsListMinimalRequestBodySchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  eventTypes: Schema.Array(ConnectionEventTypeSchema).annotate({
    description: 'filter events by event types',
  }),
  createdAtStart: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The start datetime of a time range to filter by' }),
  createdAtEnd: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The end datetime of a time range to filter by' }),
}).annotate({ identifier: 'ConnectionEventsListMinimalRequestBody' })

export type ConnectionEventsListMinimalRequestBody = Schema.Schema.Type<
  typeof ConnectionEventsListMinimalRequestBodySchema
>

export const ConnectionEventsBackfillRequestBodySchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
  createdAtStart: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The start datetime of a time range to backfill events' }),
  createdAtEnd: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The end datetime of a time range to backfill events' }),
}).annotate({ identifier: 'ConnectionEventsBackfillRequestBody' })

export type ConnectionEventsBackfillRequestBody = Schema.Schema.Type<
  typeof ConnectionEventsBackfillRequestBodySchema
>

export const ConnectionLastJobPerStreamReadItemSchema = Schema.Struct({
  streamName: Schema.String,
  streamNamespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'Absent for streams without a namespace.' }),
  ),
  jobId: JobIdSchema,
  configType: JobConfigTypeSchema,
  jobStatus: JobStatusSchema,
  recordsCommitted: Schema.optionalKey(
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
      .annotate({ description: 'Absent when the job has no stats for the stream.' }),
  ),
  bytesCommitted: Schema.optionalKey(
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
      .annotate({ description: 'Absent when the job has no stats for the stream.' }),
  ),
  startedAt: Schema.optionalKey(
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
      .annotate({ description: 'Absent when the job has no recorded start time.' }),
  ),
  endedAt: Schema.Union([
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
}).annotate({ identifier: 'ConnectionLastJobPerStreamReadItem' })

export type ConnectionLastJobPerStreamReadItem = Schema.Schema.Type<
  typeof ConnectionLastJobPerStreamReadItemSchema
>

export const ConnectionLastJobPerStreamReadSchema = Schema.Array(
  ConnectionLastJobPerStreamReadItemSchema,
).annotate({ identifier: 'ConnectionLastJobPerStreamRead' })

export type ConnectionLastJobPerStreamRead = Schema.Schema.Type<
  typeof ConnectionLastJobPerStreamReadSchema
>

export const SchemaChangeSchema = Schema.Literals([
  'no_change',
  'non_breaking',
  'breaking',
]).annotate({ identifier: 'SchemaChange' })

export type SchemaChange = Schema.Schema.Type<typeof SchemaChangeSchema>

export const ConnectionSearchSchema = Schema.Struct({
  connectionId: Schema.optionalKey(ConnectionIdSchema),
  name: Schema.optionalKey(Schema.String),
  namespaceDefinition: Schema.optionalKey(NamespaceDefinitionTypeSchema),
  namespaceFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      jsonSchemaExamples: ['${SOURCE_NAMESPACE}'],
    }),
  ),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  sourceId: Schema.optionalKey(SourceIdSchema),
  destinationId: Schema.optionalKey(DestinationIdSchema),
  schedule: Schema.optionalKey(ConnectionScheduleSchema),
  scheduleType: Schema.optionalKey(ConnectionScheduleTypeSchema),
  scheduleData: Schema.optionalKey(ConnectionScheduleDataSchema),
  status: Schema.optionalKey(ConnectionStatusSchema),
  source: Schema.optionalKey(SourceSearchSchema),
  destination: Schema.optionalKey(DestinationSearchSchema),
}).annotate({ identifier: 'ConnectionSearch' })

export type ConnectionSearch = Schema.Schema.Type<typeof ConnectionSearchSchema>

export const ConnectionReadListSchema = Schema.Struct({
  connections: Schema.Array(ConnectionReadSchema),
}).annotate({ identifier: 'ConnectionReadList' })

export type ConnectionReadList = Schema.Schema.Type<typeof ConnectionReadListSchema>

export const ConnectionAutoPropagateSchemaChangeSchema = Schema.Struct({
  catalog: AirbyteCatalogSchema,
  catalogId: Schema.String.check(Schema.isUUID()),
  connectionId: Schema.String.check(Schema.isUUID()),
  workspaceId: Schema.String.check(Schema.isUUID()),
})
  .annotate({
    description:
      'Input of the schema propagation, with the catalog to be propagated and the connection to propagate to',
  })
  .annotate({ identifier: 'ConnectionAutoPropagateSchemaChange' })

export type ConnectionAutoPropagateSchemaChange = Schema.Schema.Type<
  typeof ConnectionAutoPropagateSchemaChangeSchema
>

export const ConnectionAutoPropagateResultSchema = Schema.Struct({
  propagatedDiff: Schema.optionalKey(CatalogDiffSchema),
})
  .annotate({
    description:
      'The result of schema propagation for a given connection, with the diff that was applied via auto-propagation.',
  })
  .annotate({ identifier: 'ConnectionAutoPropagateResult' })

export type ConnectionAutoPropagateResult = Schema.Schema.Type<
  typeof ConnectionAutoPropagateResultSchema
>

export const OperationIdRequestBodySchema = Schema.Struct({
  operationId: OperationIdSchema,
}).annotate({ identifier: 'OperationIdRequestBody' })

export type OperationIdRequestBody = Schema.Schema.Type<typeof OperationIdRequestBodySchema>

export const OperationUpdateSchema = Schema.Struct({
  operationId: OperationIdSchema,
  name: Schema.String,
  operatorConfiguration: OperatorConfigurationSchema,
}).annotate({ identifier: 'OperationUpdate' })

export type OperationUpdate = Schema.Schema.Type<typeof OperationUpdateSchema>

export const OperationReadSchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  operationId: OperationIdSchema,
  name: Schema.String,
  operatorConfiguration: OperatorConfigurationSchema,
}).annotate({ identifier: 'OperationRead' })

export type OperationRead = Schema.Schema.Type<typeof OperationReadSchema>

export const OperationReadListSchema = Schema.Struct({
  operations: Schema.Array(OperationReadSchema),
}).annotate({ identifier: 'OperationReadList' })

export type OperationReadList = Schema.Schema.Type<typeof OperationReadListSchema>

export const CheckOperationReadSchema = Schema.Struct({
  status: Schema.Literals(['succeeded', 'failed']),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'CheckOperationRead' })

export type CheckOperationRead = Schema.Schema.Type<typeof CheckOperationReadSchema>

export const BillingBackfillUsageRequestSchema = Schema.Struct({
  jobIds: Schema.Array(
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
  backfillId: Schema.String,
}).annotate({ identifier: 'BillingBackfillUsageRequest' })

export type BillingBackfillUsageRequest = Schema.Schema.Type<
  typeof BillingBackfillUsageRequestSchema
>

export const CustomerPortalRequestBodySchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  returnUrl: Schema.String,
  flow: Schema.Literals(['portal', 'payment_method', 'setup']).pipe(
    Schema.withDecodingDefault(Effect.succeed('portal')),
  ),
  plan: Schema.Literals([
    'standard',
    'plus',
    'plus_40',
    'plus_100',
    'plus_250',
    'plus_500',
    'plus_1000',
    'plus_2000',
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('standard')))
    .annotate({
      description:
        'Requested self-serve plan when initiating setup checkout or switching plans. Plus tiers differ only in\nincluded credits and price. `plus` is a legacy alias for `plus_100`. Defaults to standard for backwards\ncompatibility.\n',
    }),
}).annotate({ identifier: 'CustomerPortalRequestBody' })

export type CustomerPortalRequestBody = Schema.Schema.Type<typeof CustomerPortalRequestBodySchema>

export const CustomerPortalReadSchema = Schema.Struct({ url: Schema.String }).annotate({
  identifier: 'CustomerPortalRead',
})

export type CustomerPortalRead = Schema.Schema.Type<typeof CustomerPortalReadSchema>

export const BillingEventSchema = Schema.Unknown.annotate({
  description: 'Generic event for billing, mapped to a JsonNode',
}).annotate({ identifier: 'BillingEvent' })

export type BillingEvent = Schema.Schema.Type<typeof BillingEventSchema>

export const InvoiceReadSchema = Schema.Struct({
  id: Schema.String,
  number: Schema.optionalKey(Schema.String),
  total: Schema.Union([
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
  currency: Schema.String,
  invoiceDate: Schema.Union([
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
  status: Schema.Literals(['draft', 'open', 'paid', 'void', 'uncollectible']),
  pdfUrl: Schema.String,
  invoiceUrl: Schema.String,
}).annotate({ identifier: 'InvoiceRead' })

export type InvoiceRead = Schema.Schema.Type<typeof InvoiceReadSchema>

export const ListInvoicesReadSchema = Schema.Struct({
  invoices: Schema.Array(InvoiceReadSchema),
  hasMore: Schema.Boolean,
}).annotate({ identifier: 'ListInvoicesRead' })

export type ListInvoicesRead = Schema.Schema.Type<typeof ListInvoicesReadSchema>

export const AddressReadSchema = Schema.Struct({
  country: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  city: Schema.optionalKey(Schema.String),
  postalCode: Schema.optionalKey(Schema.String),
  line1: Schema.optionalKey(Schema.String),
  line2: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AddressRead' })

export type AddressRead = Schema.Schema.Type<typeof AddressReadSchema>

export const PaymentMethodReadSchema = Schema.Struct({
  type: Schema.String,
  cardBrand: Schema.optionalKey(Schema.String),
  cardLastDigits: Schema.optionalKey(Schema.String),
  cardExpireMonth: Schema.optionalKey(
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
  cardExpireYear: Schema.optionalKey(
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
}).annotate({ identifier: 'PaymentMethodRead' })

export type PaymentMethodRead = Schema.Schema.Type<typeof PaymentMethodReadSchema>

export const PaymentInformationReadSchema = Schema.Struct({
  customer: Schema.optionalKey(
    Schema.Struct({
      email: Schema.optionalKey(Schema.String),
      customerAddress: Schema.optionalKey(AddressReadSchema),
      shippingAddress: Schema.optionalKey(AddressReadSchema),
      defaultPaymentMethod: Schema.optionalKey(PaymentMethodReadSchema),
    }),
  ),
}).annotate({ identifier: 'PaymentInformationRead' })

export type PaymentInformationRead = Schema.Schema.Type<typeof PaymentInformationReadSchema>

export const LocalDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ identifier: 'LocalDate' })

export type LocalDate = Schema.Schema.Type<typeof LocalDateSchema>

export const CreditBlockReadSchema = Schema.Struct({
  amount: Schema.Number,
  expiryDate: Schema.optionalKey(ISO8601DateTimeSchema),
}).annotate({ identifier: 'CreditBlockRead' })

export type CreditBlockRead = Schema.Schema.Type<typeof CreditBlockReadSchema>

export const EntitlementPlanResponseSchema = Schema.Struct({
  planEnum: Schema.String,
  planId: Schema.String,
  planName: Schema.String,
}).annotate({ identifier: 'EntitlementPlanResponse' })

export type EntitlementPlanResponse = Schema.Schema.Type<typeof EntitlementPlanResponseSchema>

export const OrganizationSubscriptionInfoReadSchema = Schema.Struct({
  name: Schema.String,
  selfServeSubscription: Schema.Boolean,
  cancellationDate: Schema.optionalKey(ISO8601DateTimeSchema),
  balanceHidden: Schema.Boolean.annotate({
    description: 'Whether the organization balance is hidden and should not be shown to the user.',
  }),
  upcomingInvoice: Schema.optionalKey(
    Schema.Struct({
      currency: Schema.String,
      amount: Schema.String.annotate({
        description:
          'The amount of the next upcoming invoice formatted as a decimal number wrapped inside a string.',
      }),
      invoiceDate: LocalDateSchema.annotate({
        description: 'The calendar date of the next scheduled invoice.',
      }),
    }).annotate({
      description:
        'Describe the current state of the upcoming invoice. If `hidden` is `true`, this will be `null`, since no balance should be shown.',
    }),
  ),
  credits: Schema.optionalKey(
    Schema.Struct({ balance: Schema.Number, blocks: Schema.Array(CreditBlockReadSchema) }),
  ),
  entitlementPlan: Schema.optionalKey(EntitlementPlanResponseSchema),
  selfServePlan: Schema.optionalKey(
    Schema.Literals([
      'standard',
      'plus_40',
      'plus_100',
      'plus_250',
      'plus_500',
      'plus_1000',
      'plus_2000',
    ]).annotate({
      description:
        "The self-serve plan the organization's active self-serve subscription is on. Absent when the organization has no subscription on a configured self-serve plan.",
    }),
  ),
  pendingPlanChange: Schema.optionalKey(
    Schema.Struct({
      effectiveDate: ISO8601DateTimeSchema,
      planName: Schema.String,
      selfServePlan: Schema.optionalKey(
        Schema.Literals([
          'standard',
          'plus_40',
          'plus_100',
          'plus_250',
          'plus_500',
          'plus_1000',
          'plus_2000',
        ]).annotate({
          description:
            'The self-serve plan the subscription will move to. Absent when the target plan is not a configured self-serve plan.',
        }),
      ),
    }).annotate({
      description:
        "A plan change scheduled on the organization's active self-serve subscription. Absent when no plan change is scheduled.",
    }),
  ),
}).annotate({ identifier: 'OrganizationSubscriptionInfoRead' })

export type OrganizationSubscriptionInfoRead = Schema.Schema.Type<
  typeof OrganizationSubscriptionInfoReadSchema
>

export const OrganizationTrialStatusReadSchema = Schema.Struct({
  trialStatus: Schema.Literals(['pre_trial', 'in_trial', 'post_trial']).annotate({
    description: 'Indicates the status of the trial for an organization',
  }),
  trialEndsAt: Schema.optionalKey(ISO8601DateTimeSchema),
}).annotate({ identifier: 'OrganizationTrialStatusRead' })

export type OrganizationTrialStatusRead = Schema.Schema.Type<
  typeof OrganizationTrialStatusReadSchema
>

export const CancelSubscriptionReadSchema = Schema.Struct({
  subscriptionEndsAt: ISO8601DateTimeSchema,
}).annotate({ identifier: 'CancelSubscriptionRead' })

export type CancelSubscriptionRead = Schema.Schema.Type<typeof CancelSubscriptionReadSchema>

export const OrganizationPaymentConfigReadSchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  paymentStatus: Schema.Literals([
    'uninitialized',
    'okay',
    'grace_period',
    'disabled',
    'locked',
    'manual',
  ]),
  subscriptionStatus: Schema.Literals(['pre_subscription', 'subscribed', 'unsubscribed']),
  paymentProviderId: Schema.optionalKey(Schema.String),
  gracePeriodEndAt: Schema.optionalKey(ISO8601DateTimeSchema),
  usageCategoryOverwrite: Schema.optionalKey(Schema.Literals(['free', 'internal'])),
}).annotate({ identifier: 'OrganizationPaymentConfigRead' })

export type OrganizationPaymentConfigRead = Schema.Schema.Type<
  typeof OrganizationPaymentConfigReadSchema
>

export const OrganizationPaymentConfigUpdateRequestBodySchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  paymentStatus: Schema.Literals([
    'uninitialized',
    'okay',
    'grace_period',
    'disabled',
    'locked',
    'manual',
  ]),
  paymentProviderId: Schema.optionalKey(Schema.String),
  usageCategoryOverwrite: Schema.optionalKey(Schema.Literals(['free', 'internal'])),
  gracePeriodEndAt: Schema.optionalKey(ISO8601DateTimeSchema),
  newGracePeriodReason: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'OrganizationPaymentConfigUpdateRequestBody' })

export type OrganizationPaymentConfigUpdateRequestBody = Schema.Schema.Type<
  typeof OrganizationPaymentConfigUpdateRequestBodySchema
>

export const BillingNotificationSettingsReadSchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  configured: Schema.Boolean.annotate({
    description:
      'True when the organization has saved settings. False means the thresholds are the defaults and every alert is off.',
  }),
  recipientEmail: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({
      description:
        'Address that receives billing alerts. Null means the payment provider email is used.',
    }),
  ),
  syncCreditThreshold: Schema.Number.annotate({
    description: 'Estimated credits consumed by a single sync. 0 disables the alert.',
  }),
  invoiceAmountThreshold: Schema.Number.annotate({
    description: 'Billing period amount in USD. 0 disables the alert.',
  }),
}).annotate({ identifier: 'BillingNotificationSettingsRead' })

export type BillingNotificationSettingsRead = Schema.Schema.Type<
  typeof BillingNotificationSettingsReadSchema
>

export const BillingNotificationSettingsUpdateRequestBodySchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  recipientEmail: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description:
        'Address that receives billing alerts. Null or empty means the payment provider email is used. The update replaces every field, so omit it or send null to clear a stored address.',
    }),
  ),
  syncCreditThreshold: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Estimated credits consumed by a single sync. 0 disables the alert.',
  }),
  invoiceAmountThreshold: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Billing period amount in USD. 0 disables the alert.',
  }),
}).annotate({ identifier: 'BillingNotificationSettingsUpdateRequestBody' })

export type BillingNotificationSettingsUpdateRequestBody = Schema.Schema.Type<
  typeof BillingNotificationSettingsUpdateRequestBodySchema
>

export const AuditLogListRequestBodySchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  startTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Inclusive start of the time range. Defaults to 30 days before endTime.',
      jsonSchemaExamples: ['2026-08-01T00:00:00Z'],
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Inclusive end of the time range. Defaults to now. The range between startTime and endTime must not exceed 90 days.',
      jsonSchemaExamples: ['2026-08-14T00:00:00Z'],
    }),
  ),
  workspaceId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Convenience filter on the workspace the audited action belongs to. Not an authorization boundary.',
    }),
  ),
  actorId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Case-insensitive substring match over the actor id and the actor email of an entry.',
    }),
  ),
  operation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Case-insensitive substring match over the operation of an entry.',
    }),
  ),
  success: Schema.optionalKey(Schema.Boolean),
  searchText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Case-insensitive substring match over the operation, actor, and error message of an entry.',
    }),
  ),
  pageSize: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(200),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Opaque resume token from a previous response's nextPageToken. Must be combined with otherwise-identical query parameters.",
    }),
  ),
}).annotate({ identifier: 'AuditLogListRequestBody' })

export type AuditLogListRequestBody = Schema.Schema.Type<typeof AuditLogListRequestBodySchema>

export const AuditLogActorSchema = Schema.Struct({
  actorId: Schema.String,
  email: Schema.optionalKey(Schema.String),
  ipAddress: Schema.optionalKey(Schema.String),
  userAgent: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AuditLogActor' })

export type AuditLogActor = Schema.Schema.Type<typeof AuditLogActorSchema>

export const AuditLogDetailsSchema = Schema.Struct({})
  .annotate({
    description:
      "Free-form JSON summary of an audit log entry's request or response, as produced by the audited operation's provider with sensitive fields redacted.",
  })
  .annotate({ identifier: 'AuditLogDetails' })

export type AuditLogDetails = Schema.Schema.Type<typeof AuditLogDetailsSchema>

export const AuditLogReadSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  timestamp: Schema.Union([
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
    .annotate({ description: 'Epoch milliseconds at which the audited action occurred.' }),
  actor: Schema.optionalKey(AuditLogActorSchema),
  operation: Schema.String,
  request: Schema.optionalKey(AuditLogDetailsSchema),
  response: Schema.optionalKey(AuditLogDetailsSchema),
  success: Schema.Boolean,
  errorMessage: Schema.optionalKey(Schema.String),
  organizationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  workspaceId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ identifier: 'AuditLogRead' })

export type AuditLogRead = Schema.Schema.Type<typeof AuditLogReadSchema>

export const AuditLogReadListSchema = Schema.Struct({
  auditLogs: Schema.Array(AuditLogReadSchema),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Present when more entries are available; pass as pageToken in a follow-up request.',
    }),
  ),
}).annotate({ identifier: 'AuditLogReadList' })

export type AuditLogReadList = Schema.Schema.Type<typeof AuditLogReadListSchema>

export const OrganizationIdRequestBodySchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'OrganizationIdRequestBody' })

export type OrganizationIdRequestBody = Schema.Schema.Type<typeof OrganizationIdRequestBodySchema>

export const OrganizationSemanticSearchEnablementUpdateRequestBodySchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  semanticSearchEnabled: Schema.Boolean,
}).annotate({ identifier: 'OrganizationSemanticSearchEnablementUpdateRequestBody' })

export type OrganizationSemanticSearchEnablementUpdateRequestBody = Schema.Schema.Type<
  typeof OrganizationSemanticSearchEnablementUpdateRequestBodySchema
>

export const OrganizationSemanticSearchEnablementReadSchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  semanticSearchEnabled: Schema.Boolean,
}).annotate({ identifier: 'OrganizationSemanticSearchEnablementRead' })

export type OrganizationSemanticSearchEnablementRead = Schema.Schema.Type<
  typeof OrganizationSemanticSearchEnablementReadSchema
>

export const OrganizationOnboardingStatusSchema = Schema.Literals([
  'survey',
  'choose_method',
  'create_source',
  'create_destination',
  'create_connection',
  'run_first_sync',
  'completed',
  'skipped',
])
  .annotate({
    description:
      'The step of the Cloud onboarding flow that the organization is on, or how the organization left the flow.',
  })
  .annotate({ identifier: 'OrganizationOnboardingStatus' })

export type OrganizationOnboardingStatus = Schema.Schema.Type<
  typeof OrganizationOnboardingStatusSchema
>

export const OrganizationOnboardingStatusReadSchema = Schema.Struct({
  status: OrganizationOnboardingStatusSchema,
}).annotate({ identifier: 'OrganizationOnboardingStatusRead' })

export type OrganizationOnboardingStatusRead = Schema.Schema.Type<
  typeof OrganizationOnboardingStatusReadSchema
>

export const OrganizationOnboardingStatusUpdateRequestBodySchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  status: OrganizationOnboardingStatusSchema,
}).annotate({ identifier: 'OrganizationOnboardingStatusUpdateRequestBody' })

export type OrganizationOnboardingStatusUpdateRequestBody = Schema.Schema.Type<
  typeof OrganizationOnboardingStatusUpdateRequestBodySchema
>

export const OrganizationOnboardingMobileHandoffEmailRequestBodySchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  workspaceId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The workspace that the email link opens.',
  }),
}).annotate({ identifier: 'OrganizationOnboardingMobileHandoffEmailRequestBody' })

export type OrganizationOnboardingMobileHandoffEmailRequestBody = Schema.Schema.Type<
  typeof OrganizationOnboardingMobileHandoffEmailRequestBodySchema
>

export const OrganizationUpdateRequestBodySchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  organizationName: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'OrganizationUpdateRequestBody' })

export type OrganizationUpdateRequestBody = Schema.Schema.Type<
  typeof OrganizationUpdateRequestBodySchema
>

export const OrganizationAgenticStatusUpdateRequestBodySchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  isAgentic: Schema.Boolean,
}).annotate({ identifier: 'OrganizationAgenticStatusUpdateRequestBody' })

export type OrganizationAgenticStatusUpdateRequestBody = Schema.Schema.Type<
  typeof OrganizationAgenticStatusUpdateRequestBodySchema
>

export const OrganizationCreateRequestBodySchema = Schema.Struct({
  userId: Schema.String.check(Schema.isUUID()),
  organizationName: Schema.String,
  email: Schema.String,
  isAgentic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ identifier: 'OrganizationCreateRequestBody' })

export type OrganizationCreateRequestBody = Schema.Schema.Type<
  typeof OrganizationCreateRequestBodySchema
>

export const OrganizationLimitsSchema = Schema.Struct({
  users: Schema.optionalKey(LimitSchema),
  workspaces: Schema.optionalKey(LimitSchema),
}).annotate({ identifier: 'OrganizationLimits' })

export type OrganizationLimits = Schema.Schema.Type<typeof OrganizationLimitsSchema>

export const OrganizationReadSchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  organizationName: Schema.String,
  email: Schema.String,
  ssoRealm: Schema.optionalKey(Schema.String),
  isAgentic: Schema.optionalKey(Schema.Boolean),
  organizationLimits: Schema.optionalKey(OrganizationLimitsSchema),
}).annotate({ identifier: 'OrganizationRead' })

export type OrganizationRead = Schema.Schema.Type<typeof OrganizationReadSchema>

export const OrganizationInfoReadSchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  organizationName: Schema.String,
  sso: Schema.Boolean,
  scim: Schema.Boolean.annotate({
    description: 'True when SCIM provisioning is currently enabled for the organization.',
  }),
  billing: Schema.optionalKey(
    Schema.Struct({
      subscriptionStatus: Schema.optionalKey(
        Schema.Literals(['pre_subscription', 'unsubscribed', 'subscribed']),
      ),
      paymentStatus: Schema.Literals([
        'uninitialized',
        'okay',
        'grace_period',
        'disabled',
        'locked',
        'manual',
      ]),
      accountType: Schema.optionalKey(Schema.Literals(['free', 'internal'])),
      gracePeriodEndsAt: Schema.optionalKey(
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  organizationPlanId: Schema.optionalKey(Schema.String),
  onboardingStatus: Schema.optionalKey(OrganizationOnboardingStatusSchema),
})
  .annotate({
    description:
      'Limited info about an organization that is safe to expose to organization members. /v1/organizations/get_organization_info sets onboardingStatus, and /v1/workspaces/get_organization_info does not. onboardingStatus is absent when the organization is not enrolled in the onboarding flow.',
  })
  .annotate({ identifier: 'OrganizationInfoRead' })

export type OrganizationInfoRead = Schema.Schema.Type<typeof OrganizationInfoReadSchema>

export const OrganizationReadListSchema = Schema.Struct({
  organizations: Schema.Array(OrganizationReadSchema),
}).annotate({ identifier: 'OrganizationReadList' })

export type OrganizationReadList = Schema.Schema.Type<typeof OrganizationReadListSchema>

export const ListOrganizationsByUserRequestBodySchema = Schema.Struct({
  userId: Schema.String.check(Schema.isUUID()),
  pagination: Schema.optionalKey(PaginationSchema),
  nameContains: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ListOrganizationsByUserRequestBody' })

export type ListOrganizationsByUserRequestBody = Schema.Schema.Type<
  typeof ListOrganizationsByUserRequestBodySchema
>

export const UserIdSchema = Schema.String.check(Schema.isUUID())
  .annotate({ description: 'Internal Airbyte user ID' })
  .annotate({ identifier: 'UserId' })

export type UserId = Schema.Schema.Type<typeof UserIdSchema>

export const PermissionTypeSchema = Schema.Literals([
  'instance_admin',
  'organization_admin',
  'organization_editor',
  'organization_runner',
  'organization_reader',
  'organization_member',
  'workspace_owner',
  'workspace_admin',
  'workspace_runner',
  'workspace_editor',
  'workspace_source_editor',
  'workspace_destination_editor',
  'workspace_reader',
])
  .annotate({ description: 'Describes what actions/endpoints the permission entitles to' })
  .annotate({ identifier: 'PermissionType' })

export type PermissionType = Schema.Schema.Type<typeof PermissionTypeSchema>

export const OrganizationUserReadSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Caption name for the user' })),
  userId: UserIdSchema,
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  permissionId: Schema.String.check(Schema.isUUID()),
  permissionType: PermissionTypeSchema,
  organizationId: OrganizationIdSchema,
}).annotate({ identifier: 'OrganizationUserRead' })

export type OrganizationUserRead = Schema.Schema.Type<typeof OrganizationUserReadSchema>

export const OrganizationUserReadListSchema = Schema.Struct({
  users: Schema.Array(OrganizationUserReadSchema),
}).annotate({ identifier: 'OrganizationUserReadList' })

export type OrganizationUserReadList = Schema.Schema.Type<typeof OrganizationUserReadListSchema>

export const OrganizationUsageRequestBodySchema = Schema.Struct({
  organizationId: OrganizationIdSchema,
  timeWindow: ConsumptionTimeWindowSchema,
}).annotate({ identifier: 'OrganizationUsageRequestBody' })

export type OrganizationUsageRequestBody = Schema.Schema.Type<
  typeof OrganizationUsageRequestBodySchema
>

export const IndividualWorkspaceUsageReadSchema = Schema.Struct({
  workspace: Schema.Struct({
    id: WorkspaceIdSchema,
    name: Schema.String,
    tombstoned: Schema.Boolean,
  }),
  usage: UsageBucketSchema,
}).annotate({ identifier: 'IndividualWorkspaceUsageRead' })

export type IndividualWorkspaceUsageRead = Schema.Schema.Type<
  typeof IndividualWorkspaceUsageReadSchema
>

export const OrganizationUsageReadSchema = Schema.Struct({
  data: Schema.Array(IndividualWorkspaceUsageReadSchema),
}).annotate({ identifier: 'OrganizationUsageRead' })

export type OrganizationUsageRead = Schema.Schema.Type<typeof OrganizationUsageReadSchema>

export const OrganizationDataWorkerUsageRequestBodySchema = Schema.Struct({
  organizationId: OrganizationIdSchema,
  startDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  endDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
}).annotate({ identifier: 'OrganizationDataWorkerUsageRequestBody' })

export type OrganizationDataWorkerUsageRequestBody = Schema.Schema.Type<
  typeof OrganizationDataWorkerUsageRequestBodySchema
>

export const DataWorkerUsageSchema = Schema.Struct({
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  used: Schema.Number,
}).annotate({ identifier: 'DataWorkerUsage' })

export type DataWorkerUsage = Schema.Schema.Type<typeof DataWorkerUsageSchema>

export const WorkspaceDataWorkerUsageSchema = Schema.Struct({
  id: WorkspaceIdSchema,
  name: Schema.String,
  dataWorkers: Schema.Array(DataWorkerUsageSchema),
}).annotate({ identifier: 'WorkspaceDataWorkerUsage' })

export type WorkspaceDataWorkerUsage = Schema.Schema.Type<typeof WorkspaceDataWorkerUsageSchema>

export const RegionDataWorkerUsageSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
  workspaces: Schema.Array(WorkspaceDataWorkerUsageSchema),
}).annotate({ identifier: 'RegionDataWorkerUsage' })

export type RegionDataWorkerUsage = Schema.Schema.Type<typeof RegionDataWorkerUsageSchema>

export const OrganizationDataWorkerUsageReadSchema = Schema.Struct({
  organizationId: OrganizationIdSchema,
  committedDataWorkers: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The number of contracted/committed data workers for the organization, summed across regions. Null if not set or unlimited.',
    }),
  ),
  regions: Schema.Array(RegionDataWorkerUsageSchema),
}).annotate({ identifier: 'OrganizationDataWorkerUsageRead' })

export type OrganizationDataWorkerUsageRead = Schema.Schema.Type<
  typeof OrganizationDataWorkerUsageReadSchema
>

export const ListOrganizationSummariesRequestBodySchema = Schema.Struct({
  userId: UserIdSchema,
  nameContains: Schema.String,
  pagination: PaginationSchema,
}).annotate({ identifier: 'ListOrganizationSummariesRequestBody' })

export type ListOrganizationSummariesRequestBody = Schema.Schema.Type<
  typeof ListOrganizationSummariesRequestBodySchema
>

export const OrganizationSummarySchema = Schema.Struct({
  organization: OrganizationReadSchema,
  workspaces: Schema.Array(WorkspaceReadSchema),
  memberCount: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'OrganizationSummary' })

export type OrganizationSummary = Schema.Schema.Type<typeof OrganizationSummarySchema>

export const ListOrganizationSummariesResponseSchema = Schema.Struct({
  organizationSummaries: Schema.optionalKey(Schema.Array(OrganizationSummarySchema)),
}).annotate({ identifier: 'ListOrganizationSummariesResponse' })

export type ListOrganizationSummariesResponse = Schema.Schema.Type<
  typeof ListOrganizationSummariesResponseSchema
>

export const DomainVerificationIdRequestBodySchema = Schema.Struct({
  domainVerificationId: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'DomainVerificationIdRequestBody' })

export type DomainVerificationIdRequestBody = Schema.Schema.Type<
  typeof DomainVerificationIdRequestBodySchema
>

export const PermissionIdRequestBodySchema = Schema.Struct({
  permissionId: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'PermissionIdRequestBody' })

export type PermissionIdRequestBody = Schema.Schema.Type<typeof PermissionIdRequestBodySchema>

export const PermissionCreateSchema = Schema.Struct({
  permissionId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'This is a temporary and optional field just for dual write purpose during the data migration.',
    }),
  ),
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  workspaceId: Schema.optionalKey(WorkspaceIdSchema),
  organizationId: Schema.optionalKey(OrganizationIdSchema),
}).annotate({ identifier: 'PermissionCreate' })

export type PermissionCreate = Schema.Schema.Type<typeof PermissionCreateSchema>

export const PermissionDeleteUserFromWorkspaceRequestBodySchema = Schema.Struct({
  userId: UserIdSchema,
  workspaceId: WorkspaceIdSchema,
}).annotate({ identifier: 'PermissionDeleteUserFromWorkspaceRequestBody' })

export type PermissionDeleteUserFromWorkspaceRequestBody = Schema.Schema.Type<
  typeof PermissionDeleteUserFromWorkspaceRequestBodySchema
>

export const PermissionReadSchema = Schema.Struct({
  permissionId: Schema.String.check(Schema.isUUID()),
  permissionType: PermissionTypeSchema,
  userId: Schema.optionalKey(
    UserIdSchema.annotate({
      description: 'Absent for permissions that belong to a service account rather than a user.',
    }),
  ),
  workspaceId: Schema.optionalKey(WorkspaceIdSchema),
  organizationId: Schema.optionalKey(OrganizationIdSchema),
  groupId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Set when the permission is inherited through a group membership. Such rows are read-only projections: their permissionId cannot be passed to the get, update or delete user-permission endpoints.',
    }),
  ),
}).annotate({ identifier: 'PermissionRead' })

export type PermissionRead = Schema.Schema.Type<typeof PermissionReadSchema>

export const PermissionReadListSchema = Schema.Struct({
  permissions: Schema.Array(PermissionReadSchema),
}).annotate({ identifier: 'PermissionReadList' })

export type PermissionReadList = Schema.Schema.Type<typeof PermissionReadListSchema>

export const PermissionUpdateSchema = Schema.Struct({
  permissionId: Schema.String.check(Schema.isUUID()),
  permissionType: Schema.optionalKey(PermissionTypeSchema),
}).annotate({ identifier: 'PermissionUpdate' })

export type PermissionUpdate = Schema.Schema.Type<typeof PermissionUpdateSchema>

export const SSOConfigDefaultRoleSchema = Schema.Literals([
  'organization_admin',
  'organization_editor',
  'organization_member',
])
  .annotate({
    description:
      'Default organization role granted to users provisioned by an SSO configuration. If omitted, defaults to organization_member.',
  })
  .annotate({ identifier: 'SSOConfigDefaultRole' })

export type SSOConfigDefaultRole = Schema.Schema.Type<typeof SSOConfigDefaultRoleSchema>

export const PublicPermissionTypeSchema = Schema.Literals([
  'organization_admin',
  'organization_editor',
  'organization_runner',
  'organization_reader',
  'organization_member',
  'workspace_admin',
  'workspace_editor',
  'workspace_source_editor',
  'workspace_destination_editor',
  'workspace_runner',
  'workspace_reader',
])
  .annotate({
    description:
      'Subset of `PermissionType` (removing `instance_admin`), could be used in public-api.',
  })
  .annotate({ identifier: 'PublicPermissionType' })

export type PublicPermissionType = Schema.Schema.Type<typeof PublicPermissionTypeSchema>

export const PermissionCheckRequestSchema = Schema.Struct({
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  workspaceId: Schema.optionalKey(WorkspaceIdSchema),
  organizationId: Schema.optionalKey(OrganizationIdSchema),
}).annotate({ identifier: 'PermissionCheckRequest' })

export type PermissionCheckRequest = Schema.Schema.Type<typeof PermissionCheckRequestSchema>

export const PermissionsCheckMultipleWorkspacesRequestSchema = Schema.Struct({
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  workspaceIds: Schema.optionalKey(Schema.Array(WorkspaceIdSchema)),
}).annotate({ identifier: 'PermissionsCheckMultipleWorkspacesRequest' })

export type PermissionsCheckMultipleWorkspacesRequest = Schema.Schema.Type<
  typeof PermissionsCheckMultipleWorkspacesRequestSchema
>

export const PermissionCheckReadSchema = Schema.Struct({
  status: Schema.Literals(['succeeded', 'failed']),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PermissionCheckRead' })

export type PermissionCheckRead = Schema.Schema.Type<typeof PermissionCheckReadSchema>

export const UserIdRequestBodySchema = Schema.Struct({ userId: UserIdSchema }).annotate({
  identifier: 'UserIdRequestBody',
})

export type UserIdRequestBody = Schema.Schema.Type<typeof UserIdRequestBodySchema>

export const AuthProviderSchema = Schema.Literals([
  'airbyte',
  'google_identity_platform',
  'keycloak',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('airbyte')))
  .annotate({ description: 'Auth Provider' })
  .annotate({ identifier: 'AuthProvider' })

export type AuthProvider = Schema.Schema.Type<typeof AuthProviderSchema>

export const UserStatusSchema = Schema.Literals(['invited', 'registered', 'disabled'])
  .annotate({ description: 'user status' })
  .annotate({ identifier: 'UserStatus' })

export type UserStatus = Schema.Schema.Type<typeof UserStatusSchema>

export const UserReadSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Caption name for the user' })),
  userId: UserIdSchema,
  defaultWorkspaceId: Schema.optionalKey(WorkspaceIdSchema),
  status: Schema.optionalKey(UserStatusSchema),
  companyName: Schema.optionalKey(Schema.String),
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  news: Schema.optionalKey(Schema.Boolean),
  metadata: Schema.Struct({}).annotate({ description: 'UI metadata required by frontend' }),
  agenticEnabledAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Timestamp when the user was enabled for agentic features. Null if user is data-replication-only.',
    }),
  ),
}).annotate({ identifier: 'UserRead' })

export type UserRead = Schema.Schema.Type<typeof UserReadSchema>

export const UserUpdateSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Caption name for the user' })),
  userId: UserIdSchema,
  defaultWorkspaceId: Schema.optionalKey(WorkspaceIdSchema),
  status: Schema.optionalKey(UserStatusSchema),
  companyName: Schema.optionalKey(Schema.String),
  news: Schema.optionalKey(Schema.Boolean),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'UI metadata used in frontend' }),
  ),
}).annotate({ identifier: 'UserUpdate' })

export type UserUpdate = Schema.Schema.Type<typeof UserUpdateSchema>

export const UserAuthIdRequestBodySchema = Schema.Struct({
  authUserId: Schema.String,
  isAgenticUser: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether this user should have agentic features enabled.\n\nBehavior:\n- New user + true: User created with agenticEnabledAt timestamp\n- New user + false/omitted: User created as non-agentic (agenticEnabledAt = null)\n- Existing agentic user + any value: Timestamp preserved (immutable, cannot downgrade)\n- Existing non-agentic user + true: User upgraded, agenticEnabledAt set to current time\n- Existing non-agentic user + false/omitted: Remains non-agentic\n\nNote: agenticEnabledAt is one-way - once set, it cannot be unset. Users can be upgraded\nfrom non-agentic to agentic, but not downgraded.\n',
    }),
  ),
}).annotate({ identifier: 'UserAuthIdRequestBody' })

export type UserAuthIdRequestBody = Schema.Schema.Type<typeof UserAuthIdRequestBodySchema>

export const UserEmailRequestBodySchema = Schema.Struct({ email: Schema.String }).annotate({
  identifier: 'UserEmailRequestBody',
})

export type UserEmailRequestBody = Schema.Schema.Type<typeof UserEmailRequestBodySchema>

export const UserGetOrCreateByAuthIdResponseSchema = Schema.Struct({
  userRead: UserReadSchema,
  authUserId: Schema.String.annotate({ description: 'The userId from the Auth provider' }),
  authProvider: AuthProviderSchema,
  newUserCreated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ identifier: 'UserGetOrCreateByAuthIdResponse' })

export type UserGetOrCreateByAuthIdResponse = Schema.Schema.Type<
  typeof UserGetOrCreateByAuthIdResponseSchema
>

export const LogTypeSchema = Schema.Literals(['server', 'scheduler'])
  .annotate({ description: 'type/source of logs produced' })
  .annotate({ identifier: 'LogType' })

export type LogType = Schema.Schema.Type<typeof LogTypeSchema>

export const LogsRequestBodySchema = Schema.Struct({ logType: LogTypeSchema }).annotate({
  identifier: 'LogsRequestBody',
})

export type LogsRequestBody = Schema.Schema.Type<typeof LogsRequestBodySchema>

export const ActorCatalogWithUpdatedAtSchema = Schema.Struct({
  updatedAt: Schema.optionalKey(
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
  catalog: Schema.optionalKey(Schema.Struct({})),
})
  .annotate({
    description: 'A source actor catalog with the timestamp it was mostly recently updated',
  })
  .annotate({ identifier: 'ActorCatalogWithUpdatedAt' })

export type ActorCatalogWithUpdatedAt = Schema.Schema.Type<typeof ActorCatalogWithUpdatedAtSchema>

export const DataTypeSchema = Schema.Literals([
  'string',
  'number',
  'boolean',
  'object',
  'array',
]).annotate({ identifier: 'DataType' })

export type DataType = Schema.Schema.Type<typeof DataTypeSchema>

export const JobCreateSchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
  isScheduled: Schema.Boolean,
}).annotate({ identifier: 'JobCreate' })

export type JobCreate = Schema.Schema.Type<typeof JobCreateSchema>

export const JobListRequestBodySchema = Schema.Struct({
  configTypes: Schema.Array(JobConfigTypeSchema),
  configId: Schema.optionalKey(Schema.String),
  includingJobId: Schema.optionalKey(
    JobIdSchema.annotate({
      description:
        'If the job with this ID exists for the specified connection, returns the number of pages of jobs necessary to include this job. Returns an empty list if this job is specified and cannot be found in this connection.',
    }),
  ),
  pagination: Schema.optionalKey(PaginationSchema),
  statuses: Schema.optionalKey(
    Schema.Array(JobStatusSchema).annotate({
      description: 'The Job statuses you want to filter by',
    }),
  ),
  createdAtStart: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The start datetime to filter by' }),
  ),
  createdAtEnd: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The end datetime to filter by' }),
  ),
  updatedAtStart: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The start datetime to filter by' }),
  ),
  updatedAtEnd: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The end datetime to filter by' }),
  ),
  orderByField: Schema.optionalKey(
    Schema.Literals(['createdAt', 'updatedAt']).annotate({ description: 'The field to order by' }),
  ),
  orderByMethod: Schema.optionalKey(
    Schema.Literals(['ASC', 'DESC']).annotate({ description: 'The order by method' }),
  ),
}).annotate({ identifier: 'JobListRequestBody' })

export type JobListRequestBody = Schema.Schema.Type<typeof JobListRequestBodySchema>

export const JobListForWorkspacesRequestBodySchema = Schema.Struct({
  configTypes: Schema.Array(JobConfigTypeSchema),
  configId: Schema.optionalKey(Schema.String),
  workspaceIds: Schema.optionalKey(Schema.Array(WorkspaceIdSchema)),
  pagination: Schema.optionalKey(PaginationSchema),
  statuses: Schema.optionalKey(
    Schema.Array(JobStatusSchema).annotate({
      description: 'The Job statuses you want to filter by',
    }),
  ),
  createdAtStart: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The start datetime to filter by' }),
  ),
  createdAtEnd: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The end datetime to filter by' }),
  ),
  updatedAtStart: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The start datetime to filter by' }),
  ),
  updatedAtEnd: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The end datetime to filter by' }),
  ),
  orderByField: Schema.optionalKey(
    Schema.Literals(['createdAt', 'updatedAt']).annotate({ description: 'The field to order by' }),
  ),
  orderByMethod: Schema.optionalKey(
    Schema.Literals(['ASC', 'DESC']).annotate({ description: 'The order by method' }),
  ),
}).annotate({ identifier: 'JobListForWorkspacesRequestBody' })

export type JobListForWorkspacesRequestBody = Schema.Schema.Type<
  typeof JobListForWorkspacesRequestBodySchema
>

export const JobIdRequestBodySchema = Schema.Struct({ id: JobIdSchema }).annotate({
  identifier: 'JobIdRequestBody',
})

export type JobIdRequestBody = Schema.Schema.Type<typeof JobIdRequestBodySchema>

export const JobReadResponseSchema = Schema.Struct({
  job: Schema.optionalKey(JobReadSchema),
}).annotate({ identifier: 'JobReadResponse' })

export type JobReadResponse = Schema.Schema.Type<typeof JobReadResponseSchema>

export const SyncInputSchema = Schema.Struct({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
}).annotate({ identifier: 'SyncInput' })

export type SyncInput = Schema.Schema.Type<typeof SyncInputSchema>

export const SyncJobInputReadSchema = Schema.Unknown.annotate({
  description:
    'This return a json blob aimed to be used as a JobInput. It is serialized by the JobInput java class and should be deserialized into it.',
}).annotate({ identifier: 'SyncJobInputRead' })

export type SyncJobInputRead = Schema.Schema.Type<typeof SyncJobInputReadSchema>

export const JobDebugReadSchema = Schema.Struct({
  id: JobIdSchema,
  configType: JobConfigTypeSchema,
  configId: Schema.String,
  status: JobStatusSchema,
  airbyteVersion: Schema.String,
  sourceDefinition: SourceDefinitionReadSchema,
  destinationDefinition: DestinationDefinitionReadSchema,
}).annotate({ identifier: 'JobDebugRead' })

export type JobDebugRead = Schema.Schema.Type<typeof JobDebugReadSchema>

export const WorkflowStateReadSchema = Schema.Struct({ running: Schema.Boolean }).annotate({
  identifier: 'WorkflowStateRead',
})

export type WorkflowStateRead = Schema.Schema.Type<typeof WorkflowStateReadSchema>

export const AttemptStatusSchema = Schema.Literals(['running', 'failed', 'succeeded']).annotate({
  identifier: 'AttemptStatus',
})

export type AttemptStatus = Schema.Schema.Type<typeof AttemptStatusSchema>

export const AttemptStatsSchema = Schema.Struct({
  recordsEmitted: Schema.optionalKey(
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
  bytesEmitted: Schema.optionalKey(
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
  stateMessagesEmitted: Schema.optionalKey(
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
  bytesCommitted: Schema.optionalKey(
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
  recordsCommitted: Schema.optionalKey(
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
  recordsRejected: Schema.optionalKey(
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
  estimatedRecords: Schema.optionalKey(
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
  estimatedBytes: Schema.optionalKey(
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
  additionalStats: Schema.optionalKey(Schema.Record(Schema.String, Schema.Number)),
}).annotate({ identifier: 'AttemptStats' })

export type AttemptStats = Schema.Schema.Type<typeof AttemptStatsSchema>

export const AttemptStreamStatsSchema = Schema.Struct({
  streamName: Schema.String,
  streamNamespace: Schema.optionalKey(Schema.String),
  stats: AttemptStatsSchema,
}).annotate({ identifier: 'AttemptStreamStats' })

export type AttemptStreamStats = Schema.Schema.Type<typeof AttemptStreamStatsSchema>

export const AttemptFailureSummarySchema = Schema.Struct({
  failures: Schema.Array(FailureReasonSchema),
  partialSuccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the number of committed records for this attempt was greater than 0. False if 0 records were committed. If not set, the number of committed records is unknown.',
    }),
  ),
}).annotate({ identifier: 'AttemptFailureSummary' })

export type AttemptFailureSummary = Schema.Schema.Type<typeof AttemptFailureSummarySchema>

export const AttemptReadSchema = Schema.Struct({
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
    ),
  status: AttemptStatusSchema,
  createdAt: Schema.Union([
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
  updatedAt: Schema.Union([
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
  endedAt: Schema.optionalKey(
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
  bytesSynced: Schema.optionalKey(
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
  recordsSynced: Schema.optionalKey(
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
  totalStats: Schema.optionalKey(AttemptStatsSchema),
  streamStats: Schema.optionalKey(Schema.Array(AttemptStreamStatsSchema)),
  failureSummary: Schema.optionalKey(AttemptFailureSummarySchema),
}).annotate({ identifier: 'AttemptRead' })

export type AttemptRead = Schema.Schema.Type<typeof AttemptReadSchema>

export const JobWithAttemptsReadSchema = Schema.Struct({
  job: Schema.optionalKey(JobReadSchema),
  attempts: Schema.optionalKey(Schema.Array(AttemptReadSchema)),
}).annotate({ identifier: 'JobWithAttemptsRead' })

export type JobWithAttemptsRead = Schema.Schema.Type<typeof JobWithAttemptsReadSchema>

export const JobCreatedAtSchema = Schema.Union([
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
    description: 'epoch time of the latest sync job. null if no sync job has taken place.',
  })
  .annotate({ identifier: 'JobCreatedAt' })

export type JobCreatedAt = Schema.Schema.Type<typeof JobCreatedAtSchema>

export const JobReadListSchema = Schema.Struct({
  jobs: Schema.Array(JobWithAttemptsReadSchema),
  totalJobCount: Schema.Union([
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
    .annotate({ description: 'the total count of jobs for the specified connection' }),
}).annotate({ identifier: 'JobReadList' })

export type JobReadList = Schema.Schema.Type<typeof JobReadListSchema>

export const AttemptInfoReadSchema = Schema.Struct({
  attempt: AttemptReadSchema,
  logType: Schema.optionalKey(LogFormatTypeSchema),
  logs: Schema.optionalKey(Schema.Union([LogEventsSchema, LogReadSchema])),
}).annotate({ identifier: 'AttemptInfoRead' })

export type AttemptInfoRead = Schema.Schema.Type<typeof AttemptInfoReadSchema>

export const JobInfoReadSchema = Schema.Struct({
  job: JobReadSchema,
  attempts: Schema.Array(AttemptInfoReadSchema),
}).annotate({ identifier: 'JobInfoRead' })

export type JobInfoRead = Schema.Schema.Type<typeof JobInfoReadSchema>

export const JobInfoLightReadSchema = Schema.Struct({ job: JobReadSchema }).annotate({
  identifier: 'JobInfoLightRead',
})

export type JobInfoLightRead = Schema.Schema.Type<typeof JobInfoLightReadSchema>

export const CheckDataWorkerCapacityReadSchema = Schema.Struct({
  capacityAvailable: Schema.Boolean,
  useOnDemandCapacity: Schema.Boolean,
}).annotate({ identifier: 'CheckDataWorkerCapacityRead' })

export type CheckDataWorkerCapacityRead = Schema.Schema.Type<
  typeof CheckDataWorkerCapacityReadSchema
>

export const JobOptionalReadSchema = Schema.Struct({
  job: Schema.optionalKey(JobReadSchema),
}).annotate({ identifier: 'JobOptionalRead' })

export type JobOptionalRead = Schema.Schema.Type<typeof JobOptionalReadSchema>

export const JobDebugInfoReadSchema = Schema.Struct({
  job: JobDebugReadSchema,
  attempts: Schema.Array(AttemptInfoReadSchema),
  workflowState: Schema.optionalKey(WorkflowStateReadSchema),
}).annotate({ identifier: 'JobDebugInfoRead' })

export type JobDebugInfoRead = Schema.Schema.Type<typeof JobDebugInfoReadSchema>

export const JobExplainReadSchema = Schema.Struct({
  jobId: JobIdSchema,
  explanation: Schema.String,
}).annotate({ identifier: 'JobExplainRead' })

export type JobExplainRead = Schema.Schema.Type<typeof JobExplainReadSchema>

export const JobLogsSchema = Schema.Struct({
  logType: LogFormatTypeSchema,
  logEvents: Schema.optionalKey(LogEventsSchema),
  logLines: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'JobLogs' })

export type JobLogs = Schema.Schema.Type<typeof JobLogsSchema>

export const HealthCheckReadSchema = Schema.Struct({ available: Schema.Boolean }).annotate({
  identifier: 'HealthCheckRead',
})

export type HealthCheckRead = Schema.Schema.Type<typeof HealthCheckReadSchema>

export const CheckConnectionReadSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.Literals(['succeeded', 'failed'])),
  message: Schema.optionalKey(Schema.String),
  jobInfo: SynchronousJobReadSchema,
}).annotate({ identifier: 'CheckConnectionRead' })

export type CheckConnectionRead = Schema.Schema.Type<typeof CheckConnectionReadSchema>

export const StreamFieldStatusChangedSchema = Schema.Struct({
  streamName: Schema.optionalKey(Schema.String),
  streamNamespace: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  fields: Schema.optionalKey(Schema.Array(Schema.String)),
})
  .annotate({ description: 'Describes the fields newly enabled or disabled in a stream.' })
  .annotate({ identifier: 'StreamFieldStatusChanged' })

export type StreamFieldStatusChanged = Schema.Schema.Type<typeof StreamFieldStatusChangedSchema>

export const StreamPrimaryKeyDiffSchema = Schema.Struct({
  streamName: Schema.optionalKey(Schema.String),
  streamNamespace: Schema.optionalKey(Schema.String),
  prev: Schema.optionalKey(Schema.Array(FieldNameSchema)),
  current: Schema.optionalKey(Schema.Array(FieldNameSchema)),
})
  .annotate({ description: 'Primary key changed' })
  .annotate({ identifier: 'StreamPrimaryKeyDiff' })

export type StreamPrimaryKeyDiff = Schema.Schema.Type<typeof StreamPrimaryKeyDiffSchema>

export const StreamCursorFieldDiffSchema = Schema.Struct({
  streamName: Schema.optionalKey(Schema.String),
  streamNamespace: Schema.optionalKey(Schema.String),
  prev: Schema.optionalKey(Schema.Array(Schema.String)),
  current: Schema.optionalKey(Schema.Array(Schema.String)),
})
  .annotate({ description: 'Cursor field changed' })
  .annotate({ identifier: 'StreamCursorFieldDiff' })

export type StreamCursorFieldDiff = Schema.Schema.Type<typeof StreamCursorFieldDiffSchema>

export const StreamSyncModeDiffSchema = Schema.Struct({
  streamName: Schema.optionalKey(Schema.String),
  streamNamespace: Schema.optionalKey(Schema.String),
  prevSourceSyncMode: Schema.optionalKey(SyncModeSchema),
  prevDestinationSyncMode: Schema.optionalKey(DestinationSyncModeSchema),
  currentSourceSyncMode: Schema.optionalKey(SyncModeSchema),
  currentDestinationSyncMode: Schema.optionalKey(DestinationSyncModeSchema),
})
  .annotate({ description: 'Sync mode changed' })
  .annotate({ identifier: 'StreamSyncModeDiff' })

export type StreamSyncModeDiff = Schema.Schema.Type<typeof StreamSyncModeDiffSchema>

export const CatalogConfigDiffSchema = Schema.Struct({
  streamsEnabled: Schema.optionalKey(
    Schema.Array(StreamFieldStatusChangedSchema).annotate({
      description: 'list of new streams enabled. Order does not matter.',
    }),
  ),
  streamsDisabled: Schema.optionalKey(
    Schema.Array(StreamFieldStatusChangedSchema).annotate({
      description: 'list of streams disabled. Order does not matter.',
    }),
  ),
  fieldsEnabled: Schema.optionalKey(
    Schema.Array(StreamFieldStatusChangedSchema).annotate({
      description: 'list of new fields enabled. Order does not matter.',
    }),
  ),
  fieldsDisabled: Schema.optionalKey(
    Schema.Array(StreamFieldStatusChangedSchema).annotate({
      description: 'list of fields disabled. Order does not matter.',
    }),
  ),
  primaryKeysChanged: Schema.optionalKey(
    Schema.Array(StreamPrimaryKeyDiffSchema).annotate({
      description: 'list of changes for primary keys. Order does not matter.',
    }),
  ),
  cursorFieldsChanged: Schema.optionalKey(
    Schema.Array(StreamCursorFieldDiffSchema).annotate({
      description: 'list of changes for cursor fields. Order does not matter.',
    }),
  ),
  syncModesChanged: Schema.optionalKey(
    Schema.Array(StreamSyncModeDiffSchema).annotate({
      description: 'list of changes for sync mode. Order does not matter.',
    }),
  ),
})
  .annotate({ description: 'Describes the difference between two configured catalogs.' })
  .annotate({ identifier: 'CatalogConfigDiff' })

export type CatalogConfigDiff = Schema.Schema.Type<typeof CatalogConfigDiffSchema>

export const AirbyteCatalogDiffSchema = Schema.Struct({
  catalogDiff: Schema.optionalKey(CatalogDiffSchema),
  catalogConfigDiff: Schema.optionalKey(CatalogConfigDiffSchema),
})
  .annotate({
    description:
      'Describes the difference between two Airbyte catalogs. Include both source schema diff and schema config diff.',
  })
  .annotate({ identifier: 'AirbyteCatalogDiff' })

export type AirbyteCatalogDiff = Schema.Schema.Type<typeof AirbyteCatalogDiffSchema>

export const FieldDataTypeDiffSchema = Schema.Struct({
  streamName: Schema.optionalKey(Schema.String),
  streamNamespace: Schema.optionalKey(Schema.String),
  fieldName: Schema.optionalKey(Schema.String),
  prev: Schema.optionalKey(Schema.String),
  current: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Field data type changed' })
  .annotate({ identifier: 'FieldDataTypeDiff' })

export type FieldDataTypeDiff = Schema.Schema.Type<typeof FieldDataTypeDiffSchema>

export const ActorDefinitionRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({ actorDefinitionId: ActorDefinitionIdSchema, actorType: ActorTypeSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['actorDefinitionId', 'actorType'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ActorDefinitionRequestBody' })

export type ActorDefinitionRequestBody = Schema.Schema.Type<typeof ActorDefinitionRequestBodySchema>

export const DbMigrationStateSchema = Schema.Literals([
  'pending',
  'above_target',
  'below_baseline',
  'baseline',
  'ignored',
  'missing_success',
  'missing_failed',
  'success',
  'undone',
  'available',
  'failed',
  'out_of_order',
  'future_success',
  'future_failed',
  'outdated',
  'superseded',
  'deleted',
]).annotate({ identifier: 'DbMigrationState' })

export type DbMigrationState = Schema.Schema.Type<typeof DbMigrationStateSchema>

export const DbMigrationReadSchema = Schema.Struct({
  migrationType: Schema.String,
  migrationVersion: Schema.String,
  migrationDescription: Schema.String,
  migrationState: Schema.optionalKey(DbMigrationStateSchema),
  migratedBy: Schema.optionalKey(Schema.String),
  migratedAt: Schema.optionalKey(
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
  migrationScript: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DbMigrationRead' })

export type DbMigrationRead = Schema.Schema.Type<typeof DbMigrationReadSchema>

export const DbMigrationReadListSchema = Schema.Struct({
  migrations: Schema.optionalKey(Schema.Array(DbMigrationReadSchema)),
}).annotate({ identifier: 'DbMigrationReadList' })

export type DbMigrationReadList = Schema.Schema.Type<typeof DbMigrationReadListSchema>

export const DbMigrationExecutionReadSchema = Schema.Struct({
  initialVersion: Schema.optionalKey(Schema.String),
  targetVersion: Schema.optionalKey(Schema.String),
  executedMigrations: Schema.optionalKey(Schema.Array(DbMigrationReadSchema)),
}).annotate({ identifier: 'DbMigrationExecutionRead' })

export type DbMigrationExecutionRead = Schema.Schema.Type<typeof DbMigrationExecutionReadSchema>

export const OAuthInputConfigurationSchema = OAuthConfigurationSchema

export type OAuthInputConfiguration = Schema.Schema.Type<typeof OAuthInputConfigurationSchema>

export const EmbeddedSourceOauthConsentRequestSchema = Schema.Struct({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: Schema.String.annotate({
    description: 'The url to redirect to after getting the user consent',
  }),
  sourceId: Schema.optionalKey(SourceIdSchema),
}).annotate({ identifier: 'EmbeddedSourceOauthConsentRequest' })

export type EmbeddedSourceOauthConsentRequest = Schema.Schema.Type<
  typeof EmbeddedSourceOauthConsentRequestSchema
>

export const SourceOauthConsentRequestSchema = Schema.Struct({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: Schema.String.annotate({
    description: 'The url to redirect to after getting the user consent',
  }),
  oAuthInputConfiguration: Schema.optionalKey(OAuthInputConfigurationSchema),
  sourceId: Schema.optionalKey(SourceIdSchema),
  requestedScopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
    }),
  ),
  requestedOptionalScopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
    }),
  ),
}).annotate({ identifier: 'SourceOauthConsentRequest' })

export type SourceOauthConsentRequest = Schema.Schema.Type<typeof SourceOauthConsentRequestSchema>

export const BuilderProjectOauthConsentRequestSchema = Schema.Struct({
  builderProjectId: ConnectorBuilderProjectIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: Schema.String.annotate({
    description: 'The url to redirect to after getting the user consent',
  }),
  oAuthInputConfiguration: Schema.optionalKey(OAuthInputConfigurationSchema),
}).annotate({ identifier: 'BuilderProjectOauthConsentRequest' })

export type BuilderProjectOauthConsentRequest = Schema.Schema.Type<
  typeof BuilderProjectOauthConsentRequestSchema
>

export const DestinationOauthConsentRequestSchema = Schema.Struct({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: Schema.String.annotate({
    description: 'The url to redirect to after getting the user consent',
  }),
  oAuthInputConfiguration: Schema.optionalKey(OAuthInputConfigurationSchema),
  destinationId: Schema.optionalKey(DestinationIdSchema),
}).annotate({ identifier: 'DestinationOauthConsentRequest' })

export type DestinationOauthConsentRequest = Schema.Schema.Type<
  typeof DestinationOauthConsentRequestSchema
>

export const OAuthConsentReadSchema = Schema.Struct({ consentUrl: Schema.String }).annotate({
  identifier: 'OAuthConsentRead',
})

export type OAuthConsentRead = Schema.Schema.Type<typeof OAuthConsentReadSchema>

export const CompleteConnectorBuilderProjectOauthRequestSchema = Schema.Struct({
  builderProjectId: ConnectorBuilderProjectIdSchema,
  workspaceId: WorkspaceIdSchema,
  queryParams: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The query parameters present in the redirect URL after a user granted consent e.g auth code',
    }),
  ),
  redirectUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
    }),
  ),
}).annotate({ identifier: 'CompleteConnectorBuilderProjectOauthRequest' })

export type CompleteConnectorBuilderProjectOauthRequest = Schema.Schema.Type<
  typeof CompleteConnectorBuilderProjectOauthRequestSchema
>

export const CompleteSourceOauthRequestSchema = Schema.Struct({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
    }),
  ),
  queryParams: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The query parameters present in the redirect URL after a user granted consent e.g auth code',
    }),
  ),
  oAuthInputConfiguration: Schema.optionalKey(OAuthInputConfigurationSchema),
  returnSecretCoordinate: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'If set to true, returns a secret coordinate which references the stored tokens. By default, returns raw tokens.',
  }),
  sourceId: Schema.optionalKey(SourceIdSchema),
  requestedScopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
    }),
  ),
  requestedOptionalScopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
    }),
  ),
}).annotate({ identifier: 'CompleteSourceOauthRequest' })

export type CompleteSourceOauthRequest = Schema.Schema.Type<typeof CompleteSourceOauthRequestSchema>

export const RevokeSourceOauthTokensRequestSchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  sourceId: SourceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
}).annotate({ identifier: 'RevokeSourceOauthTokensRequest' })

export type RevokeSourceOauthTokensRequest = Schema.Schema.Type<
  typeof RevokeSourceOauthTokensRequestSchema
>

export const SourceOAuthScopesRequestSchema = Schema.Struct({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
}).annotate({ identifier: 'SourceOAuthScopesRequest' })

export type SourceOAuthScopesRequest = Schema.Schema.Type<typeof SourceOAuthScopesRequestSchema>

export const OAuthScopeItemSchema = Schema.Struct({ scope: Schema.String }).annotate({
  identifier: 'OAuthScopeItem',
})

export type OAuthScopeItem = Schema.Schema.Type<typeof OAuthScopeItemSchema>

export const SourceOAuthScopesReadSchema = Schema.Struct({
  scopes: Schema.Array(OAuthScopeItemSchema),
  optionalScopes: Schema.Array(OAuthScopeItemSchema),
  scopeJoinStrategy: Schema.Literals(['space', 'comma', 'plus']).pipe(
    Schema.withDecodingDefault(Effect.succeed('space')),
  ),
}).annotate({ identifier: 'SourceOAuthScopesRead' })

export type SourceOAuthScopesRead = Schema.Schema.Type<typeof SourceOAuthScopesReadSchema>

export const CompleteDestinationOAuthRequestSchema = Schema.Struct({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
    }),
  ),
  queryParams: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The query parameters present in the redirect URL after a user granted consent e.g auth code',
    }),
  ),
  oAuthInputConfiguration: Schema.optionalKey(OAuthInputConfigurationSchema),
  destinationId: Schema.optionalKey(DestinationIdSchema),
}).annotate({ identifier: 'CompleteDestinationOAuthRequest' })

export type CompleteDestinationOAuthRequest = Schema.Schema.Type<
  typeof CompleteDestinationOAuthRequestSchema
>

export const CompleteOAuthResponseSchema = Schema.Struct({
  request_succeeded: Schema.Boolean,
  request_error: Schema.optionalKey(Schema.String),
  auth_payload: Schema.Unknown,
}).annotate({ identifier: 'CompleteOAuthResponse' })

export type CompleteOAuthResponse = Schema.Schema.Type<typeof CompleteOAuthResponseSchema>

export const SetInstancewideSourceOauthParamsRequestBodySchema = Schema.Struct({
  sourceDefinitionId: SourceDefinitionIdSchema,
  params: Schema.Unknown,
}).annotate({ identifier: 'SetInstancewideSourceOauthParamsRequestBody' })

export type SetInstancewideSourceOauthParamsRequestBody = Schema.Schema.Type<
  typeof SetInstancewideSourceOauthParamsRequestBodySchema
>

export const SetInstancewideDestinationOauthParamsRequestBodySchema = Schema.Struct({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  params: Schema.Unknown,
}).annotate({ identifier: 'SetInstancewideDestinationOauthParamsRequestBody' })

export type SetInstancewideDestinationOauthParamsRequestBody = Schema.Schema.Type<
  typeof SetInstancewideDestinationOauthParamsRequestBodySchema
>

export const WorkspaceOverrideOauthParamsRequestBodySchema = Schema.Struct({
  definitionId: Schema.String.check(Schema.isUUID()),
  params: Schema.Unknown,
  workspaceId: WorkspaceIdSchema,
  actorType: ActorTypeSchema,
}).annotate({ identifier: 'WorkspaceOverrideOauthParamsRequestBody' })

export type WorkspaceOverrideOauthParamsRequestBody = Schema.Schema.Type<
  typeof WorkspaceOverrideOauthParamsRequestBodySchema
>

export const WebBackendCheckUpdatesReadSchema = Schema.Struct({
  destinationDefinitions: Schema.Number.check(Schema.isInt()),
  sourceDefinitions: Schema.Number.check(Schema.isInt()),
})
  .annotate({ description: 'Summary of source and destination definitions that could be updated' })
  .annotate({ identifier: 'WebBackendCheckUpdatesRead' })

export type WebBackendCheckUpdatesRead = Schema.Schema.Type<typeof WebBackendCheckUpdatesReadSchema>

export const WebBackendValidateMappersRequestBodySchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
  streamDescriptor: StreamDescriptorSchema,
  mappers: Schema.Array(ConfiguredStreamMapperSchema).annotate({
    description: 'Mappers that should be applied to the stream before writing to the destination.',
  }),
}).annotate({ identifier: 'WebBackendValidateMappersRequestBody' })

export type WebBackendValidateMappersRequestBody = Schema.Schema.Type<
  typeof WebBackendValidateMappersRequestBodySchema
>

export const FieldSpecSchema = Schema.Struct({
  name: Schema.String,
  isSelectedPrimaryKey: Schema.Boolean,
  isSelectedCursor: Schema.Boolean,
  type: Schema.Literals([
    'STRING',
    'BOOLEAN',
    'DATE',
    'TIMESTAMP_WITHOUT_TIMEZONE',
    'TIMESTAMP_WITH_TIMEZONE',
    'TIME_WITHOUT_TIMEZONE',
    'TIME_WITH_TIMEZONE',
    'INTEGER',
    'NUMBER',
    'ARRAY',
    'OBJECT',
    'MULTI',
    'UNKNOWN',
  ]),
}).annotate({ identifier: 'FieldSpec' })

export type FieldSpec = Schema.Schema.Type<typeof FieldSpecSchema>

export const MapperValidationErrorTypeSchema = Schema.Literals([
  'MISSING_MAPPER',
  'INVALID_MAPPER_CONFIG',
  'FIELD_NOT_FOUND',
  'FIELD_ALREADY_EXISTS',
]).annotate({ identifier: 'MapperValidationErrorType' })

export type MapperValidationErrorType = Schema.Schema.Type<typeof MapperValidationErrorTypeSchema>

export const MapperValidationErrorSchema = Schema.Struct({
  type: MapperValidationErrorTypeSchema,
  message: Schema.String,
}).annotate({ identifier: 'MapperValidationError' })

export type MapperValidationError = Schema.Schema.Type<typeof MapperValidationErrorSchema>

export const MapperValidationResultSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  outputFields: Schema.Array(FieldSpecSchema),
  inputFields: Schema.Array(FieldSpecSchema),
  validationError: Schema.optionalKey(MapperValidationErrorSchema),
}).annotate({ identifier: 'MapperValidationResult' })

export type MapperValidationResult = Schema.Schema.Type<typeof MapperValidationResultSchema>

export const WebBackendValidateMappersResponseSchema = Schema.Struct({
  initialFields: Schema.Array(FieldSpecSchema),
  outputFields: Schema.Array(FieldSpecSchema),
  mappers: Schema.Array(MapperValidationResultSchema),
}).annotate({ identifier: 'WebBackendValidateMappersResponse' })

export type WebBackendValidateMappersResponse = Schema.Schema.Type<
  typeof WebBackendValidateMappersResponseSchema
>

export const WebBackendConnectionListSortKeySchema = Schema.Literals([
  'connectionName_asc',
  'connectionName_desc',
  'sourceName_asc',
  'sourceName_desc',
  'destinationName_asc',
  'destinationName_desc',
  'lastSync_asc',
  'lastSync_desc',
])
  .annotate({ description: 'Available sort keys for connection list pagination' })
  .annotate({ identifier: 'WebBackendConnectionListSortKey' })

export type WebBackendConnectionListSortKey = Schema.Schema.Type<
  typeof WebBackendConnectionListSortKeySchema
>

export const WebBackendConnectionListFiltersSchema = Schema.Struct({
  sourceDefinitionIds: Schema.optionalKey(
    Schema.Array(SourceDefinitionIdSchema).annotate({
      description: 'Filter connections by source connector definition types',
    }),
  ),
  destinationDefinitionIds: Schema.optionalKey(
    Schema.Array(DestinationDefinitionIdSchema).annotate({
      description: 'Filter connections by destination connector definition types',
    }),
  ),
  statuses: Schema.optionalKey(
    Schema.Array(Schema.Literals(['healthy', 'failed', 'running', 'paused'])).annotate({
      description: 'Filter connections by their current sync status',
    }),
  ),
  states: Schema.optionalKey(
    Schema.Array(ActorStatusSchema).annotate({
      description: 'Filter connections by their active/inactive state',
    }),
  ),
  tagIds: Schema.optionalKey(
    Schema.Array(TagIdSchema).annotate({ description: 'Filter connections by tags' }),
  ),
  searchTerm: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Search term to filter connections by name, source name, destination name, etc.',
    }),
  ),
  onDemandEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Filter connections by whether on-demand capacity fallback is enabled',
    }),
  ),
}).annotate({ identifier: 'WebBackendConnectionListFilters' })

export type WebBackendConnectionListFilters = Schema.Schema.Type<
  typeof WebBackendConnectionListFiltersSchema
>

export const WebBackendConnectionListRequestBodySchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  sourceId: Schema.optionalKey(Schema.Array(SourceIdSchema)),
  destinationId: Schema.optionalKey(Schema.Array(DestinationIdSchema)),
  cursor: Schema.optionalKey(ConnectionIdSchema),
  sortKey: Schema.optionalKey(
    WebBackendConnectionListSortKeySchema.annotate({
      description: 'Sort key that determines the order of results',
    }),
  ),
  filters: Schema.optionalKey(
    WebBackendConnectionListFiltersSchema.annotate({
      description: 'Filters for list of of results',
    }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of connections to return in the list',
    }),
  ),
}).annotate({ identifier: 'WebBackendConnectionListRequestBody' })

export type WebBackendConnectionListRequestBody = Schema.Schema.Type<
  typeof WebBackendConnectionListRequestBodySchema
>

export const WebBackendConnectionListItemSchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
  name: Schema.String,
  scheduleType: Schema.optionalKey(ConnectionScheduleTypeSchema),
  scheduleData: Schema.optionalKey(ConnectionScheduleDataSchema),
  status: ConnectionStatusSchema,
  source: SourceSnippetReadSchema,
  destination: DestinationSnippetReadSchema,
  latestSyncJobCreatedAt: Schema.optionalKey(JobCreatedAtSchema),
  latestSyncJobStatus: Schema.optionalKey(JobStatusSchema),
  isSyncing: Schema.Boolean,
  schemaChange: SchemaChangeSchema,
  sourceActorDefinitionVersion: ActorDefinitionVersionReadSchema,
  destinationActorDefinitionVersion: ActorDefinitionVersionReadSchema,
  tags: Schema.Array(TagSchema),
  onDemandEnabled: Schema.Boolean.annotate({
    description:
      'Whether this connection will use on-demand capacity if committed capacity is exhausted',
  }),
})
  .annotate({
    description: 'Information about a connection that shows up in the connection list view.',
  })
  .annotate({ identifier: 'WebBackendConnectionListItem' })

export type WebBackendConnectionListItem = Schema.Schema.Type<
  typeof WebBackendConnectionListItemSchema
>

export const WebBackendConnectionReadSchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
  name: Schema.String,
  namespaceDefinition: Schema.optionalKey(NamespaceDefinitionTypeSchema),
  namespaceFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      jsonSchemaExamples: ['${SOURCE_NAMESPACE}'],
    }),
  ),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  syncCatalog: AirbyteCatalogSchema,
  schedule: Schema.optionalKey(ConnectionScheduleSchema),
  scheduleType: Schema.optionalKey(ConnectionScheduleTypeSchema),
  scheduleData: Schema.optionalKey(ConnectionScheduleDataSchema),
  status: ConnectionStatusSchema,
  statusReason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Optional reason explaining the current state of the connection',
    }),
  ),
  operationIds: Schema.optionalKey(Schema.Array(OperationIdSchema)),
  source: SourceReadSchema,
  destination: DestinationReadSchema,
  operations: Schema.optionalKey(Schema.Array(OperationReadSchema)),
  latestSyncJobCreatedAt: Schema.optionalKey(JobCreatedAtSchema),
  latestSyncJobStatus: Schema.optionalKey(JobStatusSchema),
  isSyncing: Schema.Boolean,
  resourceRequirements: Schema.optionalKey(ResourceRequirementsSchema),
  catalogId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  destinationCatalogId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  catalogDiff: Schema.optionalKey(CatalogDiffSchema),
  dataplaneGroupId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  schemaChange: SchemaChangeSchema,
  notifySchemaChanges: Schema.Boolean,
  notifySchemaChangesByEmail: Schema.Boolean,
  nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema,
  createdAt: Schema.optionalKey(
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
  backfillPreference: Schema.optionalKey(SchemaChangeBackfillPreferenceSchema),
  sourceActorDefinitionVersion: ActorDefinitionVersionReadSchema,
  destinationActorDefinitionVersion: ActorDefinitionVersionReadSchema,
  tags: Schema.Array(TagSchema),
  onDemandEnabled: Schema.Boolean.annotate({
    description:
      'Whether this connection will use on-demand capacity if committed capacity is exhausted',
  }),
}).annotate({ identifier: 'WebBackendConnectionRead' })

export type WebBackendConnectionRead = Schema.Schema.Type<typeof WebBackendConnectionReadSchema>

export const WebBackendDescribeCronExpressionRequestBodySchema = Schema.Struct({
  cronExpression: Schema.String,
}).annotate({ identifier: 'WebBackendDescribeCronExpressionRequestBody' })

export type WebBackendDescribeCronExpressionRequestBody = Schema.Schema.Type<
  typeof WebBackendDescribeCronExpressionRequestBodySchema
>

export const WebBackendCronExpressionDescriptionSchema = Schema.Struct({
  cronExpression: Schema.String,
  description: Schema.String,
  nextExecutions: Schema.Array(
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
      .annotate({ description: 'Unix timestamp of a scheduled execution' }),
  ).annotate({ description: 'Array of Unix timestamps for the next execution times' }),
}).annotate({ identifier: 'WebBackendCronExpressionDescription' })

export type WebBackendCronExpressionDescription = Schema.Schema.Type<
  typeof WebBackendCronExpressionDescriptionSchema
>

export const WebBackendConnectionReadListSchema = Schema.Struct({
  connections: Schema.Array(WebBackendConnectionListItemSchema),
  page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  num_connections: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'WebBackendConnectionReadList' })

export type WebBackendConnectionReadList = Schema.Schema.Type<
  typeof WebBackendConnectionReadListSchema
>

export const AirbyteArchiveSchema = Schema.instanceOf(File)
  .annotate({ description: 'Tarball Archive (.tar.gz) of Airbyte Configuration and Database' })
  .annotate({ identifier: 'AirbyteArchive' })

export type AirbyteArchive = Schema.Schema.Type<typeof AirbyteArchiveSchema>

export const ImportReadSchema = Schema.Struct({
  status: Schema.Literals(['succeeded', 'failed']),
  reason: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ImportRead' })

export type ImportRead = Schema.Schema.Type<typeof ImportReadSchema>

export const ResourceIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  identifier: 'ResourceId',
})

export type ResourceId = Schema.Schema.Type<typeof ResourceIdSchema>

export const UploadReadSchema = Schema.Struct({
  status: Schema.Literals(['succeeded', 'failed']),
  resourceId: Schema.optionalKey(ResourceIdSchema),
}).annotate({ identifier: 'UploadRead' })

export type UploadRead = Schema.Schema.Type<typeof UploadReadSchema>

export const ImportRequestBodySchema = Schema.Struct({
  resourceId: ResourceIdSchema,
  workspaceId: WorkspaceIdSchema,
}).annotate({ identifier: 'ImportRequestBody' })

export type ImportRequestBody = Schema.Schema.Type<typeof ImportRequestBodySchema>

export const WorkflowIdSchema = Schema.String.annotate({ identifier: 'WorkflowId' })

export type WorkflowId = Schema.Schema.Type<typeof WorkflowIdSchema>

export const SaveStatsRequestBodySchema = Schema.Struct({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
  stats: AttemptStatsSchema,
  streamStats: Schema.optionalKey(Schema.Array(AttemptStreamStatsSchema)),
  connectionId: Schema.optionalKey(ConnectionIdSchema),
}).annotate({ identifier: 'SaveStatsRequestBody' })

export type SaveStatsRequestBody = Schema.Schema.Type<typeof SaveStatsRequestBodySchema>

export const StreamAttemptMetadataSchema = Schema.Struct({
  streamName: Schema.String,
  streamNamespace: Schema.optionalKey(Schema.String),
  wasBackfilled: Schema.Boolean,
  wasResumed: Schema.Boolean,
}).annotate({ identifier: 'StreamAttemptMetadata' })

export type StreamAttemptMetadata = Schema.Schema.Type<typeof StreamAttemptMetadataSchema>

export const SaveStreamAttemptMetadataRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    jobId: JobIdSchema,
    attemptNumber: AttemptNumberSchema,
    streamMetadata: Schema.optionalKey(Schema.Array(StreamAttemptMetadataSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['stats'].every((key) => key in input)))
  .annotate({ identifier: 'SaveStreamAttemptMetadataRequestBody' })

export type SaveStreamAttemptMetadataRequestBody = Schema.Schema.Type<
  typeof SaveStreamAttemptMetadataRequestBodySchema
>

export const AttemptSyncConfigSchema = Schema.Struct({
  sourceConfiguration: SourceConfigurationSchema,
  destinationConfiguration: DestinationConfigurationSchema,
  state: Schema.optionalKey(ConnectionStateSchema),
}).annotate({ identifier: 'AttemptSyncConfig' })

export type AttemptSyncConfig = Schema.Schema.Type<typeof AttemptSyncConfigSchema>

export const SaveAttemptSyncConfigRequestBodySchema = Schema.Struct({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
  syncConfig: AttemptSyncConfigSchema,
}).annotate({ identifier: 'SaveAttemptSyncConfigRequestBody' })

export type SaveAttemptSyncConfigRequestBody = Schema.Schema.Type<
  typeof SaveAttemptSyncConfigRequestBodySchema
>

export const GetAttemptStatsRequestBodySchema = Schema.Struct({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
}).annotate({ identifier: 'GetAttemptStatsRequestBody' })

export type GetAttemptStatsRequestBody = Schema.Schema.Type<typeof GetAttemptStatsRequestBodySchema>

export const InternalOperationResultSchema = Schema.Struct({ succeeded: Schema.Boolean }).annotate({
  identifier: 'InternalOperationResult',
})

export type InternalOperationResult = Schema.Schema.Type<typeof InternalOperationResultSchema>

export const DiscoverCatalogResultSchema = Schema.Struct({
  catalogId: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'DiscoverCatalogResult' })

export type DiscoverCatalogResult = Schema.Schema.Type<typeof DiscoverCatalogResultSchema>

export const StreamStatusIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  identifier: 'StreamStatusId',
})

export type StreamStatusId = Schema.Schema.Type<typeof StreamStatusIdSchema>

export const StreamStatusRunStateSchema = Schema.Literals([
  'PENDING',
  'RUNNING',
  'COMPLETE',
  'INCOMPLETE',
  'RATE_LIMITED',
])
  .annotate({
    description:
      'Values:\n  * `PENDING` - The stream operation has been selected to run\n  * `RUNNING` - The stream operation is running\n  * `COMPLETE` - The stream operation ran successfully to completion\n  * `INCOMPLETE` - The stream operation has terminated in an incomplete state.\n  See StreamStatusIncompleteRunCause for more details.\n  * `RATE_LIMITED` - The stream is rate limited because the source has run out of API quota.\n',
  })
  .annotate({ identifier: 'StreamStatusRunState' })

export type StreamStatusRunState = Schema.Schema.Type<typeof StreamStatusRunStateSchema>

export const StreamStatusIncompleteRunCauseSchema = Schema.Literals(['FAILED', 'CANCELED'])
  .annotate({
    description:
      'Values:\n  * `FAILED` - A failure has occurred\n  * `CANCELED` - The run has been canceled\n',
  })
  .annotate({ identifier: 'StreamStatusIncompleteRunCause' })

export type StreamStatusIncompleteRunCause = Schema.Schema.Type<
  typeof StreamStatusIncompleteRunCauseSchema
>

export const StreamStatusJobTypeSchema = Schema.Literals(['SYNC', 'RESET']).annotate({
  identifier: 'StreamStatusJobType',
})

export type StreamStatusJobType = Schema.Schema.Type<typeof StreamStatusJobTypeSchema>

export const StreamStatusRateLimitedMetadataSchema = Schema.Struct({
  quotaReset: Schema.optionalKey(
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
}).annotate({ identifier: 'StreamStatusRateLimitedMetadata' })

export type StreamStatusRateLimitedMetadata = Schema.Schema.Type<
  typeof StreamStatusRateLimitedMetadataSchema
>

export const StreamStatusListRequestBodySchema = Schema.Struct({
  attemptNumber: Schema.optionalKey(AttemptNumberSchema),
  connectionId: Schema.optionalKey(ConnectionIdSchema),
  jobId: Schema.optionalKey(JobIdSchema),
  jobType: Schema.optionalKey(StreamStatusJobTypeSchema),
  pagination: PaginationSchema,
  streamName: Schema.optionalKey(Schema.String),
  streamNamespace: Schema.optionalKey(Schema.String),
  workspaceId: WorkspaceIdSchema,
}).annotate({ identifier: 'StreamStatusListRequestBody' })

export type StreamStatusListRequestBody = Schema.Schema.Type<
  typeof StreamStatusListRequestBodySchema
>

export const StreamStatusCreateRequestBodySchema = Schema.Struct({
  attemptNumber: AttemptNumberSchema,
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
  incompleteRunCause: Schema.optionalKey(StreamStatusIncompleteRunCauseSchema),
  jobType: StreamStatusJobTypeSchema,
  runState: StreamStatusRunStateSchema,
  streamName: Schema.String,
  streamNamespace: Schema.optionalKey(Schema.String),
  transitionedAt: Schema.Union([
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
  workspaceId: WorkspaceIdSchema,
  metadata: Schema.optionalKey(StreamStatusRateLimitedMetadataSchema),
}).annotate({ identifier: 'StreamStatusCreateRequestBody' })

export type StreamStatusCreateRequestBody = Schema.Schema.Type<
  typeof StreamStatusCreateRequestBodySchema
>

export const StreamStatusUpdateRequestBodySchema = (() => {
  const M0 = StreamStatusCreateRequestBodySchema
  const M1 = Schema.Struct({ id: StreamStatusIdSchema })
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
})().annotate({ identifier: 'StreamStatusUpdateRequestBody' })

export type StreamStatusUpdateRequestBody = Schema.Schema.Type<
  typeof StreamStatusUpdateRequestBodySchema
>

export const AuthConfigurationSchema = Schema.Struct({
  mode: Schema.Literals(['none', 'simple', 'oidc']),
  clientId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('airbyte-webapp'))),
  defaultRealm: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('airbyte'))),
  authorizationServerUrl: Schema.optionalKey(Schema.String),
  audience: Schema.optionalKey(Schema.String),
  extraScopes: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AuthConfiguration' })

export type AuthConfiguration = Schema.Schema.Type<typeof AuthConfigurationSchema>

export const InstanceConfigurationResponseSchema = Schema.Struct({
  edition: Schema.Literals(['community', 'pro', 'trial']),
  version: Schema.String.annotate({ description: 'release version for the corresponding edition' }),
  auth: AuthConfigurationSchema,
  airbyteUrl: Schema.String,
  initialSetupComplete: Schema.Boolean,
  defaultUserId: Schema.String.check(Schema.isUUID()),
  defaultOrganizationId: Schema.String.check(Schema.isUUID()),
  defaultOrganizationEmail: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ),
  defaultWorkspaceId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  trackingStrategy: Schema.Literals(['logging', 'segment']),
}).annotate({ identifier: 'InstanceConfigurationResponse' })

export type InstanceConfigurationResponse = Schema.Schema.Type<
  typeof InstanceConfigurationResponseSchema
>

export const InstanceConfigurationSetupRequestBodySchema = Schema.Struct({
  email: Schema.String,
  anonymousDataCollection: Schema.Boolean,
  initialSetupComplete: Schema.Boolean,
  displaySetupWizard: Schema.Boolean,
  userName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional name of the user to create. Defaults to 'Default User' if not specified.",
    }),
  ),
  organizationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional name of the organization to create. Defaults to 'Default Organization' if not specified.",
    }),
  ),
}).annotate({ identifier: 'InstanceConfigurationSetupRequestBody' })

export type InstanceConfigurationSetupRequestBody = Schema.Schema.Type<
  typeof InstanceConfigurationSetupRequestBodySchema
>

export const StreamStatusReadSchema = Schema.Struct({
  attemptNumber: AttemptNumberSchema,
  connectionId: ConnectionIdSchema,
  id: StreamStatusIdSchema,
  jobId: JobIdSchema,
  incompleteRunCause: Schema.optionalKey(StreamStatusIncompleteRunCauseSchema),
  jobType: StreamStatusJobTypeSchema,
  runState: StreamStatusRunStateSchema,
  streamName: Schema.String,
  streamNamespace: Schema.optionalKey(Schema.String),
  transitionedAt: Schema.Union([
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
  workspaceId: WorkspaceIdSchema,
  metadata: Schema.optionalKey(StreamStatusRateLimitedMetadataSchema),
}).annotate({ identifier: 'StreamStatusRead' })

export type StreamStatusRead = Schema.Schema.Type<typeof StreamStatusReadSchema>

export const WebappConfigResponseSchema = Schema.Struct({
  version: Schema.String,
  edition: Schema.String,
  datadogApplicationId: Schema.optionalKey(Schema.String),
  datadogClientToken: Schema.optionalKey(Schema.String),
  datadogSite: Schema.optionalKey(Schema.String),
  datadogService: Schema.optionalKey(Schema.String),
  datadogEnv: Schema.optionalKey(Schema.String),
  hockeystackApiKey: Schema.optionalKey(Schema.String),
  keycloakBaseUrl: Schema.optionalKey(Schema.String),
  launchdarklyKey: Schema.optionalKey(Schema.String),
  osanoKey: Schema.optionalKey(Schema.String),
  segmentToken: Schema.optionalKey(Schema.String),
  sonarApiUrl: Schema.optionalKey(Schema.String),
  coralAgentsApiUrl: Schema.optionalKey(Schema.String),
  zendeskKey: Schema.optionalKey(Schema.String),
  fullstoryGuidesOrgId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'WebappConfigResponse' })

export type WebappConfigResponse = Schema.Schema.Type<typeof WebappConfigResponseSchema>

export const StreamStatusReadListSchema = Schema.Struct({
  streamStatuses: Schema.optionalKey(Schema.Array(StreamStatusReadSchema)),
}).annotate({ identifier: 'StreamStatusReadList' })

export type StreamStatusReadList = Schema.Schema.Type<typeof StreamStatusReadListSchema>

export const NotificationWebhookConfigValidationRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    slackConfiguration: SlackNotificationConfigurationSchema,
    notificationTrigger: Schema.optionalKey(NotificationTriggerSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['NotificationTrigger'].every((key) => key in input)))
  .annotate({ identifier: 'NotificationWebhookConfigValidationRequestBody' })

export type NotificationWebhookConfigValidationRequestBody = Schema.Schema.Type<
  typeof NotificationWebhookConfigValidationRequestBodySchema
>

export const RetryStateReadSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
  successiveCompleteFailures: Schema.Number.check(Schema.isInt()),
  totalCompleteFailures: Schema.Number.check(Schema.isInt()),
  successivePartialFailures: Schema.Number.check(Schema.isInt()),
  totalPartialFailures: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'RetryStateRead' })

export type RetryStateRead = Schema.Schema.Type<typeof RetryStateReadSchema>

export const JobRetryStateRequestBodySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
  successiveCompleteFailures: Schema.Number.check(Schema.isInt()),
  totalCompleteFailures: Schema.Number.check(Schema.isInt()),
  successivePartialFailures: Schema.Number.check(Schema.isInt()),
  totalPartialFailures: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'JobRetryStateRequestBody' })

export type JobRetryStateRequestBody = Schema.Schema.Type<typeof JobRetryStateRequestBodySchema>

export const ListWorkspacesInOrganizationRequestBodySchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  pagination: Schema.optionalKey(PaginationSchema),
  nameContains: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ListWorkspacesInOrganizationRequestBody' })

export type ListWorkspacesInOrganizationRequestBody = Schema.Schema.Type<
  typeof ListWorkspacesInOrganizationRequestBodySchema
>

export const ListWorkspacesByUserRequestBodySchema = Schema.Struct({
  userId: Schema.String.check(Schema.isUUID()),
  pagination: Schema.optionalKey(PaginationSchema),
  nameContains: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ListWorkspacesByUserRequestBody' })

export type ListWorkspacesByUserRequestBody = Schema.Schema.Type<
  typeof ListWorkspacesByUserRequestBodySchema
>

export const WorkspaceUserReadSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Caption name for the user' })),
  userId: UserIdSchema,
  isDefaultWorkspace: Schema.optionalKey(Schema.Boolean),
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  permissionId: Schema.String.check(Schema.isUUID()),
  permissionType: PermissionTypeSchema,
  workspaceId: WorkspaceIdSchema,
}).annotate({ identifier: 'WorkspaceUserRead' })

export type WorkspaceUserRead = Schema.Schema.Type<typeof WorkspaceUserReadSchema>

export const WorkspaceUserReadListSchema = Schema.Struct({
  users: Schema.Array(WorkspaceUserReadSchema),
}).annotate({ identifier: 'WorkspaceUserReadList' })

export type WorkspaceUserReadList = Schema.Schema.Type<typeof WorkspaceUserReadListSchema>

export const UserWithPermissionInfoReadSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Caption name for the user' })),
  userId: Schema.optionalKey(UserIdSchema),
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  permissionId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ identifier: 'UserWithPermissionInfoRead' })

export type UserWithPermissionInfoRead = Schema.Schema.Type<typeof UserWithPermissionInfoReadSchema>

export const UserWithPermissionInfoReadListSchema = Schema.Struct({
  users: Schema.Array(UserWithPermissionInfoReadSchema),
}).annotate({ identifier: 'UserWithPermissionInfoReadList' })

export type UserWithPermissionInfoReadList = Schema.Schema.Type<
  typeof UserWithPermissionInfoReadListSchema
>

export const WorkspaceUserAccessInfoReadSchema = Schema.Struct({
  userId: UserIdSchema,
  userEmail: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ),
  userName: Schema.String,
  workspaceId: WorkspaceIdSchema,
  workspacePermission: Schema.optionalKey(PermissionReadSchema),
  organizationPermission: Schema.optionalKey(PermissionReadSchema),
})
  .annotate({
    description:
      "Information summarizing a user's access to a workspace. Includes the workspace-level and/or organization-level permission\nobject that grants the user access to the workspace in question, as well as basic user information to facilitate access\nmanagement of users in the workspace.\n",
  })
  .annotate({ identifier: 'WorkspaceUserAccessInfoRead' })

export type WorkspaceUserAccessInfoRead = Schema.Schema.Type<
  typeof WorkspaceUserAccessInfoReadSchema
>

export const WorkspaceUserAccessInfoReadListSchema = Schema.Struct({
  usersWithAccess: Schema.Array(WorkspaceUserAccessInfoReadSchema),
}).annotate({ identifier: 'WorkspaceUserAccessInfoReadList' })

export type WorkspaceUserAccessInfoReadList = Schema.Schema.Type<
  typeof WorkspaceUserAccessInfoReadListSchema
>

export const InvalidInputPropertySchema = Schema.Struct({
  propertyPath: Schema.String,
  invalidValue: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'InvalidInputProperty' })

export type InvalidInputProperty = Schema.Schema.Type<typeof InvalidInputPropertySchema>

export const DeploymentMetadataReadSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  mode: Schema.String,
  version: Schema.String,
}).annotate({ identifier: 'DeploymentMetadataRead' })

export type DeploymentMetadataRead = Schema.Schema.Type<typeof DeploymentMetadataReadSchema>

export const TagListRequestBodySchema = Schema.Struct({ workspaceId: WorkspaceIdSchema }).annotate({
  identifier: 'TagListRequestBody',
})

export type TagListRequestBody = Schema.Schema.Type<typeof TagListRequestBodySchema>

export const TagUpdateRequestBodySchema = Schema.Struct({
  tagId: TagIdSchema,
  workspaceId: WorkspaceIdSchema,
  name: Schema.String,
  color: Schema.String,
}).annotate({ identifier: 'TagUpdateRequestBody' })

export type TagUpdateRequestBody = Schema.Schema.Type<typeof TagUpdateRequestBodySchema>

export const TagDeleteRequestBodySchema = Schema.Struct({
  tagId: TagIdSchema,
  workspaceId: WorkspaceIdSchema,
}).annotate({ identifier: 'TagDeleteRequestBody' })

export type TagDeleteRequestBody = Schema.Schema.Type<typeof TagDeleteRequestBodySchema>

export const TagCreateRequestBodySchema = Schema.Struct({
  workspaceId: WorkspaceIdSchema,
  name: Schema.String,
  color: Schema.String,
}).annotate({ identifier: 'TagCreateRequestBody' })

export type TagCreateRequestBody = Schema.Schema.Type<typeof TagCreateRequestBodySchema>

export const NotFoundKnownExceptionInfoSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  exceptionClassName: Schema.optionalKey(Schema.String),
  exceptionStack: Schema.optionalKey(Schema.Array(Schema.String)),
  rootCauseExceptionClassName: Schema.optionalKey(Schema.String),
  rootCauseExceptionStack: Schema.optionalKey(Schema.Array(Schema.String)),
  errorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ identifier: 'NotFoundKnownExceptionInfo' })

export type NotFoundKnownExceptionInfo = Schema.Schema.Type<typeof NotFoundKnownExceptionInfoSchema>

export const KnownExceptionInfoSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Absent when the underlying exception has no message.' }),
  ),
  exceptionClassName: Schema.optionalKey(Schema.String),
  exceptionStack: Schema.optionalKey(Schema.Array(Schema.String)),
  rootCauseExceptionClassName: Schema.optionalKey(Schema.String),
  rootCauseExceptionStack: Schema.optionalKey(Schema.Array(Schema.String)),
  details: Schema.optionalKey(Schema.Struct({})),
  errorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ identifier: 'KnownExceptionInfo' })

export type KnownExceptionInfo = Schema.Schema.Type<typeof KnownExceptionInfoSchema>

export const InvalidInputExceptionInfoSchema = Schema.Struct({
  message: Schema.String,
  exceptionClassName: Schema.optionalKey(Schema.String),
  exceptionStack: Schema.optionalKey(Schema.Array(Schema.String)),
  validationErrors: Schema.Array(InvalidInputPropertySchema),
}).annotate({ identifier: 'InvalidInputExceptionInfo' })

export type InvalidInputExceptionInfo = Schema.Schema.Type<typeof InvalidInputExceptionInfoSchema>

export const ConnectionJobRequestBodySchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
}).annotate({ identifier: 'ConnectionJobRequestBody' })

export type ConnectionJobRequestBody = Schema.Schema.Type<typeof ConnectionJobRequestBodySchema>

export const PersistCancelJobRequestBodySchema = Schema.Struct({
  attemptFailureSummary: Schema.Struct({}).annotate({
    description: 'Attempt failure summary serialized as a raw object',
  }),
  attemptNumber: AttemptNumberSchema,
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
}).annotate({ identifier: 'PersistCancelJobRequestBody' })

export type PersistCancelJobRequestBody = Schema.Schema.Type<
  typeof PersistCancelJobRequestBodySchema
>

export const BooleanReadSchema = Schema.Struct({ value: Schema.Boolean }).annotate({
  identifier: 'BooleanRead',
})

export type BooleanRead = Schema.Schema.Type<typeof BooleanReadSchema>

export const SecretStorageTypeSchema = Schema.Literals([
  'local_testing',
  'google_secret_manager',
  'vault',
  'aws_secrets_manager',
  'azure_key_vault',
]).annotate({ identifier: 'SecretStorageType' })

export type SecretStorageType = Schema.Schema.Type<typeof SecretStorageTypeSchema>

export const SecretPersistenceConfigurationJsonSchema = Schema.Struct({}).annotate({
  identifier: 'SecretPersistenceConfigurationJson',
})

export type SecretPersistenceConfigurationJson = Schema.Schema.Type<
  typeof SecretPersistenceConfigurationJsonSchema
>

export const SecretStorageCreateRequestBodySchema = Schema.Struct({
  descriptor: Schema.String,
  secretStorageType: SecretStorageTypeSchema,
  scopeType: ScopeTypeSchema,
  scopeId: ScopeIdSchema,
  config: Schema.optionalKey(SecretPersistenceConfigurationJsonSchema),
  isConfiguredFromEnvironment: Schema.optionalKey(Schema.Boolean),
})
  .annotate({ description: 'Object representing a secret storage create request' })
  .annotate({ identifier: 'SecretStorageCreateRequestBody' })

export type SecretStorageCreateRequestBody = Schema.Schema.Type<
  typeof SecretStorageCreateRequestBodySchema
>

export const SecretStorageListRequestBodySchema = Schema.Struct({
  scopeType: ScopeTypeSchema,
  scopeId: ScopeIdSchema,
})
  .annotate({ description: 'Request body for listing secret storage' })
  .annotate({ identifier: 'SecretStorageListRequestBody' })

export type SecretStorageListRequestBody = Schema.Schema.Type<
  typeof SecretStorageListRequestBodySchema
>

export const SecretPersistenceTypeSchema = Schema.Literals([
  'testing',
  'google',
  'vault',
  'aws',
  'azure',
]).annotate({ identifier: 'SecretPersistenceType' })

export type SecretPersistenceType = Schema.Schema.Type<typeof SecretPersistenceTypeSchema>

export const CreateOrUpdateSecretsPersistenceConfigRequestBodySchema = Schema.Struct({
  secretPersistenceType: SecretPersistenceTypeSchema,
  configuration: Schema.Struct({}),
  scope: ScopeTypeSchema,
  scopeId: Schema.String.check(Schema.isUUID()),
})
  .annotate({
    description: 'Object representing a secret persistence configuration create/update request',
  })
  .annotate({ identifier: 'CreateOrUpdateSecretsPersistenceConfigRequestBody' })

export type CreateOrUpdateSecretsPersistenceConfigRequestBody = Schema.Schema.Type<
  typeof CreateOrUpdateSecretsPersistenceConfigRequestBodySchema
>

export const SecretPersistenceConfigSchema = Schema.Struct({
  secretPersistenceType: SecretPersistenceTypeSchema,
  configuration: SecretPersistenceConfigurationJsonSchema,
  scopeType: ScopeTypeSchema,
  scopeId: Schema.String.check(Schema.isUUID()),
})
  .annotate({ description: 'Object representing a secret persistence configuration' })
  .annotate({ identifier: 'SecretPersistenceConfig' })

export type SecretPersistenceConfig = Schema.Schema.Type<typeof SecretPersistenceConfigSchema>

export const SecretPersistenceConfigGetRequestBodySchema = Schema.Struct({
  scopeType: ScopeTypeSchema,
  scopeId: ScopeIdSchema,
})
  .annotate({ description: 'Request body for getting secret persistence config' })
  .annotate({ identifier: 'SecretPersistenceConfigGetRequestBody' })

export type SecretPersistenceConfigGetRequestBody = Schema.Schema.Type<
  typeof SecretPersistenceConfigGetRequestBodySchema
>

export const SecretStorageIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  identifier: 'SecretStorageId',
})

export type SecretStorageId = Schema.Schema.Type<typeof SecretStorageIdSchema>

export const SecretStorageIdRequestBodySchema = Schema.Struct({
  secretStorageId: SecretStorageIdSchema,
})
  .annotate({ description: 'Request body containing a secret storage ID' })
  .annotate({ identifier: 'SecretStorageIdRequestBody' })

export type SecretStorageIdRequestBody = Schema.Schema.Type<typeof SecretStorageIdRequestBodySchema>

export const MigrateSecretStorageRequestBodySchema = Schema.Struct({
  fromSecretStorageId: SecretStorageIdSchema,
  toSecretStorageId: SecretStorageIdSchema,
  scopeType: ScopeTypeSchema,
  scopeId: Schema.String.check(Schema.isUUID()),
})
  .annotate({ description: 'Request body for migrating secret storage' })
  .annotate({ identifier: 'MigrateSecretStorageRequestBody' })

export type MigrateSecretStorageRequestBody = Schema.Schema.Type<
  typeof MigrateSecretStorageRequestBodySchema
>

export const SecretStorageReadSchema = Schema.Struct({
  id: SecretStorageIdSchema,
  descriptor: Schema.optionalKey(Schema.String),
  secretStorageType: SecretStorageTypeSchema,
  isConfiguredFromEnvironment: Schema.Boolean,
  scopeType: ScopeTypeSchema,
  scopeId: ScopeIdSchema,
  config: Schema.optionalKey(SecretPersistenceConfigurationJsonSchema),
})
  .annotate({ description: 'Object representing a secret storage' })
  .annotate({ identifier: 'SecretStorageRead' })

export type SecretStorageRead = Schema.Schema.Type<typeof SecretStorageReadSchema>

export const SecretStorageReadListSchema = Schema.Struct({
  secretStorages: Schema.Array(SecretStorageReadSchema),
})
  .annotate({ description: 'Object representing a list of secret storages' })
  .annotate({ identifier: 'SecretStorageReadList' })

export type SecretStorageReadList = Schema.Schema.Type<typeof SecretStorageReadListSchema>

export const ApplicationCreateSchema = Schema.Struct({ name: Schema.String }).annotate({
  identifier: 'ApplicationCreate',
})

export type ApplicationCreate = Schema.Schema.Type<typeof ApplicationCreateSchema>

export const ApplicationIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  identifier: 'ApplicationId',
})

export type ApplicationId = Schema.Schema.Type<typeof ApplicationIdSchema>

export const ApplicationIdRequestBodySchema = Schema.Struct({
  applicationId: ApplicationIdSchema,
  includeTombstone: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'ApplicationIdRequestBody' })

export type ApplicationIdRequestBody = Schema.Schema.Type<typeof ApplicationIdRequestBodySchema>

export const ApplicationReadSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  clientId: Schema.String,
  clientSecret: Schema.String,
  createdAt: Schema.Union([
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
}).annotate({ identifier: 'ApplicationRead' })

export type ApplicationRead = Schema.Schema.Type<typeof ApplicationReadSchema>

export const ApplicationReadListSchema = Schema.Struct({
  applications: Schema.Array(ApplicationReadSchema),
}).annotate({ identifier: 'ApplicationReadList' })

export type ApplicationReadList = Schema.Schema.Type<typeof ApplicationReadListSchema>

export const ApplicationTokenRequestSchema = Schema.Struct({
  client_id: Schema.String,
  client_secret: Schema.String,
}).annotate({ identifier: 'ApplicationTokenRequest' })

export type ApplicationTokenRequest = Schema.Schema.Type<typeof ApplicationTokenRequestSchema>

export const ApplicationTokenRequestWithGrantSchema = Schema.StructWithRest(
  Schema.Struct({
    client_id: Schema.String,
    client_secret: Schema.String,
    'grant-type': Schema.optionalKey(Schema.Literal('client_credentials')),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['grant_type'].every((key) => key in input)))
  .annotate({ identifier: 'ApplicationTokenRequestWithGrant' })

export type ApplicationTokenRequestWithGrant = Schema.Schema.Type<
  typeof ApplicationTokenRequestWithGrantSchema
>

export const AccessTokenSchema = Schema.Struct({ access_token: Schema.String }).annotate({
  identifier: 'AccessToken',
})

export type AccessToken = Schema.Schema.Type<typeof AccessTokenSchema>

export const PublicAccessTokenResponseSchema = Schema.Struct({
  access_token: Schema.String,
  token_type: Schema.Literal('Bearer'),
  expires_in: Schema.Union([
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
}).annotate({ identifier: 'PublicAccessTokenResponse' })

export type PublicAccessTokenResponse = Schema.Schema.Type<typeof PublicAccessTokenResponseSchema>

export const UserInvitationCreateRequestBodySchema = Schema.Struct({
  invitedEmail: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ),
  permissionType: PermissionTypeSchema,
  scopeType: ScopeTypeSchema,
  scopeId: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'UserInvitationCreateRequestBody' })

export type UserInvitationCreateRequestBody = Schema.Schema.Type<
  typeof UserInvitationCreateRequestBodySchema
>

export const UserInvitationCreateResponseSchema = Schema.Struct({
  directlyAdded: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the request resulted in the user being directly added, without a created invitation.',
    }),
  ),
}).annotate({ identifier: 'UserInvitationCreateResponse' })

export type UserInvitationCreateResponse = Schema.Schema.Type<
  typeof UserInvitationCreateResponseSchema
>

export const UserInvitationStatusSchema = Schema.Literals([
  'pending',
  'accepted',
  'cancelled',
  'declined',
]).annotate({ identifier: 'UserInvitationStatus' })

export type UserInvitationStatus = Schema.Schema.Type<typeof UserInvitationStatusSchema>

export const UserInvitationAdminReadSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  inviterUserId: Schema.String.check(Schema.isUUID()),
  invitedEmail: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ),
  scopeId: Schema.String.check(Schema.isUUID()),
  scopeType: ScopeTypeSchema,
  permissionType: PermissionTypeSchema,
  status: UserInvitationStatusSchema,
  createdAt: Schema.Union([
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
  updatedAt: Schema.Union([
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
}).annotate({ identifier: 'UserInvitationAdminRead' })

export type UserInvitationAdminRead = Schema.Schema.Type<typeof UserInvitationAdminReadSchema>

export const UserInvitationListRequestBodySchema = Schema.Struct({
  scopeType: ScopeTypeSchema,
  scopeId: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'UserInvitationListRequestBody' })

export type UserInvitationListRequestBody = Schema.Schema.Type<
  typeof UserInvitationListRequestBodySchema
>

export const UserInvitationReadSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  inviteCode: Schema.String,
  inviterUserId: Schema.String.check(Schema.isUUID()),
  invitedEmail: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ),
  scopeId: Schema.String.check(Schema.isUUID()),
  scopeType: ScopeTypeSchema,
  permissionType: PermissionTypeSchema,
  status: UserInvitationStatusSchema,
  createdAt: Schema.Union([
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
  updatedAt: Schema.Union([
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
}).annotate({ identifier: 'UserInvitationRead' })

export type UserInvitationRead = Schema.Schema.Type<typeof UserInvitationReadSchema>

export const InviteCodeRequestBodySchema = Schema.Struct({ inviteCode: Schema.String }).annotate({
  identifier: 'InviteCodeRequestBody',
})

export type InviteCodeRequestBody = Schema.Schema.Type<typeof InviteCodeRequestBodySchema>

export const UserInvitationCancelRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    inviteCode: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
  .annotate({ identifier: 'UserInvitationCancelRequestBody' })

export type UserInvitationCancelRequestBody = Schema.Schema.Type<
  typeof UserInvitationCancelRequestBodySchema
>

export const RedirectUrlResponseSchema = Schema.Struct({
  redirectUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
})
  .annotate({ description: '', jsonSchemaExamples: [{ redirectUrl: 'https://example.com' }] })
  .annotate({ identifier: 'RedirectUrlResponse' })

export type RedirectUrlResponse = Schema.Schema.Type<typeof RedirectUrlResponseSchema>

export const JobStatusEnumSchema = Schema.Literals([
  'pending',
  'queued',
  'running',
  'incomplete',
  'failed',
  'succeeded',
  'cancelled',
]).annotate({ identifier: 'JobStatusEnum' })

export type JobStatusEnum = Schema.Schema.Type<typeof JobStatusEnumSchema>

export const JobTypeEnumSchema = Schema.Literals(['sync', 'reset', 'refresh', 'clear'])
  .annotate({
    description:
      'Enum that describes the different types of jobs that the platform runs. When not specified, all job types are returned.',
  })
  .annotate({ identifier: 'JobTypeEnum' })

export type JobTypeEnum = Schema.Schema.Type<typeof JobTypeEnumSchema>

export const JobResponseSchema = Schema.Struct({
  jobId: Schema.Union([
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
  status: JobStatusEnumSchema,
  jobType: JobTypeEnumSchema,
  startTime: Schema.String,
  connectionId: Schema.String.check(Schema.isUUID()),
  lastUpdatedAt: Schema.optionalKey(Schema.String),
  duration: Schema.optionalKey(
    Schema.String.annotate({ description: 'Duration of a sync in ISO_8601 format' }),
  ),
  bytesSynced: Schema.optionalKey(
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
  rowsSynced: Schema.optionalKey(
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
})
  .annotate({
    description: 'Provides details of a single job.',
    jsonSchemaExamples: [
      {
        id: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        status: 'running',
        jobType: 'sync',
        startTime: '2023-03-25T01:30:50Z',
        duration: 'PT8H6M12S',
      },
    ],
  })
  .annotate({ identifier: 'JobResponse' })

export type JobResponse = Schema.Schema.Type<typeof JobResponseSchema>

export const JobsResponseSchema = Schema.Struct({
  previous: Schema.optionalKey(Schema.String),
  next: Schema.optionalKey(Schema.String),
  data: Schema.Array(JobResponseSchema),
})
  .annotate({
    description: '',
    jsonSchemaExamples: [
      {
        next: 'https://api.airbyte.com/v1/jobs?limit=5&offset=10',
        previous: 'https://api.airbyte.com/v1/jobs?limit=5&offset=0',
        data: [
          {
            id: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
            status: 'running',
            jobType: 'sync',
            startTime: '2023-03-25T01:30:50Z',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'JobsResponse' })

export type JobsResponse = Schema.Schema.Type<typeof JobsResponseSchema>

export const ConnectionSyncModeEnumSchema = Schema.Literals([
  'full_refresh_overwrite',
  'full_refresh_overwrite_deduped',
  'full_refresh_append',
  'full_refresh_update',
  'full_refresh_soft_delete',
  'incremental_append',
  'incremental_deduped_history',
  'incremental_update',
  'incremental_soft_delete',
]).annotate({ identifier: 'ConnectionSyncModeEnum' })

export type ConnectionSyncModeEnum = Schema.Schema.Type<typeof ConnectionSyncModeEnumSchema>

export const StreamConfigurationSchema = Schema.Struct({
  name: Schema.String,
  namespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'Namespace of the stream.' }),
  ),
  syncMode: Schema.optionalKey(ConnectionSyncModeEnumSchema),
  cursorField: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if `sync_mode` is `incremental` unless there is a default.',
    }),
  ),
  primaryKey: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.String)).annotate({
      description:
        'Paths to the fields that will be used as primary key. This field is REQUIRED if `destination_sync_mode` is `*_dedup` unless it is already supplied by the source schema.',
    }),
  ),
  includeFiles: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to move raw files from the source to the destination during the sync.',
    }),
  ),
  destinationObjectName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the destination object that this stream will be written to, used for data activation destinations.',
    }),
  ),
  selectedFields: Schema.optionalKey(
    SelectedFieldsSchema.annotate({
      description:
        'By default (if not provided in the request) all fields will be synced. Otherwise, only the fields in this list will be synced.',
    }),
  ),
  mappers: Schema.optionalKey(
    Schema.Array(ConfiguredStreamMapperSchema).annotate({
      description:
        'Mappers that should be applied to the stream before writing to the destination.',
    }),
  ),
})
  .annotate({ description: 'Configurations for a single stream.' })
  .annotate({ identifier: 'StreamConfiguration' })

export type StreamConfiguration = Schema.Schema.Type<typeof StreamConfigurationSchema>

export const StreamConfigurationsSchema = Schema.Struct({
  streams: Schema.optionalKey(Schema.Array(StreamConfigurationSchema)),
})
  .annotate({ description: 'A list of configured stream options for a connection.' })
  .annotate({ identifier: 'StreamConfigurations' })

export type StreamConfigurations = Schema.Schema.Type<typeof StreamConfigurationsSchema>

export const ScheduleTypeEnumSchema = Schema.Literals(['manual', 'cron']).annotate({
  identifier: 'ScheduleTypeEnum',
})

export type ScheduleTypeEnum = Schema.Schema.Type<typeof ScheduleTypeEnumSchema>

export const AirbyteApiConnectionScheduleSchema = Schema.Struct({
  scheduleType: ScheduleTypeEnumSchema,
  cronExpression: Schema.optionalKey(Schema.String),
  cronTimeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Supported timezone ID or fixed offset for the cron schedule; defaults to UTC and cannot start with Etc.',
    }),
  ),
})
  .annotate({
    description: 'schedule for when the the connection should run, per the schedule type',
  })
  .annotate({ identifier: 'AirbyteApiConnectionSchedule' })

export type AirbyteApiConnectionSchedule = Schema.Schema.Type<
  typeof AirbyteApiConnectionScheduleSchema
>

export const NamespaceDefinitionEnumSchema = Schema.Literals([
  'source',
  'destination',
  'custom_format',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('destination')))
  .annotate({ description: 'Define the location where the data will be stored in the destination' })
  .annotate({ identifier: 'NamespaceDefinitionEnum' })

export type NamespaceDefinitionEnum = Schema.Schema.Type<typeof NamespaceDefinitionEnumSchema>

export const NonBreakingSchemaUpdatesBehaviorEnumSchema = Schema.Literals([
  'ignore',
  'disable_connection',
  'propagate_columns',
  'propagate_fully',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('ignore')))
  .annotate({
    description:
      'Set how Airbyte handles syncs when it detects a non-breaking schema change in the source',
  })
  .annotate({ identifier: 'NonBreakingSchemaUpdatesBehaviorEnum' })

export type NonBreakingSchemaUpdatesBehaviorEnum = Schema.Schema.Type<
  typeof NonBreakingSchemaUpdatesBehaviorEnumSchema
>

export const ConnectionStatusEnumSchema = Schema.Literals([
  'active',
  'inactive',
  'deprecated',
  'locked',
]).annotate({ identifier: 'ConnectionStatusEnum' })

export type ConnectionStatusEnum = Schema.Schema.Type<typeof ConnectionStatusEnumSchema>

export const ConnectionCreateRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional name of the connection' }),
  ),
  sourceId: Schema.String.check(Schema.isUUID()),
  destinationId: Schema.String.check(Schema.isUUID()),
  configurations: Schema.optionalKey(StreamConfigurationsSchema),
  schedule: Schema.optionalKey(AirbyteApiConnectionScheduleSchema),
  dataResidency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
  namespaceDefinition: Schema.optionalKey(NamespaceDefinitionEnumSchema),
  namespaceFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Used when namespaceDefinition is 'custom_format'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      jsonSchemaExamples: ['${SOURCE_NAMESPACE}'],
    }),
  ),
  prefix: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Prefix that will be prepended to the name of each stream when it is written to the destination (ex. “airbyte_” causes “projects” => “airbyte_projects”).',
  }),
  nonBreakingSchemaUpdatesBehavior: Schema.optionalKey(NonBreakingSchemaUpdatesBehaviorEnumSchema),
  notifySchemaChanges: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`. If omitted, it is true when the workspace's `connectionUpdate` settings have email or webhook enabled. Otherwise it is false.",
    }),
  ),
  status: Schema.optionalKey(ConnectionStatusEnumSchema),
  tags: Schema.optionalKey(Schema.Array(TagSchema)),
}).annotate({ identifier: 'ConnectionCreateRequest' })

export type ConnectionCreateRequest = Schema.Schema.Type<typeof ConnectionCreateRequestSchema>

export const NamespaceDefinitionEnumNoDefaultSchema = Schema.Literals([
  'source',
  'destination',
  'custom_format',
])
  .annotate({ description: 'Define the location where the data will be stored in the destination' })
  .annotate({ identifier: 'NamespaceDefinitionEnumNoDefault' })

export type NamespaceDefinitionEnumNoDefault = Schema.Schema.Type<
  typeof NamespaceDefinitionEnumNoDefaultSchema
>

export const NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema = Schema.Literals([
  'ignore',
  'disable_connection',
  'propagate_columns',
  'propagate_fully',
])
  .annotate({
    description:
      'Set how Airbyte handles syncs when it detects a non-breaking schema change in the source',
  })
  .annotate({ identifier: 'NonBreakingSchemaUpdatesBehaviorEnumNoDefault' })

export type NonBreakingSchemaUpdatesBehaviorEnumNoDefault = Schema.Schema.Type<
  typeof NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema
>

export const ConnectionPatchRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional name of the connection' }),
  ),
  configurations: Schema.optionalKey(StreamConfigurationsSchema),
  schedule: Schema.optionalKey(AirbyteApiConnectionScheduleSchema),
  dataResidency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
  namespaceDefinition: Schema.optionalKey(NamespaceDefinitionEnumNoDefaultSchema),
  namespaceFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Used when namespaceDefinition is 'custom_format'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      jsonSchemaExamples: ['${SOURCE_NAMESPACE}'],
    }),
  ),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination (ex. “airbyte_” causes “projects” => “airbyte_projects”).',
    }),
  ),
  nonBreakingSchemaUpdatesBehavior: Schema.optionalKey(
    NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema,
  ),
  notifySchemaChanges: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`.",
    }),
  ),
  status: Schema.optionalKey(ConnectionStatusEnumSchema),
  tags: Schema.optionalKey(Schema.Array(TagSchema)),
}).annotate({ identifier: 'ConnectionPatchRequest' })

export type ConnectionPatchRequest = Schema.Schema.Type<typeof ConnectionPatchRequestSchema>

export const JobCreateRequestSchema = Schema.Struct({
  connectionId: Schema.String.check(Schema.isUUID()),
  jobType: JobTypeEnumSchema,
})
  .annotate({
    description: 'Creates a new Job from the configuration provided in the request body.',
    jsonSchemaExamples: [{ connectionId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826', jobType: 'sync' }],
  })
  .annotate({ identifier: 'JobCreateRequest' })

export type JobCreateRequest = Schema.Schema.Type<typeof JobCreateRequestSchema>

export const FusionSearchStreamSelectorSchema = Schema.StructWithRest(
  Schema.Struct({
    source_id: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Required for destination search; must match the route for source search.',
      }),
    ),
    namespace: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Stream namespace, preserved as supplied without normalizing null or empty values.',
      }),
    ),
    stream_name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
    fields: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ),
        ),
      ).annotate({
        description:
          'Projects entity_data only. Null returns all fields; empty returns an empty object. Context may include other indexed fields.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['source_id', 'namespace', 'stream_name', 'fields'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'FusionSearchStreamSelector' })

export type FusionSearchStreamSelector = Schema.Schema.Type<typeof FusionSearchStreamSelectorSchema>

export const FusionSearchRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['keyword', 'semantic', 'hybrid']),
    prompt: Schema.String.check(
      Schema.isPattern(/\S/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    ),
    limit: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
    max_context_chars: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(32768),
        ),
      ),
    ),
    min_similarity: Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)),
    ).pipe(Schema.withDecodingDefault(Effect.succeed(0.25))),
    max_similarity_diff: Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(2)),
    ).pipe(Schema.withDecodingDefault(Effect.succeed(0.15))),
    lookback_s: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(316224000),
        ),
      ),
    ),
    streams: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(FusionSearchStreamSelectorSchema).check(Schema.isMaxLength(64)),
      ).annotate({
        description: 'Null or omission searches all eligible streams; empty searches none.',
      }),
    ),
    destination_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'type',
          'prompt',
          'limit',
          'max_context_chars',
          'min_similarity',
          'max_similarity_diff',
          'lookback_s',
          'streams',
          'destination_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'FusionSearchRequest' })

export type FusionSearchRequest = Schema.Schema.Type<typeof FusionSearchRequestSchema>

export const FusionSearchHitSchema = Schema.Struct({
  source_id: Schema.String.check(Schema.isUUID()),
  stream_name: Schema.String,
  entity_id: Schema.String,
  entity_data: Schema.Unknown,
  score: Schema.Number,
  context: Schema.NullOr(Schema.String),
}).annotate({ identifier: 'FusionSearchHit' })

export type FusionSearchHit = Schema.Schema.Type<typeof FusionSearchHitSchema>

export const FusionSearchSegmentVersionSchema = Schema.Struct({
  segment_id: Schema.String.check(Schema.isUUID()),
  serving_version: Schema.NullOr(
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
  ).annotate({
    description: 'Published version of this active segment, or null before publication.',
  }),
}).annotate({ identifier: 'FusionSearchSegmentVersion' })

export type FusionSearchSegmentVersion = Schema.Schema.Type<typeof FusionSearchSegmentVersionSchema>

export const FusionSearchIndexMetadataSchema = Schema.Struct({
  index_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  segment_versions: Schema.optionalKey(Schema.Array(FusionSearchSegmentVersionSchema)),
  source_id: Schema.String.check(Schema.isUUID()),
  destination_id: Schema.String.check(Schema.isUUID()),
  namespace: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Stream namespace, preserved as supplied without normalizing null or empty values.',
    }),
  ),
  stream_name: Schema.String,
  index_name: Schema.String,
  error: Schema.NullOr(Schema.String),
  search_time_ms: Schema.Union([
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
}).annotate({ identifier: 'FusionSearchIndexMetadata' })

export type FusionSearchIndexMetadata = Schema.Schema.Type<typeof FusionSearchIndexMetadataSchema>

export const FusionSearchResponseSchema = Schema.Struct({
  hits: Schema.Array(FusionSearchHitSchema),
  metadata: Schema.Array(FusionSearchIndexMetadataSchema),
  response_time_ms: Schema.Union([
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
}).annotate({ identifier: 'FusionSearchResponse' })

export type FusionSearchResponse = Schema.Schema.Type<typeof FusionSearchResponseSchema>

export const FusionSearchStatusBackfillSchema = Schema.Struct({
  backfill_start_time: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  expected_total_records: Schema.Union([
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
  collected_records: Schema.Union([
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
  indexed_records: Schema.Union([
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
  started_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  completed_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  failed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  cancelled_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  status: Schema.Literals(['starting', 'running', 'finalizing', 'complete', 'failed', 'cancelled']),
  error_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Why a failed run failed: a destination cause such as `nothing_to_backfill`, otherwise `system_error`; null unless failed.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The failure's code with a fixed explanation. Warehouse error text is never included; null unless failed.",
    }),
  ),
}).annotate({ identifier: 'FusionSearchStatusBackfill' })

export type FusionSearchStatusBackfill = Schema.Schema.Type<typeof FusionSearchStatusBackfillSchema>

export const FusionSearchStatusGapsSchema = Schema.Struct({
  count: Schema.Union([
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
        'Minibatches of synced input whose records have not reached the searchable index version.',
    }),
  stuck: Schema.Union([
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
        'Gaps the backend no longer retries on its own; they need an operator replay or a backfill.',
    }),
  oldest_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: "When the oldest gap's input first arrived for indexing; null without gaps.",
  }),
}).annotate({ identifier: 'FusionSearchStatusGaps' })

export type FusionSearchStatusGaps = Schema.Schema.Type<typeof FusionSearchStatusGapsSchema>

export const FusionSearchStatusPublicationHoldSchema = Schema.Struct({
  since: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'When search started serving an older version while a newer one waits for optimization.',
  }),
  reason: Schema.NullOr(Schema.String).annotate({
    description: 'Why the newer version waits, e.g. `fts_unindexed` or `vector_unindexed`.',
  }),
}).annotate({ identifier: 'FusionSearchStatusPublicationHold' })

export type FusionSearchStatusPublicationHold = Schema.Schema.Type<
  typeof FusionSearchStatusPublicationHoldSchema
>

export const FusionSearchStatusIndexSchema = Schema.Struct({
  index_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  segment_versions: Schema.optionalKey(Schema.Array(FusionSearchSegmentVersionSchema)),
  type: Schema.Literals(['keyword', 'semantic']),
  name: Schema.NullOr(Schema.String),
  indexed_records: Schema.Union([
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
  physical_rows: Schema.Union([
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
  optimized_physical_rows: Schema.Union([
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
  updated_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  status: Schema.Literals(['backfilling', 'updating', 'optimizing', 'truncating', 'idle']),
  storage_size_mb: Schema.Number,
  stats_error: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Set when the counts are approximate: `stored_totals_missing` when the index has no complete stored totals (counts are zeros), or, with live stats, the executor's error for the index (counts fall back to the stored totals, or zeros).",
    }),
  ),
  gaps: Schema.optionalKey(FusionSearchStatusGapsSchema),
  publication_held: Schema.optionalKey(
    Schema.NullOr(FusionSearchStatusPublicationHoldSchema).annotate({
      description:
        'Set while newly synced records are indexed but not yet searchable, until optimization finishes or a time cap passes. With several segments, the earliest of their holds.',
    }),
  ),
  held_records: Schema.optionalKey(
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
          'Records written to a held (not yet searchable) version beyond the published one, summed over segments; 0 when nothing is held. A segment whose held or published count is not measured yet adds 0.',
      }),
  ),
  segments: Schema.optionalKey(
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
        description: "The index's active hash segments; each is a dataset the totals above add up.",
      }),
  ),
}).annotate({ identifier: 'FusionSearchStatusIndex' })

export type FusionSearchStatusIndex = Schema.Schema.Type<typeof FusionSearchStatusIndexSchema>

export const FusionSearchStatusStreamSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.String,
  needs_backfill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The destination warehouse already held this stream's table when indexing was enabled on its connection, and that history is not indexed yet: set until a backfill run of the stream completes. Turning indexing on does not start one; `backfill` tells a requested or running backfill from none. A flagged stream is listed even before it has an index.",
    }),
  ),
  backfill: Schema.NullOr(FusionSearchStatusBackfillSchema).annotate({
    description: 'Null when backfill is disabled.',
  }),
  indexes: Schema.Array(FusionSearchStatusIndexSchema),
  gaps: Schema.optionalKey(
    FusionSearchStatusGapsSchema.annotate({
      description: 'The gaps of every index of the stream.',
    }),
  ),
}).annotate({ identifier: 'FusionSearchStatusStream' })

export type FusionSearchStatusStream = Schema.Schema.Type<typeof FusionSearchStatusStreamSchema>

export const FusionSearchStatusSourceSchema = Schema.Struct({
  source_id: Schema.String.check(Schema.isUUID()),
  destination_id: Schema.String.check(Schema.isUUID()),
  connection_id: Schema.String.check(Schema.isUUID()),
  needs_backfill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "At least one of the connection's streams needs a backfill (see each stream's needs_backfill): history found when indexing was enabled on the connection that no completed backfill run has indexed yet.",
    }),
  ),
  streams: Schema.Array(FusionSearchStatusStreamSchema),
  gaps: Schema.optionalKey(
    FusionSearchStatusGapsSchema.annotate({
      description: "The gaps of every index of the connection's streams.",
    }),
  ),
}).annotate({ identifier: 'FusionSearchStatusSource' })

export type FusionSearchStatusSource = Schema.Schema.Type<typeof FusionSearchStatusSourceSchema>

export const FusionSearchStatusDestinationSchema = Schema.Struct({
  destination_id: Schema.String.check(Schema.isUUID()),
  needs_backfill: Schema.Boolean.annotate({
    description:
      'Existing destination tables were found when indexing was enabled; request a backfill to index that history. Turning indexing on does not start one. Set while any indexing-enabled connection to the destination has a stream that needs a backfill.',
  }),
}).annotate({ identifier: 'FusionSearchStatusDestination' })

export type FusionSearchStatusDestination = Schema.Schema.Type<
  typeof FusionSearchStatusDestinationSchema
>

export const FusionSearchStatusResponseSchema = Schema.Struct({
  sources: Schema.Array(FusionSearchStatusSourceSchema),
  destinations: Schema.optionalKey(
    Schema.Array(FusionSearchStatusDestinationSchema).annotate({
      description:
        "The destinations of the listed connections and of the status's actor's enabled connections.",
    }),
  ),
}).annotate({ identifier: 'FusionSearchStatusResponse' })

export type FusionSearchStatusResponse = Schema.Schema.Type<typeof FusionSearchStatusResponseSchema>

export const FusionConnectionBackfillRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    streams: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      )
        .check(Schema.isMinLength(1))
        .annotate({
          description:
            "Distinct stream names to backfill, one run each. Omitted means every stream the connection's catalog selects.",
        }),
    ),
    start_time: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'Backfill only rows whose cursor field (a top-level timestamp or date) is at or after this time; streams without such a cursor are backfilled in full. Omitted or null, the whole history. Regular syncs index all data regardless.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['streams', 'start_time'].includes(key)),
    ),
  )
  .annotate({ identifier: 'FusionConnectionBackfillRequest' })

export type FusionConnectionBackfillRequest = Schema.Schema.Type<
  typeof FusionConnectionBackfillRequestSchema
>

export const FusionConnectionBackfillRunSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  stream_name: Schema.String,
  connection_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  source_id: Schema.String.check(Schema.isUUID()),
  destination_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  workspace_id: Schema.String.check(Schema.isUUID()),
  requested_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  started_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  completed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  failed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  cancel_requested_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  cancelled_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  expected_total_rows: Schema.optionalKey(
    Schema.NullOr(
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
  ),
  error: Schema.optionalKey(Schema.NullOr(Schema.String)),
})
  .annotate({
    description:
      'Allowlisted fields from Agents\' backfill coordinator record. job_id, async_job_id, and the previous_run_* coordinator internals are never exposed, and error is reduced to its code (the text before ": ", or null), so free-form worker error text never reaches the caller.',
  })
  .annotate({ identifier: 'FusionConnectionBackfillRun' })

export type FusionConnectionBackfillRun = Schema.Schema.Type<
  typeof FusionConnectionBackfillRunSchema
>

export const FusionConnectionBackfillStreamOutcomeSchema = Schema.Struct({
  stream_name: Schema.String,
  outcome: Schema.Literals(['requested', 'running', 'failed']),
  run_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  backfill: FusionConnectionBackfillRunSchema,
}).annotate({ identifier: 'FusionConnectionBackfillStreamOutcome' })

export type FusionConnectionBackfillStreamOutcome = Schema.Schema.Type<
  typeof FusionConnectionBackfillStreamOutcomeSchema
>

export const FusionConnectionBackfillResponseSchema = Schema.Struct({
  streams: Schema.Array(FusionConnectionBackfillStreamOutcomeSchema).annotate({
    description: 'Per-stream outcome.',
  }),
}).annotate({ identifier: 'FusionConnectionBackfillResponse' })

export type FusionConnectionBackfillResponse = Schema.Schema.Type<
  typeof FusionConnectionBackfillResponseSchema
>

export const SourceExecuteParamsSchema = Schema.Struct({})
  .annotate({
    description:
      'Connector-specific JSON parameters, preserving nested nulls. Defaults to an empty object when omitted.',
  })
  .annotate({ identifier: 'SourceExecuteParams' })

export type SourceExecuteParams = Schema.Schema.Type<typeof SourceExecuteParamsSchema>

export const SourceExecuteRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    entity: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    action: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        'Direct read action, such as get, list or api_search, when supported by the connector.',
    }),
    params: Schema.optionalKey(SourceExecuteParamsSchema),
    select_fields: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Dot-path field allowlist. Takes precedence over exclude_fields.',
      }),
    ),
    exclude_fields: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Dot-path fields to omit when select_fields is not provided.',
      }),
    ),
    skip_truncation: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
      { description: 'Disable truncation of long text fields in list and api_search responses.' },
    ),
    intent: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 512, {
            expected: 'a string of at most 512 characters',
          }),
        ),
      ).annotate({ description: 'Caller-provided purpose recorded with execution auditing.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'entity',
          'action',
          'params',
          'select_fields',
          'exclude_fields',
          'skip_truncation',
          'intent',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SourceExecuteRequest' })

export type SourceExecuteRequest = Schema.Schema.Type<typeof SourceExecuteRequestSchema>

export const SourceExecuteDataSchema = Schema.NullOr(Schema.Unknown)
  .annotate({
    description:
      'Opaque JSON result, including objects, arrays, scalars or null. Nested values and null-valued properties are preserved.',
  })
  .annotate({ identifier: 'SourceExecuteData' })

export type SourceExecuteData = Schema.Schema.Type<typeof SourceExecuteDataSchema>

export const SourceExecuteMetaSchema = Schema.Struct({})
  .annotate({
    description:
      'Opaque connector metadata, including pagination cursors when supplied by the connector. Nested values and null-valued properties are preserved.',
  })
  .annotate({ identifier: 'SourceExecuteMeta' })

export type SourceExecuteMeta = Schema.Schema.Type<typeof SourceExecuteMetaSchema>

export const SourceExecuteResponseSchema = Schema.Struct({
  data: SourceExecuteDataSchema,
  meta: Schema.optionalKey(SourceExecuteMetaSchema),
}).annotate({ identifier: 'SourceExecuteResponse' })

export type SourceExecuteResponse = Schema.Schema.Type<typeof SourceExecuteResponseSchema>

export const DestinationExecuteParamsSchema = Schema.Struct({})
  .annotate({
    description:
      'Connector-specific JSON parameters, preserving nested nulls. Defaults to an empty object when omitted.',
  })
  .annotate({ identifier: 'DestinationExecuteParams' })

export type DestinationExecuteParams = Schema.Schema.Type<typeof DestinationExecuteParamsSchema>

export const DestinationExecuteRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    entity: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    action: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Read-only destination action, such as sql_select.' }),
    params: Schema.optionalKey(DestinationExecuteParamsSchema),
    select_fields: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Dot-path field allowlist. Takes precedence over exclude_fields.',
      }),
    ),
    exclude_fields: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Dot-path fields to omit when select_fields is not provided.',
      }),
    ),
    skip_truncation: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
      { description: 'Disable truncation of long text fields in query results.' },
    ),
    intent: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 512, {
            expected: 'a string of at most 512 characters',
          }),
        ),
      ).annotate({ description: 'Caller-provided purpose recorded with execution auditing.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'entity',
          'action',
          'params',
          'select_fields',
          'exclude_fields',
          'skip_truncation',
          'intent',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DestinationExecuteRequest' })

export type DestinationExecuteRequest = Schema.Schema.Type<typeof DestinationExecuteRequestSchema>

export const DestinationExecuteDataSchema = Schema.NullOr(Schema.Unknown)
  .annotate({
    description:
      'Opaque JSON result, including objects, arrays, scalars or null. Nested values and null-valued properties are preserved.',
  })
  .annotate({ identifier: 'DestinationExecuteData' })

export type DestinationExecuteData = Schema.Schema.Type<typeof DestinationExecuteDataSchema>

export const DestinationExecuteMetaSchema = Schema.Struct({})
  .annotate({
    description:
      'Opaque connector metadata, including pagination cursors when supplied by the connector. Nested values and null-valued properties are preserved.',
  })
  .annotate({ identifier: 'DestinationExecuteMeta' })

export type DestinationExecuteMeta = Schema.Schema.Type<typeof DestinationExecuteMetaSchema>

export const DestinationExecuteResponseSchema = Schema.Struct({
  data: DestinationExecuteDataSchema,
  meta: Schema.optionalKey(DestinationExecuteMetaSchema),
}).annotate({ identifier: 'DestinationExecuteResponse' })

export type DestinationExecuteResponse = Schema.Schema.Type<typeof DestinationExecuteResponseSchema>

export const SkillDocsResponseSchema = Schema.Unknown.annotate({ identifier: 'SkillDocsResponse' })

export type SkillDocsResponse = Schema.Schema.Type<typeof SkillDocsResponseSchema>

export const SourceExecuteProblemSchema = Schema.Struct({
  status: Schema.Number.check(Schema.isInt()),
  type: Schema.String,
  title: Schema.String,
  detail: Schema.String,
  documentationUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  data: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
}).annotate({ identifier: 'SourceExecuteProblem' })

export type SourceExecuteProblem = Schema.Schema.Type<typeof SourceExecuteProblemSchema>

export const SourceCreateRequestSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the source e.g. dev-mysql-instance.' }),
  definitionId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The UUID of the connector definition. One of configuration.sourceType or definitionId must be provided.',
    }),
  ),
  workspaceId: Schema.String.check(Schema.isUUID()),
  configuration: SourceConfigurationSchema,
  secretId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional secretID obtained through the  OAuth redirect flow.',
    }),
  ),
  resourceAllocation: Schema.optionalKey(ScopedResourceRequirementsSchema),
}).annotate({ identifier: 'SourceCreateRequest' })

export type SourceCreateRequest = Schema.Schema.Type<typeof SourceCreateRequestSchema>

export const SourcePutRequestSchema = Schema.Struct({
  name: Schema.String,
  configuration: SourceConfigurationSchema,
  resourceAllocation: Schema.optionalKey(ScopedResourceRequirementsSchema),
}).annotate({ identifier: 'SourcePutRequest' })

export type SourcePutRequest = Schema.Schema.Type<typeof SourcePutRequestSchema>

export const SourcePatchRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My source'] })),
  workspaceId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  configuration: Schema.optionalKey(SourceConfigurationSchema),
  secretId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional secretID obtained through the  OAuth redirect flow.',
    }),
  ),
  resourceAllocation: Schema.optionalKey(ScopedResourceRequirementsSchema),
}).annotate({ identifier: 'SourcePatchRequest' })

export type SourcePatchRequest = Schema.Schema.Type<typeof SourcePatchRequestSchema>

export const TagCreateRequestSchema = Schema.Struct({
  name: Schema.String,
  color: Schema.String,
  workspaceId: WorkspaceIdSchema,
}).annotate({ identifier: 'TagCreateRequest' })

export type TagCreateRequest = Schema.Schema.Type<typeof TagCreateRequestSchema>

export const TagPatchRequestSchema = Schema.Struct({
  name: Schema.String,
  color: Schema.String,
}).annotate({ identifier: 'TagPatchRequest' })

export type TagPatchRequest = Schema.Schema.Type<typeof TagPatchRequestSchema>

export const InitiateOauthRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the source to authenticate to. Deprecated - use sourceType instead.',
    }),
  ),
  sourceType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the source to authenticate to' }),
  ),
  redirectUrl: Schema.String.annotate({
    description:
      'Redirect target after OAuth callback. In `api` mode, callback includes `secret_id`, `state`, `workspace_id`, and `definition_id`. In `webapp` mode, callback forwards all provider callback query params.',
  }),
  clientType: Schema.optionalKey(
    Schema.Literals(['api', 'webapp']).annotate({
      description:
        'OAuth callback mode. `api` is default when omitted. `webapp` forwards provider callback query params and does not create a secret during callback.',
    }),
  ),
  workspaceId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The workspace to create the secret and eventually the full source.',
  }),
  oAuthInputConfiguration: Schema.optionalKey(
    OAuthInputConfigurationSchema.annotate({
      description: 'Input configuration for OAuth required by some sources.',
    }),
  ),
  requestedScopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
    }),
  ),
  requestedOptionalScopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        redirectUrl: 'https://cloud.airbyte.io/v1/api/oauth/callback',
        workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
        destinationId: '3d93b16c-ff5f-421c-8908-5a3c82088f14',
      },
    ],
  })
  .annotate({ identifier: 'InitiateOauthRequest' })

export type InitiateOauthRequest = Schema.Schema.Type<typeof InitiateOauthRequestSchema>

export const ActorTypeEnumSchema = Schema.Literals(['source', 'destination'])
  .annotate({ description: "Whether you're setting this override for a source or destination" })
  .annotate({ identifier: 'ActorTypeEnum' })

export type ActorTypeEnum = Schema.Schema.Type<typeof ActorTypeEnumSchema>

export const OAuthCredentialsConfigurationSchema = Schema.Struct({})
  .annotate({
    description:
      'The configuration for this source/destination based on the OAuth section of the relevant specification.',
    jsonSchemaExamples: [
      {
        credentials: {
          client_id: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
          client_secret: 'shhhhhh',
        },
      },
    ],
  })
  .annotate({ identifier: 'OAuthCredentialsConfiguration' })

export type OAuthCredentialsConfiguration = Schema.Schema.Type<
  typeof OAuthCredentialsConfigurationSchema
>

export const WorkspaceOAuthCredentialsRequestSchema = Schema.Struct({
  actorType: ActorTypeEnumSchema,
  name: Schema.String.annotate({ description: 'The name of the source i.e. google-ads' }),
  configuration: OAuthCredentialsConfigurationSchema,
})
  .annotate({ description: 'POST body for creating/updating workspace level OAuth credentials' })
  .annotate({ identifier: 'WorkspaceOAuthCredentialsRequest' })

export type WorkspaceOAuthCredentialsRequest = Schema.Schema.Type<
  typeof WorkspaceOAuthCredentialsRequestSchema
>

export const OrganizationOAuthCredentialsRequestSchema = Schema.Struct({
  actorType: ActorTypeEnumSchema,
  name: Schema.String.annotate({ description: 'The name of the source i.e. google-ads' }),
  configuration: OAuthCredentialsConfigurationSchema,
})
  .annotate({ description: 'POST body for creating/updating organization level OAuth credentials' })
  .annotate({ identifier: 'OrganizationOAuthCredentialsRequest' })

export type OrganizationOAuthCredentialsRequest = Schema.Schema.Type<
  typeof OrganizationOAuthCredentialsRequestSchema
>

export const ScheduleTypeWithBasicEnumSchema = Schema.Literals([
  'manual',
  'cron',
  'basic',
]).annotate({ identifier: 'ScheduleTypeWithBasicEnum' })

export type ScheduleTypeWithBasicEnum = Schema.Schema.Type<typeof ScheduleTypeWithBasicEnumSchema>

export const ConnectionScheduleResponseSchema = Schema.Struct({
  scheduleType: ScheduleTypeWithBasicEnumSchema,
  cronExpression: Schema.optionalKey(Schema.String),
  basicTiming: Schema.optionalKey(Schema.String),
})
  .annotate({
    description: 'schedule for when the the connection should run, per the schedule type',
  })
  .annotate({ identifier: 'ConnectionScheduleResponse' })

export type ConnectionScheduleResponse = Schema.Schema.Type<typeof ConnectionScheduleResponseSchema>

export const ConnectionResponseSchema = Schema.Struct({
  connectionId: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
  sourceId: Schema.String.check(Schema.isUUID()),
  destinationId: Schema.String.check(Schema.isUUID()),
  workspaceId: Schema.String.check(Schema.isUUID()),
  status: ConnectionStatusEnumSchema,
  schedule: ConnectionScheduleResponseSchema,
  nonBreakingSchemaUpdatesBehavior: Schema.optionalKey(NonBreakingSchemaUpdatesBehaviorEnumSchema),
  notifySchemaChanges: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`.",
    }),
  ),
  namespaceDefinition: Schema.optionalKey(NamespaceDefinitionEnumSchema),
  namespaceFormat: Schema.optionalKey(Schema.String),
  prefix: Schema.optionalKey(Schema.String),
  configurations: StreamConfigurationsSchema,
  createdAt: Schema.Union([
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
  tags: Schema.Array(TagSchema),
  statusReason: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Provides details of a single connection.' })
  .annotate({ identifier: 'ConnectionResponse' })

export type ConnectionResponse = Schema.Schema.Type<typeof ConnectionResponseSchema>

export const DestinationResponseSchema = Schema.Struct({
  destinationId: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
  destinationType: Schema.String,
  definitionId: Schema.String.check(Schema.isUUID()),
  workspaceId: Schema.String.check(Schema.isUUID()),
  configuration: DestinationConfigurationSchema,
  createdAt: Schema.Union([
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
  resourceAllocation: Schema.optionalKey(ScopedResourceRequirementsSchema),
})
  .annotate({
    description: 'Provides details of a single destination.',
    jsonSchemaExamples: [
      {
        destinationId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        name: 'Analytics Team Postgres',
        destinationType: 'postgres',
        workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
        definitionId: '321d9b60-11d1-44cb-8c92-c246d53bf98e',
      },
    ],
  })
  .annotate({ identifier: 'DestinationResponse' })

export type DestinationResponse = Schema.Schema.Type<typeof DestinationResponseSchema>

export const SourceResponseSchema = Schema.Struct({
  sourceId: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
  sourceType: Schema.String,
  definitionId: Schema.String.check(Schema.isUUID()),
  workspaceId: Schema.String.check(Schema.isUUID()),
  configuration: SourceConfigurationSchema,
  createdAt: Schema.Union([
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
  resourceAllocation: Schema.optionalKey(ScopedResourceRequirementsSchema),
})
  .annotate({
    description: 'Provides details of a single source.',
    jsonSchemaExamples: [
      {
        sourceId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        name: 'Analytics Team Postgres',
        sourceType: 'postgres',
        workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
        definitionId: '321d9b60-11d1-44cb-8c92-c246d53bf98e',
      },
    ],
  })
  .annotate({ identifier: 'SourceResponse' })

export type SourceResponse = Schema.Schema.Type<typeof SourceResponseSchema>

export const ConnectorTypeSchema = Schema.Literals(['source', 'destination']).annotate({
  identifier: 'ConnectorType',
})

export type ConnectorType = Schema.Schema.Type<typeof ConnectorTypeSchema>

export const ConnectorDefinitionResponseSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
  connectorDefinitionType: ConnectorTypeSchema,
  version: Schema.String,
})
  .annotate({
    description: 'Provides details of a single connector definition.',
    jsonSchemaExamples: [
      {
        id: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        name: 'Postgres',
        connectorDefinnitionType: 'source',
        version: '0.2.0',
      },
    ],
  })
  .annotate({ identifier: 'ConnectorDefinitionResponse' })

export type ConnectorDefinitionResponse = Schema.Schema.Type<
  typeof ConnectorDefinitionResponseSchema
>

export const TagResponseSchema = Schema.Struct({
  tagId: TagIdSchema,
  name: Schema.String,
  color: Schema.String.annotate({ description: 'A hexadecimal color value' }),
  workspaceId: WorkspaceIdSchema,
})
  .annotate({
    description: 'Provides details of a single tag.',
    jsonSchemaExamples: [
      {
        tagId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        name: 'Analytics Team',
        color: 'FF5733',
        workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
      },
    ],
  })
  .annotate({ identifier: 'TagResponse' })

export type TagResponse = Schema.Schema.Type<typeof TagResponseSchema>

export const DestinationCreateRequestSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the destination e.g. dev-mysql-instance.' }),
  definitionId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The UUID of the connector definition. One of configuration.destinationType or definitionId must be provided.',
    }),
  ),
  workspaceId: Schema.String.check(Schema.isUUID()),
  configuration: DestinationConfigurationSchema,
  resourceAllocation: Schema.optionalKey(ScopedResourceRequirementsSchema),
}).annotate({ identifier: 'DestinationCreateRequest' })

export type DestinationCreateRequest = Schema.Schema.Type<typeof DestinationCreateRequestSchema>

export const DestinationPatchRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  configuration: Schema.optionalKey(DestinationConfigurationSchema),
  resourceAllocation: Schema.optionalKey(ScopedResourceRequirementsSchema),
}).annotate({ identifier: 'DestinationPatchRequest' })

export type DestinationPatchRequest = Schema.Schema.Type<typeof DestinationPatchRequestSchema>

export const DestinationPutRequestSchema = Schema.Struct({
  name: Schema.String,
  configuration: DestinationConfigurationSchema,
  resourceAllocation: Schema.optionalKey(ScopedResourceRequirementsSchema),
}).annotate({ identifier: 'DestinationPutRequest' })

export type DestinationPutRequest = Schema.Schema.Type<typeof DestinationPutRequestSchema>

export const WorkspaceCreateRequestSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the workspace' }),
  organizationId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'ID of organization to add workspace to.',
    }),
  ),
  notifications: Schema.optionalKey(NotificationsConfigSchema),
  regionId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ identifier: 'WorkspaceCreateRequest' })

export type WorkspaceCreateRequest = Schema.Schema.Type<typeof WorkspaceCreateRequestSchema>

export const WorkspaceUpdateRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the workspace' })),
  notifications: Schema.optionalKey(NotificationsConfigSchema),
  regionId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ identifier: 'WorkspaceUpdateRequest' })

export type WorkspaceUpdateRequest = Schema.Schema.Type<typeof WorkspaceUpdateRequestSchema>

export const WorkspaceResponseSchema = Schema.Struct({
  workspaceId: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
  dataResidency: Schema.String,
  notifications: NotificationsConfigSchema,
})
  .annotate({ description: 'Provides details of a single workspace.' })
  .annotate({ identifier: 'WorkspaceResponse' })

export type WorkspaceResponse = Schema.Schema.Type<typeof WorkspaceResponseSchema>

export const UserResponseSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the user' }),
  id: UserIdSchema,
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
})
  .annotate({ description: 'Provides details of a single user in an organization.' })
  .annotate({ identifier: 'UserResponse' })

export type UserResponse = Schema.Schema.Type<typeof UserResponseSchema>

export const UsersResponseSchema = Schema.Struct({ data: Schema.Array(UserResponseSchema) })
  .annotate({ description: 'List/Array of multiple users in an organization' })
  .annotate({ identifier: 'UsersResponse' })

export type UsersResponse = Schema.Schema.Type<typeof UsersResponseSchema>

export const PermissionCreateRequestSchema = Schema.Struct({
  permissionType: PublicPermissionTypeSchema,
  userId: UserIdSchema,
  workspaceId: Schema.optionalKey(WorkspaceIdSchema),
  organizationId: Schema.optionalKey(OrganizationIdSchema),
}).annotate({ identifier: 'PermissionCreateRequest' })

export type PermissionCreateRequest = Schema.Schema.Type<typeof PermissionCreateRequestSchema>

export const PermissionUpdateRequestSchema = Schema.Struct({
  permissionType: PermissionTypeSchema,
}).annotate({ identifier: 'PermissionUpdateRequest' })

export type PermissionUpdateRequest = Schema.Schema.Type<typeof PermissionUpdateRequestSchema>

export const PermissionResponseSchema = Schema.Struct({
  permissionId: Schema.String.check(Schema.isUUID()),
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  workspaceId: Schema.optionalKey(WorkspaceIdSchema),
  organizationId: Schema.optionalKey(OrganizationIdSchema),
})
  .annotate({ description: 'Provides details of a single permission.' })
  .annotate({ identifier: 'PermissionResponse' })

export type PermissionResponse = Schema.Schema.Type<typeof PermissionResponseSchema>

export const PermissionScopeSchema = Schema.Literals(['workspace', 'organization', 'none'])
  .annotate({ description: 'Scope of a single permission, e.g. workspace, organization' })
  .annotate({ identifier: 'PermissionScope' })

export type PermissionScope = Schema.Schema.Type<typeof PermissionScopeSchema>

export const PermissionResponseReadSchema = Schema.Struct({
  permissionId: Schema.String.check(Schema.isUUID()),
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  scopeId: Schema.String.check(Schema.isUUID()),
  scope: PermissionScopeSchema,
})
  .annotate({ description: 'Reformat PermissionResponse with permission scope' })
  .annotate({ identifier: 'PermissionResponseRead' })

export type PermissionResponseRead = Schema.Schema.Type<typeof PermissionResponseReadSchema>

export const PermissionsResponseSchema = Schema.Struct({
  data: Schema.Array(PermissionResponseReadSchema),
})
  .annotate({ description: 'List/Array of multiple permissions' })
  .annotate({ identifier: 'PermissionsResponse' })

export type PermissionsResponse = Schema.Schema.Type<typeof PermissionsResponseSchema>

export const GroupReadSchema = Schema.Struct({
  groupId: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  organizationId: Schema.String.check(Schema.isUUID()),
  memberCount: Schema.Union([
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
}).annotate({ identifier: 'GroupRead' })

export type GroupRead = Schema.Schema.Type<typeof GroupReadSchema>

export const GroupReadListSchema = Schema.Struct({
  groups: Schema.Array(GroupReadSchema),
}).annotate({ identifier: 'GroupReadList' })

export type GroupReadList = Schema.Schema.Type<typeof GroupReadListSchema>

export const GroupCreateSchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ),
}).annotate({ identifier: 'GroupCreate' })

export type GroupCreate = Schema.Schema.Type<typeof GroupCreateSchema>

export const GroupUpdateSchema = Schema.Struct({
  groupId: Schema.String.check(Schema.isUUID()),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'GroupUpdate' })

export type GroupUpdate = Schema.Schema.Type<typeof GroupUpdateSchema>

export const GroupIdRequestBodySchema = Schema.Struct({
  groupId: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'GroupIdRequestBody' })

export type GroupIdRequestBody = Schema.Schema.Type<typeof GroupIdRequestBodySchema>

export const GroupMemberReadSchema = Schema.Struct({
  memberId: Schema.String.check(Schema.isUUID()),
  groupId: Schema.String.check(Schema.isUUID()),
  userId: Schema.String.check(Schema.isUUID()),
  userEmail: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ),
  userName: Schema.String,
}).annotate({ identifier: 'GroupMemberRead' })

export type GroupMemberRead = Schema.Schema.Type<typeof GroupMemberReadSchema>

export const GroupMemberReadListSchema = Schema.Struct({
  members: Schema.Array(GroupMemberReadSchema),
}).annotate({ identifier: 'GroupMemberReadList' })

export type GroupMemberReadList = Schema.Schema.Type<typeof GroupMemberReadListSchema>

export const GroupMemberRequestBodySchema = Schema.Struct({
  groupId: Schema.String.check(Schema.isUUID()),
  userId: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'GroupMemberRequestBody' })

export type GroupMemberRequestBody = Schema.Schema.Type<typeof GroupMemberRequestBodySchema>

export const GroupResponseSchema = Schema.Struct({
  groupId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The ID of the group' }),
  name: Schema.String.annotate({ description: 'The name of the group' }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Optional description of the group' }),
  ),
  organizationId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the organization the group belongs to',
  }),
  memberCount: Schema.Union([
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
    .annotate({ description: 'The number of members in the group' }),
})
  .annotate({ description: 'Provides details of a single group' })
  .annotate({ identifier: 'GroupResponse' })

export type GroupResponse = Schema.Schema.Type<typeof GroupResponseSchema>

export const GroupsResponseSchema = Schema.Struct({
  data: Schema.Array(GroupResponseSchema),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Link to the next page of results' }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Link to the previous page of results' }),
  ),
})
  .annotate({ description: 'List/Array of multiple groups' })
  .annotate({ identifier: 'GroupsResponse' })

export type GroupsResponse = Schema.Schema.Type<typeof GroupsResponseSchema>

export const GroupCreateRequestSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the group' }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Optional description of the group' }),
  ),
  organizationId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the organization the group belongs to',
  }),
})
  .annotate({ description: 'Request body for creating a group' })
  .annotate({ identifier: 'GroupCreateRequest' })

export type GroupCreateRequest = Schema.Schema.Type<typeof GroupCreateRequestSchema>

export const GroupUpdateRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The updated name of the group' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The updated description of the group' }),
  ),
})
  .annotate({ description: 'Request body for updating a group' })
  .annotate({ identifier: 'GroupUpdateRequest' })

export type GroupUpdateRequest = Schema.Schema.Type<typeof GroupUpdateRequestSchema>

export const GroupMemberResponseSchema = Schema.Struct({
  memberId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the group membership',
  }),
  groupId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The ID of the group' }),
  userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The ID of the user' }),
  userEmail: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The email of the user' }),
  userName: Schema.String.annotate({ description: 'The name of the user' }),
})
  .annotate({ description: 'Provides details of a single group member' })
  .annotate({ identifier: 'GroupMemberResponse' })

export type GroupMemberResponse = Schema.Schema.Type<typeof GroupMemberResponseSchema>

export const GroupMembersResponseSchema = Schema.Struct({
  data: Schema.Array(GroupMemberResponseSchema),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Link to the next page of results' }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Link to the previous page of results' }),
  ),
})
  .annotate({ description: 'List/Array of group members' })
  .annotate({ identifier: 'GroupMembersResponse' })

export type GroupMembersResponse = Schema.Schema.Type<typeof GroupMembersResponseSchema>

export const GroupMemberAddRequestSchema = Schema.Struct({
  userId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the user to add to the group',
  }),
})
  .annotate({ description: 'Request body for adding a member to a group' })
  .annotate({ identifier: 'GroupMemberAddRequest' })

export type GroupMemberAddRequest = Schema.Schema.Type<typeof GroupMemberAddRequestSchema>

export const GroupPermissionResponseSchema = Schema.Struct({
  permissionId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the permission',
  }),
  groupId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The ID of the group' }),
  permissionType: PermissionTypeSchema,
  workspaceId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The workspace ID for workspace-scoped permissions',
    }),
  ),
  organizationId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The organization ID for organization-scoped permissions',
    }),
  ),
})
  .annotate({ description: 'Provides details of a single group permission' })
  .annotate({ identifier: 'GroupPermissionResponse' })

export type GroupPermissionResponse = Schema.Schema.Type<typeof GroupPermissionResponseSchema>

export const GroupPermissionsResponseSchema = Schema.Struct({
  data: Schema.Array(GroupPermissionResponseSchema),
})
  .annotate({ description: 'List/Array of group permissions' })
  .annotate({ identifier: 'GroupPermissionsResponse' })

export type GroupPermissionsResponse = Schema.Schema.Type<typeof GroupPermissionsResponseSchema>

export const GroupPermissionCreateRequestSchema = Schema.Struct({
  permissionType: PermissionTypeSchema,
  workspaceId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Required for workspace-scoped permissions',
    }),
  ),
  organizationId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Required for organization-scoped permissions',
    }),
  ),
})
  .annotate({
    description:
      'Request body for creating a group permission. Exactly one of workspaceId or organizationId must be set, and the permissionType must match the chosen scope: workspace-scoped permission types require workspaceId, and organization-scoped permission types require organizationId.',
  })
  .annotate({ identifier: 'GroupPermissionCreateRequest' })

export type GroupPermissionCreateRequest = Schema.Schema.Type<
  typeof GroupPermissionCreateRequestSchema
>

export const GroupPermissionReadSchema = Schema.Struct({
  permissionId: Schema.String.check(Schema.isUUID()),
  groupId: Schema.String.check(Schema.isUUID()),
  permissionType: PermissionTypeSchema,
  workspaceId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  organizationId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
}).annotate({ identifier: 'GroupPermissionRead' })

export type GroupPermissionRead = Schema.Schema.Type<typeof GroupPermissionReadSchema>

export const GroupPermissionReadListSchema = Schema.Struct({
  permissions: Schema.Array(GroupPermissionReadSchema),
}).annotate({ identifier: 'GroupPermissionReadList' })

export type GroupPermissionReadList = Schema.Schema.Type<typeof GroupPermissionReadListSchema>

export const GroupPermissionCreateSchema = Schema.Struct({
  groupId: Schema.String.check(Schema.isUUID()),
  permissionType: PublicPermissionTypeSchema,
  workspaceId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  organizationId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
})
  .annotate({
    description:
      'Exactly one of workspaceId or organizationId must be set, and the permissionType must match the chosen scope: workspace-scoped permission types require workspaceId, and organization-scoped permission types require organizationId.',
  })
  .annotate({ identifier: 'GroupPermissionCreate' })

export type GroupPermissionCreate = Schema.Schema.Type<typeof GroupPermissionCreateSchema>

export const GroupPermissionIdRequestBodySchema = Schema.Struct({
  groupId: Schema.String.check(Schema.isUUID()),
  permissionId: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'GroupPermissionIdRequestBody' })

export type GroupPermissionIdRequestBody = Schema.Schema.Type<
  typeof GroupPermissionIdRequestBodySchema
>

export const OrganizationResponseSchema = Schema.Struct({
  organizationId: OrganizationIdSchema,
  organizationName: Schema.String,
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
})
  .annotate({ description: 'Provides details of a single organization for a user.' })
  .annotate({ identifier: 'OrganizationResponse' })

export type OrganizationResponse = Schema.Schema.Type<typeof OrganizationResponseSchema>

export const OrganizationsResponseSchema = Schema.Struct({
  data: Schema.Array(OrganizationResponseSchema),
})
  .annotate({ description: 'List/Array of multiple organizations.' })
  .annotate({ identifier: 'OrganizationsResponse' })

export type OrganizationsResponse = Schema.Schema.Type<typeof OrganizationsResponseSchema>

export const ConnectionsResponseSchema = Schema.Struct({
  previous: Schema.optionalKey(Schema.String),
  next: Schema.optionalKey(Schema.String),
  data: Schema.Array(ConnectionResponseSchema).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
})
  .annotate({
    description: '',
    jsonSchemaExamples: [
      {
        next: 'https://api.airbyte.com/v1/connections?limit=5&offset=10',
        previous: 'https://api.airbyte.com/v1/connections?limit=5&offset=0',
        data: [
          { name: 'test-connection' },
          { connection_id: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826' },
          { sourceId: '49237019-645d-47d4-b45b-5eddf97775ce' },
          { destinationId: 'al312fs-0ab1-4f72-9ed7-0b8fc27c5826' },
          { schedule: { scheduleType: 'manual' } },
          { status: 'active' },
        ],
      },
    ],
  })
  .annotate({ identifier: 'ConnectionsResponse' })

export type ConnectionsResponse = Schema.Schema.Type<typeof ConnectionsResponseSchema>

export const SourcesResponseSchema = Schema.Struct({
  previous: Schema.optionalKey(Schema.String),
  next: Schema.optionalKey(Schema.String),
  data: Schema.Array(SourceResponseSchema),
})
  .annotate({
    description: '',
    jsonSchemaExamples: [
      {
        next: 'https://api.airbyte.com/v1/sources?limit=5&offset=10',
        previous: 'https://api.airbyte.com/v1/sources?limit=5&offset=0',
        data: {
          sourceId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
          name: 'Analytics Team Postgres',
          sourceType: 'postgres',
          workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
        },
      },
    ],
  })
  .annotate({ identifier: 'SourcesResponse' })

export type SourcesResponse = Schema.Schema.Type<typeof SourcesResponseSchema>

export const DestinationsResponseSchema = Schema.Struct({
  previous: Schema.optionalKey(Schema.String),
  next: Schema.optionalKey(Schema.String),
  data: Schema.Array(DestinationResponseSchema),
})
  .annotate({
    description: '',
    jsonSchemaExamples: [
      {
        next: 'https://api.airbyte.com/v1/destinations?limit=5&offset=10',
        previous: 'https://api.airbyte.com/v1/destinations?limit=5&offset=0',
        data: {
          destinationId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
          name: 'Analytics Team Postgres',
          destinationType: 'postgres',
          workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
        },
      },
    ],
  })
  .annotate({ identifier: 'DestinationsResponse' })

export type DestinationsResponse = Schema.Schema.Type<typeof DestinationsResponseSchema>

export const ConnectorDefinitionsResponseSchema = Schema.Struct({
  data: Schema.Array(ConnectorDefinitionResponseSchema),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'ConnectorDefinitionsResponse' })

export type ConnectorDefinitionsResponse = Schema.Schema.Type<
  typeof ConnectorDefinitionsResponseSchema
>

export const CreateDeclarativeSourceDefinitionRequestSchema = Schema.StructWithRest(
  Schema.Struct({ name: Schema.String, manifest: DeclarativeManifestSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['workspaceId'].every((key) => key in input)))
  .annotate({ identifier: 'CreateDeclarativeSourceDefinitionRequest' })

export type CreateDeclarativeSourceDefinitionRequest = Schema.Schema.Type<
  typeof CreateDeclarativeSourceDefinitionRequestSchema
>

export const UpdateDeclarativeSourceDefinitionRequestSchema = Schema.Struct({
  manifest: DeclarativeManifestSchema,
}).annotate({ identifier: 'UpdateDeclarativeSourceDefinitionRequest' })

export type UpdateDeclarativeSourceDefinitionRequest = Schema.Schema.Type<
  typeof UpdateDeclarativeSourceDefinitionRequestSchema
>

export const DeclarativeSourceDefinitionResponseSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
  manifest: DeclarativeManifestSchema,
  version: ManifestVersionSchema,
}).annotate({ identifier: 'DeclarativeSourceDefinitionResponse' })

export type DeclarativeSourceDefinitionResponse = Schema.Schema.Type<
  typeof DeclarativeSourceDefinitionResponseSchema
>

export const DeclarativeSourceDefinitionsResponseSchema = Schema.Struct({
  previous: Schema.optionalKey(Schema.String),
  next: Schema.optionalKey(Schema.String),
  data: Schema.Array(DeclarativeSourceDefinitionResponseSchema),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'DeclarativeSourceDefinitionsResponse' })

export type DeclarativeSourceDefinitionsResponse = Schema.Schema.Type<
  typeof DeclarativeSourceDefinitionsResponseSchema
>

export const CreateDefinitionRequestSchema = Schema.Struct({
  name: Schema.String,
  dockerRepository: Schema.String,
  dockerImageTag: Schema.String,
  documentationUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
}).annotate({ identifier: 'CreateDefinitionRequest' })

export type CreateDefinitionRequest = Schema.Schema.Type<typeof CreateDefinitionRequestSchema>

export const UpdateDefinitionRequestSchema = Schema.Struct({
  name: Schema.String,
  dockerImageTag: Schema.String,
}).annotate({ identifier: 'UpdateDefinitionRequest' })

export type UpdateDefinitionRequest = Schema.Schema.Type<typeof UpdateDefinitionRequestSchema>

export const DefinitionResponseSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
  dockerRepository: Schema.String,
  dockerImageTag: Schema.String,
  documentationUrl: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Provides details of a single connector definition.' })
  .annotate({ identifier: 'DefinitionResponse' })

export type DefinitionResponse = Schema.Schema.Type<typeof DefinitionResponseSchema>

export const DefinitionsResponseSchema = Schema.Struct({
  previous: Schema.optionalKey(Schema.String),
  next: Schema.optionalKey(Schema.String),
  data: Schema.Array(DefinitionResponseSchema),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'DefinitionsResponse' })

export type DefinitionsResponse = Schema.Schema.Type<typeof DefinitionsResponseSchema>

export const WorkspacesResponseSchema = Schema.Struct({
  previous: Schema.optionalKey(Schema.String),
  next: Schema.optionalKey(Schema.String),
  data: Schema.Array(WorkspaceResponseSchema),
})
  .annotate({
    description: '',
    jsonSchemaExamples: [
      {
        next: 'https://api.airbyte.com/v1/workspaces?limit=5&offset=10',
        previous: 'https://api.airbyte.com/v1/workspaces?limit=5&offset=0',
        data: {
          workspaceId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
          name: 'Acme Company',
          dataResidency: 'auto',
        },
      },
    ],
  })
  .annotate({ identifier: 'WorkspacesResponse' })

export type WorkspacesResponse = Schema.Schema.Type<typeof WorkspacesResponseSchema>

export const TagsResponseSchema = Schema.Struct({ data: Schema.Array(TagResponseSchema) })
  .annotate({ description: '' })
  .annotate({ identifier: 'TagsResponse' })

export type TagsResponse = Schema.Schema.Type<typeof TagsResponseSchema>

export const StreamPropertiesSchema = Schema.Struct({
  streamName: Schema.optionalKey(Schema.String),
  syncModes: Schema.optionalKey(Schema.Array(ConnectionSyncModeEnumSchema)),
  streamnamespace: Schema.optionalKey(Schema.String),
  defaultCursorField: Schema.optionalKey(Schema.Array(Schema.String)),
  sourceDefinedCursorField: Schema.optionalKey(Schema.Boolean),
  sourceDefinedPrimaryKey: Schema.optionalKey(Schema.Array(Schema.Array(Schema.String))),
  propertyFields: Schema.optionalKey(Schema.Array(Schema.Array(Schema.String))),
})
  .annotate({ description: 'The stream properties associated with a connection.' })
  .annotate({ identifier: 'StreamProperties' })

export type StreamProperties = Schema.Schema.Type<typeof StreamPropertiesSchema>

export const StreamPropertiesResponseSchema = Schema.Array(StreamPropertiesSchema)
  .annotate({ description: 'A list of stream properties.' })
  .annotate({ identifier: 'StreamPropertiesResponse' })

export type StreamPropertiesResponse = Schema.Schema.Type<typeof StreamPropertiesResponseSchema>

export const DiagnosticReportRequestBodySchema = Schema.Struct({
  organizationId: OrganizationIdSchema,
}).annotate({ identifier: 'DiagnosticReportRequestBody' })

export type DiagnosticReportRequestBody = Schema.Schema.Type<
  typeof DiagnosticReportRequestBodySchema
>

export const SignalInputSchema = Schema.Struct({
  workflowType: Schema.String,
  workflowId: Schema.String,
}).annotate({ identifier: 'SignalInput' })

export type SignalInput = Schema.Schema.Type<typeof SignalInputSchema>

export const DataplaneGroupCreateRequestBodySchema = Schema.Struct({
  organization_id: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
  enabled: Schema.Boolean,
}).annotate({ identifier: 'DataplaneGroupCreateRequestBody' })

export type DataplaneGroupCreateRequestBody = Schema.Schema.Type<
  typeof DataplaneGroupCreateRequestBodySchema
>

export const DataplaneGroupUpdateRequestBodySchema = Schema.Struct({
  dataplane_group_id: Schema.String.check(Schema.isUUID()),
  name: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'DataplaneGroupUpdateRequestBody' })

export type DataplaneGroupUpdateRequestBody = Schema.Schema.Type<
  typeof DataplaneGroupUpdateRequestBodySchema
>

export const DataplaneGroupDeleteRequestBodySchema = Schema.Struct({
  dataplane_group_id: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'DataplaneGroupDeleteRequestBody' })

export type DataplaneGroupDeleteRequestBody = Schema.Schema.Type<
  typeof DataplaneGroupDeleteRequestBodySchema
>

export const DataplaneGroupListRequestBodySchema = Schema.Struct({
  organization_id: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'DataplaneGroupListRequestBody' })

export type DataplaneGroupListRequestBody = Schema.Schema.Type<
  typeof DataplaneGroupListRequestBodySchema
>

export const DataplaneReadSchema = Schema.Struct({
  name: Schema.String,
  dataplane_id: Schema.String.check(Schema.isUUID()),
  dataplane_group_id: Schema.String.check(Schema.isUUID()),
  enabled: Schema.Boolean,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'DataplaneRead' })

export type DataplaneRead = Schema.Schema.Type<typeof DataplaneReadSchema>

export const DataplaneGroupReadSchema = Schema.Struct({
  name: Schema.String,
  dataplane_group_id: Schema.String.check(Schema.isUUID()),
  organization_id: Schema.String.check(Schema.isUUID()),
  enabled: Schema.Boolean,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  dataplanes: Schema.Array(DataplaneReadSchema),
}).annotate({ identifier: 'DataplaneGroupRead' })

export type DataplaneGroupRead = Schema.Schema.Type<typeof DataplaneGroupReadSchema>

export const DataplaneGroupListResponseSchema = Schema.Struct({
  dataplaneGroups: Schema.optionalKey(Schema.Array(DataplaneGroupReadSchema)),
}).annotate({ identifier: 'DataplaneGroupListResponse' })

export type DataplaneGroupListResponse = Schema.Schema.Type<typeof DataplaneGroupListResponseSchema>

export const DataWorkerAllocationListRequestBodySchema = Schema.Struct({
  organization_id: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'DataWorkerAllocationListRequestBody' })

export type DataWorkerAllocationListRequestBody = Schema.Schema.Type<
  typeof DataWorkerAllocationListRequestBodySchema
>

export const DataWorkerAllocationGetRequestBodySchema = Schema.Struct({
  organization_id: Schema.String.check(Schema.isUUID()),
  dataplane_group_id: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'DataWorkerAllocationGetRequestBody' })

export type DataWorkerAllocationGetRequestBody = Schema.Schema.Type<
  typeof DataWorkerAllocationGetRequestBodySchema
>

export const DataWorkerReallocateRequestBodySchema = Schema.Struct({
  organization_id: Schema.String.check(Schema.isUUID()),
  from_dataplane_group_id: Schema.String.check(Schema.isUUID()),
  to_dataplane_group_id: Schema.String.check(Schema.isUUID()),
  amount: Schema.Number.annotate({
    description:
      "Capacity to move out of the source region and into the destination region. Must be positive. The organization's total capacity is unchanged by this operation.",
  }),
}).annotate({ identifier: 'DataWorkerReallocateRequestBody' })

export type DataWorkerReallocateRequestBody = Schema.Schema.Type<
  typeof DataWorkerReallocateRequestBodySchema
>

export const DataWorkerAddCapacityRequestBodySchema = Schema.Struct({
  organization_id: Schema.String.check(Schema.isUUID()),
  dataplane_group_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The region to add capacity to. Optional; when omitted, the capacity goes to the default region.',
    }),
  ),
  amount: Schema.Number.annotate({
    description:
      "Capacity to add to the region, raising the organization's total. Must be positive.",
  }),
}).annotate({ identifier: 'DataWorkerAddCapacityRequestBody' })

export type DataWorkerAddCapacityRequestBody = Schema.Schema.Type<
  typeof DataWorkerAddCapacityRequestBodySchema
>

export const DataWorkerRemoveCapacityRequestBodySchema = Schema.Struct({
  organization_id: Schema.String.check(Schema.isUUID()),
  dataplane_group_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'The region to take capacity from. Required because capacity is held per region, so there is no single place to remove it from.',
  }),
  amount: Schema.Number.annotate({
    description:
      "Capacity to remove from the region, lowering the organization's total. Must be positive, and no greater than what the region currently holds.",
  }),
}).annotate({ identifier: 'DataWorkerRemoveCapacityRequestBody' })

export type DataWorkerRemoveCapacityRequestBody = Schema.Schema.Type<
  typeof DataWorkerRemoveCapacityRequestBodySchema
>

export const DataWorkerAllocationReadSchema = Schema.Struct({
  dataplane_group_id: Schema.String.check(Schema.isUUID()),
  allocated_capacity: Schema.Number.annotate({
    description:
      'Capacity recorded against this region. Zero when the organization holds no capacity here.',
  }),
}).annotate({ identifier: 'DataWorkerAllocationRead' })

export type DataWorkerAllocationRead = Schema.Schema.Type<typeof DataWorkerAllocationReadSchema>

export const DataWorkerAllocationListResponseSchema = Schema.Struct({
  organization_id: Schema.String.check(Schema.isUUID()),
  total_allocated_capacity: Schema.Number.annotate({
    description:
      'Sum of allocated_capacity across every region below. This is what the allocation table records, which is not necessarily what the organization is entitled to.',
  }),
  allocations: Schema.Array(DataWorkerAllocationReadSchema),
}).annotate({ identifier: 'DataWorkerAllocationListResponse' })

export type DataWorkerAllocationListResponse = Schema.Schema.Type<
  typeof DataWorkerAllocationListResponseSchema
>

export const DataplaneCreateRequestBodySchema = Schema.Struct({
  dataplane_group_id: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
  enabled: Schema.Boolean,
  instanceScope: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ identifier: 'DataplaneCreateRequestBody' })

export type DataplaneCreateRequestBody = Schema.Schema.Type<typeof DataplaneCreateRequestBodySchema>

export const DataplaneCreateResponseSchema = Schema.Struct({
  dataplane_id: Schema.String.check(Schema.isUUID()),
  region_id: Schema.String.check(Schema.isUUID()),
  client_id: Schema.String,
  client_secret: Schema.String,
}).annotate({ identifier: 'DataplaneCreateResponse' })

export type DataplaneCreateResponse = Schema.Schema.Type<typeof DataplaneCreateResponseSchema>

export const DataplaneUpdateRequestBodySchema = Schema.Struct({
  dataplane_id: Schema.String.check(Schema.isUUID()),
  name: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'DataplaneUpdateRequestBody' })

export type DataplaneUpdateRequestBody = Schema.Schema.Type<typeof DataplaneUpdateRequestBodySchema>

export const DataplaneDeleteRequestBodySchema = Schema.Struct({
  dataplane_id: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'DataplaneDeleteRequestBody' })

export type DataplaneDeleteRequestBody = Schema.Schema.Type<typeof DataplaneDeleteRequestBodySchema>

export const DataplaneListRequestBodySchema = Schema.Struct({
  dataplane_group_id: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'DataplaneListRequestBody' })

export type DataplaneListRequestBody = Schema.Schema.Type<typeof DataplaneListRequestBodySchema>

export const DataplaneListResponseSchema = Schema.Struct({
  dataplanes: Schema.optionalKey(Schema.Array(DataplaneReadSchema)),
}).annotate({ identifier: 'DataplaneListResponse' })

export type DataplaneListResponse = Schema.Schema.Type<typeof DataplaneListResponseSchema>

export const DataplaneTokenRequestBodySchema = Schema.Struct({
  client_id: Schema.String,
  client_secret: Schema.String,
}).annotate({ identifier: 'DataplaneTokenRequestBody' })

export type DataplaneTokenRequestBody = Schema.Schema.Type<typeof DataplaneTokenRequestBodySchema>

export const DataplaneSecretStoragesRequestBodySchema = Schema.Struct({
  client_id: Schema.String,
}).annotate({ identifier: 'DataplaneSecretStoragesRequestBody' })

export type DataplaneSecretStoragesRequestBody = Schema.Schema.Type<
  typeof DataplaneSecretStoragesRequestBodySchema
>

export const DataplaneSecretStorageSchema = Schema.Struct({
  secret_storage_id: Schema.String.check(Schema.isUUID()),
  scope_type: ScopeTypeSchema,
  scope_id: Schema.String.check(Schema.isUUID()),
})
  .annotate({
    description: 'A secret storage, and the workspace or organization it is configured for.',
  })
  .annotate({ identifier: 'DataplaneSecretStorage' })

export type DataplaneSecretStorage = Schema.Schema.Type<typeof DataplaneSecretStorageSchema>

export const DataplaneSecretStoragesResponseSchema = Schema.Struct({
  secret_storages: Schema.Array(DataplaneSecretStorageSchema),
}).annotate({ identifier: 'DataplaneSecretStoragesResponse' })

export type DataplaneSecretStoragesResponse = Schema.Schema.Type<
  typeof DataplaneSecretStoragesResponseSchema
>

export const DataplaneDiagnosticStatusSchema = Schema.Literals([
  'PASSED',
  'FAILED',
  'UNABLE_TO_COMPLETE',
  'NOT_CONFIGURED',
])
  .annotate({
    description:
      'Outcome of one check. UNABLE_TO_COMPLETE means the result is unknown; NOT_CONFIGURED means there was nothing to check.',
  })
  .annotate({ identifier: 'DataplaneDiagnosticStatus' })

export type DataplaneDiagnosticStatus = Schema.Schema.Type<typeof DataplaneDiagnosticStatusSchema>

export const DataplaneDiagnosticResultSchema = Schema.Struct({
  kind: Schema.String.annotate({
    description:
      'A DataplaneDiagnosticKind value. It is a plain string so that a server that does not know a newer kind skips that result and still records the rest of the heartbeat.',
  }),
  target_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'What was checked, such as a secret store ID. The data plane ID for checks on the whole data plane.',
  }),
  status: DataplaneDiagnosticStatusSchema,
  checked_at: Schema.Union([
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
    .annotate({ description: 'When the check finished, in epoch milliseconds.' }),
  error_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Short failure code. Required unless status is PASSED.',
    }),
  ),
  error_message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Failure explanation that is safe to show the customer. Required unless status is PASSED.',
    }),
  ),
  observation: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Details specific to the kind of check. SECRET_STORAGE sends scope_type and scope_id. WORKLOAD_SCHEDULING sends blocked_count, longest_blocked_since, longest_blocked_workload_type, last_scheduled {scheduled_at, workload_type} and last_problem {observed_at, reason, message}, with the data plane ID as target_id. Its times are epoch milliseconds, and its workload types are SYNC, CHECK or DISCOVER. A field left out reads as null: longest_blocked_since and longest_blocked_workload_type, which describe the pod that has waited longest, are left out when nothing is blocked, and last_scheduled and last_problem until observed. An UNABLE_TO_COMPLETE result leaves out blocked_count, longest_blocked_since and longest_blocked_workload_type, because the scan measured nothing; its last_scheduled and last_problem come from earlier scans.',
    }),
  ),
})
  .annotate({ description: 'One completed check, as reported by the data plane.' })
  .annotate({ identifier: 'DataplaneDiagnosticResult' })

export type DataplaneDiagnosticResult = Schema.Schema.Type<typeof DataplaneDiagnosticResultSchema>

export const DataplaneHeartbeatRequestBodySchema = Schema.Struct({
  client_id: Schema.String,
  diagnostics: Schema.optionalKey(
    Schema.Array(DataplaneDiagnosticResultSchema).annotate({
      description:
        'Latest completed result of each diagnostic check. A check left out keeps its saved result.',
    }),
  ),
}).annotate({ identifier: 'DataplaneHeartbeatRequestBody' })

export type DataplaneHeartbeatRequestBody = Schema.Schema.Type<
  typeof DataplaneHeartbeatRequestBodySchema
>

export const DataplaneHeartbeatResponseSchema = Schema.Struct({
  dataplane_name: Schema.String,
  dataplane_id: Schema.String.check(Schema.isUUID()),
  dataplane_enabled: Schema.Boolean,
  dataplane_group_name: Schema.String,
  dataplane_group_id: Schema.String.check(Schema.isUUID()),
  organization_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ identifier: 'DataplaneHeartbeatResponse' })

export type DataplaneHeartbeatResponse = Schema.Schema.Type<typeof DataplaneHeartbeatResponseSchema>

export const HeartbeatRecordSchema = Schema.Struct({
  timestamp: Schema.Union([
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
}).annotate({ identifier: 'HeartbeatRecord' })

export type HeartbeatRecord = Schema.Schema.Type<typeof HeartbeatRecordSchema>

export const DataplaneVersionSupportSchema = Schema.Struct({
  status: Schema.Literals(['SUPPORTED', 'SUPPORT_ENDED', 'UNKNOWN']).annotate({
    description:
      'UNKNOWN when the data plane reported no version, or reported one that is not a published release, such as a custom build.',
  }),
  published_at: Schema.optionalKey(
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
          'When the release was published, in epoch milliseconds. Absent when status is UNKNOWN.',
      }),
  ),
  supported_until: Schema.optionalKey(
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
          'First moment the release is no longer supported, in epoch milliseconds. Absent when status is UNKNOWN.',
      }),
  ),
})
  .annotate({
    description:
      'Whether the release in dataplane_version is still inside its support period, evaluated on every request. This is the age of the release, not its compatibility. Present only when the data plane health UI is enabled for the organization.',
  })
  .annotate({ identifier: 'DataplaneVersionSupport' })

export type DataplaneVersionSupport = Schema.Schema.Type<typeof DataplaneVersionSupportSchema>

export const DataplaneHealthHistoryBucketSchema = Schema.Struct({
  bucket_start: Schema.Union([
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
    .annotate({ description: 'Start of the period in epoch milliseconds.' }),
  status: Schema.Literals(['HEALTHY', 'DEGRADED', 'UNHEALTHY', 'UNKNOWN']).annotate({
    description:
      'Worst check-in state reached inside the period. UNKNOWN when the period ends before the first known check-in.',
  }),
}).annotate({ identifier: 'DataplaneHealthHistoryBucket' })

export type DataplaneHealthHistoryBucket = Schema.Schema.Type<
  typeof DataplaneHealthHistoryBucketSchema
>

export const DataplaneDiagnosticKindSchema = Schema.Literals([
  'SECRET_STORAGE',
  'STORAGE_REACHABILITY',
  'WORKLOAD_SCHEDULING',
  'AUTHENTICATION',
])
  .annotate({ description: 'Which diagnostic check produced the result.' })
  .annotate({ identifier: 'DataplaneDiagnosticKind' })

export type DataplaneDiagnosticKind = Schema.Schema.Type<typeof DataplaneDiagnosticKindSchema>

export const DataplaneDiagnosticReadSchema = Schema.Struct({
  kind: DataplaneDiagnosticKindSchema,
  target_id: Schema.String.check(Schema.isUUID()),
  target_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Name of the target when Airbyte knows it, such as a secret store's name.",
    }),
  ),
  status: DataplaneDiagnosticStatusSchema,
  checked_at: Schema.Union([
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
    .annotate({ description: 'When the check finished, in epoch milliseconds.' }),
  updated_at: Schema.Union([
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
    .annotate({ description: 'When Airbyte last received this result, in epoch milliseconds.' }),
  error_code: Schema.optionalKey(Schema.String),
  error_message: Schema.optionalKey(Schema.String),
  observation: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Details specific to the kind of check, as saved. AUTHENTICATION has association: REGISTERED_CLIENT_ID when the rejected client ID belongs to the data plane, or CLAIMED_DIAGNOSTIC_ID when the client ID matched no data plane and the unauthenticated X-Airbyte-Diagnostics-Dataplane-Id header named this one.',
    }),
  ),
})
  .annotate({ description: 'The saved result of one check.' })
  .annotate({ identifier: 'DataplaneDiagnosticRead' })

export type DataplaneDiagnosticRead = Schema.Schema.Type<typeof DataplaneDiagnosticReadSchema>

export const DataplaneHealthReadSchema = Schema.Struct({
  dataplane_id: Schema.String.check(Schema.isUUID()),
  dataplane_name: Schema.String,
  dataplane_group_id: Schema.String.check(Schema.isUUID()),
  organization_id: Schema.String.check(Schema.isUUID()),
  status: Schema.Literals(['HEALTHY', 'DEGRADED', 'UNHEALTHY', 'UNKNOWN']),
  last_heartbeat_timestamp: Schema.optionalKey(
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
  recent_heartbeats: Schema.optionalKey(Schema.Array(HeartbeatRecordSchema)),
  control_plane_version: Schema.optionalKey(Schema.String),
  dataplane_version: Schema.optionalKey(Schema.String),
  dataplane_version_support: Schema.optionalKey(DataplaneVersionSupportSchema),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True when both the dataplane and its dataplane group are enabled.',
    }),
  ),
  health_history: Schema.optionalKey(
    Schema.Array(DataplaneHealthHistoryBucketSchema).annotate({
      description:
        '48 periods of 15 minutes aligned to the clock (:00, :15, :30, :45 UTC), oldest first. The last period is the current one, graded on the check-ins so far. Present only when the data plane health UI is enabled for the organization.',
    }),
  ),
  diagnostics: Schema.optionalKey(
    Schema.Array(DataplaneDiagnosticReadSchema).annotate({
      description: 'Saved result of each diagnostic check the data plane has reported.',
    }),
  ),
  unsupported_diagnostic_kinds: Schema.optionalKey(
    Schema.Array(DataplaneDiagnosticKindSchema).annotate({
      description:
        "Checks this data plane's version is too old to run. A check with a saved result is never listed.",
    }),
  ),
}).annotate({ identifier: 'DataplaneHealthRead' })

export type DataplaneHealthRead = Schema.Schema.Type<typeof DataplaneHealthReadSchema>

export const DataplaneHealthListResponseSchema = Schema.Struct({
  dataplanes: Schema.Array(DataplaneHealthReadSchema),
}).annotate({ identifier: 'DataplaneHealthListResponse' })

export type DataplaneHealthListResponse = Schema.Schema.Type<
  typeof DataplaneHealthListResponseSchema
>

export const DataplaneInitRequestBodySchema = Schema.Struct({ client_id: Schema.String }).annotate({
  identifier: 'DataplaneInitRequestBody',
})

export type DataplaneInitRequestBody = Schema.Schema.Type<typeof DataplaneInitRequestBodySchema>

export const DataplaneInitResponseSchema = Schema.Struct({
  dataplane_name: Schema.String,
  dataplane_id: Schema.String.check(Schema.isUUID()),
  dataplane_enabled: Schema.Boolean,
  dataplane_group_name: Schema.String,
  dataplane_group_id: Schema.String.check(Schema.isUUID()),
  organization_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ identifier: 'DataplaneInitResponse' })

export type DataplaneInitResponse = Schema.Schema.Type<typeof DataplaneInitResponseSchema>

export const RegionCreateRequestSchema = Schema.Struct({
  name: Schema.String,
  organizationId: Schema.String.check(Schema.isUUID()),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'RegionCreateRequest' })

export type RegionCreateRequest = Schema.Schema.Type<typeof RegionCreateRequestSchema>

export const RegionPatchRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'RegionPatchRequest' })

export type RegionPatchRequest = Schema.Schema.Type<typeof RegionPatchRequestSchema>

export const RegionResponseSchema = Schema.Struct({
  regionId: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
  organizationId: Schema.String.check(Schema.isUUID()),
  enabled: Schema.Boolean,
  createdAt: Schema.String,
  updatedAt: Schema.String,
}).annotate({ identifier: 'RegionResponse' })

export type RegionResponse = Schema.Schema.Type<typeof RegionResponseSchema>

export const RegionsResponseSchema = Schema.Struct({
  data: Schema.Array(RegionResponseSchema),
}).annotate({ identifier: 'RegionsResponse' })

export type RegionsResponse = Schema.Schema.Type<typeof RegionsResponseSchema>

export const DataplaneCreateRequestSchema = Schema.Struct({
  regionId: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'DataplaneCreateRequest' })

export type DataplaneCreateRequest = Schema.Schema.Type<typeof DataplaneCreateRequestSchema>

export const DataplaneCreateResponseBodySchema = Schema.Struct({
  dataplaneId: Schema.String.check(Schema.isUUID()),
  regionId: Schema.String.check(Schema.isUUID()),
  clientId: Schema.String,
  clientSecret: Schema.String,
}).annotate({ identifier: 'DataplaneCreateResponseBody' })

export type DataplaneCreateResponseBody = Schema.Schema.Type<
  typeof DataplaneCreateResponseBodySchema
>

export const DataplanePatchRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'DataplanePatchRequest' })

export type DataplanePatchRequest = Schema.Schema.Type<typeof DataplanePatchRequestSchema>

export const DataplaneResponseSchema = Schema.Struct({
  dataplaneId: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
  regionId: Schema.String.check(Schema.isUUID()),
  enabled: Schema.Boolean,
  createdAt: Schema.String,
  updatedAt: Schema.String,
}).annotate({ identifier: 'DataplaneResponse' })

export type DataplaneResponse = Schema.Schema.Type<typeof DataplaneResponseSchema>

export const DataplanesResponseSchema = Schema.Struct({
  data: Schema.Array(DataplaneResponseSchema),
}).annotate({ identifier: 'DataplanesResponse' })

export type DataplanesResponse = Schema.Schema.Type<typeof DataplanesResponseSchema>

export const EmbeddedWidgetRequestSchema = Schema.Struct({
  allowedOrigin: Schema.String,
  externalUserId: Schema.String,
  organizationId: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'EmbeddedWidgetRequest' })

export type EmbeddedWidgetRequest = Schema.Schema.Type<typeof EmbeddedWidgetRequestSchema>

export const EmbeddedWidgetResponseSchema = Schema.Struct({ token: Schema.String }).annotate({
  identifier: 'EmbeddedWidgetResponse',
})

export type EmbeddedWidgetResponse = Schema.Schema.Type<typeof EmbeddedWidgetResponseSchema>

export const EmbeddedScopedTokenRequestSchema = Schema.Struct({
  workspaceId: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'EmbeddedScopedTokenRequest' })

export type EmbeddedScopedTokenRequest = Schema.Schema.Type<typeof EmbeddedScopedTokenRequestSchema>

export const EmbeddedScopedTokenResponseSchema = Schema.Struct({ token: Schema.String }).annotate({
  identifier: 'EmbeddedScopedTokenResponse',
})

export type EmbeddedScopedTokenResponse = Schema.Schema.Type<
  typeof EmbeddedScopedTokenResponseSchema
>

export const ServiceAccountTokenRequestBodySchema = Schema.Struct({
  service_account_id: Schema.String.check(Schema.isUUID()),
  secret: Schema.String,
}).annotate({ identifier: 'ServiceAccountTokenRequestBody' })

export type ServiceAccountTokenRequestBody = Schema.Schema.Type<
  typeof ServiceAccountTokenRequestBodySchema
>

export const EmbeddedOrganizationListItemSchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  organizationName: Schema.String,
  permission: PermissionTypeSchema,
}).annotate({ identifier: 'EmbeddedOrganizationListItem' })

export type EmbeddedOrganizationListItem = Schema.Schema.Type<
  typeof EmbeddedOrganizationListItemSchema
>

export const EmbeddedOrganizationsListSchema = Schema.Struct({
  organizations: Schema.Array(EmbeddedOrganizationListItemSchema),
}).annotate({ identifier: 'EmbeddedOrganizationsList' })

export type EmbeddedOrganizationsList = Schema.Schema.Type<typeof EmbeddedOrganizationsListSchema>

export const GetSSOConfigRequestBodySchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'GetSSOConfigRequestBody' })

export type GetSSOConfigRequestBody = Schema.Schema.Type<typeof GetSSOConfigRequestBodySchema>

export const SSOConfigStatusSchema = Schema.Literals(['draft', 'active']).annotate({
  identifier: 'SSOConfigStatus',
})

export type SSOConfigStatus = Schema.Schema.Type<typeof SSOConfigStatusSchema>

export const SSOConfigReadSchema = Schema.Struct({
  organizationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  companyIdentifier: Schema.optionalKey(Schema.String),
  clientId: Schema.optionalKey(Schema.String),
  clientSecret: Schema.optionalKey(Schema.String),
  emailDomains: Schema.optionalKey(Schema.Array(Schema.String)),
  status: Schema.optionalKey(SSOConfigStatusSchema),
  defaultRole: Schema.optionalKey(SSOConfigDefaultRoleSchema),
}).annotate({ identifier: 'SSOConfigRead' })

export type SSOConfigRead = Schema.Schema.Type<typeof SSOConfigReadSchema>

export const CreateSSOConfigRequestBodySchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  companyIdentifier: Schema.String.annotate({ description: 'Used to name the keycloak realm' }),
  clientId: Schema.String,
  clientSecret: Schema.String,
  discoveryUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  emailDomain: Schema.optionalKey(Schema.String),
  status: SSOConfigStatusSchema,
  defaultRole: Schema.optionalKey(SSOConfigDefaultRoleSchema),
}).annotate({ identifier: 'CreateSSOConfigRequestBody' })

export type CreateSSOConfigRequestBody = Schema.Schema.Type<typeof CreateSSOConfigRequestBodySchema>

export const DeleteSSOConfigRequestBodySchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  companyIdentifier: Schema.String.annotate({
    description: 'Matches the keycloak realm to be removed',
  }),
}).annotate({ identifier: 'DeleteSSOConfigRequestBody' })

export type DeleteSSOConfigRequestBody = Schema.Schema.Type<typeof DeleteSSOConfigRequestBodySchema>

export const UpdateSSOCredentialsRequestBodySchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  clientId: Schema.String,
  clientSecret: Schema.String,
}).annotate({ identifier: 'UpdateSSOCredentialsRequestBody' })

export type UpdateSSOCredentialsRequestBody = Schema.Schema.Type<
  typeof UpdateSSOCredentialsRequestBodySchema
>

export const ValidateSSOTokenRequestBodySchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  accessToken: Schema.String,
}).annotate({ identifier: 'ValidateSSOTokenRequestBody' })

export type ValidateSSOTokenRequestBody = Schema.Schema.Type<
  typeof ValidateSSOTokenRequestBodySchema
>

export const ActivateSSOConfigRequestBodySchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  emailDomain: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ActivateSSOConfigRequestBody' })

export type ActivateSSOConfigRequestBody = Schema.Schema.Type<
  typeof ActivateSSOConfigRequestBodySchema
>

export const ScimIdpProviderSchema = Schema.Literals(['okta', 'microsoft_entra_id']).annotate({
  identifier: 'ScimIdpProvider',
})

export type ScimIdpProvider = Schema.Schema.Type<typeof ScimIdpProviderSchema>

export const ScimConfigStatusSchema = Schema.Literals([
  'not_configured',
  'enabled',
  'disabled',
]).annotate({ identifier: 'ScimConfigStatus' })

export type ScimConfigStatus = Schema.Schema.Type<typeof ScimConfigStatusSchema>

export const EnableScimRequestBodySchema = Schema.Struct({
  organizationId: Schema.String.check(Schema.isUUID()),
  idpProvider: ScimIdpProviderSchema,
}).annotate({ identifier: 'EnableScimRequestBody' })

export type EnableScimRequestBody = Schema.Schema.Type<typeof EnableScimRequestBodySchema>

export const ScimConfigResponseSchema = Schema.Struct({
  status: ScimConfigStatusSchema,
  idpProvider: Schema.optionalKey(ScimIdpProviderSchema),
  scimBaseUrl: Schema.String.annotate({
    description: 'Absolute Airbyte SCIM endpoint configured in the identity provider.',
  }),
  available: Schema.Boolean.annotate({
    description:
      'Whether SCIM is available to this organization (entitlements and rollout gating).',
  }),
  createdAt: Schema.optionalKey(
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
  updatedAt: Schema.optionalKey(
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
  token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'One-time bearer token returned only after initial enable or rotation.',
    }),
  ),
}).annotate({ identifier: 'ScimConfigResponse' })

export type ScimConfigResponse = Schema.Schema.Type<typeof ScimConfigResponseSchema>

export const AirbyteVersionHeaderParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const DiagnosticsDataplaneIdHeaderParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const CloudExecutionProblemResponseResponse = {
  description: 'Cloud request failed. Error details are sanitized.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(SourceExecuteProblemSchema)) },
  },
}
export const NotFoundResponseResponse = {
  description: 'Object with given id was not found.',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(NotFoundKnownExceptionInfoSchema)),
    },
  },
}
export const InvalidInputResponseResponse = {
  description: 'Input failed validation',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionInfoSchema)),
    },
  },
}
export const ForbiddenResponseResponse = {
  description: 'Operation forbidden',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(KnownExceptionInfoSchema)) },
  },
}
export const ExceptionResponseResponse = {
  description: 'Exception occurred; see message for details.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(KnownExceptionInfoSchema)) },
  },
}
export const InitiateOauthResponseResponse = {
  content: { 'application/json': {} },
  description:
    "Response from the initiate OAuth call should be an object with a single property which will be the `redirect_url`. If a user is redirected to this URL, they'll be prompted by the identity provider to authenticate.",
  'x-sdk-component': true,
}
