import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const FusionUsageWindowSchema = v.object({
  limit: v.pipe(
    v.nullable(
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
    ),
    v.description('Resolved allowance; null means unlimited.'),
  ),
  used: v.pipe(
    v.nullable(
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
    ),
    v.description(
      'Best-effort enforcement counter; null means unavailable. Unlimited windows do not accumulate counts.',
    ),
  ),
  windowStart: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Start of the UTC calendar window.'),
  ),
  resetsAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Exclusive end of the UTC calendar window.'),
  ),
})

export type FusionUsageWindow = v.InferOutput<typeof FusionUsageWindowSchema>

export const FusionUsageReadSchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  freeCapsApplicable: v.pipe(
    v.boolean(),
    v.description('Whether free tool-call allowances apply to this organization.'),
  ),
  day: FusionUsageWindowSchema,
  month: FusionUsageWindowSchema,
})

export type FusionUsageRead = v.InferOutput<typeof FusionUsageReadSchema>

export const FusionSourceEnablementStateSchema = v.strictObject({
  enable_agent_access: v.boolean(),
  enable_indexing: v.boolean(),
})

export type FusionSourceEnablementState = v.InferOutput<typeof FusionSourceEnablementStateSchema>

export const FusionSourceEnablementCreateSchema = v.strictObject({
  enable_agent_access: v.boolean(),
  enable_indexing: v.boolean(),
})

export type FusionSourceEnablementCreate = v.InferOutput<typeof FusionSourceEnablementCreateSchema>

export const FusionSourceEnablementUpdateSchema = v.strictObject({
  enable_agent_access: v.boolean(),
  enable_indexing: v.boolean(),
  expectedState: FusionSourceEnablementStateSchema,
})

export type FusionSourceEnablementUpdate = v.InferOutput<typeof FusionSourceEnablementUpdateSchema>

export const ActorTypeSchema = v.picklist(['source', 'destination'])

export type ActorType = v.InferOutput<typeof ActorTypeSchema>

export const FusionSourceEnablementReadSchema = v.strictObject({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workspaceId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  actorId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  actorType: ActorTypeSchema,
  enable_agent_access: v.boolean(),
  enable_indexing: v.boolean(),
})

export type FusionSourceEnablementRead = v.InferOutput<typeof FusionSourceEnablementReadSchema>

export const FusionDestinationEnablementStateSchema = v.strictObject({
  enable_agent_access: v.boolean(),
  enable_indexing: v.boolean(),
  enable_backfill: v.boolean(),
  backfill_start_time: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
      ),
    ),
  ),
})

export type FusionDestinationEnablementState = v.InferOutput<
  typeof FusionDestinationEnablementStateSchema
>

export const FusionDestinationEnablementCreateSchema = v.strictObject({
  enable_agent_access: v.boolean(),
  enable_indexing: v.boolean(),
  enable_backfill: v.boolean(),
  backfill_start_time: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
      ),
    ),
  ),
})

export type FusionDestinationEnablementCreate = v.InferOutput<
  typeof FusionDestinationEnablementCreateSchema
>

export const FusionDestinationEnablementUpdateSchema = v.strictObject({
  enable_agent_access: v.boolean(),
  enable_indexing: v.boolean(),
  enable_backfill: v.boolean(),
  backfill_start_time: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
      ),
    ),
  ),
  expectedState: FusionDestinationEnablementStateSchema,
})

export type FusionDestinationEnablementUpdate = v.InferOutput<
  typeof FusionDestinationEnablementUpdateSchema
>

export const FusionDestinationEnablementReadSchema = v.strictObject({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workspaceId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  actorId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  actorType: ActorTypeSchema,
  enable_agent_access: v.boolean(),
  enable_indexing: v.boolean(),
  enable_backfill: v.boolean(),
  backfill_start_time: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
      ),
    ),
  ),
})

export type FusionDestinationEnablementRead = v.InferOutput<
  typeof FusionDestinationEnablementReadSchema
>

export const FusionConnectionEnablementStateSchema = v.strictObject({
  enable_indexing: v.boolean(),
})

export type FusionConnectionEnablementState = v.InferOutput<
  typeof FusionConnectionEnablementStateSchema
>

export const FusionConnectionEnablementCreateSchema = v.strictObject({
  enable_indexing: v.boolean(),
})

export type FusionConnectionEnablementCreate = v.InferOutput<
  typeof FusionConnectionEnablementCreateSchema
>

export const FusionConnectionEnablementUpdateSchema = v.strictObject({
  enable_indexing: v.boolean(),
  expectedState: FusionConnectionEnablementStateSchema,
})

export type FusionConnectionEnablementUpdate = v.InferOutput<
  typeof FusionConnectionEnablementUpdateSchema
>

export const FusionConnectionEnablementReadSchema = v.strictObject({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workspaceId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  connectionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  enable_indexing: v.boolean(),
})

export type FusionConnectionEnablementRead = v.InferOutput<
  typeof FusionConnectionEnablementReadSchema
>

export const FusionEnablementResolveRequestSchema = v.strictObject({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workspaceId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  connectionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  sourceId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  destinationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  dataplaneGroupId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workloadId: v.pipe(v.string(), v.minCodePoints(1)),
})

export type FusionEnablementResolveRequest = v.InferOutput<
  typeof FusionEnablementResolveRequestSchema
>

export const FusionEnablementResolveResponseSchema = v.object({
  destinationEnvironment: v.record(v.string(), v.string()),
  injectAwsBootstrapCredentials: v.boolean(),
  reason: v.picklist(['rollout_disabled', 'not_enabled', 'enabled']),
})

export type FusionEnablementResolveResponse = v.InferOutput<
  typeof FusionEnablementResolveResponseSchema
>

export const PrivateLinkStatusSchema = v.picklist([
  'creating',
  'pending_acceptance',
  'configuring',
  'available',
  'create_failed',
  'deleting',
  'delete_failed',
  'deleted',
])

export type PrivateLinkStatus = v.InferOutput<typeof PrivateLinkStatusSchema>

export const PrivateLinkServiceTypeSchema = v.picklist(['endpoint', 'storage'])

export type PrivateLinkServiceType = v.InferOutput<typeof PrivateLinkServiceTypeSchema>

export const WorkspaceIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type WorkspaceId = v.InferOutput<typeof WorkspaceIdSchema>

export const EndpointPrivateLinkServiceConfigSchema = v.object({
  type: v.literal('endpoint'),
  name: v.pipe(
    v.string(),
    v.regex(/^com\.amazonaws\.vpce\.[a-z0-9-]+\.vpce-svc-[a-z0-9]+$/),
    v.maxCodePoints(255),
  ),
  region: v.pipe(v.string(), v.regex(/^[a-z]{2,3}-[a-z]+(-[a-z]+)?-\d+$/), v.maxCodePoints(30)),
})

export type EndpointPrivateLinkServiceConfig = v.InferOutput<
  typeof EndpointPrivateLinkServiceConfigSchema
>

export const StoragePrivateLinkServiceConfigSchema = v.object({
  type: v.literal('storage'),
  region: v.pipe(v.string(), v.regex(/^[a-z]{2,3}-[a-z]+(-[a-z]+)?-\d+$/), v.maxCodePoints(30)),
  bucket: v.pipe(
    v.string(),
    v.regex(/^(?!.*\.\.)(?!\d+\.\d+\.\d+\.\d+$)[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/),
    v.minCodePoints(3),
    v.maxCodePoints(63),
  ),
})

export type StoragePrivateLinkServiceConfig = v.InferOutput<
  typeof StoragePrivateLinkServiceConfigSchema
>

export const PrivateLinkServiceConfigSchema = v.pipe(
  v.union([EndpointPrivateLinkServiceConfigSchema, StoragePrivateLinkServiceConfigSchema]),
  v.description('Variant config selected by the `type` field (endpoint or storage).'),
)

export type PrivateLinkServiceConfig = v.InferOutput<typeof PrivateLinkServiceConfigSchema>

export const PrivateLinkCreateRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  name: v.pipe(v.string(), v.regex(/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/), v.maxCodePoints(63)),
  serviceConfig: PrivateLinkServiceConfigSchema,
})

export type PrivateLinkCreateRequestBody = v.InferOutput<typeof PrivateLinkCreateRequestBodySchema>

export const PrivateLinkListRequestBodySchema = v.object({ workspaceId: WorkspaceIdSchema })

export type PrivateLinkListRequestBody = v.InferOutput<typeof PrivateLinkListRequestBodySchema>

export const PrivateLinkListByStatusRequestBodySchema = v.object({
  status: PrivateLinkStatusSchema,
})

export type PrivateLinkListByStatusRequestBody = v.InferOutput<
  typeof PrivateLinkListByStatusRequestBodySchema
>

export const PrivateLinkIdRequestBodySchema = v.object({
  privateLinkId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workspaceId: WorkspaceIdSchema,
})

export type PrivateLinkIdRequestBody = v.InferOutput<typeof PrivateLinkIdRequestBodySchema>

export const PrivateLinkInternalIdRequestBodySchema = v.pipe(
  v.object({
    privateLinkId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.description(
    'Internal-only — admin-authenticated lookups by private link id (e.g. infra-worker).',
  ),
)

export type PrivateLinkInternalIdRequestBody = v.InferOutput<
  typeof PrivateLinkInternalIdRequestBodySchema
>

export const PrivateLinkUpdateRequestBodySchema = v.pipe(
  v.object({
    privateLinkId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    status: v.optional(PrivateLinkStatusSchema),
    endpointId: v.optional(v.string()),
    dnsName: v.optional(v.string()),
    scopedConfigurationId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    clearScopedConfigurationId: v.optional(v.boolean()),
  }),
  v.description(
    'Internal-only — partial update used by infra-worker activities. Only the supplied fields are written.\nSet `clearScopedConfigurationId: true` to null out the existing scoped configuration reference\n(mutually exclusive with `scopedConfigurationId`).\n',
  ),
)

export type PrivateLinkUpdateRequestBody = v.InferOutput<typeof PrivateLinkUpdateRequestBodySchema>

export const PrivateLinkReadSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workspaceId: WorkspaceIdSchema,
  dataplaneGroupId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  dataplaneRegion: v.optional(
    v.pipe(v.string(), v.description("Region where the private link's VPC endpoint is deployed.")),
  ),
  name: v.string(),
  status: PrivateLinkStatusSchema,
  serviceConfig: PrivateLinkServiceConfigSchema,
  endpointId: v.optional(v.string()),
  dnsName: v.optional(v.string()),
  scopedConfigurationId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type PrivateLinkRead = v.InferOutput<typeof PrivateLinkReadSchema>

export const PrivateLinkReadListSchema = v.object({ privateLinks: v.array(PrivateLinkReadSchema) })

export type PrivateLinkReadList = v.InferOutput<typeof PrivateLinkReadListSchema>

export const ScopedConfigurationReadSchema = v.partial(
  v.object({
    id: v.string(),
    value: v.string(),
    value_name: v.string(),
    description: v.string(),
    reference_url: v.string(),
    config_key: v.string(),
    resource_id: v.string(),
    resource_name: v.string(),
    resource_type: v.string(),
    scope_id: v.string(),
    scope_type: v.string(),
    scope_name: v.string(),
    origin: v.string(),
    origin_type: v.string(),
    origin_name: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    expires_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  }),
)

export type ScopedConfigurationRead = v.InferOutput<typeof ScopedConfigurationReadSchema>

export const ScopedConfigurationListRequestBodySchema = v.pipe(
  v.partial(
    v.looseObject({
      config_key: v.pipe(v.string(), v.description('Key of the configuration to filter by')),
      origin_type: v.pipe(v.string(), v.description('Type of origin to filter by')),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
  v.check((input) => Object.keys(input).length <= 1),
)

export type ScopedConfigurationListRequestBody = v.InferOutput<
  typeof ScopedConfigurationListRequestBodySchema
>

export const ScopedConfigurationListResponseSchema = v.partial(
  v.object({ scopedConfigurations: v.array(ScopedConfigurationReadSchema) }),
)

export type ScopedConfigurationListResponse = v.InferOutput<
  typeof ScopedConfigurationListResponseSchema
>

export const ScopedConfigurationCreateRequestBodySchema = v.object({
  value: v.string(),
  description: v.optional(v.string()),
  reference_url: v.optional(v.string()),
  config_key: v.string(),
  resource_id: v.optional(v.string()),
  resource_type: v.optional(v.string()),
  scope_id: v.string(),
  scope_type: v.string(),
  origin: v.string(),
  origin_type: v.string(),
  expires_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
})

export type ScopedConfigurationCreateRequestBody = v.InferOutput<
  typeof ScopedConfigurationCreateRequestBodySchema
>

export const ScopedConfigurationCreateResponseSchema = v.partial(
  v.object({ data: ScopedConfigurationReadSchema }),
)

export type ScopedConfigurationCreateResponse = v.InferOutput<
  typeof ScopedConfigurationCreateResponseSchema
>

export const ScopedConfigurationContextRequestBodySchema = v.object({
  config_key: v.string(),
  resource_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  resource_type: v.string(),
  scope_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  scope_type: v.string(),
})

export type ScopedConfigurationContextRequestBody = v.InferOutput<
  typeof ScopedConfigurationContextRequestBodySchema
>

export const ScopedConfigurationContextResponseSchema = v.partial(
  v.object({
    activeConfiguration: ScopedConfigurationReadSchema,
    ancestorConfigurations: v.pipe(
      v.array(ScopedConfigurationReadSchema),
      v.description(
        'List of configurations that have been created that will get overridden by the scope currently being configured.',
      ),
    ),
    descendantConfigurations: v.pipe(
      v.array(ScopedConfigurationReadSchema),
      v.description(
        'List of configurations that have been created that will override the scope currently being configured.',
      ),
    ),
  }),
)

export type ScopedConfigurationContextResponse = v.InferOutput<
  typeof ScopedConfigurationContextResponseSchema
>

export const ScopedConfigurationReadRequestBodySchema = v.object({
  scopedConfigurationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type ScopedConfigurationReadRequestBody = v.InferOutput<
  typeof ScopedConfigurationReadRequestBodySchema
>

export const ScopedConfigurationReadResponseSchema = v.partial(
  v.object({ data: ScopedConfigurationReadSchema }),
)

export type ScopedConfigurationReadResponse = v.InferOutput<
  typeof ScopedConfigurationReadResponseSchema
>

export const ScopedConfigurationUpdateRequestBodySchema = v.object({
  scopedConfigurationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  data: ScopedConfigurationCreateRequestBodySchema,
})

export type ScopedConfigurationUpdateRequestBody = v.InferOutput<
  typeof ScopedConfigurationUpdateRequestBodySchema
>

export const ScopedConfigurationUpdateResponseSchema = v.partial(
  v.object({ data: ScopedConfigurationReadSchema }),
)

export type ScopedConfigurationUpdateResponse = v.InferOutput<
  typeof ScopedConfigurationUpdateResponseSchema
>

export const ScopedConfigurationDeleteRequestBodySchema = v.object({
  scopedConfigurationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type ScopedConfigurationDeleteRequestBody = v.InferOutput<
  typeof ScopedConfigurationDeleteRequestBodySchema
>

export const ScopedConfigurationDeleteResponseSchema = v.partial(
  v.object({
    scopedConfigurationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type ScopedConfigurationDeleteResponse = v.InferOutput<
  typeof ScopedConfigurationDeleteResponseSchema
>

export const ConnectorRolloutStateSchema = v.picklist([
  'initialized',
  'workflow_started',
  'in_progress',
  'paused',
  'finalizing',
  'succeeded',
  'errored',
  'failed_rolled_back',
  'canceled',
])

export type ConnectorRolloutState = v.InferOutput<typeof ConnectorRolloutStateSchema>

export const ConnectorRolloutStrategySchema = v.picklist(['manual', 'automated', 'overridden'])

export type ConnectorRolloutStrategy = v.InferOutput<typeof ConnectorRolloutStrategySchema>

export const ConnectorRolloutActorSelectionInfoSchema = v.object({
  num_actors: v.pipe(v.number(), v.integer()),
  num_actors_eligible_or_already_pinned: v.pipe(v.number(), v.integer()),
  num_pinned_to_connector_rollout: v.pipe(v.number(), v.integer()),
})

export type ConnectorRolloutActorSelectionInfo = v.InferOutput<
  typeof ConnectorRolloutActorSelectionInfoSchema
>

export const ConnectorRolloutActorSyncInfoSchema = v.object({
  actor_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  num_succeeded: v.pipe(v.number(), v.integer()),
  num_failed: v.pipe(v.number(), v.integer()),
  num_connections: v.pipe(v.number(), v.integer()),
})

export type ConnectorRolloutActorSyncInfo = v.InferOutput<
  typeof ConnectorRolloutActorSyncInfoSchema
>

export const CustomerTierSchema = v.picklist(['TIER_0', 'TIER_1', 'TIER_2', 'ALL'])

export type CustomerTier = v.InferOutput<typeof CustomerTierSchema>

export const ConnectorRolloutReadSchema = v.object({
  docker_repository: v.optional(v.string()),
  docker_image_tag: v.optional(v.string()),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workflow_run_id: v.optional(v.string()),
  actor_definition_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  release_candidate_version_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  initial_version_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  state: ConnectorRolloutStateSchema,
  initial_rollout_pct: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(100),
    ),
  ),
  current_target_rollout_pct: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(100),
    ),
  ),
  final_target_rollout_pct: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(100),
    ),
  ),
  has_breaking_changes: v.optional(v.boolean()),
  max_step_wait_time_mins: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(0)),
  ),
  updated_by: v.optional(v.string()),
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
  completed_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  expires_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  error_msg: v.optional(v.string()),
  failed_reason: v.optional(v.string()),
  paused_reason: v.optional(v.string()),
  rollout_strategy: v.optional(ConnectorRolloutStrategySchema),
  actor_selection_info: v.optional(ConnectorRolloutActorSelectionInfoSchema),
  actor_syncs: v.optional(v.record(v.string(), ConnectorRolloutActorSyncInfoSchema)),
  tier: v.optional(CustomerTierSchema),
  tag: v.optional(v.string()),
})

export type ConnectorRolloutRead = v.InferOutput<typeof ConnectorRolloutReadSchema>

export const ConnectorRolloutStateTerminalSchema = v.picklist([
  'succeeded',
  'failed_rolled_back',
  'canceled',
])

export type ConnectorRolloutStateTerminal = v.InferOutput<
  typeof ConnectorRolloutStateTerminalSchema
>

export const ConnectorRolloutTierFilterSchema = v.partial(v.object({ tier: CustomerTierSchema }))

export type ConnectorRolloutTierFilter = v.InferOutput<typeof ConnectorRolloutTierFilterSchema>

export const ConnectorRolloutJobBypassFilterSchema = v.partial(
  v.object({ shouldIgnoreJobs: v.boolean() }),
)

export type ConnectorRolloutJobBypassFilter = v.InferOutput<
  typeof ConnectorRolloutJobBypassFilterSchema
>

export const ConnectorRolloutFiltersSchema = v.partial(
  v.object({
    tierFilter: ConnectorRolloutTierFilterSchema,
    jobBypassFilter: ConnectorRolloutJobBypassFilterSchema,
  }),
)

export type ConnectorRolloutFilters = v.InferOutput<typeof ConnectorRolloutFiltersSchema>

export const ConnectorRolloutListRequestBodySchema = v.object({
  docker_repository: v.optional(v.string()),
  docker_image_tag: v.string(),
  actor_definition_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type ConnectorRolloutListRequestBody = v.InferOutput<
  typeof ConnectorRolloutListRequestBodySchema
>

export const ConnectorRolloutListByActorDefinitionIdRequestBodySchema = v.object({
  actor_definition_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type ConnectorRolloutListByActorDefinitionIdRequestBody = v.InferOutput<
  typeof ConnectorRolloutListByActorDefinitionIdRequestBodySchema
>

export const ConnectorRolloutListResponseSchema = v.partial(
  v.object({ connectorRollouts: v.array(ConnectorRolloutReadSchema) }),
)

export type ConnectorRolloutListResponse = v.InferOutput<typeof ConnectorRolloutListResponseSchema>

export const ConnectorRolloutReadRequestBodySchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type ConnectorRolloutReadRequestBody = v.InferOutput<
  typeof ConnectorRolloutReadRequestBodySchema
>

export const ConnectorRolloutReadResponseSchema = v.object({ data: ConnectorRolloutReadSchema })

export type ConnectorRolloutReadResponse = v.InferOutput<typeof ConnectorRolloutReadResponseSchema>

export const ConnectorRolloutStartRequestBodySchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workflow_run_id: v.string(),
  rollout_strategy: ConnectorRolloutStrategySchema,
  updated_by: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  migrate_pins: v.optional(v.boolean(), true),
})

export type ConnectorRolloutStartRequestBody = v.InferOutput<
  typeof ConnectorRolloutStartRequestBodySchema
>

export const ConnectorRolloutStartResponseSchema = v.object({ data: ConnectorRolloutReadSchema })

export type ConnectorRolloutStartResponse = v.InferOutput<
  typeof ConnectorRolloutStartResponseSchema
>

export const ActorIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('A unique identifier for an actor.'),
)

export type ActorId = v.InferOutput<typeof ActorIdSchema>

export const ConnectorRolloutRequestBodySchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  actor_ids: v.optional(v.array(ActorIdSchema)),
  target_percentage: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(100),
    ),
  ),
  rollout_strategy: ConnectorRolloutStrategySchema,
  updated_by: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export type ConnectorRolloutRequestBody = v.InferOutput<typeof ConnectorRolloutRequestBodySchema>

export const ConnectorRolloutResponseSchema = v.object({ data: ConnectorRolloutReadSchema })

export type ConnectorRolloutResponse = v.InferOutput<typeof ConnectorRolloutResponseSchema>

export const ConnectorRolloutUpdateStateRequestBodySchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  docker_repository: v.optional(v.string()),
  docker_image_tag: v.optional(v.string()),
  actor_definition_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  state: ConnectorRolloutStateSchema,
  error_msg: v.optional(v.string()),
  failed_reason: v.optional(v.string()),
  paused_reason: v.optional(v.string()),
  updated_by: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export type ConnectorRolloutUpdateStateRequestBody = v.InferOutput<
  typeof ConnectorRolloutUpdateStateRequestBodySchema
>

export const ConnectorRolloutFinalizeRequestBodySchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  state: ConnectorRolloutStateTerminalSchema,
  error_msg: v.optional(v.string()),
  failed_reason: v.optional(v.string()),
  rollout_strategy: ConnectorRolloutStrategySchema,
  updated_by: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  retain_pins_on_cancellation: v.optional(v.boolean(), true),
})

export type ConnectorRolloutFinalizeRequestBody = v.InferOutput<
  typeof ConnectorRolloutFinalizeRequestBodySchema
>

export const ConnectorRolloutGetActorSyncInfoRequestBodySchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type ConnectorRolloutGetActorSyncInfoRequestBody = v.InferOutput<
  typeof ConnectorRolloutGetActorSyncInfoRequestBodySchema
>

export const ConnectorRolloutActorSyncInfoResponseSchema = v.object({
  data: v.partial(
    v.object({
      actor_selection_info: ConnectorRolloutActorSelectionInfoSchema,
      syncs: v.record(v.string(), ConnectorRolloutActorSyncInfoSchema),
    }),
  ),
})

export type ConnectorRolloutActorSyncInfoResponse = v.InferOutput<
  typeof ConnectorRolloutActorSyncInfoResponseSchema
>

export const ConnectorRolloutManualRolloutResponseSchema = v.pipe(
  v.looseObject({ status: v.optional(v.string()) }),
  v.check((input) => ['data'].every((key) => key in input)),
)

export type ConnectorRolloutManualRolloutResponse = v.InferOutput<
  typeof ConnectorRolloutManualRolloutResponseSchema
>

export const ConnectorRolloutManualFinalizeResponseSchema = v.pipe(
  v.looseObject({ status: v.optional(v.string()) }),
  v.check((input) => ['data'].every((key) => key in input)),
)

export type ConnectorRolloutManualFinalizeResponse = v.InferOutput<
  typeof ConnectorRolloutManualFinalizeResponseSchema
>

export const ConnectorRolloutFinalizeResponseSchema = v.object({ data: ConnectorRolloutReadSchema })

export type ConnectorRolloutFinalizeResponse = v.InferOutput<
  typeof ConnectorRolloutFinalizeResponseSchema
>

export const ConnectorRolloutManualStartRequestBodySchema = v.object({
  docker_repository: v.string(),
  docker_image_tag: v.string(),
  actor_definition_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  updated_by: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  rollout_strategy: ConnectorRolloutStrategySchema,
  initial_rollout_pct: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(100),
    ),
  ),
  final_target_rollout_pct: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(100),
    ),
  ),
  migrate_pins: v.optional(v.boolean(), true),
  filters: v.optional(ConnectorRolloutFiltersSchema),
})

export type ConnectorRolloutManualStartRequestBody = v.InferOutput<
  typeof ConnectorRolloutManualStartRequestBodySchema
>

export const ConnectorRolloutManualRolloutRequestBodySchema = v.object({
  docker_repository: v.string(),
  docker_image_tag: v.string(),
  actor_definition_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  updated_by: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  actor_ids: v.optional(v.array(ActorIdSchema)),
  target_percentage: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(100),
    ),
  ),
  migrate_pins: v.optional(v.boolean(), true),
  filters: v.optional(ConnectorRolloutFiltersSchema),
})

export type ConnectorRolloutManualRolloutRequestBody = v.InferOutput<
  typeof ConnectorRolloutManualRolloutRequestBodySchema
>

export const ConnectorRolloutManualFinalizeRequestBodySchema = v.object({
  docker_repository: v.string(),
  docker_image_tag: v.string(),
  actor_definition_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  updated_by: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  state: ConnectorRolloutStateTerminalSchema,
  error_msg: v.optional(v.string()),
  failed_reason: v.optional(v.string()),
  retain_pins_on_cancellation: v.optional(v.boolean(), true),
})

export type ConnectorRolloutManualFinalizeRequestBody = v.InferOutput<
  typeof ConnectorRolloutManualFinalizeRequestBodySchema
>

export const OrganizationIsEntitledRequestBodySchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  feature_id: v.string(),
})

export type OrganizationIsEntitledRequestBody = v.InferOutput<
  typeof OrganizationIsEntitledRequestBodySchema
>

export const OrganizationIsEntitledResponseSchema = v.object({
  feature_id: v.string(),
  is_entitled: v.boolean(),
  access_denied_reason: v.optional(v.string()),
  feature_name: v.optional(v.string()),
  value: v.optional(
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
        'The numeric value of a numeric entitlement with a finite value. Null for boolean entitlements, unlimited numeric entitlements, and entitlements that are not granted.',
      ),
    ),
  ),
  is_unlimited: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True when the entitlement is a granted numeric entitlement that is unlimited.',
      ),
    ),
  ),
})

export type OrganizationIsEntitledResponse = v.InferOutput<
  typeof OrganizationIsEntitledResponseSchema
>

export const GetEntitlementsByOrganizationIdRequestBodySchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type GetEntitlementsByOrganizationIdRequestBody = v.InferOutput<
  typeof GetEntitlementsByOrganizationIdRequestBodySchema
>

export const GetEntitlementsByOrganizationIdResponseSchema = v.object({
  entitlements: v.array(OrganizationIsEntitledResponseSchema),
})

export type GetEntitlementsByOrganizationIdResponse = v.InferOutput<
  typeof GetEntitlementsByOrganizationIdResponseSchema
>

export const EntitlementPlanInfoSchema = v.object({ plan_id: v.string(), plan_name: v.string() })

export type EntitlementPlanInfo = v.InferOutput<typeof EntitlementPlanInfoSchema>

export const ListAllEntitlementPlansResponseSchema = v.object({
  plans: v.array(EntitlementPlanInfoSchema),
})

export type ListAllEntitlementPlansResponse = v.InferOutput<
  typeof ListAllEntitlementPlansResponseSchema
>

export const UpdateOrganizationEntitlementPlanRequestBodySchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  plan_name: v.picklist([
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
})

export type UpdateOrganizationEntitlementPlanRequestBody = v.InferOutput<
  typeof UpdateOrganizationEntitlementPlanRequestBodySchema
>

export const UpdateOrganizationEntitlementPlanResponseSchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  plan_name: v.string(),
})

export type UpdateOrganizationEntitlementPlanResponse = v.InferOutput<
  typeof UpdateOrganizationEntitlementPlanResponseSchema
>

export const DomainVerificationCreateRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  domain: v.string(),
})

export type DomainVerificationCreateRequestBody = v.InferOutput<
  typeof DomainVerificationCreateRequestBodySchema
>

export const DomainVerificationResponseSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  domain: v.string(),
  verificationMethod: v.picklist(['DNS_TXT', 'LEGACY']),
  status: v.picklist(['PENDING', 'VERIFIED', 'FAILED', 'EXPIRED']),
  dnsRecordName: v.optional(v.nullable(v.string())),
  dnsRecordValue: v.optional(v.nullable(v.string())),
  attempts: v.pipe(v.number(), v.integer()),
  expiresAt: v.optional(
    v.nullable(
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
  ),
  verifiedAt: v.optional(
    v.nullable(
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
  ),
  lastCheckedAt: v.optional(
    v.nullable(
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
  ),
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type DomainVerificationResponse = v.InferOutput<typeof DomainVerificationResponseSchema>

export const DomainVerificationListResponseSchema = v.object({
  domainVerifications: v.array(DomainVerificationResponseSchema),
})

export type DomainVerificationListResponse = v.InferOutput<
  typeof DomainVerificationListResponseSchema
>

export const AirbyteReleaseCreateRequestBodySchema = v.object({
  version: v.pipe(v.string(), v.description('Published application version, such as 2.1.0.')),
  sourceCommit: v.pipe(v.string(), v.description('Full commit SHA the release was built from.')),
  publishedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When chart publication completed.'),
  ),
})

export type AirbyteReleaseCreateRequestBody = v.InferOutput<
  typeof AirbyteReleaseCreateRequestBodySchema
>

export const AirbyteReleaseReadSchema = v.object({
  version: v.pipe(v.string(), v.description('Published application version, such as 2.1.0.')),
  sourceCommit: v.pipe(v.string(), v.description('Full commit SHA the release was built from.')),
  publishedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When chart publication completed.'),
  ),
})

export type AirbyteReleaseRead = v.InferOutput<typeof AirbyteReleaseReadSchema>

export const CustomerIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type CustomerId = v.InferOutput<typeof CustomerIdSchema>

export const NotificationTypeSchema = v.picklist(['slack', 'customerio'])

export type NotificationType = v.InferOutput<typeof NotificationTypeSchema>

export const SlackNotificationConfigurationSchema = v.object({ webhook: v.string() })

export type SlackNotificationConfiguration = v.InferOutput<
  typeof SlackNotificationConfigurationSchema
>

export const CustomerioNotificationConfigurationSchema = v.object({})

export type CustomerioNotificationConfiguration = v.InferOutput<
  typeof CustomerioNotificationConfigurationSchema
>

export const NotificationSchema = v.object({
  notificationType: NotificationTypeSchema,
  sendOnSuccess: v.optional(v.boolean(), false),
  sendOnFailure: v.optional(v.boolean(), true),
  slackConfiguration: v.optional(SlackNotificationConfigurationSchema),
  customerioConfiguration: v.optional(CustomerioNotificationConfigurationSchema),
})

export type Notification = v.InferOutput<typeof NotificationSchema>

export const NotificationItemSchema = v.partial(
  v.object({
    notificationType: v.array(NotificationTypeSchema),
    slackConfiguration: SlackNotificationConfigurationSchema,
    customerioConfiguration: CustomerioNotificationConfigurationSchema,
  }),
)

export type NotificationItem = v.InferOutput<typeof NotificationItemSchema>

export const NotificationSettingsSchema = v.partial(
  v.object({
    sendOnSuccess: NotificationItemSchema,
    sendOnFailure: NotificationItemSchema,
    sendOnSyncDisabled: NotificationItemSchema,
    sendOnSyncDisabledWarning: NotificationItemSchema,
    sendOnConnectionUpdate: NotificationItemSchema,
    sendOnConnectionUpdateActionRequired: NotificationItemSchema,
    sendOnBreakingChangeWarning: NotificationItemSchema,
    sendOnBreakingChangeSyncsDisabled: NotificationItemSchema,
    sendOnConnectionSyncQueued: NotificationItemSchema,
  }),
)

export type NotificationSettings = v.InferOutput<typeof NotificationSettingsSchema>

export const WebhookConfigWriteSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'ID of an existing webhook configuration in this workspace. Omit when creating a configuration.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('human readable name for this webhook e.g. for UI display.'),
    ),
    authToken: v.pipe(
      v.string(),
      v.description(
        'an auth token, to be passed as the value for an HTTP Authorization header. Omit when updating to preserve the existing token.',
      ),
    ),
    validationUrl: v.pipe(
      v.string(),
      v.description(
        'if supplied, the webhook config will be validated by checking that this URL returns a 2xx response.',
      ),
    ),
    customDbtHost: v.pipe(
      v.string(),
      v.description(
        'if the webhook is of type DBT_CLOUD, this value will be used to construct the execution URL',
      ),
    ),
  }),
)

export type WebhookConfigWrite = v.InferOutput<typeof WebhookConfigWriteSchema>

export const OrganizationIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type OrganizationId = v.InferOutput<typeof OrganizationIdSchema>

export const WorkspaceCreateSchema = v.object({
  email: v.optional(v.pipe(v.string(), v.email())),
  anonymousDataCollection: v.optional(v.boolean()),
  name: v.string(),
  news: v.optional(v.boolean()),
  securityUpdates: v.optional(v.boolean()),
  notifications: v.optional(v.array(NotificationSchema)),
  notificationSettings: v.optional(NotificationSettingsSchema),
  displaySetupWizard: v.optional(v.boolean()),
  dataplaneGroupId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  webhookConfigs: v.optional(v.array(WebhookConfigWriteSchema)),
  organizationId: OrganizationIdSchema,
})

export type WorkspaceCreate = v.InferOutput<typeof WorkspaceCreateSchema>

export const WorkspaceCreateWithIdSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  email: v.optional(v.pipe(v.string(), v.email())),
  anonymousDataCollection: v.optional(v.boolean()),
  name: v.string(),
  news: v.optional(v.boolean()),
  securityUpdates: v.optional(v.boolean()),
  notifications: v.optional(v.array(NotificationSchema)),
  notificationSettings: v.optional(NotificationSettingsSchema),
  displaySetupWizard: v.optional(v.boolean()),
  dataplaneGroupId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  webhookConfigs: v.optional(v.array(WebhookConfigWriteSchema)),
  organizationId: v.optional(
    v.pipe(
      OrganizationIdSchema,
      v.description(
        "Required by create_if_not_exist. Absent when bootstrapping a new user's first workspace, which finds or creates the user's organization.",
      ),
    ),
  ),
})

export type WorkspaceCreateWithId = v.InferOutput<typeof WorkspaceCreateWithIdSchema>

export const NotificationTriggerSchema = v.picklist([
  'sync_success',
  'sync_failure',
  'sync_disabled',
  'sync_disabled_warning',
  'connection_update',
  'connection_update_action_required',
  'breaking_change_warning',
  'breaking_change_syncs_disabled',
  'connection_sync_queued',
])

export type NotificationTrigger = v.InferOutput<typeof NotificationTriggerSchema>

export const NotificationReadSchema = v.object({
  status: v.picklist(['succeeded', 'failed']),
  message: v.optional(v.string()),
})

export type NotificationRead = v.InferOutput<typeof NotificationReadSchema>

export const WorkspaceIdRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  includeTombstone: v.optional(v.boolean()),
})

export type WorkspaceIdRequestBody = v.InferOutput<typeof WorkspaceIdRequestBodySchema>

export const WorkspaceIdActorDefinitionRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  includeTombstone: v.optional(v.boolean()),
  filterByUsed: v.optional(v.boolean(), false),
})

export type WorkspaceIdActorDefinitionRequestBody = v.InferOutput<
  typeof WorkspaceIdActorDefinitionRequestBodySchema
>

export const PaginationSchema = v.partial(
  v.object({
    pageSize: v.pipe(v.number(), v.integer()),
    rowOffset: v.pipe(v.number(), v.integer()),
  }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const TagIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type TagId = v.InferOutput<typeof TagIdSchema>

export const ListConnectionsForWorkspacesRequestBodySchema = v.object({
  workspaceIds: v.array(WorkspaceIdSchema),
  userId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  pagination: v.optional(PaginationSchema),
  includeDeleted: v.optional(v.boolean(), false),
  tagIds: v.optional(v.array(TagIdSchema)),
})

export type ListConnectionsForWorkspacesRequestBody = v.InferOutput<
  typeof ListConnectionsForWorkspacesRequestBodySchema
>

export const ListResourcesForWorkspacesRequestBodySchema = v.object({
  workspaceIds: v.array(WorkspaceIdSchema),
  includeDeleted: v.optional(v.boolean(), false),
  pagination: PaginationSchema,
  nameContains: v.optional(v.string()),
})

export type ListResourcesForWorkspacesRequestBody = v.InferOutput<
  typeof ListResourcesForWorkspacesRequestBodySchema
>

export const WebhookConfigReadSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.optional(
      v.pipe(v.string(), v.description('human-readable name e.g. for display in UI')),
    ),
    customDbtHost: v.optional(
      v.pipe(v.string(), v.description('If this is a dbt Cloud webhook, this is the custom host')),
    ),
  }),
  v.description('the readable info for a webhook config; omits sensitive info e.g. auth token'),
)

export type WebhookConfigRead = v.InferOutput<typeof WebhookConfigReadSchema>

export const LimitSchema = v.object({
  current: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  max: v.optional(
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
      v.description('Absent when the dimension has no limit.'),
    ),
  ),
})

export type Limit = v.InferOutput<typeof LimitSchema>

export const WorkspaceLimitsSchema = v.object({
  sources: LimitSchema,
  destinations: LimitSchema,
  activeConnections: LimitSchema,
})

export type WorkspaceLimits = v.InferOutput<typeof WorkspaceLimitsSchema>

export const WorkspaceReadSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  customerId: CustomerIdSchema,
  email: v.optional(v.pipe(v.string(), v.email())),
  name: v.string(),
  slug: v.string(),
  initialSetupComplete: v.boolean(),
  displaySetupWizard: v.optional(v.boolean()),
  anonymousDataCollection: v.optional(v.boolean()),
  news: v.optional(v.boolean()),
  securityUpdates: v.optional(v.boolean()),
  notifications: v.optional(v.array(NotificationSchema)),
  notificationSettings: v.optional(NotificationSettingsSchema),
  firstCompletedSync: v.optional(v.boolean()),
  feedbackDone: v.optional(v.boolean()),
  dataplaneGroupId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  webhookConfigs: v.optional(v.array(WebhookConfigReadSchema)),
  organizationId: OrganizationIdSchema,
  tombstone: v.optional(v.boolean()),
  workspaceLimits: v.optional(WorkspaceLimitsSchema),
})

export type WorkspaceRead = v.InferOutput<typeof WorkspaceReadSchema>

export const WorkspaceReadListSchema = v.object({
  workspaces: v.array(WorkspaceReadSchema),
  total_workspace_count: v.optional(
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
        'The total number of non-deleted workspaces in the organization, ignoring pagination and keyword filtering. Only populated by organization-scoped list operations.',
      ),
    ),
  ),
})

export type WorkspaceReadList = v.InferOutput<typeof WorkspaceReadListSchema>

export const TimeWindowRequestBodySchema = v.pipe(
  v.object({
    timeWindowInHours: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Time window value (in hours), e.g. 48'),
    ),
  }),
  v.description(
    'Input to filter workspaces with most recently running jobs within the given time window',
  ),
)

export type TimeWindowRequestBody = v.InferOutput<typeof TimeWindowRequestBodySchema>

export const WorkspaceIdListSchema = v.pipe(
  v.object({ workspaceIds: v.array(WorkspaceIdSchema) }),
  v.description('List of workspace IDs'),
)

export type WorkspaceIdList = v.InferOutput<typeof WorkspaceIdListSchema>

export const WorkspaceUpdateNameSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  name: v.string(),
})

export type WorkspaceUpdateName = v.InferOutput<typeof WorkspaceUpdateNameSchema>

export const WorkspaceUpdateOrganizationSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  organizationId: OrganizationIdSchema,
})

export type WorkspaceUpdateOrganization = v.InferOutput<typeof WorkspaceUpdateOrganizationSchema>

export const EmailNotificationConfigSchema = v.pipe(
  v.partial(v.object({ enabled: v.boolean() })),
  v.description('Configures an email notification.'),
)

export type EmailNotificationConfig = v.InferOutput<typeof EmailNotificationConfigSchema>

export const WebhookNotificationConfigSchema = v.pipe(
  v.partial(v.object({ enabled: v.boolean(), url: v.string() })),
  v.description('Configures a webhook notification.'),
)

export type WebhookNotificationConfig = v.InferOutput<typeof WebhookNotificationConfigSchema>

export const NotificationConfigSchema = v.pipe(
  v.partial(
    v.object({ email: EmailNotificationConfigSchema, webhook: WebhookNotificationConfigSchema }),
  ),
  v.description('Configures a notification.'),
)

export type NotificationConfig = v.InferOutput<typeof NotificationConfigSchema>

export const NotificationsConfigSchema = v.pipe(
  v.partial(
    v.object({
      failure: NotificationConfigSchema,
      success: NotificationConfigSchema,
      connectionUpdate: NotificationConfigSchema,
      connectionUpdateActionRequired: NotificationConfigSchema,
      syncDisabled: NotificationConfigSchema,
      syncDisabledWarning: NotificationConfigSchema,
    }),
  ),
  v.description('Configures workspace notifications.'),
)

export type NotificationsConfig = v.InferOutput<typeof NotificationsConfigSchema>

export const WorkspaceUpdateSchema = v.pipe(
  v.object({
    workspaceId: WorkspaceIdSchema,
    name: v.optional(v.string()),
    email: v.optional(v.pipe(v.string(), v.email())),
    initialSetupComplete: v.optional(v.boolean()),
    displaySetupWizard: v.optional(v.boolean()),
    anonymousDataCollection: v.optional(v.boolean()),
    news: v.optional(v.boolean()),
    securityUpdates: v.optional(v.boolean()),
    notifications: v.optional(v.array(NotificationSchema)),
    notificationSettings: v.optional(NotificationSettingsSchema),
    notificationsConfig: v.optional(NotificationsConfigSchema),
    dataplaneGroupId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    webhookConfigs: v.optional(
      v.pipe(
        v.nullable(v.array(WebhookConfigWriteSchema)),
        v.description(
          'Omit or set to null to preserve current webhook configurations. An empty list removes all configurations.',
        ),
      ),
    ),
  }),
  v.description(
    'Used to apply a patch-style update to a workspace, which means that null properties remain unchanged',
  ),
)

export type WorkspaceUpdate = v.InferOutput<typeof WorkspaceUpdateSchema>

export const WorkspaceGetDbtJobsRequestSchema = v.pipe(
  v.object({
    workspaceId: WorkspaceIdSchema,
    dbtConfigId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The config id associated with the dbt Cloud config, references the webhookConfigId in the core API.',
      ),
    ),
  }),
  v.description('Get the available dbt Cloud jobs associated with the given workspace config.'),
)

export type WorkspaceGetDbtJobsRequest = v.InferOutput<typeof WorkspaceGetDbtJobsRequestSchema>

export const DbtCloudJobInfoSchema = v.pipe(
  v.object({
    accountId: v.pipe(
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
      v.description('The account id associated with the job'),
    ),
    jobId: v.pipe(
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
      v.description('The the specific job id returned by the dbt Cloud API'),
    ),
    jobName: v.pipe(
      v.string(),
      v.description('The human-readable name of the job returned by the dbt Cloud API'),
    ),
  }),
  v.description('A dbt Cloud job'),
)

export type DbtCloudJobInfo = v.InferOutput<typeof DbtCloudJobInfoSchema>

export const WorkspaceGetDbtJobsResponseSchema = v.pipe(
  v.object({ availableDbtJobs: v.array(DbtCloudJobInfoSchema) }),
  v.description('The available dbt Cloud jobs for the requested workspace config'),
)

export type WorkspaceGetDbtJobsResponse = v.InferOutput<typeof WorkspaceGetDbtJobsResponseSchema>

export const ConsumptionTimeWindowSchema = v.optional(
  v.picklist(['lastMonth', 'lastSixMonths', 'lastYear']),
  'lastMonth',
)

export type ConsumptionTimeWindow = v.InferOutput<typeof ConsumptionTimeWindowSchema>

export const WorkspaceUsageRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  timeWindow: ConsumptionTimeWindowSchema,
})

export type WorkspaceUsageRequestBody = v.InferOutput<typeof WorkspaceUsageRequestBodySchema>

export const ConnectionIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type ConnectionId = v.InferOutput<typeof ConnectionIdSchema>

export const NamespaceDefinitionTypeSchema = v.pipe(
  v.picklist(['source', 'destination', 'customformat']),
  v.description('Method used for computing final namespace in destination'),
)

export type NamespaceDefinitionType = v.InferOutput<typeof NamespaceDefinitionTypeSchema>

export const SourceIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type SourceId = v.InferOutput<typeof SourceIdSchema>

export const DestinationIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type DestinationId = v.InferOutput<typeof DestinationIdSchema>

export const OperationIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type OperationId = v.InferOutput<typeof OperationIdSchema>

export const StreamJsonSchemaSchema = v.pipe(
  v.object({}),
  v.description('Stream schema using Json Schema specs.'),
)

export type StreamJsonSchema = v.InferOutput<typeof StreamJsonSchemaSchema>

export const SyncModeSchema = v.picklist(['full_refresh', 'incremental'])

export type SyncMode = v.InferOutput<typeof SyncModeSchema>

export const AirbyteStreamSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(v.string(), v.description("Stream's name.")),
      jsonSchema: v.optional(StreamJsonSchemaSchema),
      supportedSyncModes: v.optional(v.array(SyncModeSchema)),
      sourceDefinedCursor: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If the source defines the cursor field, then any other cursor field inputs will be ignored. If it does not, either the user_provided one is used, or the default one is used as a backup.',
          ),
        ),
      ),
      defaultCursorField: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Path to the field that will be used to determine if a record is new or modified since the last sync. If not provided by the source, the end user will have to specify the comparable themselves.',
          ),
        ),
      ),
      sourceDefinedPrimaryKey: v.optional(
        v.pipe(
          v.array(v.array(v.string())),
          v.description(
            'If the source defines the primary key, paths to the fields that will be used as a primary key. If not provided by the source, the end user will have to specify the primary key themselves.',
          ),
        ),
      ),
      namespace: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional Source-defined namespace. Airbyte streams from the same sources should have the same namespace. Currently only used by JDBC destinations to determine what schema to write to.',
          ),
        ),
      ),
      isResumable: v.optional(v.boolean()),
      isFileBased: v.optional(
        v.pipe(v.boolean(), v.description('If the stream supports FileReference.')),
      ),
    }),
    v.check((input) => ['json_schema'].every((key) => key in input)),
  ),
  v.description('the immutable schema defined by the source'),
)

export type AirbyteStream = v.InferOutput<typeof AirbyteStreamSchema>

export const DestinationSyncModeSchema = v.picklist([
  'append',
  'overwrite',
  'append_dedup',
  'overwrite_dedup',
  'update',
  'soft_delete',
])

export type DestinationSyncMode = v.InferOutput<typeof DestinationSyncModeSchema>

export const SelectedFieldInfoSchema = v.pipe(
  v.partial(v.object({ fieldPath: v.array(v.string()) })),
  v.description(
    'Path to a field/column/property in a stream to be selected. For example, if the field to be selected is a database column called "foo", this will be ["foo"]. Use multiple path elements for nested schemas.',
  ),
)

export type SelectedFieldInfo = v.InferOutput<typeof SelectedFieldInfoSchema>

export const SelectedFieldsSchema = v.pipe(
  v.array(SelectedFieldInfoSchema),
  v.description('Paths to the fields that will be included in the configured catalog.'),
)

export type SelectedFields = v.InferOutput<typeof SelectedFieldsSchema>

export const StreamMapperTypeSchema = v.picklist([
  'hashing',
  'field-renaming',
  'row-filtering',
  'encryption',
  'field-filtering',
])

export type StreamMapperType = v.InferOutput<typeof StreamMapperTypeSchema>

export const HashingMapperConfigurationSchema = v.object({
  fieldNameSuffix: v.pipe(
    v.string(),
    v.description('The suffix to append to the field name after hashing.'),
  ),
  method: v.pipe(
    v.picklist(['MD2', 'MD5', 'SHA-1', 'SHA-224', 'SHA-256', 'SHA-384', 'SHA-512']),
    v.description('The hashing algorithm to use.'),
  ),
  targetField: v.pipe(v.string(), v.description('The name of the field to be hashed.')),
})

export type HashingMapperConfiguration = v.InferOutput<typeof HashingMapperConfigurationSchema>

export const FieldFilteringMapperConfigurationSchema = v.object({
  targetField: v.pipe(v.string(), v.description('The name of the field to filter.')),
})

export type FieldFilteringMapperConfiguration = v.InferOutput<
  typeof FieldFilteringMapperConfigurationSchema
>

export const FieldRenamingMapperConfigurationSchema = v.object({
  newFieldName: v.pipe(v.string(), v.description('The new name for the field after renaming.')),
  originalFieldName: v.pipe(v.string(), v.description('The current name of the field to rename.')),
})

export type FieldRenamingMapperConfiguration = v.InferOutput<
  typeof FieldRenamingMapperConfigurationSchema
>

export const RowFilteringOperationTypeSchema = v.picklist(['EQUAL', 'NOT'])

export type RowFilteringOperationType = v.InferOutput<typeof RowFilteringOperationTypeSchema>

export const RowFilteringOperationEqualSchema = v.object({
  comparisonValue: v.pipe(v.string(), v.description('The value to compare the field against.')),
  fieldName: v.pipe(v.string(), v.description('The name of the field to apply the operation on.')),
  type: RowFilteringOperationTypeSchema,
})

export type RowFilteringOperationEqual = v.InferOutput<typeof RowFilteringOperationEqualSchema>

type RowFilteringOperationType2 =
  | v.InferOutput<typeof RowFilteringOperationEqualSchema>
  | v.InferOutput<typeof RowFilteringOperationNotSchema>

export const RowFilteringOperationSchema: v.GenericSchema<RowFilteringOperationType2> = v.union([
  v.intersect([RowFilteringOperationEqualSchema, v.object({ type: v.literal('EQUAL') })]),
  v.intersect([v.lazy(() => RowFilteringOperationNotSchema), v.object({ type: v.literal('NOT') })]),
])

export type RowFilteringOperation = v.InferOutput<typeof RowFilteringOperationSchema>

type RowFilteringOperationNotType = {
  conditions: v.InferOutput<typeof RowFilteringOperationSchema>[]
  type: v.InferOutput<typeof RowFilteringOperationTypeSchema>
}

export const RowFilteringOperationNotSchema: v.GenericSchema<RowFilteringOperationNotType> =
  v.object({
    conditions: v.pipe(
      v.pipe(v.array(v.lazy(() => RowFilteringOperationSchema)), v.minLength(1)),
      v.description('Conditions to evaluate with the NOT operator.'),
    ),
    type: RowFilteringOperationTypeSchema,
  })

export type RowFilteringOperationNot = v.InferOutput<typeof RowFilteringOperationNotSchema>

export const RowFilteringMapperConfigurationSchema = v.object({
  conditions: RowFilteringOperationSchema,
})

export type RowFilteringMapperConfiguration = v.InferOutput<
  typeof RowFilteringMapperConfigurationSchema
>

export const EncryptionMapperAlgorithmSchema = v.picklist(['RSA', 'AES'])

export type EncryptionMapperAlgorithm = v.InferOutput<typeof EncryptionMapperAlgorithmSchema>

export const EncryptionMapperRSAConfigurationSchema = v.object({
  algorithm: EncryptionMapperAlgorithmSchema,
  fieldNameSuffix: v.string(),
  publicKey: v.string(),
  targetField: v.string(),
})

export type EncryptionMapperRSAConfiguration = v.InferOutput<
  typeof EncryptionMapperRSAConfigurationSchema
>

export const EncryptionMapperAESConfigurationSchema = v.object({
  algorithm: EncryptionMapperAlgorithmSchema,
  fieldNameSuffix: v.string(),
  key: v.string(),
  mode: v.picklist(['CBC', 'CFB', 'OFB', 'CTR', 'GCM', 'ECB']),
  padding: v.picklist(['NoPadding', 'PKCS5Padding']),
  targetField: v.string(),
})

export type EncryptionMapperAESConfiguration = v.InferOutput<
  typeof EncryptionMapperAESConfigurationSchema
>

export const EncryptionMapperConfigurationSchema = v.union([
  v.intersect([EncryptionMapperRSAConfigurationSchema, v.object({ algorithm: v.literal('RSA') })]),
  v.intersect([EncryptionMapperAESConfigurationSchema, v.object({ algorithm: v.literal('AES') })]),
])

export type EncryptionMapperConfiguration = v.InferOutput<
  typeof EncryptionMapperConfigurationSchema
>

export const MapperConfigurationSchema = v.pipe(
  v.union([
    HashingMapperConfigurationSchema,
    FieldFilteringMapperConfigurationSchema,
    FieldRenamingMapperConfigurationSchema,
    RowFilteringMapperConfigurationSchema,
    EncryptionMapperConfigurationSchema,
  ]),
  v.description('The values required to configure the mapper.'),
)

export type MapperConfiguration = v.InferOutput<typeof MapperConfigurationSchema>

export const ConfiguredStreamMapperSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  type: StreamMapperTypeSchema,
  mapperConfiguration: MapperConfigurationSchema,
})

export type ConfiguredStreamMapper = v.InferOutput<typeof ConfiguredStreamMapperSchema>

export const AirbyteStreamConfigurationSchema = v.pipe(
  v.strictObject({
    syncMode: SyncModeSchema,
    cursorField: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if `sync_mode` is `incremental`. Otherwise it is ignored.',
        ),
      ),
    ),
    destinationSyncMode: DestinationSyncModeSchema,
    namespace: v.optional(v.pipe(v.string(), v.description('Namespace of the stream.'))),
    primaryKey: v.optional(
      v.pipe(
        v.array(v.array(v.string())),
        v.description(
          'Paths to the fields that will be used as primary key. This field is REQUIRED if `destination_sync_mode` is `*_dedup`. Otherwise it is ignored.',
        ),
      ),
    ),
    aliasName: v.optional(
      v.pipe(v.string(), v.description('Alias name to the stream to be used in the destination')),
    ),
    selected: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If this is true, the stream is selected with all of its properties. For new connections, this considers if the stream is suggested or not',
        ),
      ),
    ),
    suggested: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Does the connector suggest that this stream be enabled by default?'),
      ),
    ),
    destinationObjectName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the destination object that this stream will be written to. This is used for data activation destinations.',
        ),
      ),
    ),
    includeFiles: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Should the sync move raw files from the source to the destination?'),
      ),
    ),
    fieldSelectionEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether field selection should be enabled. If this is true, only the properties in `selectedFields` will be included.',
        ),
      ),
    ),
    selectedFields: v.optional(
      v.pipe(
        SelectedFieldsSchema,
        v.description(
          'This must be set if `fieldSelectedEnabled` is set. An empty list indicates that no properties will be included.',
        ),
      ),
    ),
    hashedFields: v.optional(
      v.pipe(
        SelectedFieldsSchema,
        v.description(
          'Fields that should be hashed before being written to the destination. Deprecated, use `mappers` instead.',
        ),
      ),
    ),
    mappers: v.optional(
      v.pipe(
        v.array(ConfiguredStreamMapperSchema),
        v.description(
          'Mappers that should be applied to the stream before writing to the destination.',
        ),
      ),
    ),
    minimumGenerationId: v.optional(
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
        v.description('The minimum generation Id of the stream'),
      ),
    ),
    generationId: v.optional(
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
        v.description('Generation Id of the stream'),
      ),
    ),
    syncId: v.optional(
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
        v.description('Sync id of the stream.'),
      ),
    ),
  }),
  v.description('the mutable part of the stream to configure the destination'),
)

export type AirbyteStreamConfiguration = v.InferOutput<typeof AirbyteStreamConfigurationSchema>

export const AirbyteStreamAndConfigurationSchema = v.pipe(
  v.partial(
    v.strictObject({ stream: AirbyteStreamSchema, config: AirbyteStreamConfigurationSchema }),
  ),
  v.description(
    'each stream is split in two parts; the immutable schema from source and mutable configuration for destination',
  ),
)

export type AirbyteStreamAndConfiguration = v.InferOutput<
  typeof AirbyteStreamAndConfigurationSchema
>

export const AirbyteCatalogSchema = v.pipe(
  v.object({ streams: v.array(AirbyteStreamAndConfigurationSchema) }),
  v.description('describes the available schema (catalog).'),
)

export type AirbyteCatalog = v.InferOutput<typeof AirbyteCatalogSchema>

export const ConnectionScheduleSchema = v.pipe(
  v.object({
    units: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    timeUnit: v.picklist(['minutes', 'hours', 'days', 'weeks', 'months']),
  }),
  v.description('if null, then no schedule is set.'),
)

export type ConnectionSchedule = v.InferOutput<typeof ConnectionScheduleSchema>

export const ConnectionScheduleTypeSchema = v.pipe(
  v.picklist(['manual', 'basic', 'cron']),
  v.description('determine how the schedule data should be interpreted'),
)

export type ConnectionScheduleType = v.InferOutput<typeof ConnectionScheduleTypeSchema>

export const ConnectionScheduleDataSchema = v.pipe(
  v.partial(
    v.object({
      basicSchedule: v.object({
        timeUnit: v.picklist(['minutes', 'hours', 'days', 'weeks', 'months']),
        units: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
      cron: v.object({ cronExpression: v.string(), cronTimeZone: v.string() }),
    }),
  ),
  v.description('schedule for when the the connection should run, per the schedule type'),
)

export type ConnectionScheduleData = v.InferOutput<typeof ConnectionScheduleDataSchema>

export const ConnectionStatusSchema = v.pipe(
  v.picklist(['active', 'inactive', 'deprecated', 'locked']),
  v.description(
    'Active means that data is flowing through the connection. Inactive means it is not. Deprecated means the connection is off and cannot be re-activated. Locked means the connection is temporarily disabled due to external factors (e.g., payment issues). The schema field describes the elements of the schema that will be synced.',
  ),
)

export type ConnectionStatus = v.InferOutput<typeof ConnectionStatusSchema>

export const ResourceRequirementsSchema = v.pipe(
  v.partial(
    v.object({
      cpu_request: v.string(),
      cpu_limit: v.string(),
      memory_request: v.string(),
      memory_limit: v.string(),
      ephemeral_storage_request: v.string(),
      ephemeral_storage_limit: v.string(),
    }),
  ),
  v.description('optional resource requirements to run workers (blank for unbounded allocations)'),
)

export type ResourceRequirements = v.InferOutput<typeof ResourceRequirementsSchema>

export const NonBreakingChangesPreferenceSchema = v.picklist([
  'ignore',
  'disable',
  'propagate_columns',
  'propagate_fully',
])

export type NonBreakingChangesPreference = v.InferOutput<typeof NonBreakingChangesPreferenceSchema>

export const SchemaChangeBackfillPreferenceSchema = v.picklist(['enabled', 'disabled'])

export type SchemaChangeBackfillPreference = v.InferOutput<
  typeof SchemaChangeBackfillPreferenceSchema
>

export const TagSchema = v.pipe(
  v.object({
    tagId: TagIdSchema,
    workspaceId: WorkspaceIdSchema,
    name: v.string(),
    color: v.string(),
  }),
  v.description(
    'A tag that can be associated with a connection. Useful for grouping and organizing connections in a workspace.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const ConnectionReadSchema = v.object({
  connectionId: ConnectionIdSchema,
  name: v.string(),
  namespaceDefinition: v.optional(NamespaceDefinitionTypeSchema),
  namespaceFormat: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      ),
      v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
    ),
  ),
  prefix: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      ),
    ),
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  operationIds: v.optional(v.array(OperationIdSchema)),
  syncCatalog: AirbyteCatalogSchema,
  schedule: v.optional(ConnectionScheduleSchema),
  scheduleType: v.optional(ConnectionScheduleTypeSchema),
  scheduleData: v.optional(ConnectionScheduleDataSchema),
  status: ConnectionStatusSchema,
  statusReason: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Optional reason explaining the current status of the connection'),
    ),
  ),
  resourceRequirements: v.optional(ResourceRequirementsSchema),
  sourceCatalogId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  destinationCatalogId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  breakingChange: v.boolean(),
  notifySchemaChanges: v.optional(v.boolean()),
  notifySchemaChangesByEmail: v.optional(v.boolean()),
  nonBreakingChangesPreference: v.optional(NonBreakingChangesPreferenceSchema),
  created_at: v.optional(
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
  backfillPreference: v.optional(SchemaChangeBackfillPreferenceSchema),
  workspaceId: v.optional(WorkspaceIdSchema),
  dataplaneGroupId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  tags: v.optional(v.array(TagSchema)),
  onDemandEnabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
      ),
    ),
  ),
  enableIndexing: v.optional(
    v.pipe(v.boolean(), v.description('Whether Fusion indexing is enabled for this connection.')),
  ),
})

export type ConnectionRead = v.InferOutput<typeof ConnectionReadSchema>

export const SourceDefinitionIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type SourceDefinitionId = v.InferOutput<typeof SourceDefinitionIdSchema>

export const SourceConfigurationSchema = v.pipe(
  v.object({}),
  v.description(
    'The values required to configure the source. The schema for this must match the schema return by source_definition_specifications/get for the source.',
  ),
  v.metadata({ examples: [{ user: 'charles' }] }),
)

export type SourceConfiguration = v.InferOutput<typeof SourceConfigurationSchema>

export const DeadlineActionSchema = v.picklist(['auto_upgrade', 'disable'])

export type DeadlineAction = v.InferOutput<typeof DeadlineActionSchema>

export const ActorDefinitionBreakingChangeSchema = v.object({
  version: v.string(),
  message: v.string(),
  upgradeDeadline: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  migrationDocumentationUrl: v.string(),
  deadlineAction: v.optional(DeadlineActionSchema),
})

export type ActorDefinitionBreakingChange = v.InferOutput<
  typeof ActorDefinitionBreakingChangeSchema
>

export const ActorDefinitionVersionBreakingChangesSchema = v.object({
  upcomingBreakingChanges: v.array(ActorDefinitionBreakingChangeSchema),
  minUpgradeDeadline: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  deadlineAction: v.optional(DeadlineActionSchema),
})

export type ActorDefinitionVersionBreakingChanges = v.InferOutput<
  typeof ActorDefinitionVersionBreakingChangesSchema
>

export const SupportStateSchema = v.picklist(['supported', 'unsupported', 'deprecated'])

export type SupportState = v.InferOutput<typeof SupportStateSchema>

export const ActorStatusSchema = v.pipe(
  v.picklist(['active', 'inactive']),
  v.description(
    'An actor(source/destination) is active if it has at least one active or manual connection.',
  ),
)

export type ActorStatus = v.InferOutput<typeof ActorStatusSchema>

export const JobTypeSchema = v.pipe(
  v.picklist([
    'get_spec',
    'check_connection',
    'discover_schema',
    'sync',
    'reset_connection',
    'connection_updater',
    'replicate',
  ]),
  v.description('enum that describes the different types of jobs that the platform runs.'),
)

export type JobType = v.InferOutput<typeof JobTypeSchema>

export const JobTypeResourceLimitSchema = v.pipe(
  v.strictObject({ jobType: JobTypeSchema, resourceRequirements: ResourceRequirementsSchema }),
  v.description(
    'sets resource requirements for a specific job type for an actor or actor definition. these values override the default, if both are set.',
  ),
)

export type JobTypeResourceLimit = v.InferOutput<typeof JobTypeResourceLimitSchema>

export const ScopedResourceRequirementsSchema = v.pipe(
  v.partial(
    v.strictObject({
      default: ResourceRequirementsSchema,
      jobSpecific: v.array(JobTypeResourceLimitSchema),
    }),
  ),
  v.description(
    'actor or actor definition specific resource requirements. if default is set, these are the requirements that should be set for ALL jobs run for this actor definition. it is overriden by the job type specific configurations. if not set, the platform will use defaults. these values will be overriden by configuration at the connection level.',
  ),
)

export type ScopedResourceRequirements = v.InferOutput<typeof ScopedResourceRequirementsSchema>

export const SourceReadSchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema,
  workspaceId: WorkspaceIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  name: v.string(),
  sourceName: v.string(),
  icon: v.optional(v.string()),
  isVersionOverrideApplied: v.optional(v.boolean()),
  isEntitled: v.optional(v.boolean()),
  breakingChanges: v.optional(ActorDefinitionVersionBreakingChangesSchema),
  supportState: v.optional(SupportStateSchema),
  status: v.optional(ActorStatusSchema),
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  isDraft: v.optional(v.boolean()),
  resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
  numConnections: v.optional(v.pipe(v.number(), v.integer())),
  lastSync: v.optional(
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
  connectionJobStatuses: v.optional(
    v.pipe(
      v.record(v.string(), v.pipe(v.number(), v.integer())),
      v.description('Map of job status to count of connections whose latest job has that status'),
    ),
  ),
})

export type SourceRead = v.InferOutput<typeof SourceReadSchema>

export const SupportLevelSchema = v.picklist(['community', 'certified', 'archived', 'none'])

export type SupportLevel = v.InferOutput<typeof SupportLevelSchema>

export const ReleaseStageSchema = v.picklist(['alpha', 'beta', 'generally_available', 'custom'])

export type ReleaseStage = v.InferOutput<typeof ReleaseStageSchema>

export const ISO8601DateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type ISO8601DateTime = v.InferOutput<typeof ISO8601DateTimeSchema>

export const SourceDefinitionReadSchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  name: v.string(),
  dockerRepository: v.string(),
  dockerImageTag: v.string(),
  documentationUrl: v.optional(v.pipe(v.string(), v.url())),
  icon: v.optional(v.string()),
  protocolVersion: v.optional(
    v.pipe(v.string(), v.description('The Airbyte Protocol version supported by the connector')),
  ),
  custom: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the connector is custom or not'),
  ),
  enterprise: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the connector is an enterprise connector'),
  ),
  supportLevel: v.optional(SupportLevelSchema),
  releaseStage: v.optional(ReleaseStageSchema),
  releaseDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date when this connector was first released, in yyyy-mm-dd format.'),
    ),
  ),
  sourceType: v.optional(v.picklist(['api', 'file', 'database', 'custom'])),
  resourceRequirements: v.optional(ScopedResourceRequirementsSchema),
  maxSecondsBetweenMessages: v.optional(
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
        'Number of seconds allowed between 2 airbyte protocol messages. The source will timeout if this delay is reach',
      ),
    ),
  ),
  lastPublished: v.optional(
    v.pipe(
      ISO8601DateTimeSchema,
      v.description('The time the connector was modified in the codebase.'),
    ),
  ),
  cdkVersion: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
      ),
    ),
  ),
  metrics: v.optional(v.pipe(v.object({}), v.description('Public metrics for the connector'))),
  language: v.optional(
    v.pipe(v.string(), v.description('The language the connector is written in')),
  ),
})

export type SourceDefinitionRead = v.InferOutput<typeof SourceDefinitionReadSchema>

export const DestinationDefinitionIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type DestinationDefinitionId = v.InferOutput<typeof DestinationDefinitionIdSchema>

export const DestinationConfigurationSchema = v.pipe(
  v.object({}),
  v.description(
    'The values required to configure the destination. The schema for this must match the schema return by destination_definition_specifications/get for the destinationDefinition.',
  ),
  v.metadata({ examples: [{ user: 'charles' }] }),
)

export type DestinationConfiguration = v.InferOutput<typeof DestinationConfigurationSchema>

export const DestinationReadSchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema,
  workspaceId: WorkspaceIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  name: v.string(),
  destinationName: v.string(),
  icon: v.optional(v.string()),
  isVersionOverrideApplied: v.optional(v.boolean()),
  isEntitled: v.optional(v.boolean()),
  breakingChanges: v.optional(ActorDefinitionVersionBreakingChangesSchema),
  supportState: v.optional(SupportStateSchema),
  status: v.optional(ActorStatusSchema),
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  isDraft: v.optional(v.boolean()),
  resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
  numConnections: v.optional(v.pipe(v.number(), v.integer())),
  lastSync: v.optional(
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
  connectionJobStatuses: v.optional(
    v.pipe(
      v.record(v.string(), v.pipe(v.number(), v.integer())),
      v.description('Map of job status to count of connections whose latest job has that status'),
    ),
  ),
})

export type DestinationRead = v.InferOutput<typeof DestinationReadSchema>

export const DestinationDefinitionReadSchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  name: v.string(),
  dockerRepository: v.string(),
  dockerImageTag: v.string(),
  documentationUrl: v.pipe(v.string(), v.url()),
  icon: v.optional(v.string()),
  protocolVersion: v.optional(
    v.pipe(v.string(), v.description('The Airbyte Protocol version supported by the connector')),
  ),
  custom: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the connector is custom or not'),
  ),
  enterprise: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the connector is an enterprise connector'),
  ),
  supportLevel: v.optional(SupportLevelSchema),
  releaseStage: v.optional(ReleaseStageSchema),
  releaseDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date when this connector was first released, in yyyy-mm-dd format.'),
    ),
  ),
  resourceRequirements: v.optional(ScopedResourceRequirementsSchema),
  lastPublished: v.optional(
    v.pipe(
      ISO8601DateTimeSchema,
      v.description('The time the connector was modified in the codebase.'),
    ),
  ),
  cdkVersion: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
      ),
    ),
  ),
  metrics: v.optional(v.pipe(v.object({}), v.description('Public metrics for the connector'))),
  language: v.optional(
    v.pipe(v.string(), v.description('The language the connector is written in')),
  ),
  supportsDataActivation: v.optional(
    v.pipe(v.boolean(), v.description('Whether the connector supports data activation')),
  ),
})

export type DestinationDefinitionRead = v.InferOutput<typeof DestinationDefinitionReadSchema>

export const TimeframeUsageSchema = v.object({
  timeframeStart: v.string(),
  timeframeEnd: v.string(),
  quantity: v.number(),
})

export type TimeframeUsage = v.InferOutput<typeof TimeframeUsageSchema>

export const UsageBucketSchema = v.object({
  free: v.array(TimeframeUsageSchema),
  regular: v.array(TimeframeUsageSchema),
  internal: v.array(TimeframeUsageSchema),
})

export type UsageBucket = v.InferOutput<typeof UsageBucketSchema>

export const ConnectionUsageReadSchema = v.object({
  connection: ConnectionReadSchema,
  source: SourceReadSchema,
  sourceDefinition: SourceDefinitionReadSchema,
  destination: DestinationReadSchema,
  destinationDefinition: DestinationDefinitionReadSchema,
  usage: UsageBucketSchema,
})

export type ConnectionUsageRead = v.InferOutput<typeof ConnectionUsageReadSchema>

export const WorkspaceUsageReadSchema = v.object({ data: v.array(ConnectionUsageReadSchema) })

export type WorkspaceUsageRead = v.InferOutput<typeof WorkspaceUsageReadSchema>

export const WorkspaceDataWorkerAvailabilityRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  organizationId: OrganizationIdSchema,
})

export type WorkspaceDataWorkerAvailabilityRequestBody = v.InferOutput<
  typeof WorkspaceDataWorkerAvailabilityRequestBodySchema
>

export const WorkspaceDataWorkerAvailabilityReadSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  organizationId: OrganizationIdSchema,
  outOfDataWorkers: v.pipe(
    v.boolean(),
    v.description('Whether the Data Worker capacity available to this workspace is exhausted.'),
  ),
  enforcementEnabled: v.pipe(
    v.boolean(),
    v.description(
      "Whether Data Worker capacity enforcement is enabled for the workspace's organization.",
    ),
  ),
  currentDataWorkers: v.pipe(
    v.number(),
    v.description('Data Worker usage counted against the committed capacity below.'),
  ),
  committedDataWorkers: v.pipe(
    v.number(),
    v.description('Committed Data Worker capacity available to this workspace.'),
  ),
})

export type WorkspaceDataWorkerAvailabilityRead = v.InferOutput<
  typeof WorkspaceDataWorkerAvailabilityReadSchema
>

export const WorkspaceGiveFeedbackSchema = v.object({ workspaceId: WorkspaceIdSchema })

export type WorkspaceGiveFeedback = v.InferOutput<typeof WorkspaceGiveFeedbackSchema>

export const WebBackendWorkspaceStateSchema = v.object({ workspaceId: WorkspaceIdSchema })

export type WebBackendWorkspaceState = v.InferOutput<typeof WebBackendWorkspaceStateSchema>

export const WebBackendWorkspaceStateResultSchema = v.object({
  hasConnections: v.boolean(),
  hasSources: v.boolean(),
  hasDestinations: v.boolean(),
})

export type WebBackendWorkspaceStateResult = v.InferOutput<
  typeof WebBackendWorkspaceStateResultSchema
>

export const WebBackendConnectionStatusCountsSchema = v.object({
  running: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of connections currently running/syncing'),
  ),
  queued: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of connections currently queued and waiting to start'),
  ),
  healthy: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of connections with last sync succeeded'),
  ),
  failed: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of connections with last sync failed/cancelled/incomplete'),
  ),
  paused: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of connections that are inactive'),
  ),
  notSynced: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of connections that have not yet synced'),
  ),
})

export type WebBackendConnectionStatusCounts = v.InferOutput<
  typeof WebBackendConnectionStatusCountsSchema
>

export const SlugRequestBodySchema = v.object({ slug: v.string() })

export type SlugRequestBody = v.InferOutput<typeof SlugRequestBodySchema>

export const ConnectorBuilderProjectIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type ConnectorBuilderProjectId = v.InferOutput<typeof ConnectorBuilderProjectIdSchema>

export const DeclarativeManifestSchema = v.pipe(
  v.object({}),
  v.description('Low code CDK manifest JSON object'),
)

export type DeclarativeManifest = v.InferOutput<typeof DeclarativeManifestSchema>

export const DeclarativeManifestBaseImageReadSchema = v.pipe(
  v.partial(v.object({ baseImage: v.string() })),
  v.description('Base image associated with a declarative manifest'),
)

export type DeclarativeManifestBaseImageRead = v.InferOutput<
  typeof DeclarativeManifestBaseImageReadSchema
>

export const ManifestVersionSchema = v.pipe(
  v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)

export type ManifestVersion = v.InferOutput<typeof ManifestVersionSchema>

export const DeclarativeManifestReadSchema = v.partial(
  v.object({
    manifest: DeclarativeManifestSchema,
    isDraft: v.boolean(),
    version: ManifestVersionSchema,
    description: v.string(),
  }),
)

export type DeclarativeManifestRead = v.InferOutput<typeof DeclarativeManifestReadSchema>

export const DeclarativeManifestRequestBodySchema = v.object({
  manifest: DeclarativeManifestSchema,
})

export type DeclarativeManifestRequestBody = v.InferOutput<
  typeof DeclarativeManifestRequestBodySchema
>

export const NullableActorDefinitionVersionIdSchema = v.nullable(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)

export type NullableActorDefinitionVersionId = v.InferOutput<
  typeof NullableActorDefinitionVersionIdSchema
>

export const ConnectorBuilderProjectDetailsSchema = v.object({
  name: v.string(),
  draftManifest: v.optional(DeclarativeManifestSchema),
  yamlManifest: v.optional(v.string()),
  componentsFileContent: v.optional(v.string()),
  baseActorDefinitionVersionId: v.optional(NullableActorDefinitionVersionIdSchema),
  contributionPullRequestUrl: v.optional(v.nullable(v.string())),
  contributionActorDefinitionId: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
})

export type ConnectorBuilderProjectDetails = v.InferOutput<
  typeof ConnectorBuilderProjectDetailsSchema
>

export const ActorDefinitionIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('A unique identifier for an actor definition.'),
)

export type ActorDefinitionId = v.InferOutput<typeof ActorDefinitionIdSchema>

export const BaseActorDefinitionVersionInfoSchema = v.object({
  name: v.string(),
  dockerRepository: v.string(),
  dockerImageTag: v.string(),
  actorDefinitionId: ActorDefinitionIdSchema,
  icon: v.optional(v.string()),
  documentationUrl: v.optional(v.string()),
})

export type BaseActorDefinitionVersionInfo = v.InferOutput<
  typeof BaseActorDefinitionVersionInfoSchema
>

export const ContributionInfoSchema = v.object({
  pullRequestUrl: v.string(),
  actorDefinitionId: ActorDefinitionIdSchema,
})

export type ContributionInfo = v.InferOutput<typeof ContributionInfoSchema>

export const ConnectorBuilderProjectDetailsReadSchema = v.object({
  name: v.string(),
  builderProjectId: ConnectorBuilderProjectIdSchema,
  sourceDefinitionId: v.optional(SourceDefinitionIdSchema),
  activeDeclarativeManifestVersion: v.optional(ManifestVersionSchema),
  hasDraft: v.boolean(),
  updatedAt: v.optional(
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
      v.description('Absent when reading a specific manifest version of the project.'),
    ),
  ),
  baseActorDefinitionVersionInfo: v.optional(BaseActorDefinitionVersionInfoSchema),
  contributionInfo: v.optional(ContributionInfoSchema),
  componentsFileContent: v.optional(v.string()),
})

export type ConnectorBuilderProjectDetailsRead = v.InferOutput<
  typeof ConnectorBuilderProjectDetailsReadSchema
>

export const ConnectorBuilderProjectIdWithWorkspaceIdSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  version: v.optional(ManifestVersionSchema),
})

export type ConnectorBuilderProjectIdWithWorkspaceId = v.InferOutput<
  typeof ConnectorBuilderProjectIdWithWorkspaceIdSchema
>

export const ConnectorBuilderProjectForkRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  baseActorDefinitionId: SourceDefinitionIdSchema,
})

export type ConnectorBuilderProjectForkRequestBody = v.InferOutput<
  typeof ConnectorBuilderProjectForkRequestBodySchema
>

export const ExistingConnectorBuilderProjectWithWorkspaceIdSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  builderProject: ConnectorBuilderProjectDetailsSchema,
})

export type ExistingConnectorBuilderProjectWithWorkspaceId = v.InferOutput<
  typeof ExistingConnectorBuilderProjectWithWorkspaceIdSchema
>

export const ConnectorBuilderProjectWithWorkspaceIdSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  builderProject: ConnectorBuilderProjectDetailsSchema,
})

export type ConnectorBuilderProjectWithWorkspaceId = v.InferOutput<
  typeof ConnectorBuilderProjectWithWorkspaceIdSchema
>

export const BuilderProjectForDefinitionRequestBodySchema = v.object({
  actorDefinitionId: ActorDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type BuilderProjectForDefinitionRequestBody = v.InferOutput<
  typeof BuilderProjectForDefinitionRequestBodySchema
>

export const BuilderProjectForDefinitionResponseSchema = v.partial(
  v.object({
    builderProjectId: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    workspaceId: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  }),
)

export type BuilderProjectForDefinitionResponse = v.InferOutput<
  typeof BuilderProjectForDefinitionResponseSchema
>

export const ConnectorBuilderProjectTestingValuesSchema = v.pipe(
  v.object({}),
  v.description('The config blob containing the user inputs for testing'),
)

export type ConnectorBuilderProjectTestingValues = v.InferOutput<
  typeof ConnectorBuilderProjectTestingValuesSchema
>

export const ConnectorBuilderProjectReadSchema = v.object({
  builderProject: ConnectorBuilderProjectDetailsReadSchema,
  declarativeManifest: v.optional(DeclarativeManifestReadSchema),
  testingValues: v.optional(ConnectorBuilderProjectTestingValuesSchema),
})

export type ConnectorBuilderProjectRead = v.InferOutput<typeof ConnectorBuilderProjectReadSchema>

export const ConnectorBuilderProjectReadListSchema = v.object({
  projects: v.array(ConnectorBuilderProjectDetailsReadSchema),
})

export type ConnectorBuilderProjectReadList = v.InferOutput<
  typeof ConnectorBuilderProjectReadListSchema
>

export const SourceDefinitionSpecificationSchema = v.pipe(
  v.object({}),
  v.description(
    'The specification for what values are required to configure the sourceDefinition.',
  ),
  v.metadata({ examples: [{ user: { type: 'string' } }] }),
)

export type SourceDefinitionSpecification = v.InferOutput<
  typeof SourceDefinitionSpecificationSchema
>

export const DeclarativeSourceManifestSchema = v.object({
  description: v.string(),
  manifest: DeclarativeManifestSchema,
  spec: SourceDefinitionSpecificationSchema,
  version: ManifestVersionSchema,
})

export type DeclarativeSourceManifest = v.InferOutput<typeof DeclarativeSourceManifestSchema>

export const ConnectorBuilderPublishRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  name: v.string(),
  initialDeclarativeManifest: DeclarativeSourceManifestSchema,
  componentsFileContent: v.optional(v.string()),
})

export type ConnectorBuilderPublishRequestBody = v.InferOutput<
  typeof ConnectorBuilderPublishRequestBodySchema
>

export const ConnectorBuilderProjectTestingValuesUpdateSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  spec: SourceDefinitionSpecificationSchema,
  testingValues: ConnectorBuilderProjectTestingValuesSchema,
})

export type ConnectorBuilderProjectTestingValuesUpdate = v.InferOutput<
  typeof ConnectorBuilderProjectTestingValuesUpdateSchema
>

export const ConnectorBuilderProjectStreamReadRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  manifest: DeclarativeManifestSchema,
  streamName: v.pipe(v.string(), v.description('Name of the stream to read')),
  customComponentsCode: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom components python code to use during source execution'),
    ),
  ),
  formGeneratedManifest: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Indicates if the manifest was auto-generated from the form-based Connector Builder UI',
    ),
  ),
  recordLimit: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 1000),
    v.description(
      'Maximum number of records that will be returned to the client from connector builder test reads',
    ),
  ),
  pageLimit: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)), 5),
    v.description(
      'Maximum number of pages that will be returned to the client from connector builder test reads',
    ),
  ),
  sliceLimit: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)), 5),
    v.description(
      'Maximum number of slices that will be returned to the client from connector builder test reads',
    ),
  ),
  state: v.optional(
    v.array(
      v.pipe(
        v.object({}),
        v.description('The AirbyteStateMessage object to use as the starting state for this read'),
      ),
    ),
  ),
})

export type ConnectorBuilderProjectStreamReadRequestBody = v.InferOutput<
  typeof ConnectorBuilderProjectStreamReadRequestBodySchema
>

export const ConnectorBuilderHttpRequestSchema = v.object({
  url: v.pipe(v.string(), v.description('URL that the request was sent to')),
  parameters: v.optional(
    v.pipe(
      v.object({}),
      v.description('The request parameters that were set on the HTTP request, if any'),
    ),
  ),
  body: v.optional(v.pipe(v.string(), v.description('The body of the HTTP request, if present'))),
  headers: v.optional(
    v.pipe(v.object({}), v.description('The headers of the HTTP request, if any')),
  ),
  http_method: v.pipe(
    v.picklist(['GET', 'POST', 'PUT', 'PATCH']),
    v.description('The http method of the request ("GET", "POST", "PUT", or "PATCH")'),
  ),
})

export type ConnectorBuilderHttpRequest = v.InferOutput<typeof ConnectorBuilderHttpRequestSchema>

export const ConnectorBuilderHttpResponseSchema = v.object({
  status: v.pipe(v.pipe(v.number(), v.integer()), v.description('The status of the response')),
  body: v.optional(v.pipe(v.string(), v.description('The body of the HTTP response, if present'))),
  headers: v.optional(
    v.pipe(v.object({}), v.description('The headers of the HTTP response, if any')),
  ),
})

export type ConnectorBuilderHttpResponse = v.InferOutput<typeof ConnectorBuilderHttpResponseSchema>

export const ConnectorBuilderAuxiliaryRequestSchema = v.object({
  description: v.string(),
  request: ConnectorBuilderHttpRequestSchema,
  response: ConnectorBuilderHttpResponseSchema,
  title: v.string(),
  type: v.picklist([
    'HTTP',
    'AUTH',
    'PARENT_STREAM',
    'ASYNC_CREATE',
    'ASYNC_POLL',
    'ASYNC_ABORT',
    'ASYNC_DELETE',
  ]),
})

export type ConnectorBuilderAuxiliaryRequest = v.InferOutput<
  typeof ConnectorBuilderAuxiliaryRequestSchema
>

export const ConnectorBuilderProjectStreamReadSchema = v.object({
  logs: v.pipe(
    v.array(
      v.object({
        message: v.string(),
        level: v.picklist(['INFO', 'WARN', 'ERROR', 'FATAL']),
        internal_message: v.optional(v.string()),
        stacktrace: v.optional(v.string()),
      }),
    ),
    v.description('The LOG AirbyteMessages that were emitted during the read of this slice'),
  ),
  slices: v.pipe(
    v.array(
      v.object({
        pages: v.pipe(
          v.array(
            v.object({
              records: v.pipe(
                v.array(v.object({})),
                v.description(
                  'The RECORD AirbyteMessages coming from the read operation for this page',
                ),
              ),
              request: v.optional(ConnectorBuilderHttpRequestSchema),
              response: v.optional(ConnectorBuilderHttpResponseSchema),
            }),
          ),
          v.description(
            'The pages returned from the read command. If no pagination is configured, this should contain a single item containing all of the results.',
          ),
        ),
        slice_descriptor: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'An object describing the current slice. This can be omitted if a stream slicer is not configured.',
            ),
          ),
        ),
        state: v.optional(
          v.array(
            v.pipe(
              v.object({}),
              v.description(
                'The STATE AirbyteMessage emitted at the end of this slice. This can be omitted if a stream slicer is not configured.',
              ),
            ),
          ),
        ),
        auxiliary_requests: v.optional(
          v.pipe(
            v.array(ConnectorBuilderAuxiliaryRequestSchema),
            v.description(
              'Non-data requests made at the slice level, e.g. creation / polling requests for async stream slices',
            ),
          ),
        ),
      }),
    ),
    v.description(
      'The stream slices returned from the read command. If no stream slicer is configured, this should contain a single item containing all of the results.',
    ),
  ),
  test_read_limit_reached: v.pipe(
    v.boolean(),
    v.description(
      'Whether the maximum number of request per slice or the maximum number of slices queried has been reached',
    ),
  ),
  auxiliary_requests: v.optional(v.array(ConnectorBuilderAuxiliaryRequestSchema)),
  inferred_schema: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'The narrowest JSON Schema against which every AirbyteRecord in the slices can validate successfully. This is inferred from reading every record in the output slices.',
      ),
    ),
  ),
  inferred_datetime_formats: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'Fields that match the given datetime format in every encountered record. The property names are the fields, the property values are the datetime formats.',
      ),
    ),
  ),
  latest_config_update: v.optional(
    v.pipe(
      ConnectorBuilderProjectTestingValuesSchema,
      v.description(
        'The latest configuration emitted by the platform. The connector builder uses this to update its state when a new configuration is generated, to ensure that the user always work with the latest configuration.',
      ),
    ),
  ),
})

export type ConnectorBuilderProjectStreamRead = v.InferOutput<
  typeof ConnectorBuilderProjectStreamReadSchema
>

export const ConnectorBuilderProjectFullResolveRequestBodySchema = v.object({
  workspaceId: v.optional(WorkspaceIdSchema),
  builderProjectId: v.optional(ConnectorBuilderProjectIdSchema),
  streamLimit: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 5),
    v.description(
      'Maximum number of generated streams that will be returned to the client from connector builder test reads',
    ),
  ),
  manifest: DeclarativeManifestSchema,
})

export type ConnectorBuilderProjectFullResolveRequestBody = v.InferOutput<
  typeof ConnectorBuilderProjectFullResolveRequestBodySchema
>

export const ConnectorBuilderResolvedManifestSchema = v.object({
  manifest: v.pipe(
    v.object({}),
    v.description(
      'The config-based connector manifest contents with $refs and $parameters resolved',
    ),
  ),
})

export type ConnectorBuilderResolvedManifest = v.InferOutput<
  typeof ConnectorBuilderResolvedManifestSchema
>

export const ConnectorBuilderProjectResolveRequestBodySchema = v.object({
  workspaceId: v.optional(WorkspaceIdSchema),
  builderProjectId: v.optional(ConnectorBuilderProjectIdSchema),
  manifest: DeclarativeManifestSchema,
})

export type ConnectorBuilderProjectResolveRequestBody = v.InferOutput<
  typeof ConnectorBuilderProjectResolveRequestBodySchema
>

export const ConnectorBuilderCapabilitiesSchema = v.object({
  customCodeExecution: v.pipe(
    v.boolean(),
    v.description('Whether custom code execution is supported'),
  ),
})

export type ConnectorBuilderCapabilities = v.InferOutput<typeof ConnectorBuilderCapabilitiesSchema>

export const CheckContributionRequestBodySchema = v.object({
  connector_image_name: v.pipe(
    v.string(),
    v.description('The id of the connector being submitted for contribution'),
  ),
})

export type CheckContributionRequestBody = v.InferOutput<typeof CheckContributionRequestBodySchema>

export const CheckContributionReadSchema = v.object({
  connector_name: v.optional(
    v.pipe(v.string(), v.description('The name of the connector in Github, if it exists')),
  ),
  connector_description: v.optional(
    v.pipe(
      v.string(),
      v.description('The text description of the connector in Github, if it exists'),
    ),
  ),
  github_url: v.optional(
    v.pipe(
      v.string(),
      v.description('The Github URL of the connector in the airbyte repository, if it exists'),
    ),
  ),
  connector_exists: v.pipe(
    v.boolean(),
    v.description('Indicates whether a connector already exists with the provided image name'),
  ),
})

export type CheckContributionRead = v.InferOutput<typeof CheckContributionReadSchema>

export const GenerateContributionRequestBodySchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Name of the connector being contributed, e.g. Google Sheets'),
  ),
  connector_image_name: v.pipe(
    v.string(),
    v.description('The name of the connector module, e.g. source-google-sheets'),
  ),
  connector_description: v.pipe(
    v.string(),
    v.description('Brief description of the connector and the API it integrates'),
  ),
  github_token: v.pipe(
    v.string(),
    v.description('Github Personal Access Token that should be used to create the PR'),
  ),
  manifest_yaml: v.pipe(v.string(), v.description('The connector manifest in YAML form')),
  custom_components: v.optional(
    v.pipe(
      v.string(),
      v.description('(Optional) The file contents for any custom python CDK components'),
    ),
  ),
  base_image: v.pipe(v.string(), v.description('The base image to use for the connector')),
  contribution_description: v.pipe(
    v.string(),
    v.description(
      'Message describing the content of the contribution, including any changes to the connector',
    ),
  ),
})

export type GenerateContributionRequestBody = v.InferOutput<
  typeof GenerateContributionRequestBodySchema
>

export const GenerateContributionResponseSchema = v.object({
  pull_request_url: v.pipe(v.string(), v.description('URL of the PR that was created or updated')),
  actor_definition_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The definition ID of the connector that was contributed to'),
  ),
})

export type GenerateContributionResponse = v.InferOutput<typeof GenerateContributionResponseSchema>

export const AssistV1ProcessRequestBodySchema = v.any()

export type AssistV1ProcessRequestBody = v.InferOutput<typeof AssistV1ProcessRequestBodySchema>

export const AssistV1ProcessSchema = v.any()

export type AssistV1Process = v.InferOutput<typeof AssistV1ProcessSchema>

export const SourceDefinitionIdBodySchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type SourceDefinitionIdBody = v.InferOutput<typeof SourceDefinitionIdBodySchema>

export const ConnectorDocumentationRequestBodySchema = v.object({
  actorType: ActorTypeSchema,
  actorDefinitionId: ActorDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  actorId: v.optional(ActorIdSchema),
})

export type ConnectorDocumentationRequestBody = v.InferOutput<
  typeof ConnectorDocumentationRequestBodySchema
>

export const ConnectorDocumentationReadSchema = v.object({ doc: v.string() })

export type ConnectorDocumentationRead = v.InferOutput<typeof ConnectorDocumentationReadSchema>

export const SourceDefinitionIdRequestBodySchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type SourceDefinitionIdRequestBody = v.InferOutput<
  typeof SourceDefinitionIdRequestBodySchema
>

export const SourceDefinitionCreateSchema = v.object({
  name: v.string(),
  dockerRepository: v.string(),
  dockerImageTag: v.string(),
  documentationUrl: v.pipe(v.string(), v.url()),
  icon: v.optional(v.string()),
  resourceRequirements: v.optional(ScopedResourceRequirementsSchema),
  connectorSpecification: v.optional(
    v.pipe(
      SourceDefinitionSpecificationSchema,
      v.description(
        'Optional pre-fetched connector specification. If provided, the backend will skip fetching the spec.',
      ),
    ),
  ),
})

export type SourceDefinitionCreate = v.InferOutput<typeof SourceDefinitionCreateSchema>

export const SourceDefinitionUpdateSchema = v.pipe(
  v.object({
    name: v.optional(v.string()),
    sourceDefinitionId: SourceDefinitionIdSchema,
    dockerImageTag: v.string(),
    resourceRequirements: v.optional(ScopedResourceRequirementsSchema),
    workspaceId: WorkspaceIdSchema,
  }),
  v.description(
    'Update the SourceDefinition. Currently, the only allowed attribute to update is the default docker image version.',
  ),
)

export type SourceDefinitionUpdate = v.InferOutput<typeof SourceDefinitionUpdateSchema>

export const SourceDefinitionReadListSchema = v.object({
  sourceDefinitions: v.array(SourceDefinitionReadSchema),
})

export type SourceDefinitionReadList = v.InferOutput<typeof SourceDefinitionReadListSchema>

export const EnterpriseConnectorStubSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description(
      'The id of the enterprise source connector stub. We use "source-<name>-enterprise" as the ID since these connectors do not necessarily exist yet, and do not have a guaranteed definitionId',
    ),
  ),
  definitionId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The id of the source definition associated with the enterprise connector, if one exists',
      ),
    ),
  ),
  name: v.pipe(v.string(), v.description('The name of the enterprise connector')),
  url: v.pipe(
    v.string(),
    v.description(
      'A url associated with the Enterprise connector. Currently represents a link to the documentation.',
    ),
  ),
  icon: v.pipe(v.string(), v.description("The url of the connector's icon")),
  label: v.optional(v.pipe(v.string(), v.description('The connector\'s label (ie, "enterprise")'))),
  type: v.optional(
    v.pipe(v.string(), v.description('The connector\'s type (ie, "enterprise_source")')),
  ),
})

export type EnterpriseConnectorStub = v.InferOutput<typeof EnterpriseConnectorStubSchema>

export const EnterpriseConnectorStubsReadListSchema = v.object({
  enterpriseConnectorStubs: v.pipe(
    v.array(EnterpriseConnectorStubSchema),
    v.description('A list of source stubs fetched from a JSON file.'),
  ),
})

export type EnterpriseConnectorStubsReadList = v.InferOutput<
  typeof EnterpriseConnectorStubsReadListSchema
>

export const ScopeIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type ScopeId = v.InferOutput<typeof ScopeIdSchema>

export const ScopeTypeSchema = v.picklist(['workspace', 'organization'])

export type ScopeType = v.InferOutput<typeof ScopeTypeSchema>

export const CustomSourceDefinitionCreateSchema = v.object({
  workspaceId: v.optional(WorkspaceIdSchema),
  scopeId: v.optional(ScopeIdSchema),
  scopeType: v.optional(ScopeTypeSchema),
  sourceDefinition: SourceDefinitionCreateSchema,
})

export type CustomSourceDefinitionCreate = v.InferOutput<typeof CustomSourceDefinitionCreateSchema>

export const SourceDefinitionIdWithWorkspaceIdSchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceDefinitionIdWithWorkspaceId = v.InferOutput<
  typeof SourceDefinitionIdWithWorkspaceIdSchema
>

export const ActorDefinitionIdWithScopeSchema = v.object({
  actorDefinitionId: ActorDefinitionIdSchema,
  scopeId: ScopeIdSchema,
  scopeType: ScopeTypeSchema,
})

export type ActorDefinitionIdWithScope = v.InferOutput<typeof ActorDefinitionIdWithScopeSchema>

export const ActorDefinitionSpecSchema = v.object({
  name: v.string(),
  dockerRepository: v.string(),
  dockerImageTag: v.string(),
  documentationUrl: v.pipe(v.string(), v.url()),
  icon: v.optional(v.string()),
  resourceRequirements: v.optional(ScopedResourceRequirementsSchema),
})

export type ActorDefinitionSpec = v.InferOutput<typeof ActorDefinitionSpecSchema>

export const ActorUpdateRequestSchema = v.object({
  actorType: ActorTypeSchema,
  actorDefinitionId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The actor definition ID (null for create operations, required for updates)'),
    ),
  ),
  imageName: v.pipe(v.string(), v.description('The Docker image name/repository')),
  imageTag: v.pipe(v.string(), v.description('The Docker image tag')),
})

export type ActorUpdateRequest = v.InferOutput<typeof ActorUpdateRequestSchema>

export const ActorDefinitionMetadataSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the actor definition')),
    icon: v.pipe(v.string(), v.description('URL or path to the icon')),
    documentationUrl: v.pipe(v.string(), v.description('URL to the connector documentation')),
    resourceRequirements: ScopedResourceRequirementsSchema,
  }),
)

export type ActorDefinitionMetadata = v.InferOutput<typeof ActorDefinitionMetadataSchema>

export const ActorDefinitionFinishRequestSchema = v.object({
  actorUpdateRequest: ActorUpdateRequestSchema,
  metadata: ActorDefinitionMetadataSchema,
  commandId: v.optional(
    v.pipe(v.string(), v.description('The command ID from the spec command that was executed')),
  ),
  workspaceId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The workspace ID'),
  ),
})

export type ActorDefinitionFinishRequest = v.InferOutput<typeof ActorDefinitionFinishRequestSchema>

export const ResolveActorDefinitionVersionRequestBodySchema = v.object({
  actorDefinitionId: ActorDefinitionIdSchema,
  actorType: ActorTypeSchema,
  dockerImageTag: v.string(),
})

export type ResolveActorDefinitionVersionRequestBody = v.InferOutput<
  typeof ResolveActorDefinitionVersionRequestBodySchema
>

export const GetActorDefinitionVersionDefaultRequestBodySchema = v.object({
  actorDefinitionId: ActorDefinitionIdSchema,
})

export type GetActorDefinitionVersionDefaultRequestBody = v.InferOutput<
  typeof GetActorDefinitionVersionDefaultRequestBodySchema
>

export const ListDeclarativeManifestsRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type ListDeclarativeManifestsRequestBody = v.InferOutput<
  typeof ListDeclarativeManifestsRequestBodySchema
>

export const DeclarativeManifestVersionReadSchema = v.object({
  version: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  isActive: v.boolean(),
  description: v.string(),
})

export type DeclarativeManifestVersionRead = v.InferOutput<
  typeof DeclarativeManifestVersionReadSchema
>

export const DeclarativeManifestsReadListSchema = v.object({
  manifestVersions: v.array(DeclarativeManifestVersionReadSchema),
})

export type DeclarativeManifestsReadList = v.InferOutput<typeof DeclarativeManifestsReadListSchema>

export const DeclarativeSourceDefinitionCreateManifestRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  setAsActiveManifest: v.boolean(),
  declarativeManifest: DeclarativeSourceManifestSchema,
  componentsFileContent: v.optional(v.string()),
})

export type DeclarativeSourceDefinitionCreateManifestRequestBody = v.InferOutput<
  typeof DeclarativeSourceDefinitionCreateManifestRequestBodySchema
>

export const UpdateActiveManifestRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  version: ManifestVersionSchema,
})

export type UpdateActiveManifestRequestBody = v.InferOutput<
  typeof UpdateActiveManifestRequestBodySchema
>

export const PrivateSourceDefinitionReadSchema = v.object({
  sourceDefinition: SourceDefinitionReadSchema,
  granted: v.boolean(),
})

export type PrivateSourceDefinitionRead = v.InferOutput<typeof PrivateSourceDefinitionReadSchema>

export const PrivateSourceDefinitionReadListSchema = v.object({
  sourceDefinitions: v.array(PrivateSourceDefinitionReadSchema),
})

export type PrivateSourceDefinitionReadList = v.InferOutput<
  typeof PrivateSourceDefinitionReadListSchema
>

export const OAuthConfigurationSchema = v.pipe(
  v.any(),
  v.description(
    'The values required to configure OAuth flows. The schema for this must match the `OAuthConfigSpecification.oauthUserInputFromConnectorConfigSpecification` schema.',
  ),
)

export type OAuthConfiguration = v.InferOutput<typeof OAuthConfigurationSchema>

export const OAuthConfigSpecificationSchema = v.partial(
  v.object({
    oauthUserInputFromConnectorConfigSpecification: v.pipe(
      OAuthConfigurationSchema,
      v.description(
        "OAuth specific blob. This is a Json Schema used to validate Json configurations used as input to OAuth.\nMust be a valid non-nested JSON that refers to properties from ConnectorSpecification.connectionSpecification\nusing special annotation 'path_in_connector_config'.\nThese are input values the user is entering through the UI to authenticate to the connector, that might also shared\nas inputs for syncing data via the connector.\n\nExamples:\n\nif no connector values is shared during oauth flow, oauth_user_input_from_connector_config_specification=[]\nif connector values such as 'app_id' inside the top level are used to generate the API url for the oauth flow,\n  oauth_user_input_from_connector_config_specification={\n    app_id: {\n      type: string\n      path_in_connector_config: ['app_id']\n    }\n  }\nif connector values such as 'info.app_id' nested inside another object are used to generate the API url for the oauth flow,\n  oauth_user_input_from_connector_config_specification={\n    app_id: {\n      type: string\n      path_in_connector_config: ['info', 'app_id']\n    }\n  }",
      ),
    ),
    completeOAuthOutputSpecification: v.pipe(
      OAuthConfigurationSchema,
      v.description(
        "OAuth specific blob. This is a Json Schema used to validate Json configurations produced by the OAuth flows as they are\nreturned by the distant OAuth APIs.\nMust be a valid JSON describing the fields to merge back to `ConnectorSpecification.connectionSpecification`.\nFor each field, a special annotation `path_in_connector_config` can be specified to determine where to merge it,\n\nExamples:\n\n    complete_oauth_output_specification={\n      refresh_token: {\n        type: string,\n        path_in_connector_config: ['credentials', 'refresh_token']\n      }\n    }",
      ),
    ),
    completeOAuthServerInputSpecification: v.pipe(
      OAuthConfigurationSchema,
      v.description(
        'OAuth specific blob. This is a Json Schema used to validate Json configurations persisted as Airbyte Server configurations.\nMust be a valid non-nested JSON describing additional fields configured by the Airbyte Instance or Workspace Admins to be used by the\nserver when completing an OAuth flow (typically exchanging an auth code for refresh token).\n\nExamples:\n\n    complete_oauth_server_input_specification={\n      client_id: {\n        type: string\n      },\n      client_secret: {\n        type: string\n      }\n    }',
      ),
    ),
    completeOAuthServerOutputSpecification: v.pipe(
      OAuthConfigurationSchema,
      v.description(
        "OAuth specific blob. This is a Json Schema used to validate Json configurations persisted as Airbyte Server configurations that\nalso need to be merged back into the connector configuration at runtime.\nThis is a subset configuration of `complete_oauth_server_input_specification` that filters fields out to retain only the ones that\nare necessary for the connector to function with OAuth. (some fields could be used during oauth flows but not needed afterwards, therefore\nthey would be listed in the `complete_oauth_server_input_specification` but not `complete_oauth_server_output_specification`)\nMust be a valid non-nested JSON describing additional fields configured by the Airbyte Instance or Workspace Admins to be used by the\nconnector when using OAuth flow APIs.\nThese fields are to be merged back to `ConnectorSpecification.connectionSpecification`.\nFor each field, a special annotation `path_in_connector_config` can be specified to determine where to merge it,\n\nExamples:\n\n      complete_oauth_server_output_specification={\n        client_id: {\n          type: string,\n          path_in_connector_config: ['credentials', 'client_id']\n        },\n        client_secret: {\n          type: string,\n          path_in_connector_config: ['credentials', 'client_secret']\n        }\n      }",
      ),
    ),
  }),
)

export type OAuthConfigSpecification = v.InferOutput<typeof OAuthConfigSpecificationSchema>

export const AdvancedAuthSchema = v.partial(
  v.object({
    authFlowType: v.picklist(['oauth2.0', 'oauth1.0']),
    predicateKey: v.pipe(
      v.array(v.string()),
      v.description(
        'Json Path to a field in the connectorSpecification that should exist for the advanced auth to be applicable.',
      ),
    ),
    predicateValue: v.pipe(
      v.string(),
      v.description('Value of the predicate_key fields for the advanced auth to be applicable.'),
    ),
    oauthConfigSpecification: OAuthConfigSpecificationSchema,
  }),
)

export type AdvancedAuth = v.InferOutput<typeof AdvancedAuthSchema>

export const JobConfigTypeSchema = v.picklist([
  'check_connection_source',
  'check_connection_destination',
  'discover_schema',
  'get_spec',
  'sync',
  'reset_connection',
  'refresh',
  'clear',
])

export type JobConfigType = v.InferOutput<typeof JobConfigTypeSchema>

export const LogFormatTypeSchema = v.picklist(['formatted', 'structured'])

export type LogFormatType = v.InferOutput<typeof LogFormatTypeSchema>

export const LogLevelSchema = v.picklist(['debug', 'error', 'info', 'trace', 'warn'])

export type LogLevel = v.InferOutput<typeof LogLevelSchema>

export const LogSourceSchema = v.picklist([
  'destination',
  'source',
  'platform',
  'replication-orchestrator',
])

export type LogSource = v.InferOutput<typeof LogSourceSchema>

export const LogCallerSchema = v.partial(
  v.object({
    className: v.string(),
    methodName: v.string(),
    lineNumber: v.pipe(v.number(), v.integer()),
    threadName: v.string(),
  }),
)

export type LogCaller = v.InferOutput<typeof LogCallerSchema>

export const LogEventSchema = v.object({
  timestamp: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  message: v.string(),
  level: LogLevelSchema,
  logSource: LogSourceSchema,
  caller: v.optional(LogCallerSchema),
  stackTrace: v.optional(v.string()),
})

export type LogEvent = v.InferOutput<typeof LogEventSchema>

export const LogEventsSchema = v.object({
  events: v.array(LogEventSchema),
  version: v.optional(v.string()),
})

export type LogEvents = v.InferOutput<typeof LogEventsSchema>

export const LogReadSchema = v.object({ logLines: v.array(v.string()) })

export type LogRead = v.InferOutput<typeof LogReadSchema>

export const FailureOriginSchema = v.pipe(
  v.picklist([
    'source',
    'destination',
    'replication',
    'persistence',
    'airbyte_platform',
    'normalization',
    'dbt',
    'unknown',
  ]),
  v.description(
    'Indicates where the error originated. If not set, the origin of error is not well known.',
  ),
)

export type FailureOrigin = v.InferOutput<typeof FailureOriginSchema>

export const FailureTypeSchema = v.pipe(
  v.picklist([
    'config_error',
    'system_error',
    'manual_cancellation',
    'refresh_schema',
    'heartbeat_timeout',
    'destination_timeout',
    'transient_error',
  ]),
  v.description(
    'Categorizes well known errors into types for programmatic handling. If not set, the type of error is not well known.',
  ),
)

export type FailureType = v.InferOutput<typeof FailureTypeSchema>

export const StreamDescriptorSchema = v.object({
  name: v.string(),
  namespace: v.optional(v.string()),
})

export type StreamDescriptor = v.InferOutput<typeof StreamDescriptorSchema>

export const FailureReasonSchema = v.object({
  failureOrigin: v.optional(FailureOriginSchema),
  failureType: v.optional(FailureTypeSchema),
  externalMessage: v.optional(v.string()),
  internalMessage: v.optional(v.string()),
  stacktrace: v.optional(v.string()),
  retryable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True if it is known that retrying may succeed, e.g. for a transient failure. False if it is known that a retry will not succeed, e.g. for a configuration issue. If not set, retryable status is not well known.',
      ),
    ),
  ),
  timestamp: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  fromTraceMessage: v.optional(v.boolean()),
  streamDescriptor: v.optional(StreamDescriptorSchema),
})

export type FailureReason = v.InferOutput<typeof FailureReasonSchema>

export const SynchronousJobReadSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  configType: JobConfigTypeSchema,
  configId: v.optional(
    v.pipe(v.string(), v.description('only present if a config id was provided.')),
  ),
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  endedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  succeeded: v.boolean(),
  connectorConfigurationUpdated: v.optional(v.boolean(), false),
  logType: v.optional(LogFormatTypeSchema),
  logs: v.optional(v.union([LogEventsSchema, LogReadSchema])),
  failureReason: v.optional(FailureReasonSchema),
})

export type SynchronousJobRead = v.InferOutput<typeof SynchronousJobReadSchema>

export const SourceDefinitionSpecificationReadSchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  documentationUrl: v.optional(v.string()),
  connectionSpecification: v.optional(SourceDefinitionSpecificationSchema),
  advancedAuth: v.optional(AdvancedAuthSchema),
  advancedAuthGlobalCredentialsAvailable: v.optional(v.boolean()),
  jobInfo: SynchronousJobReadSchema,
})

export type SourceDefinitionSpecificationRead = v.InferOutput<
  typeof SourceDefinitionSpecificationReadSchema
>

export const SourceIdRequestBodySchema = v.object({ sourceId: SourceIdSchema })

export type SourceIdRequestBody = v.InferOutput<typeof SourceIdRequestBodySchema>

export const SourceIdWithSecretCoordinatesRequestBodySchema = v.object({
  sourceId: SourceIdSchema,
  includeSecretCoordinates: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Rather than return *** for secret properties include the secret coordinate information. Coordinates are opaque pointers, not secret values, and resolving one requires access to the secret storage that holds it. They are not stable: a coordinate changes when the secret is rewritten.',
    ),
  ),
})

export type SourceIdWithSecretCoordinatesRequestBody = v.InferOutput<
  typeof SourceIdWithSecretCoordinatesRequestBodySchema
>

export const SourceCloneConfigurationSchema = v.partial(
  v.object({ connectionConfiguration: SourceConfigurationSchema, name: v.string() }),
)

export type SourceCloneConfiguration = v.InferOutput<typeof SourceCloneConfigurationSchema>

export const SourceCloneRequestBodySchema = v.pipe(
  v.object({
    sourceCloneId: SourceIdSchema,
    sourceConfiguration: v.optional(SourceCloneConfigurationSchema),
  }),
  v.description(
    'The values required to configure the source. The schema for this should have an id of the existing source along with the configuration you want to change in case.',
  ),
)

export type SourceCloneRequestBody = v.InferOutput<typeof SourceCloneRequestBodySchema>

export const SourceCoreConfigSchema = v.object({
  sourceId: v.optional(SourceIdSchema),
  sourceDefinitionId: SourceDefinitionIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceCoreConfig = v.InferOutput<typeof SourceCoreConfigSchema>

export const SourceCreateSchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
  name: v.string(),
  secretId: v.optional(
    v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'airbyte_oauth_workspace_0509f049-d671-48cb-8105-0a23d47e6db6_secret_e0d38206-034e-4d75-9d21-da5a99b02826_v1',
        ],
      }),
    ),
  ),
  resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
  createAsDraft: v.optional(v.boolean(), false),
})

export type SourceCreate = v.InferOutput<typeof SourceCreateSchema>

export const WorkloadPrioritySchema = v.picklist(['high', 'default'])

export type WorkloadPriority = v.InferOutput<typeof WorkloadPrioritySchema>

export const SourceDiscoverSchemaRequestBodySchema = v.object({
  sourceId: SourceIdSchema,
  connectionId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  disable_cache: v.optional(v.boolean()),
  priority: v.optional(WorkloadPrioritySchema),
})

export type SourceDiscoverSchemaRequestBody = v.InferOutput<
  typeof SourceDiscoverSchemaRequestBodySchema
>

export const DestinationDiscoverSchemaRequestBodySchema = v.object({
  destinationId: DestinationIdSchema,
  disableCache: v.optional(v.boolean()),
})

export type DestinationDiscoverSchemaRequestBody = v.InferOutput<
  typeof DestinationDiscoverSchemaRequestBodySchema
>

export const PostprocessDiscoveredCatalogRequestBodySchema = v.object({
  catalogId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  connectionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type PostprocessDiscoveredCatalogRequestBody = v.InferOutput<
  typeof PostprocessDiscoveredCatalogRequestBodySchema
>

export const FieldNameSchema = v.pipe(
  v.array(v.string()),
  v.description('A field name is a list of strings that form the path to the field.'),
)

export type FieldName = v.InferOutput<typeof FieldNameSchema>

export const FieldSchemaSchema = v.pipe(
  v.object({}),
  v.description('JSONSchema representation of the field'),
)

export type FieldSchema = v.InferOutput<typeof FieldSchemaSchema>

export const FieldAddSchema = v.partial(v.object({ schema: FieldSchemaSchema }))

export type FieldAdd = v.InferOutput<typeof FieldAddSchema>

export const FieldRemoveSchema = v.partial(v.object({ schema: FieldSchemaSchema }))

export type FieldRemove = v.InferOutput<typeof FieldRemoveSchema>

export const FieldSchemaUpdateSchema = v.object({
  oldSchema: FieldSchemaSchema,
  newSchema: FieldSchemaSchema,
})

export type FieldSchemaUpdate = v.InferOutput<typeof FieldSchemaUpdateSchema>

export const FieldTransformSchema = v.pipe(
  v.object({
    transformType: v.picklist(['add_field', 'remove_field', 'update_field_schema']),
    fieldName: FieldNameSchema,
    breaking: v.boolean(),
    addField: v.optional(FieldAddSchema),
    removeField: v.optional(FieldRemoveSchema),
    updateFieldSchema: v.optional(FieldSchemaUpdateSchema),
  }),
  v.description('Describes the difference in a field between two Streams.'),
)

export type FieldTransform = v.InferOutput<typeof FieldTransformSchema>

export const StreamAttributePrimaryKeyUpdateSchema = v.partial(
  v.object({ oldPrimaryKey: v.array(FieldNameSchema), newPrimaryKey: v.array(FieldNameSchema) }),
)

export type StreamAttributePrimaryKeyUpdate = v.InferOutput<
  typeof StreamAttributePrimaryKeyUpdateSchema
>

export const StreamAttributeTransformSchema = v.pipe(
  v.object({
    transformType: v.literal('update_primary_key'),
    breaking: v.boolean(),
    updatePrimaryKey: v.optional(StreamAttributePrimaryKeyUpdateSchema),
  }),
  v.description('Describes the difference in an attribute between two Streams.'),
)

export type StreamAttributeTransform = v.InferOutput<typeof StreamAttributeTransformSchema>

export const StreamTransformSchema = v.object({
  transformType: v.picklist(['add_stream', 'remove_stream', 'update_stream']),
  streamDescriptor: StreamDescriptorSchema,
  updateStream: v.optional(
    v.object({
      fieldTransforms: v.pipe(
        v.array(FieldTransformSchema),
        v.description('list of field transformations. order does not matter.'),
      ),
      streamAttributeTransforms: v.pipe(
        v.array(StreamAttributeTransformSchema),
        v.description('list of stream attribute transformations. order does not matter.'),
      ),
    }),
  ),
})

export type StreamTransform = v.InferOutput<typeof StreamTransformSchema>

export const CatalogDiffSchema = v.pipe(
  v.object({
    transforms: v.pipe(
      v.array(StreamTransformSchema),
      v.description('list of stream transformations. order does not matter.'),
    ),
  }),
  v.description('Describes the difference between two Airbyte catalogs.'),
)

export type CatalogDiff = v.InferOutput<typeof CatalogDiffSchema>

export const PostprocessDiscoveredCatalogResultSchema = v.partial(
  v.object({ appliedDiff: CatalogDiffSchema }),
)

export type PostprocessDiscoveredCatalogResult = v.InferOutput<
  typeof PostprocessDiscoveredCatalogResultSchema
>

export const PartialSourceUpdateSchema = v.object({
  sourceId: SourceIdSchema,
  connectionConfiguration: v.optional(SourceConfigurationSchema),
  name: v.optional(v.string()),
  secretId: v.optional(
    v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'airbyte_oauth_workspace_0509f049-d671-48cb-8105-0a23d47e6db6_secret_e0d38206-034e-4d75-9d21-da5a99b02826_v1',
        ],
      }),
    ),
  ),
  resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
})

export type PartialSourceUpdate = v.InferOutput<typeof PartialSourceUpdateSchema>

export const SourceUpdateSchema = v.object({
  sourceId: SourceIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  name: v.string(),
  secretId: v.optional(
    v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'airbyte_oauth_workspace_0509f049-d671-48cb-8105-0a23d47e6db6_secret_e0d38206-034e-4d75-9d21-da5a99b02826_v1',
        ],
      }),
    ),
  ),
  resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
})

export type SourceUpdate = v.InferOutput<typeof SourceUpdateSchema>

export const SourceMetadataSchema = v.object({ workspaceName: v.string() })

export type SourceMetadata = v.InferOutput<typeof SourceMetadataSchema>

export const SourceReadWithMetadataSchema = v.intersect([
  SourceReadSchema,
  v.object({ metadata: SourceMetadataSchema }),
])

export type SourceReadWithMetadata = v.InferOutput<typeof SourceReadWithMetadataSchema>

export const ActorListSortKeySchema = v.pipe(
  v.picklist([
    'actorName_asc',
    'actorName_desc',
    'actorDefinitionName_asc',
    'actorDefinitionName_desc',
    'lastSync_asc',
    'lastSync_desc',
  ]),
  v.description('Available sort keys for actor list pagination'),
)

export type ActorListSortKey = v.InferOutput<typeof ActorListSortKeySchema>

export const ActorListFiltersSchema = v.partial(
  v.object({
    states: v.pipe(
      v.array(ActorStatusSchema),
      v.description('Filter connections by their active/inactive state'),
    ),
    searchTerm: v.pipe(
      v.string(),
      v.description(
        'Search term to filter connections by name, source name, destination name, etc.',
      ),
    ),
  }),
)

export type ActorListFilters = v.InferOutput<typeof ActorListFiltersSchema>

export const ActorListCursorPaginatedRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  cursor: v.optional(ConnectionIdSchema),
  sortKey: v.optional(
    v.pipe(ActorListSortKeySchema, v.description('Sort key that determines the order of results')),
  ),
  filters: v.optional(
    v.pipe(ActorListFiltersSchema, v.description('Filters for list of of results')),
  ),
  pageSize: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of actors to return in the list'),
    ),
  ),
})

export type ActorListCursorPaginatedRequestBody = v.InferOutput<
  typeof ActorListCursorPaginatedRequestBodySchema
>

export const SourceSnippetReadSchema = v.object({
  sourceId: SourceIdSchema,
  name: v.string(),
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceName: v.string(),
  icon: v.optional(v.string()),
})

export type SourceSnippetRead = v.InferOutput<typeof SourceSnippetReadSchema>

export const SourceReadListSchema = v.object({
  sources: v.array(SourceReadSchema),
  page_size: v.optional(v.pipe(v.number(), v.integer())),
  num_connections: v.optional(v.pipe(v.number(), v.integer())),
})

export type SourceReadList = v.InferOutput<typeof SourceReadListSchema>

export const SourceDiscoverSchemaWriteRequestBodySchema = v.pipe(
  v.object({
    catalog: AirbyteCatalogSchema,
    sourceId: v.optional(SourceIdSchema),
    connectorVersion: v.optional(v.string()),
    configurationHash: v.optional(v.string()),
  }),
  v.description('to write this requested object to database.'),
)

export type SourceDiscoverSchemaWriteRequestBody = v.InferOutput<
  typeof SourceDiscoverSchemaWriteRequestBodySchema
>

export const DestinationOperationSchema = v.object({
  objectName: v.string(),
  syncMode: DestinationSyncModeSchema,
  schema: StreamJsonSchemaSchema,
  matchingKeys: v.optional(v.array(FieldNameSchema)),
})

export type DestinationOperation = v.InferOutput<typeof DestinationOperationSchema>

export const DestinationCatalogSchema = v.object({
  operations: v.array(DestinationOperationSchema),
})

export type DestinationCatalog = v.InferOutput<typeof DestinationCatalogSchema>

export const DestinationDiscoverSchemaWriteRequestBodySchema = v.pipe(
  v.object({
    catalog: DestinationCatalogSchema,
    destinationId: v.optional(DestinationIdSchema),
    connectorVersion: v.optional(v.string()),
    configurationHash: v.optional(v.string()),
  }),
  v.description('write this requested object to the database'),
)

export type DestinationDiscoverSchemaWriteRequestBody = v.InferOutput<
  typeof DestinationDiscoverSchemaWriteRequestBodySchema
>

export const SourceDiscoverSchemaReadSchema = v.pipe(
  v.partial(
    v.object({
      catalog: AirbyteCatalogSchema,
      jobInfo: SynchronousJobReadSchema,
      catalogId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      catalogDiff: CatalogDiffSchema,
      breakingChange: v.boolean(),
      connectionStatus: ConnectionStatusSchema,
    }),
  ),
  v.description(
    'Returns the results of a discover catalog job. If the job was not successful, the catalog field will not be present. jobInfo is present when a discover job ran, and its status can be used to determine if the job was successful or not. It is absent when the catalog was diffed against a connection.',
  ),
)

export type SourceDiscoverSchemaRead = v.InferOutput<typeof SourceDiscoverSchemaReadSchema>

export const DestinationDiscoverReadSchema = v.object({
  catalog: DestinationCatalogSchema,
  catalogId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DestinationDiscoverRead = v.InferOutput<typeof DestinationDiscoverReadSchema>

export const SourceAutoPropagateChangeSchema = v.pipe(
  v.object({
    catalog: AirbyteCatalogSchema,
    catalogId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    sourceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.description(
    'Input of the source propagation, it contains the discovered catalog and a list of diff that need to be applied to the existing catalog.',
  ),
)

export type SourceAutoPropagateChange = v.InferOutput<typeof SourceAutoPropagateChangeSchema>

export const SourceSearchSchema = v.partial(
  v.object({
    sourceDefinitionId: SourceDefinitionIdSchema,
    sourceId: SourceIdSchema,
    workspaceId: WorkspaceIdSchema,
    connectionConfiguration: SourceConfigurationSchema,
    name: v.string(),
    sourceName: v.string(),
  }),
)

export type SourceSearch = v.InferOutput<typeof SourceSearchSchema>

export const DestinationDefinitionIdRequestBodySchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
})

export type DestinationDefinitionIdRequestBody = v.InferOutput<
  typeof DestinationDefinitionIdRequestBodySchema
>

export const DestinationDefinitionSpecificationSchema = v.pipe(
  v.object({}),
  v.description(
    'The specification for what values are required to configure the destinationDefinition.',
  ),
  v.metadata({ examples: [{ user: { type: 'string' } }] }),
)

export type DestinationDefinitionSpecification = v.InferOutput<
  typeof DestinationDefinitionSpecificationSchema
>

export const DestinationDefinitionCreateSchema = v.object({
  name: v.string(),
  dockerRepository: v.string(),
  dockerImageTag: v.string(),
  documentationUrl: v.pipe(v.string(), v.url()),
  icon: v.optional(v.string()),
  resourceRequirements: v.optional(ScopedResourceRequirementsSchema),
  connectorSpecification: v.optional(
    v.pipe(
      DestinationDefinitionSpecificationSchema,
      v.description(
        'Optional pre-fetched connector specification. If provided, the backend will skip fetching the spec.',
      ),
    ),
  ),
})

export type DestinationDefinitionCreate = v.InferOutput<typeof DestinationDefinitionCreateSchema>

export const DestinationDefinitionUpdateSchema = v.object({
  name: v.optional(v.string()),
  destinationDefinitionId: DestinationDefinitionIdSchema,
  dockerImageTag: v.string(),
  resourceRequirements: v.optional(ScopedResourceRequirementsSchema),
  workspaceId: WorkspaceIdSchema,
})

export type DestinationDefinitionUpdate = v.InferOutput<typeof DestinationDefinitionUpdateSchema>

export const DestinationDefinitionReadListSchema = v.object({
  destinationDefinitions: v.array(DestinationDefinitionReadSchema),
})

export type DestinationDefinitionReadList = v.InferOutput<
  typeof DestinationDefinitionReadListSchema
>

export const CustomDestinationDefinitionCreateSchema = v.object({
  workspaceId: v.optional(WorkspaceIdSchema),
  destinationDefinition: DestinationDefinitionCreateSchema,
  scopeId: v.optional(ScopeIdSchema),
  scopeType: v.optional(ScopeTypeSchema),
})

export type CustomDestinationDefinitionCreate = v.InferOutput<
  typeof CustomDestinationDefinitionCreateSchema
>

export const DestinationDefinitionIdWithWorkspaceIdSchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type DestinationDefinitionIdWithWorkspaceId = v.InferOutput<
  typeof DestinationDefinitionIdWithWorkspaceIdSchema
>

export const PrivateDestinationDefinitionReadSchema = v.object({
  destinationDefinition: DestinationDefinitionReadSchema,
  granted: v.boolean(),
})

export type PrivateDestinationDefinitionRead = v.InferOutput<
  typeof PrivateDestinationDefinitionReadSchema
>

export const PrivateDestinationDefinitionReadListSchema = v.object({
  destinationDefinitions: v.array(PrivateDestinationDefinitionReadSchema),
})

export type PrivateDestinationDefinitionReadList = v.InferOutput<
  typeof PrivateDestinationDefinitionReadListSchema
>

export const DestinationDefinitionSpecificationReadSchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  documentationUrl: v.optional(v.string()),
  connectionSpecification: v.optional(DestinationDefinitionSpecificationSchema),
  advancedAuth: v.optional(AdvancedAuthSchema),
  advancedAuthGlobalCredentialsAvailable: v.optional(v.boolean()),
  jobInfo: SynchronousJobReadSchema,
  supportedDestinationSyncModes: v.optional(v.array(DestinationSyncModeSchema)),
})

export type DestinationDefinitionSpecificationRead = v.InferOutput<
  typeof DestinationDefinitionSpecificationReadSchema
>

export const DestinationIdRequestBodySchema = v.object({ destinationId: DestinationIdSchema })

export type DestinationIdRequestBody = v.InferOutput<typeof DestinationIdRequestBodySchema>

export const DestinationCoreConfigSchema = v.object({
  destinationId: v.optional(DestinationIdSchema),
  destinationDefinitionId: DestinationDefinitionIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export type DestinationCoreConfig = v.InferOutput<typeof DestinationCoreConfigSchema>

export const DestinationCreateSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  name: v.string(),
  destinationDefinitionId: DestinationDefinitionIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
  createAsDraft: v.optional(v.boolean(), false),
})

export type DestinationCreate = v.InferOutput<typeof DestinationCreateSchema>

export const DestinationUpdateSchema = v.object({
  destinationId: DestinationIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  name: v.string(),
  resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
})

export type DestinationUpdate = v.InferOutput<typeof DestinationUpdateSchema>

export const PartialDestinationUpdateSchema = v.partial(
  v.object({
    destinationId: DestinationIdSchema,
    connectionConfiguration: DestinationConfigurationSchema,
    name: v.string(),
    resourceAllocation: ScopedResourceRequirementsSchema,
  }),
)

export type PartialDestinationUpdate = v.InferOutput<typeof PartialDestinationUpdateSchema>

export const DestinationCloneConfigurationSchema = v.partial(
  v.object({ connectionConfiguration: DestinationConfigurationSchema, name: v.string() }),
)

export type DestinationCloneConfiguration = v.InferOutput<
  typeof DestinationCloneConfigurationSchema
>

export const DestinationCloneRequestBodySchema = v.pipe(
  v.object({
    destinationCloneId: DestinationIdSchema,
    destinationConfiguration: v.optional(DestinationCloneConfigurationSchema),
  }),
  v.description(
    'The values required to configure the destination. The schema for this should have an id of the existing destination along with the configuration you want to change in case.',
  ),
)

export type DestinationCloneRequestBody = v.InferOutput<typeof DestinationCloneRequestBodySchema>

export const DestinationSnippetReadSchema = v.object({
  destinationId: DestinationIdSchema,
  name: v.string(),
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationName: v.string(),
  icon: v.optional(v.string()),
})

export type DestinationSnippetRead = v.InferOutput<typeof DestinationSnippetReadSchema>

export const DestinationReadListSchema = v.object({
  destinations: v.array(DestinationReadSchema),
  page_size: v.optional(v.pipe(v.number(), v.integer())),
  num_connections: v.optional(v.pipe(v.number(), v.integer())),
})

export type DestinationReadList = v.InferOutput<typeof DestinationReadListSchema>

export const DestinationSearchSchema = v.partial(
  v.object({
    destinationDefinitionId: DestinationDefinitionIdSchema,
    destinationId: DestinationIdSchema,
    workspaceId: WorkspaceIdSchema,
    connectionConfiguration: DestinationConfigurationSchema,
    name: v.string(),
    destinationName: v.string(),
  }),
)

export type DestinationSearch = v.InferOutput<typeof DestinationSearchSchema>

export const ActorDefinitionVersionIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type ActorDefinitionVersionId = v.InferOutput<typeof ActorDefinitionVersionIdSchema>

export const ConnectorIPCOptionsSchema = v.pipe(
  v.object({}),
  v.description('Connector IPC Options.'),
)

export type ConnectorIPCOptions = v.InferOutput<typeof ConnectorIPCOptionsSchema>

export const ActorDefinitionVersionReadSchema = v.object({
  dockerRepository: v.string(),
  dockerImageTag: v.string(),
  supportsRefreshes: v.boolean(),
  isVersionOverrideApplied: v.boolean(),
  supportLevel: v.optional(SupportLevelSchema),
  supportState: SupportStateSchema,
  breakingChanges: v.optional(ActorDefinitionVersionBreakingChangesSchema),
  lastPublished: v.optional(
    v.pipe(
      ISO8601DateTimeSchema,
      v.description('The time the connector was modified in the codebase.'),
    ),
  ),
  cdkVersion: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
      ),
    ),
  ),
  supportsFileTransfer: v.boolean(),
  supportsDataActivation: v.boolean(),
  connectorIPCOptions: v.optional(ConnectorIPCOptionsSchema),
})

export type ActorDefinitionVersionRead = v.InferOutput<typeof ActorDefinitionVersionReadSchema>

export const ResolveActorDefinitionVersionResponseSchema = v.object({
  versionId: ActorDefinitionVersionIdSchema,
  dockerRepository: v.string(),
  dockerImageTag: v.string(),
  supportRefreshes: v.boolean(),
  supportFileTransfer: v.boolean(),
  supportDataActivation: v.boolean(),
  connectorIPCOptions: v.optional(ConnectorIPCOptionsSchema),
})

export type ResolveActorDefinitionVersionResponse = v.InferOutput<
  typeof ResolveActorDefinitionVersionResponseSchema
>

export const ConnectionIdRequestBodySchema = v.object({ connectionId: ConnectionIdSchema })

export type ConnectionIdRequestBody = v.InferOutput<typeof ConnectionIdRequestBodySchema>

export const JobIdSchema = v.pipe(
  v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)

export type JobId = v.InferOutput<typeof JobIdSchema>

export const ConnectionAndJobIdRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
})

export type ConnectionAndJobIdRequestBody = v.InferOutput<
  typeof ConnectionAndJobIdRequestBodySchema
>

export const ConnectionUptimeHistoryRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
  numberOfJobs: v.optional(v.pipe(v.number(), v.integer())),
})

export type ConnectionUptimeHistoryRequestBody = v.InferOutput<
  typeof ConnectionUptimeHistoryRequestBodySchema
>

export const ConnectionDataHistoryRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
  numberOfJobs: v.pipe(v.number(), v.integer()),
})

export type ConnectionDataHistoryRequestBody = v.InferOutput<
  typeof ConnectionDataHistoryRequestBodySchema
>

export const ConnectionStreamHistoryRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
  timezone: v.string(),
})

export type ConnectionStreamHistoryRequestBody = v.InferOutput<
  typeof ConnectionStreamHistoryRequestBodySchema
>

export const ConnectionLastJobPerStreamRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
})

export type ConnectionLastJobPerStreamRequestBody = v.InferOutput<
  typeof ConnectionLastJobPerStreamRequestBodySchema
>

export const ConnectionStreamSchema = v.object({
  streamName: v.string(),
  streamNamespace: v.optional(v.string()),
})

export type ConnectionStream = v.InferOutput<typeof ConnectionStreamSchema>

export const ConnectionStreamRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
  streams: v.array(ConnectionStreamSchema),
})

export type ConnectionStreamRequestBody = v.InferOutput<typeof ConnectionStreamRequestBodySchema>

export const RefreshModeSchema = v.picklist(['Truncate', 'Merge'])

export type RefreshMode = v.InferOutput<typeof RefreshModeSchema>

export const ConnectionStreamRefreshRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
  refreshMode: RefreshModeSchema,
  streams: v.optional(v.array(ConnectionStreamSchema)),
})

export type ConnectionStreamRefreshRequestBody = v.InferOutput<
  typeof ConnectionStreamRefreshRequestBodySchema
>

export const DbMigrationRequestBodySchema = v.object({ database: v.string() })

export type DbMigrationRequestBody = v.InferOutput<typeof DbMigrationRequestBodySchema>

export const WebBackendConnectionRequestBodySchema = v.object({
  withRefreshedCatalog: v.optional(v.boolean()),
  connectionId: ConnectionIdSchema,
})

export type WebBackendConnectionRequestBody = v.InferOutput<
  typeof WebBackendConnectionRequestBodySchema
>

export const ConnectionCreateSchema = v.object({
  name: v.optional(v.pipe(v.string(), v.description('Optional name of the connection'))),
  namespaceDefinition: v.optional(NamespaceDefinitionTypeSchema),
  namespaceFormat: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      ),
      v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
    ),
  ),
  prefix: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      ),
    ),
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  operationIds: v.optional(v.array(OperationIdSchema)),
  syncCatalog: v.optional(AirbyteCatalogSchema),
  schedule: v.optional(ConnectionScheduleSchema),
  scheduleType: v.optional(ConnectionScheduleTypeSchema),
  scheduleData: v.optional(ConnectionScheduleDataSchema),
  status: ConnectionStatusSchema,
  resourceRequirements: v.optional(ResourceRequirementsSchema),
  sourceCatalogId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  destinationCatalogId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  dataplaneGroupId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  notifySchemaChanges: v.optional(v.boolean()),
  notifySchemaChangesByEmail: v.optional(v.boolean()),
  nonBreakingChangesPreference: v.optional(NonBreakingChangesPreferenceSchema),
  backfillPreference: v.optional(SchemaChangeBackfillPreferenceSchema),
  tags: v.optional(v.array(TagSchema)),
  onDemandEnabled: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
    ),
  ),
  enableIndexing: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Enables Fusion indexing for this connection. Defaults to false. Setting this to true is validated the same way as POST /v1/connections/{connectionId}/enablement: an ineligible organization is rejected before anything is created. If eligible, the connection is created and indexing is then synced to Sonar/Agents; if that sync fails, the create still succeeds and the error is returned, but the connection is left with indexing disabled.',
    ),
  ),
})

export type ConnectionCreate = v.InferOutput<typeof ConnectionCreateSchema>

export const OperatorTypeSchema = v.picklist(['normalization', 'dbt', 'webhook'])

export type OperatorType = v.InferOutput<typeof OperatorTypeSchema>

export const OperatorWebhookSchema = v.partial(
  v.object({
    webhookConfigId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the webhook configs to use from the workspace.'),
    ),
    webhookType: v.literal('dbtCloud'),
    dbtCloud: v.object({
      accountId: v.pipe(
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
        v.description('The account id associated with the job'),
      ),
      jobId: v.pipe(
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
        v.description('The job id associated with the job'),
      ),
    }),
    executionUrl: v.pipe(
      v.string(),
      v.description('DEPRECATED. Populate dbtCloud instead.'),
      v.metadata({ deprecated: true }),
    ),
    executionBody: v.pipe(
      v.string(),
      v.description('DEPRECATED. Populate dbtCloud instead.'),
      v.metadata({ deprecated: true }),
    ),
  }),
)

export type OperatorWebhook = v.InferOutput<typeof OperatorWebhookSchema>

export const OperatorConfigurationSchema = v.object({
  operatorType: OperatorTypeSchema,
  webhook: v.optional(OperatorWebhookSchema),
})

export type OperatorConfiguration = v.InferOutput<typeof OperatorConfigurationSchema>

export const OperationCreateSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  name: v.string(),
  operatorConfiguration: OperatorConfigurationSchema,
})

export type OperationCreate = v.InferOutput<typeof OperationCreateSchema>

export const WebBackendConnectionCreateSchema = v.object({
  name: v.optional(v.pipe(v.string(), v.description('Optional name of the connection'))),
  namespaceDefinition: v.optional(NamespaceDefinitionTypeSchema),
  namespaceFormat: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      ),
      v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
    ),
  ),
  prefix: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      ),
    ),
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  operationIds: v.optional(v.array(OperationIdSchema)),
  syncCatalog: v.optional(AirbyteCatalogSchema),
  schedule: v.optional(ConnectionScheduleSchema),
  scheduleType: v.optional(ConnectionScheduleTypeSchema),
  scheduleData: v.optional(ConnectionScheduleDataSchema),
  status: ConnectionStatusSchema,
  resourceRequirements: v.optional(ResourceRequirementsSchema),
  operations: v.optional(v.array(OperationCreateSchema)),
  sourceCatalogId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  destinationCatalogId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  dataplaneGroupId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  notifySchemaChanges: v.optional(v.boolean()),
  nonBreakingChangesPreference: v.optional(NonBreakingChangesPreferenceSchema),
  backfillPreference: v.optional(SchemaChangeBackfillPreferenceSchema),
  tags: v.optional(v.array(TagSchema)),
  onDemandEnabled: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
    ),
  ),
})

export type WebBackendConnectionCreate = v.InferOutput<typeof WebBackendConnectionCreateSchema>

export const ConnectionStateTypeSchema = v.picklist(['global', 'stream', 'legacy', 'not_set'])

export type ConnectionStateType = v.InferOutput<typeof ConnectionStateTypeSchema>

export const StateBlobSchema = v.object({})

export type StateBlob = v.InferOutput<typeof StateBlobSchema>

export const StreamStateSchema = v.object({
  streamDescriptor: StreamDescriptorSchema,
  streamState: v.optional(StateBlobSchema),
})

export type StreamState = v.InferOutput<typeof StreamStateSchema>

export const GlobalStateSchema = v.object({
  shared_state: v.optional(StateBlobSchema),
  streamStates: v.array(StreamStateSchema),
})

export type GlobalState = v.InferOutput<typeof GlobalStateSchema>

export const ConnectionStateSchema = v.pipe(
  v.object({
    stateType: ConnectionStateTypeSchema,
    connectionId: ConnectionIdSchema,
    state: v.optional(StateBlobSchema),
    streamState: v.optional(v.array(StreamStateSchema)),
    globalState: v.optional(GlobalStateSchema),
  }),
  v.description(
    'Contains the state for a connection. The stateType field identifies what type of state it is. Only the field corresponding to that type will be set, the rest will be null. If stateType=not_set, then none of the fields will be set.',
  ),
)

export type ConnectionState = v.InferOutput<typeof ConnectionStateSchema>

export const ConnectionStateCreateOrUpdateSchema = v.object({
  connectionId: ConnectionIdSchema,
  connectionState: ConnectionStateSchema,
})

export type ConnectionStateCreateOrUpdate = v.InferOutput<
  typeof ConnectionStateCreateOrUpdateSchema
>

export const ConnectionUpdateSchema = v.pipe(
  v.object({
    connectionId: ConnectionIdSchema,
    namespaceDefinition: v.optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        ),
        v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Name that will be set to this connection'))),
    prefix: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
        ),
      ),
    ),
    operationIds: v.optional(v.nullable(v.array(OperationIdSchema))),
    syncCatalog: v.optional(AirbyteCatalogSchema),
    schedule: v.optional(ConnectionScheduleSchema),
    scheduleType: v.optional(ConnectionScheduleTypeSchema),
    scheduleData: v.optional(ConnectionScheduleDataSchema),
    status: v.optional(ConnectionStatusSchema),
    resourceRequirements: v.optional(ResourceRequirementsSchema),
    sourceCatalogId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    destinationCatalogId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    dataplaneGroupId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    notifySchemaChanges: v.optional(v.boolean()),
    notifySchemaChangesByEmail: v.optional(v.boolean()),
    nonBreakingChangesPreference: v.optional(NonBreakingChangesPreferenceSchema),
    backfillPreference: v.optional(SchemaChangeBackfillPreferenceSchema),
    breakingChange: v.optional(v.boolean()),
    tags: v.optional(v.nullable(v.array(TagSchema))),
    onDemandEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
        ),
      ),
    ),
    enableIndexing: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Enables or disables Fusion indexing for this connection. Omitted or null leaves the current value unchanged. A value that differs from the current one is validated and applied the same way as PUT /v1/connections/{connectionId}/enablement (organization eligibility, synced to Sonar/Agents); the rest of the update is applied first and stays applied even if this validation or sync then fails, in which case this field's error is returned instead of the update's.",
        ),
      ),
    ),
  }),
  v.description(
    'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  ),
)

export type ConnectionUpdate = v.InferOutput<typeof ConnectionUpdateSchema>

export const ConnectionUpdateWithReasonSchema = v.object({
  connectionUpdate: ConnectionUpdateSchema,
  updateReason: v.optional(v.string()),
  autoUpdate: v.optional(v.boolean(), false),
})

export type ConnectionUpdateWithReason = v.InferOutput<typeof ConnectionUpdateWithReasonSchema>

export const WebBackendOperationCreateOrUpdateSchema = v.object({
  operationId: v.optional(OperationIdSchema),
  workspaceId: WorkspaceIdSchema,
  name: v.string(),
  operatorConfiguration: OperatorConfigurationSchema,
})

export type WebBackendOperationCreateOrUpdate = v.InferOutput<
  typeof WebBackendOperationCreateOrUpdateSchema
>

export const WebBackendConnectionUpdateSchema = v.pipe(
  v.object({
    name: v.optional(v.pipe(v.string(), v.description('Name that will be set to the connection'))),
    connectionId: ConnectionIdSchema,
    namespaceDefinition: v.optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        ),
        v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
      ),
    ),
    prefix: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
        ),
      ),
    ),
    syncCatalog: v.optional(AirbyteCatalogSchema),
    schedule: v.optional(ConnectionScheduleSchema),
    scheduleType: v.optional(ConnectionScheduleTypeSchema),
    scheduleData: v.optional(ConnectionScheduleDataSchema),
    status: v.optional(ConnectionStatusSchema),
    resourceRequirements: v.optional(ResourceRequirementsSchema),
    skipReset: v.optional(v.boolean()),
    operations: v.optional(v.nullable(v.array(WebBackendOperationCreateOrUpdateSchema))),
    sourceCatalogId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    destinationCatalogId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    dataplaneGroupId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    notifySchemaChanges: v.optional(v.boolean()),
    notifySchemaChangesByEmail: v.optional(v.boolean()),
    nonBreakingChangesPreference: v.optional(NonBreakingChangesPreferenceSchema),
    backfillPreference: v.optional(SchemaChangeBackfillPreferenceSchema),
    tags: v.optional(v.nullable(v.array(TagSchema))),
    onDemandEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
        ),
      ),
    ),
  }),
  v.description(
    'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  ),
)

export type WebBackendConnectionUpdate = v.InferOutput<typeof WebBackendConnectionUpdateSchema>

export const ConnectionStatusesRequestBodySchema = v.object({
  connectionIds: v.array(ConnectionIdSchema),
})

export type ConnectionStatusesRequestBody = v.InferOutput<
  typeof ConnectionStatusesRequestBodySchema
>

export const ConnectionSyncStatusSchema = v.pipe(
  v.picklist(['running', 'queued', 'failed', 'paused', 'pending', 'incomplete', 'synced']),
  v.description(
    "The first of the following that matches for a given connection:\n  * `RUNNING` - a job is currently running\n  * `QUEUED` - a job is currently queued and waiting to start\n  * `FAILED` - user action is required due to a breaking change or config error\n  * `PAUSED` - connection is not active (inactive or deprecated)\n  * `PENDING` - there is no previous sync job or the last completed job was a reset\n  * `INCOMPLETE` - the last sync job's status is `failed`, user is not expected to be able to fix the issue\n  * `SYNCED` - connection did not meet any of the above conditions, it has synced and is currently at rest\n",
  ),
)

export type ConnectionSyncStatus = v.InferOutput<typeof ConnectionSyncStatusSchema>

export const JobStatusSchema = v.picklist([
  'pending',
  'queued',
  'running',
  'incomplete',
  'failed',
  'succeeded',
  'cancelled',
])

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const ResetConfigSchema = v.pipe(
  v.partial(v.object({ streamsToReset: v.array(StreamDescriptorSchema) })),
  v.description(
    'contains information about how a reset was configured. only populated if the job was a reset.',
  ),
)

export type ResetConfig = v.InferOutput<typeof ResetConfigSchema>

export const JobRefreshConfigSchema = v.pipe(
  v.partial(v.object({ streamsToRefresh: v.array(StreamDescriptorSchema) })),
  v.description(
    'contains information about how a refresh was configured. only populated if the job was a refresh.',
  ),
)

export type JobRefreshConfig = v.InferOutput<typeof JobRefreshConfigSchema>

export const JobAggregatedStatsSchema = v.object({
  recordsEmitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  bytesEmitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  recordsCommitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  bytesCommitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  recordsRejected: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type JobAggregatedStats = v.InferOutput<typeof JobAggregatedStatsSchema>

export const StreamStatsSchema = v.object({
  streamName: v.string(),
  streamNamespace: v.optional(v.string()),
  recordsEmitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  bytesEmitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  recordsCommitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  bytesCommitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  recordsRejected: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  wasBackfilled: v.optional(v.boolean()),
  wasResumed: v.optional(v.boolean()),
})

export type StreamStats = v.InferOutput<typeof StreamStatsSchema>

export const StreamAggregatedStatsSchema = v.array(StreamStatsSchema)

export type StreamAggregatedStats = v.InferOutput<typeof StreamAggregatedStatsSchema>

export const JobReadSchema = v.object({
  id: JobIdSchema,
  configType: JobConfigTypeSchema,
  configId: v.string(),
  enabledStreams: v.optional(v.array(StreamDescriptorSchema)),
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  updatedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  startedAt: v.optional(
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
  status: JobStatusSchema,
  resetConfig: v.optional(ResetConfigSchema),
  refreshConfig: v.optional(JobRefreshConfigSchema),
  aggregatedStats: v.optional(JobAggregatedStatsSchema),
  streamAggregatedStats: v.optional(StreamAggregatedStatsSchema),
})

export type JobRead = v.InferOutput<typeof JobReadSchema>

export const AttemptNumberSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(-2147483648),
  v.maxValue(2147483647),
)

export type AttemptNumber = v.InferOutput<typeof AttemptNumberSchema>

export const ConnectionStatusReadSchema = v.object({
  connectionId: ConnectionIdSchema,
  connectionSyncStatus: ConnectionSyncStatusSchema,
  scheduleData: v.optional(ConnectionScheduleDataSchema),
  lastSuccessfulSync: v.optional(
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
  activeJob: v.optional(JobReadSchema),
  lastSyncJobId: v.optional(JobIdSchema),
  lastSyncAttemptNumber: v.optional(AttemptNumberSchema),
  lastSyncJobCreatedAt: v.optional(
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
  failureReason: v.optional(FailureReasonSchema),
})

export type ConnectionStatusRead = v.InferOutput<typeof ConnectionStatusReadSchema>

export const ConnectionStatusesReadSchema = v.array(ConnectionStatusReadSchema)

export type ConnectionStatusesRead = v.InferOutput<typeof ConnectionStatusesReadSchema>

export const StreamSyncProgressReadItemSchema = v.object({
  streamName: v.string(),
  streamNamespace: v.optional(v.string()),
  recordsEmitted: v.optional(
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
  bytesEmitted: v.optional(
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
  recordsCommitted: v.optional(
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
  bytesCommitted: v.optional(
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
  recordsRejected: v.optional(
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
  configType: JobConfigTypeSchema,
})

export type StreamSyncProgressReadItem = v.InferOutput<typeof StreamSyncProgressReadItemSchema>

export const ConnectionSyncProgressReadSchema = v.object({
  connectionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  jobId: v.optional(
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
  streams: v.array(StreamSyncProgressReadItemSchema),
  recordsEmitted: v.optional(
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
  recordsCommitted: v.optional(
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
  recordsRejected: v.optional(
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
  bytesEmitted: v.optional(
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
  bytesCommitted: v.optional(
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
  syncStartedAt: v.optional(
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
  configType: v.optional(JobConfigTypeSchema),
})

export type ConnectionSyncProgressRead = v.InferOutput<typeof ConnectionSyncProgressReadSchema>

export const ConnectionContextReadSchema = v.pipe(
  v.partial(
    v.object({
      connectionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the relevant connection.'),
      ),
      sourceId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the relevant source.'),
      ),
      destinationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the relevant destination.'),
      ),
      sourceDefinitionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the relevant source definition.'),
      ),
      destinationDefinitionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the relevant destination definition.'),
      ),
      workspaceId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the workspace related to this workflow'),
      ),
      organizationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the organization related to this workflow'),
      ),
    }),
  ),
  v.description('Ids of related contextual domain models for a connection given connection.'),
)

export type ConnectionContextRead = v.InferOutput<typeof ConnectionContextReadSchema>

export const ConnectionSyncResultReadSchema = v.object({
  status: JobStatusSchema,
  streamName: v.string(),
  streamNamespace: v.optional(
    v.pipe(v.string(), v.description('Absent for streams without a namespace.')),
  ),
})

export type ConnectionSyncResultRead = v.InferOutput<typeof ConnectionSyncResultReadSchema>

export const JobSyncResultReadSchema = v.object({
  jobId: JobIdSchema,
  jobCreatedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  jobUpdatedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  streamStatuses: v.array(ConnectionSyncResultReadSchema),
  configType: JobConfigTypeSchema,
  recordsEmitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  recordsCommitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  bytesEmitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  bytesCommitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  recordsRejected: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type JobSyncResultRead = v.InferOutput<typeof JobSyncResultReadSchema>

export const ConnectionUptimeHistoryReadSchema = v.array(JobSyncResultReadSchema)

export type ConnectionUptimeHistoryRead = v.InferOutput<typeof ConnectionUptimeHistoryReadSchema>

export const ConnectionDataHistoryReadItemSchema = v.object({
  timestamp: v.pipe(v.number(), v.integer()),
  recordsCommitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  recordsEmitted: v.optional(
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
  jobId: v.optional(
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
})

export type ConnectionDataHistoryReadItem = v.InferOutput<
  typeof ConnectionDataHistoryReadItemSchema
>

export const ConnectionDataHistoryReadSchema = v.array(ConnectionDataHistoryReadItemSchema)

export type ConnectionDataHistoryRead = v.InferOutput<typeof ConnectionDataHistoryReadSchema>

export const ConnectionStreamHistoryReadItemSchema = v.object({
  timestamp: v.pipe(v.number(), v.integer()),
  streamName: v.string(),
  streamNamespace: v.string(),
  recordsCommitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type ConnectionStreamHistoryReadItem = v.InferOutput<
  typeof ConnectionStreamHistoryReadItemSchema
>

export const ConnectionStreamHistoryReadSchema = v.array(ConnectionStreamHistoryReadItemSchema)

export type ConnectionStreamHistoryRead = v.InferOutput<typeof ConnectionStreamHistoryReadSchema>

export const ConnectionEventIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type ConnectionEventId = v.InferOutput<typeof ConnectionEventIdSchema>

export const ConnectionEventIdRequestBodySchema = v.object({
  connectionEventId: ConnectionEventIdSchema,
  connectionId: ConnectionIdSchema,
})

export type ConnectionEventIdRequestBody = v.InferOutput<typeof ConnectionEventIdRequestBodySchema>

export const ConnectionEventTypeSchema = v.picklist([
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
])

export type ConnectionEventType = v.InferOutput<typeof ConnectionEventTypeSchema>

export const UserReadInConnectionEventSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  email: v.optional(v.pipe(v.string(), v.email())),
  name: v.optional(v.string()),
  isDeleted: v.optional(v.boolean(), false),
})

export type UserReadInConnectionEvent = v.InferOutput<typeof UserReadInConnectionEventSchema>

export const ConnectionEventSchema = v.pipe(
  v.looseObject({
    id: ConnectionEventIdSchema,
    connectionId: ConnectionIdSchema,
    eventType: ConnectionEventTypeSchema,
    summary: v.pipe(v.object({}), v.description('JSON object without event details')),
    createdAt: v.optional(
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
    user: v.optional(UserReadInConnectionEventSchema),
  }),
  v.check((input) => ['created_at'].every((key) => key in input)),
)

export type ConnectionEvent = v.InferOutput<typeof ConnectionEventSchema>

export const ConnectionEventMinimalSchema = v.object({
  eventId: ConnectionEventIdSchema,
  connectionName: v.string(),
  connectionId: ConnectionIdSchema,
  createdAt: ISO8601DateTimeSchema,
  eventType: ConnectionEventTypeSchema,
})

export type ConnectionEventMinimal = v.InferOutput<typeof ConnectionEventMinimalSchema>

export const ConnectionEventWithDetailsSchema = v.pipe(
  v.looseObject({
    id: ConnectionEventIdSchema,
    connectionId: ConnectionIdSchema,
    eventType: ConnectionEventTypeSchema,
    summary: v.pipe(v.object({}), v.description('JSON object without event details')),
    details: v.optional(
      v.pipe(v.object({}), v.description('JSON object with event details. Not populated yet.')),
    ),
    createdAt: v.optional(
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
    user: v.optional(UserReadInConnectionEventSchema),
  }),
  v.check((input) => ['created_at'].every((key) => key in input)),
)

export type ConnectionEventWithDetails = v.InferOutput<typeof ConnectionEventWithDetailsSchema>

export const ConnectionEventListSchema = v.object({ events: v.array(ConnectionEventSchema) })

export type ConnectionEventList = v.InferOutput<typeof ConnectionEventListSchema>

export const ConnectionEventListMinimalSchema = v.object({
  events: v.array(ConnectionEventMinimalSchema),
})

export type ConnectionEventListMinimal = v.InferOutput<typeof ConnectionEventListMinimalSchema>

export const ConnectionEventsRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
  eventTypes: v.optional(
    v.pipe(
      v.array(ConnectionEventTypeSchema),
      v.description('filter events by event types (optional)'),
    ),
  ),
  pagination: v.optional(PaginationSchema),
  createdAtStart: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start datetime of a time range to filter by'),
    ),
  ),
  createdAtEnd: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The end datetime of a time range to filter by'),
    ),
  ),
})

export type ConnectionEventsRequestBody = v.InferOutput<typeof ConnectionEventsRequestBodySchema>

export const ConnectionEventsListMinimalRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  eventTypes: v.pipe(
    v.array(ConnectionEventTypeSchema),
    v.description('filter events by event types'),
  ),
  createdAtStart: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The start datetime of a time range to filter by'),
  ),
  createdAtEnd: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The end datetime of a time range to filter by'),
  ),
})

export type ConnectionEventsListMinimalRequestBody = v.InferOutput<
  typeof ConnectionEventsListMinimalRequestBodySchema
>

export const ConnectionEventsBackfillRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
  createdAtStart: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The start datetime of a time range to backfill events'),
  ),
  createdAtEnd: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The end datetime of a time range to backfill events'),
  ),
})

export type ConnectionEventsBackfillRequestBody = v.InferOutput<
  typeof ConnectionEventsBackfillRequestBodySchema
>

export const ConnectionLastJobPerStreamReadItemSchema = v.object({
  streamName: v.string(),
  streamNamespace: v.optional(
    v.pipe(v.string(), v.description('Absent for streams without a namespace.')),
  ),
  jobId: JobIdSchema,
  configType: JobConfigTypeSchema,
  jobStatus: JobStatusSchema,
  recordsCommitted: v.optional(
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
      v.description('Absent when the job has no stats for the stream.'),
    ),
  ),
  bytesCommitted: v.optional(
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
      v.description('Absent when the job has no stats for the stream.'),
    ),
  ),
  startedAt: v.optional(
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
      v.description('Absent when the job has no recorded start time.'),
    ),
  ),
  endedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type ConnectionLastJobPerStreamReadItem = v.InferOutput<
  typeof ConnectionLastJobPerStreamReadItemSchema
>

export const ConnectionLastJobPerStreamReadSchema = v.array(
  ConnectionLastJobPerStreamReadItemSchema,
)

export type ConnectionLastJobPerStreamRead = v.InferOutput<
  typeof ConnectionLastJobPerStreamReadSchema
>

export const SchemaChangeSchema = v.picklist(['no_change', 'non_breaking', 'breaking'])

export type SchemaChange = v.InferOutput<typeof SchemaChangeSchema>

export const ConnectionSearchSchema = v.partial(
  v.object({
    connectionId: ConnectionIdSchema,
    name: v.string(),
    namespaceDefinition: NamespaceDefinitionTypeSchema,
    namespaceFormat: v.pipe(
      v.string(),
      v.description(
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      ),
      v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
    ),
    prefix: v.pipe(
      v.string(),
      v.description(
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      ),
    ),
    sourceId: SourceIdSchema,
    destinationId: DestinationIdSchema,
    schedule: ConnectionScheduleSchema,
    scheduleType: ConnectionScheduleTypeSchema,
    scheduleData: ConnectionScheduleDataSchema,
    status: ConnectionStatusSchema,
    source: SourceSearchSchema,
    destination: DestinationSearchSchema,
  }),
)

export type ConnectionSearch = v.InferOutput<typeof ConnectionSearchSchema>

export const ConnectionReadListSchema = v.object({ connections: v.array(ConnectionReadSchema) })

export type ConnectionReadList = v.InferOutput<typeof ConnectionReadListSchema>

export const ConnectionAutoPropagateSchemaChangeSchema = v.pipe(
  v.object({
    catalog: AirbyteCatalogSchema,
    catalogId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    connectionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.description(
    'Input of the schema propagation, with the catalog to be propagated and the connection to propagate to',
  ),
)

export type ConnectionAutoPropagateSchemaChange = v.InferOutput<
  typeof ConnectionAutoPropagateSchemaChangeSchema
>

export const ConnectionAutoPropagateResultSchema = v.pipe(
  v.partial(v.object({ propagatedDiff: CatalogDiffSchema })),
  v.description(
    'The result of schema propagation for a given connection, with the diff that was applied via auto-propagation.',
  ),
)

export type ConnectionAutoPropagateResult = v.InferOutput<
  typeof ConnectionAutoPropagateResultSchema
>

export const OperationIdRequestBodySchema = v.object({ operationId: OperationIdSchema })

export type OperationIdRequestBody = v.InferOutput<typeof OperationIdRequestBodySchema>

export const OperationUpdateSchema = v.object({
  operationId: OperationIdSchema,
  name: v.string(),
  operatorConfiguration: OperatorConfigurationSchema,
})

export type OperationUpdate = v.InferOutput<typeof OperationUpdateSchema>

export const OperationReadSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  operationId: OperationIdSchema,
  name: v.string(),
  operatorConfiguration: OperatorConfigurationSchema,
})

export type OperationRead = v.InferOutput<typeof OperationReadSchema>

export const OperationReadListSchema = v.object({ operations: v.array(OperationReadSchema) })

export type OperationReadList = v.InferOutput<typeof OperationReadListSchema>

export const CheckOperationReadSchema = v.object({
  status: v.picklist(['succeeded', 'failed']),
  message: v.optional(v.string()),
})

export type CheckOperationRead = v.InferOutput<typeof CheckOperationReadSchema>

export const BillingBackfillUsageRequestSchema = v.object({
  jobIds: v.array(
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
  backfillId: v.string(),
})

export type BillingBackfillUsageRequest = v.InferOutput<typeof BillingBackfillUsageRequestSchema>

export const CustomerPortalRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  returnUrl: v.string(),
  flow: v.optional(v.picklist(['portal', 'payment_method', 'setup']), 'portal'),
  plan: v.pipe(
    v.optional(
      v.picklist([
        'standard',
        'plus',
        'plus_40',
        'plus_100',
        'plus_250',
        'plus_500',
        'plus_1000',
        'plus_2000',
      ]),
      'standard',
    ),
    v.description(
      'Requested self-serve plan when initiating setup checkout or switching plans. Plus tiers differ only in\nincluded credits and price. `plus` is a legacy alias for `plus_100`. Defaults to standard for backwards\ncompatibility.\n',
    ),
  ),
})

export type CustomerPortalRequestBody = v.InferOutput<typeof CustomerPortalRequestBodySchema>

export const CustomerPortalReadSchema = v.object({ url: v.string() })

export type CustomerPortalRead = v.InferOutput<typeof CustomerPortalReadSchema>

export const BillingEventSchema = v.pipe(
  v.any(),
  v.description('Generic event for billing, mapped to a JsonNode'),
)

export type BillingEvent = v.InferOutput<typeof BillingEventSchema>

export const InvoiceReadSchema = v.object({
  id: v.string(),
  number: v.optional(v.string()),
  total: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  currency: v.string(),
  invoiceDate: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  status: v.picklist(['draft', 'open', 'paid', 'void', 'uncollectible']),
  pdfUrl: v.string(),
  invoiceUrl: v.string(),
})

export type InvoiceRead = v.InferOutput<typeof InvoiceReadSchema>

export const ListInvoicesReadSchema = v.object({
  invoices: v.array(InvoiceReadSchema),
  hasMore: v.boolean(),
})

export type ListInvoicesRead = v.InferOutput<typeof ListInvoicesReadSchema>

export const AddressReadSchema = v.partial(
  v.object({
    country: v.string(),
    state: v.string(),
    city: v.string(),
    postalCode: v.string(),
    line1: v.string(),
    line2: v.string(),
  }),
)

export type AddressRead = v.InferOutput<typeof AddressReadSchema>

export const PaymentMethodReadSchema = v.object({
  type: v.string(),
  cardBrand: v.optional(v.string()),
  cardLastDigits: v.optional(v.string()),
  cardExpireMonth: v.optional(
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
  cardExpireYear: v.optional(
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
})

export type PaymentMethodRead = v.InferOutput<typeof PaymentMethodReadSchema>

export const PaymentInformationReadSchema = v.partial(
  v.object({
    customer: v.partial(
      v.object({
        email: v.string(),
        customerAddress: AddressReadSchema,
        shippingAddress: AddressReadSchema,
        defaultPaymentMethod: PaymentMethodReadSchema,
      }),
    ),
  }),
)

export type PaymentInformationRead = v.InferOutput<typeof PaymentInformationReadSchema>

export const LocalDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)

export type LocalDate = v.InferOutput<typeof LocalDateSchema>

export const CreditBlockReadSchema = v.object({
  amount: v.number(),
  expiryDate: v.optional(ISO8601DateTimeSchema),
})

export type CreditBlockRead = v.InferOutput<typeof CreditBlockReadSchema>

export const EntitlementPlanResponseSchema = v.object({
  planEnum: v.string(),
  planId: v.string(),
  planName: v.string(),
})

export type EntitlementPlanResponse = v.InferOutput<typeof EntitlementPlanResponseSchema>

export const OrganizationSubscriptionInfoReadSchema = v.object({
  name: v.string(),
  selfServeSubscription: v.boolean(),
  cancellationDate: v.optional(ISO8601DateTimeSchema),
  balanceHidden: v.pipe(
    v.boolean(),
    v.description(
      'Whether the organization balance is hidden and should not be shown to the user.',
    ),
  ),
  upcomingInvoice: v.optional(
    v.pipe(
      v.object({
        currency: v.string(),
        amount: v.pipe(
          v.string(),
          v.description(
            'The amount of the next upcoming invoice formatted as a decimal number wrapped inside a string.',
          ),
        ),
        invoiceDate: v.pipe(
          LocalDateSchema,
          v.description('The calendar date of the next scheduled invoice.'),
        ),
      }),
      v.description(
        'Describe the current state of the upcoming invoice. If `hidden` is `true`, this will be `null`, since no balance should be shown.',
      ),
    ),
  ),
  credits: v.optional(v.object({ balance: v.number(), blocks: v.array(CreditBlockReadSchema) })),
  entitlementPlan: v.optional(EntitlementPlanResponseSchema),
  selfServePlan: v.optional(
    v.pipe(
      v.picklist([
        'standard',
        'plus_40',
        'plus_100',
        'plus_250',
        'plus_500',
        'plus_1000',
        'plus_2000',
      ]),
      v.description(
        "The self-serve plan the organization's active self-serve subscription is on. Absent when the organization has no subscription on a configured self-serve plan.",
      ),
    ),
  ),
  pendingPlanChange: v.optional(
    v.pipe(
      v.object({
        effectiveDate: ISO8601DateTimeSchema,
        planName: v.string(),
        selfServePlan: v.optional(
          v.pipe(
            v.picklist([
              'standard',
              'plus_40',
              'plus_100',
              'plus_250',
              'plus_500',
              'plus_1000',
              'plus_2000',
            ]),
            v.description(
              'The self-serve plan the subscription will move to. Absent when the target plan is not a configured self-serve plan.',
            ),
          ),
        ),
      }),
      v.description(
        "A plan change scheduled on the organization's active self-serve subscription. Absent when no plan change is scheduled.",
      ),
    ),
  ),
})

export type OrganizationSubscriptionInfoRead = v.InferOutput<
  typeof OrganizationSubscriptionInfoReadSchema
>

export const OrganizationTrialStatusReadSchema = v.object({
  trialStatus: v.pipe(
    v.picklist(['pre_trial', 'in_trial', 'post_trial']),
    v.description('Indicates the status of the trial for an organization'),
  ),
  trialEndsAt: v.optional(ISO8601DateTimeSchema),
})

export type OrganizationTrialStatusRead = v.InferOutput<typeof OrganizationTrialStatusReadSchema>

export const CancelSubscriptionReadSchema = v.object({ subscriptionEndsAt: ISO8601DateTimeSchema })

export type CancelSubscriptionRead = v.InferOutput<typeof CancelSubscriptionReadSchema>

export const OrganizationPaymentConfigReadSchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  paymentStatus: v.picklist([
    'uninitialized',
    'okay',
    'grace_period',
    'disabled',
    'locked',
    'manual',
  ]),
  subscriptionStatus: v.picklist(['pre_subscription', 'subscribed', 'unsubscribed']),
  paymentProviderId: v.optional(v.string()),
  gracePeriodEndAt: v.optional(ISO8601DateTimeSchema),
  usageCategoryOverwrite: v.optional(v.picklist(['free', 'internal'])),
})

export type OrganizationPaymentConfigRead = v.InferOutput<
  typeof OrganizationPaymentConfigReadSchema
>

export const OrganizationPaymentConfigUpdateRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  paymentStatus: v.picklist([
    'uninitialized',
    'okay',
    'grace_period',
    'disabled',
    'locked',
    'manual',
  ]),
  paymentProviderId: v.optional(v.string()),
  usageCategoryOverwrite: v.optional(v.picklist(['free', 'internal'])),
  gracePeriodEndAt: v.optional(ISO8601DateTimeSchema),
  newGracePeriodReason: v.optional(v.string()),
})

export type OrganizationPaymentConfigUpdateRequestBody = v.InferOutput<
  typeof OrganizationPaymentConfigUpdateRequestBodySchema
>

export const BillingNotificationSettingsReadSchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  configured: v.pipe(
    v.boolean(),
    v.description(
      'True when the organization has saved settings. False means the thresholds are the defaults and every alert is off.',
    ),
  ),
  recipientEmail: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.email())),
      v.description(
        'Address that receives billing alerts. Null means the payment provider email is used.',
      ),
    ),
  ),
  syncCreditThreshold: v.pipe(
    v.number(),
    v.description('Estimated credits consumed by a single sync. 0 disables the alert.'),
  ),
  invoiceAmountThreshold: v.pipe(
    v.number(),
    v.description('Billing period amount in USD. 0 disables the alert.'),
  ),
})

export type BillingNotificationSettingsRead = v.InferOutput<
  typeof BillingNotificationSettingsReadSchema
>

export const BillingNotificationSettingsUpdateRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  recipientEmail: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.email(), v.maxCodePoints(256))),
      v.description(
        'Address that receives billing alerts. Null or empty means the payment provider email is used. The update replaces every field, so omit it or send null to clear a stored address.',
      ),
    ),
  ),
  syncCreditThreshold: v.pipe(
    v.pipe(v.number(), v.minValue(0)),
    v.description('Estimated credits consumed by a single sync. 0 disables the alert.'),
  ),
  invoiceAmountThreshold: v.pipe(
    v.pipe(v.number(), v.minValue(0)),
    v.description('Billing period amount in USD. 0 disables the alert.'),
  ),
})

export type BillingNotificationSettingsUpdateRequestBody = v.InferOutput<
  typeof BillingNotificationSettingsUpdateRequestBodySchema
>

export const AuditLogListRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  startTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Inclusive start of the time range. Defaults to 30 days before endTime.'),
      v.metadata({ examples: ['2026-08-01T00:00:00Z'] }),
    ),
  ),
  endTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Inclusive end of the time range. Defaults to now. The range between startTime and endTime must not exceed 90 days.',
      ),
      v.metadata({ examples: ['2026-08-14T00:00:00Z'] }),
    ),
  ),
  workspaceId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Convenience filter on the workspace the audited action belongs to. Not an authorization boundary.',
      ),
    ),
  ),
  actorId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Case-insensitive substring match over the actor id and the actor email of an entry.',
      ),
    ),
  ),
  operation: v.optional(
    v.pipe(
      v.string(),
      v.description('Case-insensitive substring match over the operation of an entry.'),
    ),
  ),
  success: v.optional(v.boolean()),
  searchText: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Case-insensitive substring match over the operation, actor, and error message of an entry.',
      ),
    ),
  ),
  pageSize: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(200),
    ),
    50,
  ),
  pageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Opaque resume token from a previous response's nextPageToken. Must be combined with otherwise-identical query parameters.",
      ),
    ),
  ),
})

export type AuditLogListRequestBody = v.InferOutput<typeof AuditLogListRequestBodySchema>

export const AuditLogActorSchema = v.object({
  actorId: v.string(),
  email: v.optional(v.string()),
  ipAddress: v.optional(v.string()),
  userAgent: v.optional(v.string()),
})

export type AuditLogActor = v.InferOutput<typeof AuditLogActorSchema>

export const AuditLogDetailsSchema = v.pipe(
  v.object({}),
  v.description(
    "Free-form JSON summary of an audit log entry's request or response, as produced by the audited operation's provider with sensitive fields redacted.",
  ),
)

export type AuditLogDetails = v.InferOutput<typeof AuditLogDetailsSchema>

export const AuditLogReadSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  timestamp: v.pipe(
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
    v.description('Epoch milliseconds at which the audited action occurred.'),
  ),
  actor: v.optional(AuditLogActorSchema),
  operation: v.string(),
  request: v.optional(AuditLogDetailsSchema),
  response: v.optional(AuditLogDetailsSchema),
  success: v.boolean(),
  errorMessage: v.optional(v.string()),
  organizationId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  workspaceId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export type AuditLogRead = v.InferOutput<typeof AuditLogReadSchema>

export const AuditLogReadListSchema = v.object({
  auditLogs: v.array(AuditLogReadSchema),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Present when more entries are available; pass as pageToken in a follow-up request.',
      ),
    ),
  ),
})

export type AuditLogReadList = v.InferOutput<typeof AuditLogReadListSchema>

export const OrganizationIdRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type OrganizationIdRequestBody = v.InferOutput<typeof OrganizationIdRequestBodySchema>

export const OrganizationSemanticSearchEnablementUpdateRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  semanticSearchEnabled: v.boolean(),
})

export type OrganizationSemanticSearchEnablementUpdateRequestBody = v.InferOutput<
  typeof OrganizationSemanticSearchEnablementUpdateRequestBodySchema
>

export const OrganizationSemanticSearchEnablementReadSchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  semanticSearchEnabled: v.boolean(),
})

export type OrganizationSemanticSearchEnablementRead = v.InferOutput<
  typeof OrganizationSemanticSearchEnablementReadSchema
>

export const OrganizationOnboardingStatusSchema = v.pipe(
  v.picklist([
    'survey',
    'choose_method',
    'create_source',
    'create_destination',
    'create_connection',
    'run_first_sync',
    'completed',
    'skipped',
  ]),
  v.description(
    'The step of the Cloud onboarding flow that the organization is on, or how the organization left the flow.',
  ),
)

export type OrganizationOnboardingStatus = v.InferOutput<typeof OrganizationOnboardingStatusSchema>

export const OrganizationOnboardingStatusReadSchema = v.object({
  status: OrganizationOnboardingStatusSchema,
})

export type OrganizationOnboardingStatusRead = v.InferOutput<
  typeof OrganizationOnboardingStatusReadSchema
>

export const OrganizationOnboardingStatusUpdateRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  status: OrganizationOnboardingStatusSchema,
})

export type OrganizationOnboardingStatusUpdateRequestBody = v.InferOutput<
  typeof OrganizationOnboardingStatusUpdateRequestBodySchema
>

export const OrganizationOnboardingMobileHandoffEmailRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workspaceId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The workspace that the email link opens.'),
  ),
})

export type OrganizationOnboardingMobileHandoffEmailRequestBody = v.InferOutput<
  typeof OrganizationOnboardingMobileHandoffEmailRequestBodySchema
>

export const OrganizationUpdateRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  organizationName: v.optional(v.string()),
  email: v.optional(v.string()),
})

export type OrganizationUpdateRequestBody = v.InferOutput<
  typeof OrganizationUpdateRequestBodySchema
>

export const OrganizationAgenticStatusUpdateRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  isAgentic: v.boolean(),
})

export type OrganizationAgenticStatusUpdateRequestBody = v.InferOutput<
  typeof OrganizationAgenticStatusUpdateRequestBodySchema
>

export const OrganizationCreateRequestBodySchema = v.object({
  userId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  organizationName: v.string(),
  email: v.string(),
  isAgentic: v.optional(v.boolean(), false),
})

export type OrganizationCreateRequestBody = v.InferOutput<
  typeof OrganizationCreateRequestBodySchema
>

export const OrganizationLimitsSchema = v.partial(
  v.object({ users: LimitSchema, workspaces: LimitSchema }),
)

export type OrganizationLimits = v.InferOutput<typeof OrganizationLimitsSchema>

export const OrganizationReadSchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  organizationName: v.string(),
  email: v.string(),
  ssoRealm: v.optional(v.string()),
  isAgentic: v.optional(v.boolean()),
  organizationLimits: v.optional(OrganizationLimitsSchema),
})

export type OrganizationRead = v.InferOutput<typeof OrganizationReadSchema>

export const OrganizationInfoReadSchema = v.pipe(
  v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    organizationName: v.string(),
    sso: v.boolean(),
    scim: v.pipe(
      v.boolean(),
      v.description('True when SCIM provisioning is currently enabled for the organization.'),
    ),
    billing: v.optional(
      v.object({
        subscriptionStatus: v.optional(
          v.picklist(['pre_subscription', 'unsubscribed', 'subscribed']),
        ),
        paymentStatus: v.picklist([
          'uninitialized',
          'okay',
          'grace_period',
          'disabled',
          'locked',
          'manual',
        ]),
        accountType: v.optional(v.picklist(['free', 'internal'])),
        gracePeriodEndsAt: v.optional(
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
      }),
    ),
    organizationPlanId: v.optional(v.string()),
    onboardingStatus: v.optional(OrganizationOnboardingStatusSchema),
  }),
  v.description(
    'Limited info about an organization that is safe to expose to organization members. /v1/organizations/get_organization_info sets onboardingStatus, and /v1/workspaces/get_organization_info does not. onboardingStatus is absent when the organization is not enrolled in the onboarding flow.',
  ),
)

export type OrganizationInfoRead = v.InferOutput<typeof OrganizationInfoReadSchema>

export const OrganizationReadListSchema = v.object({
  organizations: v.array(OrganizationReadSchema),
})

export type OrganizationReadList = v.InferOutput<typeof OrganizationReadListSchema>

export const ListOrganizationsByUserRequestBodySchema = v.object({
  userId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  pagination: v.optional(PaginationSchema),
  nameContains: v.optional(v.string()),
})

export type ListOrganizationsByUserRequestBody = v.InferOutput<
  typeof ListOrganizationsByUserRequestBodySchema
>

export const UserIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('Internal Airbyte user ID'),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const PermissionTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Describes what actions/endpoints the permission entitles to'),
)

export type PermissionType = v.InferOutput<typeof PermissionTypeSchema>

export const OrganizationUserReadSchema = v.object({
  name: v.optional(v.pipe(v.string(), v.description('Caption name for the user'))),
  userId: UserIdSchema,
  email: v.pipe(v.string(), v.email()),
  permissionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  permissionType: PermissionTypeSchema,
  organizationId: OrganizationIdSchema,
})

export type OrganizationUserRead = v.InferOutput<typeof OrganizationUserReadSchema>

export const OrganizationUserReadListSchema = v.object({
  users: v.array(OrganizationUserReadSchema),
})

export type OrganizationUserReadList = v.InferOutput<typeof OrganizationUserReadListSchema>

export const OrganizationUsageRequestBodySchema = v.object({
  organizationId: OrganizationIdSchema,
  timeWindow: ConsumptionTimeWindowSchema,
})

export type OrganizationUsageRequestBody = v.InferOutput<typeof OrganizationUsageRequestBodySchema>

export const IndividualWorkspaceUsageReadSchema = v.object({
  workspace: v.object({ id: WorkspaceIdSchema, name: v.string(), tombstoned: v.boolean() }),
  usage: UsageBucketSchema,
})

export type IndividualWorkspaceUsageRead = v.InferOutput<typeof IndividualWorkspaceUsageReadSchema>

export const OrganizationUsageReadSchema = v.object({
  data: v.array(IndividualWorkspaceUsageReadSchema),
})

export type OrganizationUsageRead = v.InferOutput<typeof OrganizationUsageReadSchema>

export const OrganizationDataWorkerUsageRequestBodySchema = v.object({
  organizationId: OrganizationIdSchema,
  startDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  endDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
})

export type OrganizationDataWorkerUsageRequestBody = v.InferOutput<
  typeof OrganizationDataWorkerUsageRequestBodySchema
>

export const DataWorkerUsageSchema = v.object({
  date: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  used: v.number(),
})

export type DataWorkerUsage = v.InferOutput<typeof DataWorkerUsageSchema>

export const WorkspaceDataWorkerUsageSchema = v.object({
  id: WorkspaceIdSchema,
  name: v.string(),
  dataWorkers: v.array(DataWorkerUsageSchema),
})

export type WorkspaceDataWorkerUsage = v.InferOutput<typeof WorkspaceDataWorkerUsageSchema>

export const RegionDataWorkerUsageSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  workspaces: v.array(WorkspaceDataWorkerUsageSchema),
})

export type RegionDataWorkerUsage = v.InferOutput<typeof RegionDataWorkerUsageSchema>

export const OrganizationDataWorkerUsageReadSchema = v.object({
  organizationId: OrganizationIdSchema,
  committedDataWorkers: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'The number of contracted/committed data workers for the organization, summed across regions. Null if not set or unlimited.',
      ),
    ),
  ),
  regions: v.array(RegionDataWorkerUsageSchema),
})

export type OrganizationDataWorkerUsageRead = v.InferOutput<
  typeof OrganizationDataWorkerUsageReadSchema
>

export const ListOrganizationSummariesRequestBodySchema = v.object({
  userId: UserIdSchema,
  nameContains: v.string(),
  pagination: PaginationSchema,
})

export type ListOrganizationSummariesRequestBody = v.InferOutput<
  typeof ListOrganizationSummariesRequestBodySchema
>

export const OrganizationSummarySchema = v.object({
  organization: OrganizationReadSchema,
  workspaces: v.array(WorkspaceReadSchema),
  memberCount: v.pipe(v.number(), v.integer()),
})

export type OrganizationSummary = v.InferOutput<typeof OrganizationSummarySchema>

export const ListOrganizationSummariesResponseSchema = v.partial(
  v.object({ organizationSummaries: v.array(OrganizationSummarySchema) }),
)

export type ListOrganizationSummariesResponse = v.InferOutput<
  typeof ListOrganizationSummariesResponseSchema
>

export const DomainVerificationIdRequestBodySchema = v.object({
  domainVerificationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DomainVerificationIdRequestBody = v.InferOutput<
  typeof DomainVerificationIdRequestBodySchema
>

export const PermissionIdRequestBodySchema = v.object({
  permissionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type PermissionIdRequestBody = v.InferOutput<typeof PermissionIdRequestBodySchema>

export const PermissionCreateSchema = v.object({
  permissionId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'This is a temporary and optional field just for dual write purpose during the data migration.',
      ),
    ),
  ),
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  workspaceId: v.optional(WorkspaceIdSchema),
  organizationId: v.optional(OrganizationIdSchema),
})

export type PermissionCreate = v.InferOutput<typeof PermissionCreateSchema>

export const PermissionDeleteUserFromWorkspaceRequestBodySchema = v.object({
  userId: UserIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type PermissionDeleteUserFromWorkspaceRequestBody = v.InferOutput<
  typeof PermissionDeleteUserFromWorkspaceRequestBodySchema
>

export const PermissionReadSchema = v.object({
  permissionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  permissionType: PermissionTypeSchema,
  userId: v.optional(
    v.pipe(
      UserIdSchema,
      v.description('Absent for permissions that belong to a service account rather than a user.'),
    ),
  ),
  workspaceId: v.optional(WorkspaceIdSchema),
  organizationId: v.optional(OrganizationIdSchema),
  groupId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Set when the permission is inherited through a group membership. Such rows are read-only projections: their permissionId cannot be passed to the get, update or delete user-permission endpoints.',
      ),
    ),
  ),
})

export type PermissionRead = v.InferOutput<typeof PermissionReadSchema>

export const PermissionReadListSchema = v.object({ permissions: v.array(PermissionReadSchema) })

export type PermissionReadList = v.InferOutput<typeof PermissionReadListSchema>

export const PermissionUpdateSchema = v.object({
  permissionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  permissionType: v.optional(PermissionTypeSchema),
})

export type PermissionUpdate = v.InferOutput<typeof PermissionUpdateSchema>

export const SSOConfigDefaultRoleSchema = v.pipe(
  v.picklist(['organization_admin', 'organization_editor', 'organization_member']),
  v.description(
    'Default organization role granted to users provisioned by an SSO configuration. If omitted, defaults to organization_member.',
  ),
)

export type SSOConfigDefaultRole = v.InferOutput<typeof SSOConfigDefaultRoleSchema>

export const PublicPermissionTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Subset of `PermissionType` (removing `instance_admin`), could be used in public-api.',
  ),
)

export type PublicPermissionType = v.InferOutput<typeof PublicPermissionTypeSchema>

export const PermissionCheckRequestSchema = v.object({
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  workspaceId: v.optional(WorkspaceIdSchema),
  organizationId: v.optional(OrganizationIdSchema),
})

export type PermissionCheckRequest = v.InferOutput<typeof PermissionCheckRequestSchema>

export const PermissionsCheckMultipleWorkspacesRequestSchema = v.object({
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  workspaceIds: v.optional(v.array(WorkspaceIdSchema)),
})

export type PermissionsCheckMultipleWorkspacesRequest = v.InferOutput<
  typeof PermissionsCheckMultipleWorkspacesRequestSchema
>

export const PermissionCheckReadSchema = v.object({
  status: v.picklist(['succeeded', 'failed']),
  message: v.optional(v.string()),
})

export type PermissionCheckRead = v.InferOutput<typeof PermissionCheckReadSchema>

export const UserIdRequestBodySchema = v.object({ userId: UserIdSchema })

export type UserIdRequestBody = v.InferOutput<typeof UserIdRequestBodySchema>

export const AuthProviderSchema = v.pipe(
  v.optional(v.picklist(['airbyte', 'google_identity_platform', 'keycloak']), 'airbyte'),
  v.description('Auth Provider'),
)

export type AuthProvider = v.InferOutput<typeof AuthProviderSchema>

export const UserStatusSchema = v.pipe(
  v.picklist(['invited', 'registered', 'disabled']),
  v.description('user status'),
)

export type UserStatus = v.InferOutput<typeof UserStatusSchema>

export const UserReadSchema = v.object({
  name: v.optional(v.pipe(v.string(), v.description('Caption name for the user'))),
  userId: UserIdSchema,
  defaultWorkspaceId: v.optional(WorkspaceIdSchema),
  status: v.optional(UserStatusSchema),
  companyName: v.optional(v.string()),
  email: v.pipe(v.string(), v.email()),
  news: v.optional(v.boolean()),
  metadata: v.pipe(v.object({}), v.description('UI metadata required by frontend')),
  agenticEnabledAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Timestamp when the user was enabled for agentic features. Null if user is data-replication-only.',
      ),
    ),
  ),
})

export type UserRead = v.InferOutput<typeof UserReadSchema>

export const UserUpdateSchema = v.object({
  name: v.optional(v.pipe(v.string(), v.description('Caption name for the user'))),
  userId: UserIdSchema,
  defaultWorkspaceId: v.optional(WorkspaceIdSchema),
  status: v.optional(UserStatusSchema),
  companyName: v.optional(v.string()),
  news: v.optional(v.boolean()),
  metadata: v.optional(v.pipe(v.object({}), v.description('UI metadata used in frontend'))),
})

export type UserUpdate = v.InferOutput<typeof UserUpdateSchema>

export const UserAuthIdRequestBodySchema = v.object({
  authUserId: v.string(),
  isAgenticUser: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether this user should have agentic features enabled.\n\nBehavior:\n- New user + true: User created with agenticEnabledAt timestamp\n- New user + false/omitted: User created as non-agentic (agenticEnabledAt = null)\n- Existing agentic user + any value: Timestamp preserved (immutable, cannot downgrade)\n- Existing non-agentic user + true: User upgraded, agenticEnabledAt set to current time\n- Existing non-agentic user + false/omitted: Remains non-agentic\n\nNote: agenticEnabledAt is one-way - once set, it cannot be unset. Users can be upgraded\nfrom non-agentic to agentic, but not downgraded.\n',
      ),
    ),
  ),
})

export type UserAuthIdRequestBody = v.InferOutput<typeof UserAuthIdRequestBodySchema>

export const UserEmailRequestBodySchema = v.object({ email: v.string() })

export type UserEmailRequestBody = v.InferOutput<typeof UserEmailRequestBodySchema>

export const UserGetOrCreateByAuthIdResponseSchema = v.object({
  userRead: UserReadSchema,
  authUserId: v.pipe(v.string(), v.description('The userId from the Auth provider')),
  authProvider: AuthProviderSchema,
  newUserCreated: v.optional(v.boolean(), false),
})

export type UserGetOrCreateByAuthIdResponse = v.InferOutput<
  typeof UserGetOrCreateByAuthIdResponseSchema
>

export const LogTypeSchema = v.pipe(
  v.picklist(['server', 'scheduler']),
  v.description('type/source of logs produced'),
)

export type LogType = v.InferOutput<typeof LogTypeSchema>

export const LogsRequestBodySchema = v.object({ logType: LogTypeSchema })

export type LogsRequestBody = v.InferOutput<typeof LogsRequestBodySchema>

export const ActorCatalogWithUpdatedAtSchema = v.pipe(
  v.partial(
    v.object({
      updatedAt: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      catalog: v.object({}),
    }),
  ),
  v.description('A source actor catalog with the timestamp it was mostly recently updated'),
)

export type ActorCatalogWithUpdatedAt = v.InferOutput<typeof ActorCatalogWithUpdatedAtSchema>

export const DataTypeSchema = v.picklist(['string', 'number', 'boolean', 'object', 'array'])

export type DataType = v.InferOutput<typeof DataTypeSchema>

export const JobCreateSchema = v.object({
  connectionId: ConnectionIdSchema,
  isScheduled: v.boolean(),
})

export type JobCreate = v.InferOutput<typeof JobCreateSchema>

export const JobListRequestBodySchema = v.object({
  configTypes: v.array(JobConfigTypeSchema),
  configId: v.optional(v.string()),
  includingJobId: v.optional(
    v.pipe(
      JobIdSchema,
      v.description(
        'If the job with this ID exists for the specified connection, returns the number of pages of jobs necessary to include this job. Returns an empty list if this job is specified and cannot be found in this connection.',
      ),
    ),
  ),
  pagination: v.optional(PaginationSchema),
  statuses: v.optional(
    v.pipe(v.array(JobStatusSchema), v.description('The Job statuses you want to filter by')),
  ),
  createdAtStart: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start datetime to filter by'),
    ),
  ),
  createdAtEnd: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The end datetime to filter by'),
    ),
  ),
  updatedAtStart: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start datetime to filter by'),
    ),
  ),
  updatedAtEnd: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The end datetime to filter by'),
    ),
  ),
  orderByField: v.optional(
    v.pipe(v.picklist(['createdAt', 'updatedAt']), v.description('The field to order by')),
  ),
  orderByMethod: v.optional(
    v.pipe(v.picklist(['ASC', 'DESC']), v.description('The order by method')),
  ),
})

export type JobListRequestBody = v.InferOutput<typeof JobListRequestBodySchema>

export const JobListForWorkspacesRequestBodySchema = v.object({
  configTypes: v.array(JobConfigTypeSchema),
  configId: v.optional(v.string()),
  workspaceIds: v.optional(v.array(WorkspaceIdSchema)),
  pagination: v.optional(PaginationSchema),
  statuses: v.optional(
    v.pipe(v.array(JobStatusSchema), v.description('The Job statuses you want to filter by')),
  ),
  createdAtStart: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start datetime to filter by'),
    ),
  ),
  createdAtEnd: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The end datetime to filter by'),
    ),
  ),
  updatedAtStart: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start datetime to filter by'),
    ),
  ),
  updatedAtEnd: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The end datetime to filter by'),
    ),
  ),
  orderByField: v.optional(
    v.pipe(v.picklist(['createdAt', 'updatedAt']), v.description('The field to order by')),
  ),
  orderByMethod: v.optional(
    v.pipe(v.picklist(['ASC', 'DESC']), v.description('The order by method')),
  ),
})

export type JobListForWorkspacesRequestBody = v.InferOutput<
  typeof JobListForWorkspacesRequestBodySchema
>

export const JobIdRequestBodySchema = v.object({ id: JobIdSchema })

export type JobIdRequestBody = v.InferOutput<typeof JobIdRequestBodySchema>

export const JobReadResponseSchema = v.partial(v.object({ job: JobReadSchema }))

export type JobReadResponse = v.InferOutput<typeof JobReadResponseSchema>

export const SyncInputSchema = v.object({ jobId: JobIdSchema, attemptNumber: AttemptNumberSchema })

export type SyncInput = v.InferOutput<typeof SyncInputSchema>

export const SyncJobInputReadSchema = v.pipe(
  v.any(),
  v.description(
    'This return a json blob aimed to be used as a JobInput. It is serialized by the JobInput java class and should be deserialized into it.',
  ),
)

export type SyncJobInputRead = v.InferOutput<typeof SyncJobInputReadSchema>

export const JobDebugReadSchema = v.object({
  id: JobIdSchema,
  configType: JobConfigTypeSchema,
  configId: v.string(),
  status: JobStatusSchema,
  airbyteVersion: v.string(),
  sourceDefinition: SourceDefinitionReadSchema,
  destinationDefinition: DestinationDefinitionReadSchema,
})

export type JobDebugRead = v.InferOutput<typeof JobDebugReadSchema>

export const WorkflowStateReadSchema = v.object({ running: v.boolean() })

export type WorkflowStateRead = v.InferOutput<typeof WorkflowStateReadSchema>

export const AttemptStatusSchema = v.picklist(['running', 'failed', 'succeeded'])

export type AttemptStatus = v.InferOutput<typeof AttemptStatusSchema>

export const AttemptStatsSchema = v.partial(
  v.object({
    recordsEmitted: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    bytesEmitted: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    stateMessagesEmitted: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    bytesCommitted: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    recordsCommitted: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    recordsRejected: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    estimatedRecords: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    estimatedBytes: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    additionalStats: v.record(v.string(), v.number()),
  }),
)

export type AttemptStats = v.InferOutput<typeof AttemptStatsSchema>

export const AttemptStreamStatsSchema = v.object({
  streamName: v.string(),
  streamNamespace: v.optional(v.string()),
  stats: AttemptStatsSchema,
})

export type AttemptStreamStats = v.InferOutput<typeof AttemptStreamStatsSchema>

export const AttemptFailureSummarySchema = v.object({
  failures: v.array(FailureReasonSchema),
  partialSuccess: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True if the number of committed records for this attempt was greater than 0. False if 0 records were committed. If not set, the number of committed records is unknown.',
      ),
    ),
  ),
})

export type AttemptFailureSummary = v.InferOutput<typeof AttemptFailureSummarySchema>

export const AttemptReadSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  status: AttemptStatusSchema,
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  updatedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  endedAt: v.optional(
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
  bytesSynced: v.optional(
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
  recordsSynced: v.optional(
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
  totalStats: v.optional(AttemptStatsSchema),
  streamStats: v.optional(v.array(AttemptStreamStatsSchema)),
  failureSummary: v.optional(AttemptFailureSummarySchema),
})

export type AttemptRead = v.InferOutput<typeof AttemptReadSchema>

export const JobWithAttemptsReadSchema = v.partial(
  v.object({ job: JobReadSchema, attempts: v.array(AttemptReadSchema) }),
)

export type JobWithAttemptsRead = v.InferOutput<typeof JobWithAttemptsReadSchema>

export const JobCreatedAtSchema = v.pipe(
  v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  v.description('epoch time of the latest sync job. null if no sync job has taken place.'),
)

export type JobCreatedAt = v.InferOutput<typeof JobCreatedAtSchema>

export const JobReadListSchema = v.object({
  jobs: v.array(JobWithAttemptsReadSchema),
  totalJobCount: v.pipe(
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
    v.description('the total count of jobs for the specified connection'),
  ),
})

export type JobReadList = v.InferOutput<typeof JobReadListSchema>

export const AttemptInfoReadSchema = v.object({
  attempt: AttemptReadSchema,
  logType: v.optional(LogFormatTypeSchema),
  logs: v.optional(v.union([LogEventsSchema, LogReadSchema])),
})

export type AttemptInfoRead = v.InferOutput<typeof AttemptInfoReadSchema>

export const JobInfoReadSchema = v.object({
  job: JobReadSchema,
  attempts: v.array(AttemptInfoReadSchema),
})

export type JobInfoRead = v.InferOutput<typeof JobInfoReadSchema>

export const JobInfoLightReadSchema = v.object({ job: JobReadSchema })

export type JobInfoLightRead = v.InferOutput<typeof JobInfoLightReadSchema>

export const CheckDataWorkerCapacityReadSchema = v.object({
  capacityAvailable: v.boolean(),
  useOnDemandCapacity: v.boolean(),
})

export type CheckDataWorkerCapacityRead = v.InferOutput<typeof CheckDataWorkerCapacityReadSchema>

export const JobOptionalReadSchema = v.partial(v.object({ job: JobReadSchema }))

export type JobOptionalRead = v.InferOutput<typeof JobOptionalReadSchema>

export const JobDebugInfoReadSchema = v.object({
  job: JobDebugReadSchema,
  attempts: v.array(AttemptInfoReadSchema),
  workflowState: v.optional(WorkflowStateReadSchema),
})

export type JobDebugInfoRead = v.InferOutput<typeof JobDebugInfoReadSchema>

export const JobExplainReadSchema = v.object({ jobId: JobIdSchema, explanation: v.string() })

export type JobExplainRead = v.InferOutput<typeof JobExplainReadSchema>

export const JobLogsSchema = v.object({
  logType: LogFormatTypeSchema,
  logEvents: v.optional(LogEventsSchema),
  logLines: v.optional(v.array(v.string())),
})

export type JobLogs = v.InferOutput<typeof JobLogsSchema>

export const HealthCheckReadSchema = v.object({ available: v.boolean() })

export type HealthCheckRead = v.InferOutput<typeof HealthCheckReadSchema>

export const CheckConnectionReadSchema = v.object({
  status: v.optional(v.picklist(['succeeded', 'failed'])),
  message: v.optional(v.string()),
  jobInfo: SynchronousJobReadSchema,
})

export type CheckConnectionRead = v.InferOutput<typeof CheckConnectionReadSchema>

export const StreamFieldStatusChangedSchema = v.pipe(
  v.partial(
    v.object({
      streamName: v.string(),
      streamNamespace: v.string(),
      status: v.picklist(['enabled', 'disabled']),
      fields: v.array(v.string()),
    }),
  ),
  v.description('Describes the fields newly enabled or disabled in a stream.'),
)

export type StreamFieldStatusChanged = v.InferOutput<typeof StreamFieldStatusChangedSchema>

export const StreamPrimaryKeyDiffSchema = v.pipe(
  v.partial(
    v.object({
      streamName: v.string(),
      streamNamespace: v.string(),
      prev: v.array(FieldNameSchema),
      current: v.array(FieldNameSchema),
    }),
  ),
  v.description('Primary key changed'),
)

export type StreamPrimaryKeyDiff = v.InferOutput<typeof StreamPrimaryKeyDiffSchema>

export const StreamCursorFieldDiffSchema = v.pipe(
  v.partial(
    v.object({
      streamName: v.string(),
      streamNamespace: v.string(),
      prev: v.array(v.string()),
      current: v.array(v.string()),
    }),
  ),
  v.description('Cursor field changed'),
)

export type StreamCursorFieldDiff = v.InferOutput<typeof StreamCursorFieldDiffSchema>

export const StreamSyncModeDiffSchema = v.pipe(
  v.partial(
    v.object({
      streamName: v.string(),
      streamNamespace: v.string(),
      prevSourceSyncMode: SyncModeSchema,
      prevDestinationSyncMode: DestinationSyncModeSchema,
      currentSourceSyncMode: SyncModeSchema,
      currentDestinationSyncMode: DestinationSyncModeSchema,
    }),
  ),
  v.description('Sync mode changed'),
)

export type StreamSyncModeDiff = v.InferOutput<typeof StreamSyncModeDiffSchema>

export const CatalogConfigDiffSchema = v.pipe(
  v.partial(
    v.object({
      streamsEnabled: v.pipe(
        v.array(StreamFieldStatusChangedSchema),
        v.description('list of new streams enabled. Order does not matter.'),
      ),
      streamsDisabled: v.pipe(
        v.array(StreamFieldStatusChangedSchema),
        v.description('list of streams disabled. Order does not matter.'),
      ),
      fieldsEnabled: v.pipe(
        v.array(StreamFieldStatusChangedSchema),
        v.description('list of new fields enabled. Order does not matter.'),
      ),
      fieldsDisabled: v.pipe(
        v.array(StreamFieldStatusChangedSchema),
        v.description('list of fields disabled. Order does not matter.'),
      ),
      primaryKeysChanged: v.pipe(
        v.array(StreamPrimaryKeyDiffSchema),
        v.description('list of changes for primary keys. Order does not matter.'),
      ),
      cursorFieldsChanged: v.pipe(
        v.array(StreamCursorFieldDiffSchema),
        v.description('list of changes for cursor fields. Order does not matter.'),
      ),
      syncModesChanged: v.pipe(
        v.array(StreamSyncModeDiffSchema),
        v.description('list of changes for sync mode. Order does not matter.'),
      ),
    }),
  ),
  v.description('Describes the difference between two configured catalogs.'),
)

export type CatalogConfigDiff = v.InferOutput<typeof CatalogConfigDiffSchema>

export const AirbyteCatalogDiffSchema = v.pipe(
  v.partial(
    v.object({ catalogDiff: CatalogDiffSchema, catalogConfigDiff: CatalogConfigDiffSchema }),
  ),
  v.description(
    'Describes the difference between two Airbyte catalogs. Include both source schema diff and schema config diff.',
  ),
)

export type AirbyteCatalogDiff = v.InferOutput<typeof AirbyteCatalogDiffSchema>

export const FieldDataTypeDiffSchema = v.pipe(
  v.partial(
    v.object({
      streamName: v.string(),
      streamNamespace: v.string(),
      fieldName: v.string(),
      prev: v.string(),
      current: v.string(),
    }),
  ),
  v.description('Field data type changed'),
)

export type FieldDataTypeDiff = v.InferOutput<typeof FieldDataTypeDiffSchema>

export const ActorDefinitionRequestBodySchema = v.strictObject({
  actorDefinitionId: ActorDefinitionIdSchema,
  actorType: ActorTypeSchema,
})

export type ActorDefinitionRequestBody = v.InferOutput<typeof ActorDefinitionRequestBodySchema>

export const DbMigrationStateSchema = v.picklist([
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
])

export type DbMigrationState = v.InferOutput<typeof DbMigrationStateSchema>

export const DbMigrationReadSchema = v.object({
  migrationType: v.string(),
  migrationVersion: v.string(),
  migrationDescription: v.string(),
  migrationState: v.optional(DbMigrationStateSchema),
  migratedBy: v.optional(v.string()),
  migratedAt: v.optional(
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
  migrationScript: v.optional(v.string()),
})

export type DbMigrationRead = v.InferOutput<typeof DbMigrationReadSchema>

export const DbMigrationReadListSchema = v.partial(
  v.object({ migrations: v.array(DbMigrationReadSchema) }),
)

export type DbMigrationReadList = v.InferOutput<typeof DbMigrationReadListSchema>

export const DbMigrationExecutionReadSchema = v.partial(
  v.object({
    initialVersion: v.string(),
    targetVersion: v.string(),
    executedMigrations: v.array(DbMigrationReadSchema),
  }),
)

export type DbMigrationExecutionRead = v.InferOutput<typeof DbMigrationExecutionReadSchema>

export const OAuthInputConfigurationSchema = OAuthConfigurationSchema

export type OAuthInputConfiguration = v.InferOutput<typeof OAuthInputConfigurationSchema>

export const EmbeddedSourceOauthConsentRequestSchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: v.pipe(
    v.string(),
    v.description('The url to redirect to after getting the user consent'),
  ),
  sourceId: v.optional(SourceIdSchema),
})

export type EmbeddedSourceOauthConsentRequest = v.InferOutput<
  typeof EmbeddedSourceOauthConsentRequestSchema
>

export const SourceOauthConsentRequestSchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: v.pipe(
    v.string(),
    v.description('The url to redirect to after getting the user consent'),
  ),
  oAuthInputConfiguration: v.optional(OAuthInputConfigurationSchema),
  sourceId: v.optional(SourceIdSchema),
  requestedScopes: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
      ),
    ),
  ),
  requestedOptionalScopes: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
      ),
    ),
  ),
})

export type SourceOauthConsentRequest = v.InferOutput<typeof SourceOauthConsentRequestSchema>

export const BuilderProjectOauthConsentRequestSchema = v.object({
  builderProjectId: ConnectorBuilderProjectIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: v.pipe(
    v.string(),
    v.description('The url to redirect to after getting the user consent'),
  ),
  oAuthInputConfiguration: v.optional(OAuthInputConfigurationSchema),
})

export type BuilderProjectOauthConsentRequest = v.InferOutput<
  typeof BuilderProjectOauthConsentRequestSchema
>

export const DestinationOauthConsentRequestSchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: v.pipe(
    v.string(),
    v.description('The url to redirect to after getting the user consent'),
  ),
  oAuthInputConfiguration: v.optional(OAuthInputConfigurationSchema),
  destinationId: v.optional(DestinationIdSchema),
})

export type DestinationOauthConsentRequest = v.InferOutput<
  typeof DestinationOauthConsentRequestSchema
>

export const OAuthConsentReadSchema = v.object({ consentUrl: v.string() })

export type OAuthConsentRead = v.InferOutput<typeof OAuthConsentReadSchema>

export const CompleteConnectorBuilderProjectOauthRequestSchema = v.object({
  builderProjectId: ConnectorBuilderProjectIdSchema,
  workspaceId: WorkspaceIdSchema,
  queryParams: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'The query parameters present in the redirect URL after a user granted consent e.g auth code',
      ),
    ),
  ),
  redirectUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
      ),
    ),
  ),
})

export type CompleteConnectorBuilderProjectOauthRequest = v.InferOutput<
  typeof CompleteConnectorBuilderProjectOauthRequestSchema
>

export const CompleteSourceOauthRequestSchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
      ),
    ),
  ),
  queryParams: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'The query parameters present in the redirect URL after a user granted consent e.g auth code',
      ),
    ),
  ),
  oAuthInputConfiguration: v.optional(OAuthInputConfigurationSchema),
  returnSecretCoordinate: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'If set to true, returns a secret coordinate which references the stored tokens. By default, returns raw tokens.',
    ),
  ),
  sourceId: v.optional(SourceIdSchema),
  requestedScopes: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
      ),
    ),
  ),
  requestedOptionalScopes: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
      ),
    ),
  ),
})

export type CompleteSourceOauthRequest = v.InferOutput<typeof CompleteSourceOauthRequestSchema>

export const RevokeSourceOauthTokensRequestSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  sourceId: SourceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type RevokeSourceOauthTokensRequest = v.InferOutput<
  typeof RevokeSourceOauthTokensRequestSchema
>

export const SourceOAuthScopesRequestSchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceOAuthScopesRequest = v.InferOutput<typeof SourceOAuthScopesRequestSchema>

export const OAuthScopeItemSchema = v.object({ scope: v.string() })

export type OAuthScopeItem = v.InferOutput<typeof OAuthScopeItemSchema>

export const SourceOAuthScopesReadSchema = v.object({
  scopes: v.array(OAuthScopeItemSchema),
  optionalScopes: v.array(OAuthScopeItemSchema),
  scopeJoinStrategy: v.optional(v.picklist(['space', 'comma', 'plus']), 'space'),
})

export type SourceOAuthScopesRead = v.InferOutput<typeof SourceOAuthScopesReadSchema>

export const CompleteDestinationOAuthRequestSchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
      ),
    ),
  ),
  queryParams: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'The query parameters present in the redirect URL after a user granted consent e.g auth code',
      ),
    ),
  ),
  oAuthInputConfiguration: v.optional(OAuthInputConfigurationSchema),
  destinationId: v.optional(DestinationIdSchema),
})

export type CompleteDestinationOAuthRequest = v.InferOutput<
  typeof CompleteDestinationOAuthRequestSchema
>

export const CompleteOAuthResponseSchema = v.object({
  request_succeeded: v.boolean(),
  request_error: v.optional(v.string()),
  auth_payload: v.any(),
})

export type CompleteOAuthResponse = v.InferOutput<typeof CompleteOAuthResponseSchema>

export const SetInstancewideSourceOauthParamsRequestBodySchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  params: v.any(),
})

export type SetInstancewideSourceOauthParamsRequestBody = v.InferOutput<
  typeof SetInstancewideSourceOauthParamsRequestBodySchema
>

export const SetInstancewideDestinationOauthParamsRequestBodySchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  params: v.any(),
})

export type SetInstancewideDestinationOauthParamsRequestBody = v.InferOutput<
  typeof SetInstancewideDestinationOauthParamsRequestBodySchema
>

export const WorkspaceOverrideOauthParamsRequestBodySchema = v.object({
  definitionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  params: v.any(),
  workspaceId: WorkspaceIdSchema,
  actorType: ActorTypeSchema,
})

export type WorkspaceOverrideOauthParamsRequestBody = v.InferOutput<
  typeof WorkspaceOverrideOauthParamsRequestBodySchema
>

export const WebBackendCheckUpdatesReadSchema = v.pipe(
  v.object({
    destinationDefinitions: v.pipe(v.number(), v.integer()),
    sourceDefinitions: v.pipe(v.number(), v.integer()),
  }),
  v.description('Summary of source and destination definitions that could be updated'),
)

export type WebBackendCheckUpdatesRead = v.InferOutput<typeof WebBackendCheckUpdatesReadSchema>

export const WebBackendValidateMappersRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
  streamDescriptor: StreamDescriptorSchema,
  mappers: v.pipe(
    v.array(ConfiguredStreamMapperSchema),
    v.description(
      'Mappers that should be applied to the stream before writing to the destination.',
    ),
  ),
})

export type WebBackendValidateMappersRequestBody = v.InferOutput<
  typeof WebBackendValidateMappersRequestBodySchema
>

export const FieldSpecSchema = v.object({
  name: v.string(),
  isSelectedPrimaryKey: v.boolean(),
  isSelectedCursor: v.boolean(),
  type: v.picklist([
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
})

export type FieldSpec = v.InferOutput<typeof FieldSpecSchema>

export const MapperValidationErrorTypeSchema = v.picklist([
  'MISSING_MAPPER',
  'INVALID_MAPPER_CONFIG',
  'FIELD_NOT_FOUND',
  'FIELD_ALREADY_EXISTS',
])

export type MapperValidationErrorType = v.InferOutput<typeof MapperValidationErrorTypeSchema>

export const MapperValidationErrorSchema = v.object({
  type: MapperValidationErrorTypeSchema,
  message: v.string(),
})

export type MapperValidationError = v.InferOutput<typeof MapperValidationErrorSchema>

export const MapperValidationResultSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  outputFields: v.array(FieldSpecSchema),
  inputFields: v.array(FieldSpecSchema),
  validationError: v.optional(MapperValidationErrorSchema),
})

export type MapperValidationResult = v.InferOutput<typeof MapperValidationResultSchema>

export const WebBackendValidateMappersResponseSchema = v.object({
  initialFields: v.array(FieldSpecSchema),
  outputFields: v.array(FieldSpecSchema),
  mappers: v.array(MapperValidationResultSchema),
})

export type WebBackendValidateMappersResponse = v.InferOutput<
  typeof WebBackendValidateMappersResponseSchema
>

export const WebBackendConnectionListSortKeySchema = v.pipe(
  v.picklist([
    'connectionName_asc',
    'connectionName_desc',
    'sourceName_asc',
    'sourceName_desc',
    'destinationName_asc',
    'destinationName_desc',
    'lastSync_asc',
    'lastSync_desc',
  ]),
  v.description('Available sort keys for connection list pagination'),
)

export type WebBackendConnectionListSortKey = v.InferOutput<
  typeof WebBackendConnectionListSortKeySchema
>

export const WebBackendConnectionListFiltersSchema = v.partial(
  v.object({
    sourceDefinitionIds: v.pipe(
      v.array(SourceDefinitionIdSchema),
      v.description('Filter connections by source connector definition types'),
    ),
    destinationDefinitionIds: v.pipe(
      v.array(DestinationDefinitionIdSchema),
      v.description('Filter connections by destination connector definition types'),
    ),
    statuses: v.pipe(
      v.array(v.picklist(['healthy', 'failed', 'running', 'paused'])),
      v.description('Filter connections by their current sync status'),
    ),
    states: v.pipe(
      v.array(ActorStatusSchema),
      v.description('Filter connections by their active/inactive state'),
    ),
    tagIds: v.pipe(v.array(TagIdSchema), v.description('Filter connections by tags')),
    searchTerm: v.pipe(
      v.string(),
      v.description(
        'Search term to filter connections by name, source name, destination name, etc.',
      ),
    ),
    onDemandEnabled: v.pipe(
      v.boolean(),
      v.description('Filter connections by whether on-demand capacity fallback is enabled'),
    ),
  }),
)

export type WebBackendConnectionListFilters = v.InferOutput<
  typeof WebBackendConnectionListFiltersSchema
>

export const WebBackendConnectionListRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  sourceId: v.optional(v.array(SourceIdSchema)),
  destinationId: v.optional(v.array(DestinationIdSchema)),
  cursor: v.optional(ConnectionIdSchema),
  sortKey: v.optional(
    v.pipe(
      WebBackendConnectionListSortKeySchema,
      v.description('Sort key that determines the order of results'),
    ),
  ),
  filters: v.optional(
    v.pipe(WebBackendConnectionListFiltersSchema, v.description('Filters for list of of results')),
  ),
  pageSize: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of connections to return in the list'),
    ),
  ),
})

export type WebBackendConnectionListRequestBody = v.InferOutput<
  typeof WebBackendConnectionListRequestBodySchema
>

export const WebBackendConnectionListItemSchema = v.pipe(
  v.object({
    connectionId: ConnectionIdSchema,
    name: v.string(),
    scheduleType: v.optional(ConnectionScheduleTypeSchema),
    scheduleData: v.optional(ConnectionScheduleDataSchema),
    status: ConnectionStatusSchema,
    source: SourceSnippetReadSchema,
    destination: DestinationSnippetReadSchema,
    latestSyncJobCreatedAt: v.optional(JobCreatedAtSchema),
    latestSyncJobStatus: v.optional(JobStatusSchema),
    isSyncing: v.boolean(),
    schemaChange: SchemaChangeSchema,
    sourceActorDefinitionVersion: ActorDefinitionVersionReadSchema,
    destinationActorDefinitionVersion: ActorDefinitionVersionReadSchema,
    tags: v.array(TagSchema),
    onDemandEnabled: v.pipe(
      v.boolean(),
      v.description(
        'Whether this connection will use on-demand capacity if committed capacity is exhausted',
      ),
    ),
  }),
  v.description('Information about a connection that shows up in the connection list view.'),
)

export type WebBackendConnectionListItem = v.InferOutput<typeof WebBackendConnectionListItemSchema>

export const WebBackendConnectionReadSchema = v.object({
  connectionId: ConnectionIdSchema,
  name: v.string(),
  namespaceDefinition: v.optional(NamespaceDefinitionTypeSchema),
  namespaceFormat: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      ),
      v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
    ),
  ),
  prefix: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      ),
    ),
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  syncCatalog: AirbyteCatalogSchema,
  schedule: v.optional(ConnectionScheduleSchema),
  scheduleType: v.optional(ConnectionScheduleTypeSchema),
  scheduleData: v.optional(ConnectionScheduleDataSchema),
  status: ConnectionStatusSchema,
  statusReason: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Optional reason explaining the current state of the connection'),
    ),
  ),
  operationIds: v.optional(v.array(OperationIdSchema)),
  source: SourceReadSchema,
  destination: DestinationReadSchema,
  operations: v.optional(v.array(OperationReadSchema)),
  latestSyncJobCreatedAt: v.optional(JobCreatedAtSchema),
  latestSyncJobStatus: v.optional(JobStatusSchema),
  isSyncing: v.boolean(),
  resourceRequirements: v.optional(ResourceRequirementsSchema),
  catalogId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  destinationCatalogId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  catalogDiff: v.optional(CatalogDiffSchema),
  dataplaneGroupId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  schemaChange: SchemaChangeSchema,
  notifySchemaChanges: v.boolean(),
  notifySchemaChangesByEmail: v.boolean(),
  nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema,
  createdAt: v.optional(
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
  backfillPreference: v.optional(SchemaChangeBackfillPreferenceSchema),
  sourceActorDefinitionVersion: ActorDefinitionVersionReadSchema,
  destinationActorDefinitionVersion: ActorDefinitionVersionReadSchema,
  tags: v.array(TagSchema),
  onDemandEnabled: v.pipe(
    v.boolean(),
    v.description(
      'Whether this connection will use on-demand capacity if committed capacity is exhausted',
    ),
  ),
})

export type WebBackendConnectionRead = v.InferOutput<typeof WebBackendConnectionReadSchema>

export const WebBackendDescribeCronExpressionRequestBodySchema = v.object({
  cronExpression: v.string(),
})

export type WebBackendDescribeCronExpressionRequestBody = v.InferOutput<
  typeof WebBackendDescribeCronExpressionRequestBodySchema
>

export const WebBackendCronExpressionDescriptionSchema = v.object({
  cronExpression: v.string(),
  description: v.string(),
  nextExecutions: v.pipe(
    v.array(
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
        v.description('Unix timestamp of a scheduled execution'),
      ),
    ),
    v.description('Array of Unix timestamps for the next execution times'),
  ),
})

export type WebBackendCronExpressionDescription = v.InferOutput<
  typeof WebBackendCronExpressionDescriptionSchema
>

export const WebBackendConnectionReadListSchema = v.object({
  connections: v.array(WebBackendConnectionListItemSchema),
  page_size: v.optional(v.pipe(v.number(), v.integer())),
  num_connections: v.optional(v.pipe(v.number(), v.integer())),
})

export type WebBackendConnectionReadList = v.InferOutput<typeof WebBackendConnectionReadListSchema>

export const AirbyteArchiveSchema = v.pipe(
  v.file(),
  v.description('Tarball Archive (.tar.gz) of Airbyte Configuration and Database'),
)

export type AirbyteArchive = v.InferOutput<typeof AirbyteArchiveSchema>

export const ImportReadSchema = v.object({
  status: v.picklist(['succeeded', 'failed']),
  reason: v.optional(v.string()),
})

export type ImportRead = v.InferOutput<typeof ImportReadSchema>

export const ResourceIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const UploadReadSchema = v.object({
  status: v.picklist(['succeeded', 'failed']),
  resourceId: v.optional(ResourceIdSchema),
})

export type UploadRead = v.InferOutput<typeof UploadReadSchema>

export const ImportRequestBodySchema = v.object({
  resourceId: ResourceIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type ImportRequestBody = v.InferOutput<typeof ImportRequestBodySchema>

export const WorkflowIdSchema = v.string()

export type WorkflowId = v.InferOutput<typeof WorkflowIdSchema>

export const SaveStatsRequestBodySchema = v.object({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
  stats: AttemptStatsSchema,
  streamStats: v.optional(v.array(AttemptStreamStatsSchema)),
  connectionId: v.optional(ConnectionIdSchema),
})

export type SaveStatsRequestBody = v.InferOutput<typeof SaveStatsRequestBodySchema>

export const StreamAttemptMetadataSchema = v.object({
  streamName: v.string(),
  streamNamespace: v.optional(v.string()),
  wasBackfilled: v.boolean(),
  wasResumed: v.boolean(),
})

export type StreamAttemptMetadata = v.InferOutput<typeof StreamAttemptMetadataSchema>

export const SaveStreamAttemptMetadataRequestBodySchema = v.pipe(
  v.looseObject({
    jobId: JobIdSchema,
    attemptNumber: AttemptNumberSchema,
    streamMetadata: v.optional(v.array(StreamAttemptMetadataSchema)),
  }),
  v.check((input) => ['stats'].every((key) => key in input)),
)

export type SaveStreamAttemptMetadataRequestBody = v.InferOutput<
  typeof SaveStreamAttemptMetadataRequestBodySchema
>

export const AttemptSyncConfigSchema = v.object({
  sourceConfiguration: SourceConfigurationSchema,
  destinationConfiguration: DestinationConfigurationSchema,
  state: v.optional(ConnectionStateSchema),
})

export type AttemptSyncConfig = v.InferOutput<typeof AttemptSyncConfigSchema>

export const SaveAttemptSyncConfigRequestBodySchema = v.object({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
  syncConfig: AttemptSyncConfigSchema,
})

export type SaveAttemptSyncConfigRequestBody = v.InferOutput<
  typeof SaveAttemptSyncConfigRequestBodySchema
>

export const GetAttemptStatsRequestBodySchema = v.object({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
})

export type GetAttemptStatsRequestBody = v.InferOutput<typeof GetAttemptStatsRequestBodySchema>

export const InternalOperationResultSchema = v.object({ succeeded: v.boolean() })

export type InternalOperationResult = v.InferOutput<typeof InternalOperationResultSchema>

export const DiscoverCatalogResultSchema = v.object({
  catalogId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DiscoverCatalogResult = v.InferOutput<typeof DiscoverCatalogResultSchema>

export const StreamStatusIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type StreamStatusId = v.InferOutput<typeof StreamStatusIdSchema>

export const StreamStatusRunStateSchema = v.pipe(
  v.picklist(['PENDING', 'RUNNING', 'COMPLETE', 'INCOMPLETE', 'RATE_LIMITED']),
  v.description(
    'Values:\n  * `PENDING` - The stream operation has been selected to run\n  * `RUNNING` - The stream operation is running\n  * `COMPLETE` - The stream operation ran successfully to completion\n  * `INCOMPLETE` - The stream operation has terminated in an incomplete state.\n  See StreamStatusIncompleteRunCause for more details.\n  * `RATE_LIMITED` - The stream is rate limited because the source has run out of API quota.\n',
  ),
)

export type StreamStatusRunState = v.InferOutput<typeof StreamStatusRunStateSchema>

export const StreamStatusIncompleteRunCauseSchema = v.pipe(
  v.picklist(['FAILED', 'CANCELED']),
  v.description(
    'Values:\n  * `FAILED` - A failure has occurred\n  * `CANCELED` - The run has been canceled\n',
  ),
)

export type StreamStatusIncompleteRunCause = v.InferOutput<
  typeof StreamStatusIncompleteRunCauseSchema
>

export const StreamStatusJobTypeSchema = v.picklist(['SYNC', 'RESET'])

export type StreamStatusJobType = v.InferOutput<typeof StreamStatusJobTypeSchema>

export const StreamStatusRateLimitedMetadataSchema = v.partial(
  v.object({
    quotaReset: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type StreamStatusRateLimitedMetadata = v.InferOutput<
  typeof StreamStatusRateLimitedMetadataSchema
>

export const StreamStatusListRequestBodySchema = v.object({
  attemptNumber: v.optional(AttemptNumberSchema),
  connectionId: v.optional(ConnectionIdSchema),
  jobId: v.optional(JobIdSchema),
  jobType: v.optional(StreamStatusJobTypeSchema),
  pagination: PaginationSchema,
  streamName: v.optional(v.string()),
  streamNamespace: v.optional(v.string()),
  workspaceId: WorkspaceIdSchema,
})

export type StreamStatusListRequestBody = v.InferOutput<typeof StreamStatusListRequestBodySchema>

export const StreamStatusCreateRequestBodySchema = v.object({
  attemptNumber: AttemptNumberSchema,
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
  incompleteRunCause: v.optional(StreamStatusIncompleteRunCauseSchema),
  jobType: StreamStatusJobTypeSchema,
  runState: StreamStatusRunStateSchema,
  streamName: v.string(),
  streamNamespace: v.optional(v.string()),
  transitionedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  workspaceId: WorkspaceIdSchema,
  metadata: v.optional(StreamStatusRateLimitedMetadataSchema),
})

export type StreamStatusCreateRequestBody = v.InferOutput<
  typeof StreamStatusCreateRequestBodySchema
>

export const StreamStatusUpdateRequestBodySchema = v.intersect([
  StreamStatusCreateRequestBodySchema,
  v.object({ id: StreamStatusIdSchema }),
])

export type StreamStatusUpdateRequestBody = v.InferOutput<
  typeof StreamStatusUpdateRequestBodySchema
>

export const AuthConfigurationSchema = v.object({
  mode: v.picklist(['none', 'simple', 'oidc']),
  clientId: v.optional(v.string(), 'airbyte-webapp'),
  defaultRealm: v.optional(v.string(), 'airbyte'),
  authorizationServerUrl: v.optional(v.string()),
  audience: v.optional(v.string()),
  extraScopes: v.optional(v.string()),
})

export type AuthConfiguration = v.InferOutput<typeof AuthConfigurationSchema>

export const InstanceConfigurationResponseSchema = v.object({
  edition: v.picklist(['community', 'pro', 'trial']),
  version: v.pipe(v.string(), v.description('release version for the corresponding edition')),
  auth: AuthConfigurationSchema,
  airbyteUrl: v.string(),
  initialSetupComplete: v.boolean(),
  defaultUserId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  defaultOrganizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  defaultOrganizationEmail: v.pipe(v.string(), v.email()),
  defaultWorkspaceId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  trackingStrategy: v.picklist(['logging', 'segment']),
})

export type InstanceConfigurationResponse = v.InferOutput<
  typeof InstanceConfigurationResponseSchema
>

export const InstanceConfigurationSetupRequestBodySchema = v.object({
  email: v.string(),
  anonymousDataCollection: v.boolean(),
  initialSetupComplete: v.boolean(),
  displaySetupWizard: v.boolean(),
  userName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Optional name of the user to create. Defaults to 'Default User' if not specified.",
      ),
    ),
  ),
  organizationName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Optional name of the organization to create. Defaults to 'Default Organization' if not specified.",
      ),
    ),
  ),
})

export type InstanceConfigurationSetupRequestBody = v.InferOutput<
  typeof InstanceConfigurationSetupRequestBodySchema
>

export const StreamStatusReadSchema = v.object({
  attemptNumber: AttemptNumberSchema,
  connectionId: ConnectionIdSchema,
  id: StreamStatusIdSchema,
  jobId: JobIdSchema,
  incompleteRunCause: v.optional(StreamStatusIncompleteRunCauseSchema),
  jobType: StreamStatusJobTypeSchema,
  runState: StreamStatusRunStateSchema,
  streamName: v.string(),
  streamNamespace: v.optional(v.string()),
  transitionedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  workspaceId: WorkspaceIdSchema,
  metadata: v.optional(StreamStatusRateLimitedMetadataSchema),
})

export type StreamStatusRead = v.InferOutput<typeof StreamStatusReadSchema>

export const WebappConfigResponseSchema = v.object({
  version: v.string(),
  edition: v.string(),
  datadogApplicationId: v.optional(v.string()),
  datadogClientToken: v.optional(v.string()),
  datadogSite: v.optional(v.string()),
  datadogService: v.optional(v.string()),
  datadogEnv: v.optional(v.string()),
  hockeystackApiKey: v.optional(v.string()),
  keycloakBaseUrl: v.optional(v.string()),
  launchdarklyKey: v.optional(v.string()),
  osanoKey: v.optional(v.string()),
  segmentToken: v.optional(v.string()),
  sonarApiUrl: v.optional(v.string()),
  coralAgentsApiUrl: v.optional(v.string()),
  zendeskKey: v.optional(v.string()),
  fullstoryGuidesOrgId: v.optional(v.string()),
})

export type WebappConfigResponse = v.InferOutput<typeof WebappConfigResponseSchema>

export const StreamStatusReadListSchema = v.partial(
  v.object({ streamStatuses: v.array(StreamStatusReadSchema) }),
)

export type StreamStatusReadList = v.InferOutput<typeof StreamStatusReadListSchema>

export const NotificationWebhookConfigValidationRequestBodySchema = v.pipe(
  v.looseObject({
    slackConfiguration: SlackNotificationConfigurationSchema,
    notificationTrigger: v.optional(NotificationTriggerSchema),
  }),
  v.check((input) => ['NotificationTrigger'].every((key) => key in input)),
)

export type NotificationWebhookConfigValidationRequestBody = v.InferOutput<
  typeof NotificationWebhookConfigValidationRequestBodySchema
>

export const RetryStateReadSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
  successiveCompleteFailures: v.pipe(v.number(), v.integer()),
  totalCompleteFailures: v.pipe(v.number(), v.integer()),
  successivePartialFailures: v.pipe(v.number(), v.integer()),
  totalPartialFailures: v.pipe(v.number(), v.integer()),
})

export type RetryStateRead = v.InferOutput<typeof RetryStateReadSchema>

export const JobRetryStateRequestBodySchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
  successiveCompleteFailures: v.pipe(v.number(), v.integer()),
  totalCompleteFailures: v.pipe(v.number(), v.integer()),
  successivePartialFailures: v.pipe(v.number(), v.integer()),
  totalPartialFailures: v.pipe(v.number(), v.integer()),
})

export type JobRetryStateRequestBody = v.InferOutput<typeof JobRetryStateRequestBodySchema>

export const ListWorkspacesInOrganizationRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  pagination: v.optional(PaginationSchema),
  nameContains: v.optional(v.string()),
})

export type ListWorkspacesInOrganizationRequestBody = v.InferOutput<
  typeof ListWorkspacesInOrganizationRequestBodySchema
>

export const ListWorkspacesByUserRequestBodySchema = v.object({
  userId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  pagination: v.optional(PaginationSchema),
  nameContains: v.optional(v.string()),
})

export type ListWorkspacesByUserRequestBody = v.InferOutput<
  typeof ListWorkspacesByUserRequestBodySchema
>

export const WorkspaceUserReadSchema = v.object({
  name: v.optional(v.pipe(v.string(), v.description('Caption name for the user'))),
  userId: UserIdSchema,
  isDefaultWorkspace: v.optional(v.boolean()),
  email: v.pipe(v.string(), v.email()),
  permissionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  permissionType: PermissionTypeSchema,
  workspaceId: WorkspaceIdSchema,
})

export type WorkspaceUserRead = v.InferOutput<typeof WorkspaceUserReadSchema>

export const WorkspaceUserReadListSchema = v.object({ users: v.array(WorkspaceUserReadSchema) })

export type WorkspaceUserReadList = v.InferOutput<typeof WorkspaceUserReadListSchema>

export const UserWithPermissionInfoReadSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('Caption name for the user')),
    userId: UserIdSchema,
    email: v.pipe(v.string(), v.email()),
    permissionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type UserWithPermissionInfoRead = v.InferOutput<typeof UserWithPermissionInfoReadSchema>

export const UserWithPermissionInfoReadListSchema = v.object({
  users: v.array(UserWithPermissionInfoReadSchema),
})

export type UserWithPermissionInfoReadList = v.InferOutput<
  typeof UserWithPermissionInfoReadListSchema
>

export const WorkspaceUserAccessInfoReadSchema = v.pipe(
  v.object({
    userId: UserIdSchema,
    userEmail: v.pipe(v.string(), v.email()),
    userName: v.string(),
    workspaceId: WorkspaceIdSchema,
    workspacePermission: v.optional(PermissionReadSchema),
    organizationPermission: v.optional(PermissionReadSchema),
  }),
  v.description(
    "Information summarizing a user's access to a workspace. Includes the workspace-level and/or organization-level permission\nobject that grants the user access to the workspace in question, as well as basic user information to facilitate access\nmanagement of users in the workspace.\n",
  ),
)

export type WorkspaceUserAccessInfoRead = v.InferOutput<typeof WorkspaceUserAccessInfoReadSchema>

export const WorkspaceUserAccessInfoReadListSchema = v.object({
  usersWithAccess: v.array(WorkspaceUserAccessInfoReadSchema),
})

export type WorkspaceUserAccessInfoReadList = v.InferOutput<
  typeof WorkspaceUserAccessInfoReadListSchema
>

export const InvalidInputPropertySchema = v.object({
  propertyPath: v.string(),
  invalidValue: v.optional(v.string()),
  message: v.optional(v.string()),
})

export type InvalidInputProperty = v.InferOutput<typeof InvalidInputPropertySchema>

export const DeploymentMetadataReadSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  mode: v.string(),
  version: v.string(),
})

export type DeploymentMetadataRead = v.InferOutput<typeof DeploymentMetadataReadSchema>

export const TagListRequestBodySchema = v.object({ workspaceId: WorkspaceIdSchema })

export type TagListRequestBody = v.InferOutput<typeof TagListRequestBodySchema>

export const TagUpdateRequestBodySchema = v.object({
  tagId: TagIdSchema,
  workspaceId: WorkspaceIdSchema,
  name: v.string(),
  color: v.string(),
})

export type TagUpdateRequestBody = v.InferOutput<typeof TagUpdateRequestBodySchema>

export const TagDeleteRequestBodySchema = v.object({
  tagId: TagIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type TagDeleteRequestBody = v.InferOutput<typeof TagDeleteRequestBodySchema>

export const TagCreateRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  name: v.string(),
  color: v.string(),
})

export type TagCreateRequestBody = v.InferOutput<typeof TagCreateRequestBodySchema>

export const NotFoundKnownExceptionInfoSchema = v.partial(
  v.object({
    id: v.string(),
    message: v.string(),
    exceptionClassName: v.string(),
    exceptionStack: v.array(v.string()),
    rootCauseExceptionClassName: v.string(),
    rootCauseExceptionStack: v.array(v.string()),
    errorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type NotFoundKnownExceptionInfo = v.InferOutput<typeof NotFoundKnownExceptionInfoSchema>

export const KnownExceptionInfoSchema = v.partial(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('Absent when the underlying exception has no message.'),
    ),
    exceptionClassName: v.string(),
    exceptionStack: v.array(v.string()),
    rootCauseExceptionClassName: v.string(),
    rootCauseExceptionStack: v.array(v.string()),
    details: v.object({}),
    errorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type KnownExceptionInfo = v.InferOutput<typeof KnownExceptionInfoSchema>

export const InvalidInputExceptionInfoSchema = v.object({
  message: v.string(),
  exceptionClassName: v.optional(v.string()),
  exceptionStack: v.optional(v.array(v.string())),
  validationErrors: v.array(InvalidInputPropertySchema),
})

export type InvalidInputExceptionInfo = v.InferOutput<typeof InvalidInputExceptionInfoSchema>

export const ConnectionJobRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
})

export type ConnectionJobRequestBody = v.InferOutput<typeof ConnectionJobRequestBodySchema>

export const PersistCancelJobRequestBodySchema = v.object({
  attemptFailureSummary: v.pipe(
    v.object({}),
    v.description('Attempt failure summary serialized as a raw object'),
  ),
  attemptNumber: AttemptNumberSchema,
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
})

export type PersistCancelJobRequestBody = v.InferOutput<typeof PersistCancelJobRequestBodySchema>

export const BooleanReadSchema = v.object({ value: v.boolean() })

export type BooleanRead = v.InferOutput<typeof BooleanReadSchema>

export const SecretStorageTypeSchema = v.picklist([
  'local_testing',
  'google_secret_manager',
  'vault',
  'aws_secrets_manager',
  'azure_key_vault',
])

export type SecretStorageType = v.InferOutput<typeof SecretStorageTypeSchema>

export const SecretPersistenceConfigurationJsonSchema = v.object({})

export type SecretPersistenceConfigurationJson = v.InferOutput<
  typeof SecretPersistenceConfigurationJsonSchema
>

export const SecretStorageCreateRequestBodySchema = v.pipe(
  v.object({
    descriptor: v.string(),
    secretStorageType: SecretStorageTypeSchema,
    scopeType: ScopeTypeSchema,
    scopeId: ScopeIdSchema,
    config: v.optional(SecretPersistenceConfigurationJsonSchema),
    isConfiguredFromEnvironment: v.optional(v.boolean()),
  }),
  v.description('Object representing a secret storage create request'),
)

export type SecretStorageCreateRequestBody = v.InferOutput<
  typeof SecretStorageCreateRequestBodySchema
>

export const SecretStorageListRequestBodySchema = v.pipe(
  v.object({ scopeType: ScopeTypeSchema, scopeId: ScopeIdSchema }),
  v.description('Request body for listing secret storage'),
)

export type SecretStorageListRequestBody = v.InferOutput<typeof SecretStorageListRequestBodySchema>

export const SecretPersistenceTypeSchema = v.picklist([
  'testing',
  'google',
  'vault',
  'aws',
  'azure',
])

export type SecretPersistenceType = v.InferOutput<typeof SecretPersistenceTypeSchema>

export const CreateOrUpdateSecretsPersistenceConfigRequestBodySchema = v.pipe(
  v.object({
    secretPersistenceType: SecretPersistenceTypeSchema,
    configuration: v.object({}),
    scope: ScopeTypeSchema,
    scopeId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.description('Object representing a secret persistence configuration create/update request'),
)

export type CreateOrUpdateSecretsPersistenceConfigRequestBody = v.InferOutput<
  typeof CreateOrUpdateSecretsPersistenceConfigRequestBodySchema
>

export const SecretPersistenceConfigSchema = v.pipe(
  v.object({
    secretPersistenceType: SecretPersistenceTypeSchema,
    configuration: SecretPersistenceConfigurationJsonSchema,
    scopeType: ScopeTypeSchema,
    scopeId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.description('Object representing a secret persistence configuration'),
)

export type SecretPersistenceConfig = v.InferOutput<typeof SecretPersistenceConfigSchema>

export const SecretPersistenceConfigGetRequestBodySchema = v.pipe(
  v.object({ scopeType: ScopeTypeSchema, scopeId: ScopeIdSchema }),
  v.description('Request body for getting secret persistence config'),
)

export type SecretPersistenceConfigGetRequestBody = v.InferOutput<
  typeof SecretPersistenceConfigGetRequestBodySchema
>

export const SecretStorageIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type SecretStorageId = v.InferOutput<typeof SecretStorageIdSchema>

export const SecretStorageIdRequestBodySchema = v.pipe(
  v.object({ secretStorageId: SecretStorageIdSchema }),
  v.description('Request body containing a secret storage ID'),
)

export type SecretStorageIdRequestBody = v.InferOutput<typeof SecretStorageIdRequestBodySchema>

export const MigrateSecretStorageRequestBodySchema = v.pipe(
  v.object({
    fromSecretStorageId: SecretStorageIdSchema,
    toSecretStorageId: SecretStorageIdSchema,
    scopeType: ScopeTypeSchema,
    scopeId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.description('Request body for migrating secret storage'),
)

export type MigrateSecretStorageRequestBody = v.InferOutput<
  typeof MigrateSecretStorageRequestBodySchema
>

export const SecretStorageReadSchema = v.pipe(
  v.object({
    id: SecretStorageIdSchema,
    descriptor: v.optional(v.string()),
    secretStorageType: SecretStorageTypeSchema,
    isConfiguredFromEnvironment: v.boolean(),
    scopeType: ScopeTypeSchema,
    scopeId: ScopeIdSchema,
    config: v.optional(SecretPersistenceConfigurationJsonSchema),
  }),
  v.description('Object representing a secret storage'),
)

export type SecretStorageRead = v.InferOutput<typeof SecretStorageReadSchema>

export const SecretStorageReadListSchema = v.pipe(
  v.object({ secretStorages: v.array(SecretStorageReadSchema) }),
  v.description('Object representing a list of secret storages'),
)

export type SecretStorageReadList = v.InferOutput<typeof SecretStorageReadListSchema>

export const ApplicationCreateSchema = v.object({ name: v.string() })

export type ApplicationCreate = v.InferOutput<typeof ApplicationCreateSchema>

export const ApplicationIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type ApplicationId = v.InferOutput<typeof ApplicationIdSchema>

export const ApplicationIdRequestBodySchema = v.object({
  applicationId: ApplicationIdSchema,
  includeTombstone: v.optional(v.boolean()),
})

export type ApplicationIdRequestBody = v.InferOutput<typeof ApplicationIdRequestBodySchema>

export const ApplicationReadSchema = v.object({
  id: v.string(),
  name: v.string(),
  clientId: v.string(),
  clientSecret: v.string(),
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type ApplicationRead = v.InferOutput<typeof ApplicationReadSchema>

export const ApplicationReadListSchema = v.object({ applications: v.array(ApplicationReadSchema) })

export type ApplicationReadList = v.InferOutput<typeof ApplicationReadListSchema>

export const ApplicationTokenRequestSchema = v.object({
  client_id: v.string(),
  client_secret: v.string(),
})

export type ApplicationTokenRequest = v.InferOutput<typeof ApplicationTokenRequestSchema>

export const ApplicationTokenRequestWithGrantSchema = v.pipe(
  v.looseObject({
    client_id: v.string(),
    client_secret: v.string(),
    'grant-type': v.optional(v.literal('client_credentials')),
  }),
  v.check((input) => ['grant_type'].every((key) => key in input)),
)

export type ApplicationTokenRequestWithGrant = v.InferOutput<
  typeof ApplicationTokenRequestWithGrantSchema
>

export const AccessTokenSchema = v.object({ access_token: v.string() })

export type AccessToken = v.InferOutput<typeof AccessTokenSchema>

export const PublicAccessTokenResponseSchema = v.object({
  access_token: v.string(),
  token_type: v.literal('Bearer'),
  expires_in: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type PublicAccessTokenResponse = v.InferOutput<typeof PublicAccessTokenResponseSchema>

export const UserInvitationCreateRequestBodySchema = v.object({
  invitedEmail: v.pipe(v.string(), v.email()),
  permissionType: PermissionTypeSchema,
  scopeType: ScopeTypeSchema,
  scopeId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type UserInvitationCreateRequestBody = v.InferOutput<
  typeof UserInvitationCreateRequestBodySchema
>

export const UserInvitationCreateResponseSchema = v.partial(
  v.object({
    directlyAdded: v.pipe(
      v.boolean(),
      v.description(
        'True if the request resulted in the user being directly added, without a created invitation.',
      ),
    ),
  }),
)

export type UserInvitationCreateResponse = v.InferOutput<typeof UserInvitationCreateResponseSchema>

export const UserInvitationStatusSchema = v.picklist([
  'pending',
  'accepted',
  'cancelled',
  'declined',
])

export type UserInvitationStatus = v.InferOutput<typeof UserInvitationStatusSchema>

export const UserInvitationAdminReadSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  inviterUserId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  invitedEmail: v.pipe(v.string(), v.email()),
  scopeId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  scopeType: ScopeTypeSchema,
  permissionType: PermissionTypeSchema,
  status: UserInvitationStatusSchema,
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  updatedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type UserInvitationAdminRead = v.InferOutput<typeof UserInvitationAdminReadSchema>

export const UserInvitationListRequestBodySchema = v.object({
  scopeType: ScopeTypeSchema,
  scopeId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type UserInvitationListRequestBody = v.InferOutput<
  typeof UserInvitationListRequestBodySchema
>

export const UserInvitationReadSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  inviteCode: v.string(),
  inviterUserId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  invitedEmail: v.pipe(v.string(), v.email()),
  scopeId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  scopeType: ScopeTypeSchema,
  permissionType: PermissionTypeSchema,
  status: UserInvitationStatusSchema,
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  updatedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type UserInvitationRead = v.InferOutput<typeof UserInvitationReadSchema>

export const InviteCodeRequestBodySchema = v.object({ inviteCode: v.string() })

export type InviteCodeRequestBody = v.InferOutput<typeof InviteCodeRequestBodySchema>

export const UserInvitationCancelRequestBodySchema = v.pipe(
  v.partial(
    v.looseObject({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      inviteCode: v.string(),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type UserInvitationCancelRequestBody = v.InferOutput<
  typeof UserInvitationCancelRequestBodySchema
>

export const RedirectUrlResponseSchema = v.pipe(
  v.partial(v.object({ redirectUrl: v.pipe(v.string(), v.url()) })),
  v.description(''),
  v.metadata({ examples: [{ redirectUrl: 'https://example.com' }] }),
)

export type RedirectUrlResponse = v.InferOutput<typeof RedirectUrlResponseSchema>

export const JobStatusEnumSchema = v.picklist([
  'pending',
  'queued',
  'running',
  'incomplete',
  'failed',
  'succeeded',
  'cancelled',
])

export type JobStatusEnum = v.InferOutput<typeof JobStatusEnumSchema>

export const JobTypeEnumSchema = v.pipe(
  v.picklist(['sync', 'reset', 'refresh', 'clear']),
  v.description(
    'Enum that describes the different types of jobs that the platform runs. When not specified, all job types are returned.',
  ),
)

export type JobTypeEnum = v.InferOutput<typeof JobTypeEnumSchema>

export const JobResponseSchema = v.pipe(
  v.object({
    jobId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    status: JobStatusEnumSchema,
    jobType: JobTypeEnumSchema,
    startTime: v.string(),
    connectionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    lastUpdatedAt: v.optional(v.string()),
    duration: v.optional(
      v.pipe(v.string(), v.description('Duration of a sync in ISO_8601 format')),
    ),
    bytesSynced: v.optional(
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
    rowsSynced: v.optional(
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
  }),
  v.description('Provides details of a single job.'),
  v.metadata({
    examples: [
      {
        id: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        status: 'running',
        jobType: 'sync',
        startTime: '2023-03-25T01:30:50Z',
        duration: 'PT8H6M12S',
      },
    ],
  }),
)

export type JobResponse = v.InferOutput<typeof JobResponseSchema>

export const JobsResponseSchema = v.pipe(
  v.object({
    previous: v.optional(v.string()),
    next: v.optional(v.string()),
    data: v.array(JobResponseSchema),
  }),
  v.description(''),
  v.metadata({
    examples: [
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
  }),
)

export type JobsResponse = v.InferOutput<typeof JobsResponseSchema>

export const ConnectionSyncModeEnumSchema = v.picklist([
  'full_refresh_overwrite',
  'full_refresh_overwrite_deduped',
  'full_refresh_append',
  'full_refresh_update',
  'full_refresh_soft_delete',
  'incremental_append',
  'incremental_deduped_history',
  'incremental_update',
  'incremental_soft_delete',
])

export type ConnectionSyncModeEnum = v.InferOutput<typeof ConnectionSyncModeEnumSchema>

export const StreamConfigurationSchema = v.pipe(
  v.object({
    name: v.string(),
    namespace: v.optional(v.pipe(v.string(), v.description('Namespace of the stream.'))),
    syncMode: v.optional(ConnectionSyncModeEnumSchema),
    cursorField: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if `sync_mode` is `incremental` unless there is a default.',
        ),
      ),
    ),
    primaryKey: v.optional(
      v.pipe(
        v.array(v.array(v.string())),
        v.description(
          'Paths to the fields that will be used as primary key. This field is REQUIRED if `destination_sync_mode` is `*_dedup` unless it is already supplied by the source schema.',
        ),
      ),
    ),
    includeFiles: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether to move raw files from the source to the destination during the sync.',
        ),
      ),
    ),
    destinationObjectName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the destination object that this stream will be written to, used for data activation destinations.',
        ),
      ),
    ),
    selectedFields: v.optional(
      v.pipe(
        SelectedFieldsSchema,
        v.description(
          'By default (if not provided in the request) all fields will be synced. Otherwise, only the fields in this list will be synced.',
        ),
      ),
    ),
    mappers: v.optional(
      v.pipe(
        v.array(ConfiguredStreamMapperSchema),
        v.description(
          'Mappers that should be applied to the stream before writing to the destination.',
        ),
      ),
    ),
  }),
  v.description('Configurations for a single stream.'),
)

export type StreamConfiguration = v.InferOutput<typeof StreamConfigurationSchema>

export const StreamConfigurationsSchema = v.pipe(
  v.partial(v.object({ streams: v.array(StreamConfigurationSchema) })),
  v.description('A list of configured stream options for a connection.'),
)

export type StreamConfigurations = v.InferOutput<typeof StreamConfigurationsSchema>

export const ScheduleTypeEnumSchema = v.picklist(['manual', 'cron'])

export type ScheduleTypeEnum = v.InferOutput<typeof ScheduleTypeEnumSchema>

export const AirbyteApiConnectionScheduleSchema = v.pipe(
  v.object({
    scheduleType: ScheduleTypeEnumSchema,
    cronExpression: v.optional(v.string()),
    cronTimeZone: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Supported timezone ID or fixed offset for the cron schedule; defaults to UTC and cannot start with Etc.',
        ),
      ),
    ),
  }),
  v.description('schedule for when the the connection should run, per the schedule type'),
)

export type AirbyteApiConnectionSchedule = v.InferOutput<typeof AirbyteApiConnectionScheduleSchema>

export const NamespaceDefinitionEnumSchema = v.pipe(
  v.optional(v.picklist(['source', 'destination', 'custom_format']), 'destination'),
  v.description('Define the location where the data will be stored in the destination'),
)

export type NamespaceDefinitionEnum = v.InferOutput<typeof NamespaceDefinitionEnumSchema>

export const NonBreakingSchemaUpdatesBehaviorEnumSchema = v.pipe(
  v.optional(
    v.picklist(['ignore', 'disable_connection', 'propagate_columns', 'propagate_fully']),
    'ignore',
  ),
  v.description(
    'Set how Airbyte handles syncs when it detects a non-breaking schema change in the source',
  ),
)

export type NonBreakingSchemaUpdatesBehaviorEnum = v.InferOutput<
  typeof NonBreakingSchemaUpdatesBehaviorEnumSchema
>

export const ConnectionStatusEnumSchema = v.picklist(['active', 'inactive', 'deprecated', 'locked'])

export type ConnectionStatusEnum = v.InferOutput<typeof ConnectionStatusEnumSchema>

export const ConnectionCreateRequestSchema = v.object({
  name: v.optional(v.pipe(v.string(), v.description('Optional name of the connection'))),
  sourceId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  destinationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  configurations: v.optional(StreamConfigurationsSchema),
  schedule: v.optional(AirbyteApiConnectionScheduleSchema),
  dataResidency: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
  namespaceDefinition: v.optional(NamespaceDefinitionEnumSchema),
  namespaceFormat: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Used when namespaceDefinition is 'custom_format'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      ),
      v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
    ),
  ),
  prefix: v.pipe(
    v.optional(v.string(), ''),
    v.description(
      'Prefix that will be prepended to the name of each stream when it is written to the destination (ex. “airbyte_” causes “projects” => “airbyte_projects”).',
    ),
  ),
  nonBreakingSchemaUpdatesBehavior: v.optional(NonBreakingSchemaUpdatesBehaviorEnumSchema),
  notifySchemaChanges: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`. If omitted, it is true when the workspace's `connectionUpdate` settings have email or webhook enabled. Otherwise it is false.",
      ),
    ),
  ),
  status: v.optional(ConnectionStatusEnumSchema),
  tags: v.optional(v.array(TagSchema)),
})

export type ConnectionCreateRequest = v.InferOutput<typeof ConnectionCreateRequestSchema>

export const NamespaceDefinitionEnumNoDefaultSchema = v.pipe(
  v.picklist(['source', 'destination', 'custom_format']),
  v.description('Define the location where the data will be stored in the destination'),
)

export type NamespaceDefinitionEnumNoDefault = v.InferOutput<
  typeof NamespaceDefinitionEnumNoDefaultSchema
>

export const NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema = v.pipe(
  v.picklist(['ignore', 'disable_connection', 'propagate_columns', 'propagate_fully']),
  v.description(
    'Set how Airbyte handles syncs when it detects a non-breaking schema change in the source',
  ),
)

export type NonBreakingSchemaUpdatesBehaviorEnumNoDefault = v.InferOutput<
  typeof NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema
>

export const ConnectionPatchRequestSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('Optional name of the connection')),
    configurations: StreamConfigurationsSchema,
    schedule: AirbyteApiConnectionScheduleSchema,
    dataResidency: v.pipe(v.string(), v.metadata({ deprecated: true })),
    namespaceDefinition: NamespaceDefinitionEnumNoDefaultSchema,
    namespaceFormat: v.pipe(
      v.string(),
      v.description(
        "Used when namespaceDefinition is 'custom_format'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      ),
      v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
    ),
    prefix: v.pipe(
      v.string(),
      v.description(
        'Prefix that will be prepended to the name of each stream when it is written to the destination (ex. “airbyte_” causes “projects” => “airbyte_projects”).',
      ),
    ),
    nonBreakingSchemaUpdatesBehavior: NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema,
    notifySchemaChanges: v.pipe(
      v.boolean(),
      v.description(
        "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`.",
      ),
    ),
    status: ConnectionStatusEnumSchema,
    tags: v.array(TagSchema),
  }),
)

export type ConnectionPatchRequest = v.InferOutput<typeof ConnectionPatchRequestSchema>

export const JobCreateRequestSchema = v.pipe(
  v.object({
    connectionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    jobType: JobTypeEnumSchema,
  }),
  v.description('Creates a new Job from the configuration provided in the request body.'),
  v.metadata({
    examples: [{ connectionId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826', jobType: 'sync' }],
  }),
)

export type JobCreateRequest = v.InferOutput<typeof JobCreateRequestSchema>

export const FusionSearchStreamSelectorSchema = v.strictObject({
  source_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Required for destination search; must match the route for source search.'),
    ),
  ),
  namespace: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Stream namespace, preserved as supplied without normalizing null or empty values.',
      ),
    ),
  ),
  stream_name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  fields: v.optional(
    v.pipe(
      v.nullable(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)))),
      v.description(
        'Projects entity_data only. Null returns all fields; empty returns an empty object. Context may include other indexed fields.',
      ),
    ),
  ),
})

export type FusionSearchStreamSelector = v.InferOutput<typeof FusionSearchStreamSelectorSchema>

export const FusionSearchRequestSchema = v.strictObject({
  type: v.picklist(['keyword', 'semantic', 'hybrid']),
  prompt: v.pipe(v.string(), v.regex(/\S/), v.minCodePoints(1), v.maxCodePoints(2048)),
  limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
  max_context_chars: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32768))),
  ),
  min_similarity: v.optional(v.nullable(v.pipe(v.number(), v.minValue(-1), v.maxValue(1))), 0.25),
  max_similarity_diff: v.optional(
    v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(2))),
    0.15,
  ),
  lookback_s: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(316224000))),
  ),
  streams: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.array(FusionSearchStreamSelectorSchema), v.maxLength(64))),
      v.description('Null or omission searches all eligible streams; empty searches none.'),
    ),
  ),
  destination_id: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
})

export type FusionSearchRequest = v.InferOutput<typeof FusionSearchRequestSchema>

export const FusionSearchHitSchema = v.object({
  source_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  stream_name: v.string(),
  entity_id: v.string(),
  entity_data: v.any(),
  score: v.number(),
  context: v.nullable(v.string()),
})

export type FusionSearchHit = v.InferOutput<typeof FusionSearchHitSchema>

export const FusionSearchSegmentVersionSchema = v.object({
  segment_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  serving_version: v.pipe(
    v.nullable(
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
    v.description('Published version of this active segment, or null before publication.'),
  ),
})

export type FusionSearchSegmentVersion = v.InferOutput<typeof FusionSearchSegmentVersionSchema>

export const FusionSearchIndexMetadataSchema = v.object({
  index_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  segment_versions: v.optional(v.array(FusionSearchSegmentVersionSchema)),
  source_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  destination_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  namespace: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Stream namespace, preserved as supplied without normalizing null or empty values.',
      ),
    ),
  ),
  stream_name: v.string(),
  index_name: v.string(),
  error: v.nullable(v.string()),
  search_time_ms: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type FusionSearchIndexMetadata = v.InferOutput<typeof FusionSearchIndexMetadataSchema>

export const FusionSearchResponseSchema = v.object({
  hits: v.array(FusionSearchHitSchema),
  metadata: v.array(FusionSearchIndexMetadataSchema),
  response_time_ms: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type FusionSearchResponse = v.InferOutput<typeof FusionSearchResponseSchema>

export const FusionSearchStatusBackfillSchema = v.object({
  backfill_start_time: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  expected_total_records: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  collected_records: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  indexed_records: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  started_at: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  completed_at: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  failed_at: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  cancelled_at: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  status: v.picklist(['starting', 'running', 'finalizing', 'complete', 'failed', 'cancelled']),
  error_code: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Why a failed run failed: a destination cause such as `nothing_to_backfill`, otherwise `system_error`; null unless failed.',
      ),
    ),
  ),
  error: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "The failure's code with a fixed explanation. Warehouse error text is never included; null unless failed.",
      ),
    ),
  ),
})

export type FusionSearchStatusBackfill = v.InferOutput<typeof FusionSearchStatusBackfillSchema>

export const FusionSearchStatusGapsSchema = v.object({
  count: v.pipe(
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
      'Minibatches of synced input whose records have not reached the searchable index version.',
    ),
  ),
  stuck: v.pipe(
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
      'Gaps the backend no longer retries on its own; they need an operator replay or a backfill.',
    ),
  ),
  oldest_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description("When the oldest gap's input first arrived for indexing; null without gaps."),
  ),
})

export type FusionSearchStatusGaps = v.InferOutput<typeof FusionSearchStatusGapsSchema>

export const FusionSearchStatusPublicationHoldSchema = v.object({
  since: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'When search started serving an older version while a newer one waits for optimization.',
    ),
  ),
  reason: v.pipe(
    v.nullable(v.string()),
    v.description('Why the newer version waits, e.g. `fts_unindexed` or `vector_unindexed`.'),
  ),
})

export type FusionSearchStatusPublicationHold = v.InferOutput<
  typeof FusionSearchStatusPublicationHoldSchema
>

export const FusionSearchStatusIndexSchema = v.object({
  index_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  segment_versions: v.optional(v.array(FusionSearchSegmentVersionSchema)),
  type: v.picklist(['keyword', 'semantic']),
  name: v.nullable(v.string()),
  indexed_records: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  physical_rows: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  optimized_physical_rows: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  updated_at: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  status: v.picklist(['backfilling', 'updating', 'optimizing', 'truncating', 'idle']),
  storage_size_mb: v.number(),
  stats_error: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "Set when the counts are approximate: `stored_totals_missing` when the index has no complete stored totals (counts are zeros), or, with live stats, the executor's error for the index (counts fall back to the stored totals, or zeros).",
      ),
    ),
  ),
  gaps: v.optional(FusionSearchStatusGapsSchema),
  publication_held: v.optional(
    v.pipe(
      v.nullable(FusionSearchStatusPublicationHoldSchema),
      v.description(
        'Set while newly synced records are indexed but not yet searchable, until optimization finishes or a time cap passes. With several segments, the earliest of their holds.',
      ),
    ),
  ),
  held_records: v.optional(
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
        'Records written to a held (not yet searchable) version beyond the published one, summed over segments; 0 when nothing is held. A segment whose held or published count is not measured yet adds 0.',
      ),
    ),
  ),
  segments: v.optional(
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
      v.description("The index's active hash segments; each is a dataset the totals above add up."),
    ),
  ),
})

export type FusionSearchStatusIndex = v.InferOutput<typeof FusionSearchStatusIndexSchema>

export const FusionSearchStatusStreamSchema = v.object({
  namespace: v.optional(v.nullable(v.string())),
  name: v.string(),
  needs_backfill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The destination warehouse already held this stream's table when indexing was enabled on its connection, and that history is not indexed yet: set until a backfill run of the stream completes. Turning indexing on does not start one; `backfill` tells a requested or running backfill from none. A flagged stream is listed even before it has an index.",
      ),
    ),
  ),
  backfill: v.pipe(
    v.nullable(FusionSearchStatusBackfillSchema),
    v.description('Null when backfill is disabled.'),
  ),
  indexes: v.array(FusionSearchStatusIndexSchema),
  gaps: v.optional(
    v.pipe(FusionSearchStatusGapsSchema, v.description('The gaps of every index of the stream.')),
  ),
})

export type FusionSearchStatusStream = v.InferOutput<typeof FusionSearchStatusStreamSchema>

export const FusionSearchStatusSourceSchema = v.object({
  source_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  destination_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  connection_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  needs_backfill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "At least one of the connection's streams needs a backfill (see each stream's needs_backfill): history found when indexing was enabled on the connection that no completed backfill run has indexed yet.",
      ),
    ),
  ),
  streams: v.array(FusionSearchStatusStreamSchema),
  gaps: v.optional(
    v.pipe(
      FusionSearchStatusGapsSchema,
      v.description("The gaps of every index of the connection's streams."),
    ),
  ),
})

export type FusionSearchStatusSource = v.InferOutput<typeof FusionSearchStatusSourceSchema>

export const FusionSearchStatusDestinationSchema = v.object({
  destination_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  needs_backfill: v.pipe(
    v.boolean(),
    v.description(
      'Existing destination tables were found when indexing was enabled; request a backfill to index that history. Turning indexing on does not start one. Set while any indexing-enabled connection to the destination has a stream that needs a backfill.',
    ),
  ),
})

export type FusionSearchStatusDestination = v.InferOutput<
  typeof FusionSearchStatusDestinationSchema
>

export const FusionSearchStatusResponseSchema = v.object({
  sources: v.array(FusionSearchStatusSourceSchema),
  destinations: v.optional(
    v.pipe(
      v.array(FusionSearchStatusDestinationSchema),
      v.description(
        "The destinations of the listed connections and of the status's actor's enabled connections.",
      ),
    ),
  ),
})

export type FusionSearchStatusResponse = v.InferOutput<typeof FusionSearchStatusResponseSchema>

export const FusionConnectionBackfillRequestSchema = v.partial(
  v.strictObject({
    streams: v.pipe(
      v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)),
      v.description(
        "Distinct stream names to backfill, one run each. Omitted means every stream the connection's catalog selects.",
      ),
    ),
    start_time: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Backfill only rows whose cursor field (a top-level timestamp or date) is at or after this time; streams without such a cursor are backfilled in full. Omitted or null, the whole history. Regular syncs index all data regardless.',
      ),
    ),
  }),
)

export type FusionConnectionBackfillRequest = v.InferOutput<
  typeof FusionConnectionBackfillRequestSchema
>

export const FusionConnectionBackfillRunSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    stream_name: v.string(),
    connection_id: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    source_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    destination_id: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    workspace_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    requested_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    started_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    completed_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    failed_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    cancel_requested_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    cancelled_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    expected_total_rows: v.optional(
      v.nullable(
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
    ),
    error: v.optional(v.nullable(v.string())),
  }),
  v.description(
    'Allowlisted fields from Agents\' backfill coordinator record. job_id, async_job_id, and the previous_run_* coordinator internals are never exposed, and error is reduced to its code (the text before ": ", or null), so free-form worker error text never reaches the caller.',
  ),
)

export type FusionConnectionBackfillRun = v.InferOutput<typeof FusionConnectionBackfillRunSchema>

export const FusionConnectionBackfillStreamOutcomeSchema = v.object({
  stream_name: v.string(),
  outcome: v.picklist(['requested', 'running', 'failed']),
  run_id: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  backfill: FusionConnectionBackfillRunSchema,
})

export type FusionConnectionBackfillStreamOutcome = v.InferOutput<
  typeof FusionConnectionBackfillStreamOutcomeSchema
>

export const FusionConnectionBackfillResponseSchema = v.object({
  streams: v.pipe(
    v.array(FusionConnectionBackfillStreamOutcomeSchema),
    v.description('Per-stream outcome.'),
  ),
})

export type FusionConnectionBackfillResponse = v.InferOutput<
  typeof FusionConnectionBackfillResponseSchema
>

export const SourceExecuteParamsSchema = v.pipe(
  v.object({}),
  v.description(
    'Connector-specific JSON parameters, preserving nested nulls. Defaults to an empty object when omitted.',
  ),
)

export type SourceExecuteParams = v.InferOutput<typeof SourceExecuteParamsSchema>

export const SourceExecuteRequestSchema = v.strictObject({
  entity: v.pipe(v.string(), v.minCodePoints(1)),
  action: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description(
      'Direct read action, such as get, list or api_search, when supported by the connector.',
    ),
  ),
  params: v.optional(SourceExecuteParamsSchema),
  select_fields: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description('Dot-path field allowlist. Takes precedence over exclude_fields.'),
    ),
  ),
  exclude_fields: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description('Dot-path fields to omit when select_fields is not provided.'),
    ),
  ),
  skip_truncation: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Disable truncation of long text fields in list and api_search responses.'),
  ),
  intent: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(512))),
      v.description('Caller-provided purpose recorded with execution auditing.'),
    ),
  ),
})

export type SourceExecuteRequest = v.InferOutput<typeof SourceExecuteRequestSchema>

export const SourceExecuteDataSchema = v.pipe(
  v.nullable(v.any()),
  v.description(
    'Opaque JSON result, including objects, arrays, scalars or null. Nested values and null-valued properties are preserved.',
  ),
)

export type SourceExecuteData = v.InferOutput<typeof SourceExecuteDataSchema>

export const SourceExecuteMetaSchema = v.pipe(
  v.object({}),
  v.description(
    'Opaque connector metadata, including pagination cursors when supplied by the connector. Nested values and null-valued properties are preserved.',
  ),
)

export type SourceExecuteMeta = v.InferOutput<typeof SourceExecuteMetaSchema>

export const SourceExecuteResponseSchema = v.object({
  data: SourceExecuteDataSchema,
  meta: v.optional(SourceExecuteMetaSchema),
})

export type SourceExecuteResponse = v.InferOutput<typeof SourceExecuteResponseSchema>

export const DestinationExecuteParamsSchema = v.pipe(
  v.object({}),
  v.description(
    'Connector-specific JSON parameters, preserving nested nulls. Defaults to an empty object when omitted.',
  ),
)

export type DestinationExecuteParams = v.InferOutput<typeof DestinationExecuteParamsSchema>

export const DestinationExecuteRequestSchema = v.strictObject({
  entity: v.pipe(v.string(), v.minCodePoints(1)),
  action: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Read-only destination action, such as sql_select.'),
  ),
  params: v.optional(DestinationExecuteParamsSchema),
  select_fields: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description('Dot-path field allowlist. Takes precedence over exclude_fields.'),
    ),
  ),
  exclude_fields: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description('Dot-path fields to omit when select_fields is not provided.'),
    ),
  ),
  skip_truncation: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Disable truncation of long text fields in query results.'),
  ),
  intent: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(512))),
      v.description('Caller-provided purpose recorded with execution auditing.'),
    ),
  ),
})

export type DestinationExecuteRequest = v.InferOutput<typeof DestinationExecuteRequestSchema>

export const DestinationExecuteDataSchema = v.pipe(
  v.nullable(v.any()),
  v.description(
    'Opaque JSON result, including objects, arrays, scalars or null. Nested values and null-valued properties are preserved.',
  ),
)

export type DestinationExecuteData = v.InferOutput<typeof DestinationExecuteDataSchema>

export const DestinationExecuteMetaSchema = v.pipe(
  v.object({}),
  v.description(
    'Opaque connector metadata, including pagination cursors when supplied by the connector. Nested values and null-valued properties are preserved.',
  ),
)

export type DestinationExecuteMeta = v.InferOutput<typeof DestinationExecuteMetaSchema>

export const DestinationExecuteResponseSchema = v.object({
  data: DestinationExecuteDataSchema,
  meta: v.optional(DestinationExecuteMetaSchema),
})

export type DestinationExecuteResponse = v.InferOutput<typeof DestinationExecuteResponseSchema>

export const SkillDocsResponseSchema = v.any()

export type SkillDocsResponse = v.InferOutput<typeof SkillDocsResponseSchema>

export const SourceExecuteProblemSchema = v.object({
  status: v.pipe(v.number(), v.integer()),
  type: v.string(),
  title: v.string(),
  detail: v.string(),
  documentationUrl: v.optional(v.nullable(v.string())),
  data: v.optional(v.nullable(v.any())),
})

export type SourceExecuteProblem = v.InferOutput<typeof SourceExecuteProblemSchema>

export const SourceCreateRequestSchema = v.object({
  name: v.pipe(v.string(), v.description('Name of the source e.g. dev-mysql-instance.')),
  definitionId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The UUID of the connector definition. One of configuration.sourceType or definitionId must be provided.',
      ),
    ),
  ),
  workspaceId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  configuration: SourceConfigurationSchema,
  secretId: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional secretID obtained through the  OAuth redirect flow.'),
    ),
  ),
  resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
})

export type SourceCreateRequest = v.InferOutput<typeof SourceCreateRequestSchema>

export const SourcePutRequestSchema = v.object({
  name: v.string(),
  configuration: SourceConfigurationSchema,
  resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
})

export type SourcePutRequest = v.InferOutput<typeof SourcePutRequestSchema>

export const SourcePatchRequestSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['My source'] })),
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    configuration: SourceConfigurationSchema,
    secretId: v.pipe(
      v.string(),
      v.description('Optional secretID obtained through the  OAuth redirect flow.'),
    ),
    resourceAllocation: ScopedResourceRequirementsSchema,
  }),
)

export type SourcePatchRequest = v.InferOutput<typeof SourcePatchRequestSchema>

export const TagCreateRequestSchema = v.object({
  name: v.string(),
  color: v.string(),
  workspaceId: WorkspaceIdSchema,
})

export type TagCreateRequest = v.InferOutput<typeof TagCreateRequestSchema>

export const TagPatchRequestSchema = v.object({ name: v.string(), color: v.string() })

export type TagPatchRequest = v.InferOutput<typeof TagPatchRequestSchema>

export const InitiateOauthRequestSchema = v.pipe(
  v.object({
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the source to authenticate to. Deprecated - use sourceType instead.',
        ),
      ),
    ),
    sourceType: v.optional(
      v.pipe(v.string(), v.description('The name of the source to authenticate to')),
    ),
    redirectUrl: v.pipe(
      v.string(),
      v.description(
        'Redirect target after OAuth callback. In `api` mode, callback includes `secret_id`, `state`, `workspace_id`, and `definition_id`. In `webapp` mode, callback forwards all provider callback query params.',
      ),
    ),
    clientType: v.optional(
      v.pipe(
        v.picklist(['api', 'webapp']),
        v.description(
          'OAuth callback mode. `api` is default when omitted. `webapp` forwards provider callback query params and does not create a secret during callback.',
        ),
      ),
    ),
    workspaceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The workspace to create the secret and eventually the full source.'),
    ),
    oAuthInputConfiguration: v.optional(
      v.pipe(
        OAuthInputConfigurationSchema,
        v.description('Input configuration for OAuth required by some sources.'),
      ),
    ),
    requestedScopes: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
        ),
      ),
    ),
    requestedOptionalScopes: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
        ),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        redirectUrl: 'https://cloud.airbyte.io/v1/api/oauth/callback',
        workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
        destinationId: '3d93b16c-ff5f-421c-8908-5a3c82088f14',
      },
    ],
  }),
)

export type InitiateOauthRequest = v.InferOutput<typeof InitiateOauthRequestSchema>

export const ActorTypeEnumSchema = v.pipe(
  v.picklist(['source', 'destination']),
  v.description("Whether you're setting this override for a source or destination"),
)

export type ActorTypeEnum = v.InferOutput<typeof ActorTypeEnumSchema>

export const OAuthCredentialsConfigurationSchema = v.pipe(
  v.object({}),
  v.description(
    'The configuration for this source/destination based on the OAuth section of the relevant specification.',
  ),
  v.metadata({
    examples: [
      {
        credentials: {
          client_id: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
          client_secret: 'shhhhhh',
        },
      },
    ],
  }),
)

export type OAuthCredentialsConfiguration = v.InferOutput<
  typeof OAuthCredentialsConfigurationSchema
>

export const WorkspaceOAuthCredentialsRequestSchema = v.pipe(
  v.object({
    actorType: ActorTypeEnumSchema,
    name: v.pipe(v.string(), v.description('The name of the source i.e. google-ads')),
    configuration: OAuthCredentialsConfigurationSchema,
  }),
  v.description('POST body for creating/updating workspace level OAuth credentials'),
)

export type WorkspaceOAuthCredentialsRequest = v.InferOutput<
  typeof WorkspaceOAuthCredentialsRequestSchema
>

export const OrganizationOAuthCredentialsRequestSchema = v.pipe(
  v.object({
    actorType: ActorTypeEnumSchema,
    name: v.pipe(v.string(), v.description('The name of the source i.e. google-ads')),
    configuration: OAuthCredentialsConfigurationSchema,
  }),
  v.description('POST body for creating/updating organization level OAuth credentials'),
)

export type OrganizationOAuthCredentialsRequest = v.InferOutput<
  typeof OrganizationOAuthCredentialsRequestSchema
>

export const ScheduleTypeWithBasicEnumSchema = v.picklist(['manual', 'cron', 'basic'])

export type ScheduleTypeWithBasicEnum = v.InferOutput<typeof ScheduleTypeWithBasicEnumSchema>

export const ConnectionScheduleResponseSchema = v.pipe(
  v.object({
    scheduleType: ScheduleTypeWithBasicEnumSchema,
    cronExpression: v.optional(v.string()),
    basicTiming: v.optional(v.string()),
  }),
  v.description('schedule for when the the connection should run, per the schedule type'),
)

export type ConnectionScheduleResponse = v.InferOutput<typeof ConnectionScheduleResponseSchema>

export const ConnectionResponseSchema = v.pipe(
  v.object({
    connectionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    sourceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    destinationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    status: ConnectionStatusEnumSchema,
    schedule: ConnectionScheduleResponseSchema,
    nonBreakingSchemaUpdatesBehavior: v.optional(NonBreakingSchemaUpdatesBehaviorEnumSchema),
    notifySchemaChanges: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`.",
        ),
      ),
    ),
    namespaceDefinition: v.optional(NamespaceDefinitionEnumSchema),
    namespaceFormat: v.optional(v.string()),
    prefix: v.optional(v.string()),
    configurations: StreamConfigurationsSchema,
    createdAt: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    tags: v.array(TagSchema),
    statusReason: v.optional(v.string()),
  }),
  v.description('Provides details of a single connection.'),
)

export type ConnectionResponse = v.InferOutput<typeof ConnectionResponseSchema>

export const DestinationResponseSchema = v.pipe(
  v.object({
    destinationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    destinationType: v.string(),
    definitionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    configuration: DestinationConfigurationSchema,
    createdAt: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
  }),
  v.description('Provides details of a single destination.'),
  v.metadata({
    examples: [
      {
        destinationId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        name: 'Analytics Team Postgres',
        destinationType: 'postgres',
        workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
        definitionId: '321d9b60-11d1-44cb-8c92-c246d53bf98e',
      },
    ],
  }),
)

export type DestinationResponse = v.InferOutput<typeof DestinationResponseSchema>

export const SourceResponseSchema = v.pipe(
  v.object({
    sourceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    sourceType: v.string(),
    definitionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    configuration: SourceConfigurationSchema,
    createdAt: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
  }),
  v.description('Provides details of a single source.'),
  v.metadata({
    examples: [
      {
        sourceId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        name: 'Analytics Team Postgres',
        sourceType: 'postgres',
        workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
        definitionId: '321d9b60-11d1-44cb-8c92-c246d53bf98e',
      },
    ],
  }),
)

export type SourceResponse = v.InferOutput<typeof SourceResponseSchema>

export const ConnectorTypeSchema = v.picklist(['source', 'destination'])

export type ConnectorType = v.InferOutput<typeof ConnectorTypeSchema>

export const ConnectorDefinitionResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    connectorDefinitionType: ConnectorTypeSchema,
    version: v.string(),
  }),
  v.description('Provides details of a single connector definition.'),
  v.metadata({
    examples: [
      {
        id: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        name: 'Postgres',
        connectorDefinnitionType: 'source',
        version: '0.2.0',
      },
    ],
  }),
)

export type ConnectorDefinitionResponse = v.InferOutput<typeof ConnectorDefinitionResponseSchema>

export const TagResponseSchema = v.pipe(
  v.object({
    tagId: TagIdSchema,
    name: v.string(),
    color: v.pipe(v.string(), v.description('A hexadecimal color value')),
    workspaceId: WorkspaceIdSchema,
  }),
  v.description('Provides details of a single tag.'),
  v.metadata({
    examples: [
      {
        tagId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        name: 'Analytics Team',
        color: 'FF5733',
        workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
      },
    ],
  }),
)

export type TagResponse = v.InferOutput<typeof TagResponseSchema>

export const DestinationCreateRequestSchema = v.object({
  name: v.pipe(v.string(), v.description('Name of the destination e.g. dev-mysql-instance.')),
  definitionId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The UUID of the connector definition. One of configuration.destinationType or definitionId must be provided.',
      ),
    ),
  ),
  workspaceId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  configuration: DestinationConfigurationSchema,
  resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
})

export type DestinationCreateRequest = v.InferOutput<typeof DestinationCreateRequestSchema>

export const DestinationPatchRequestSchema = v.partial(
  v.object({
    name: v.string(),
    configuration: DestinationConfigurationSchema,
    resourceAllocation: ScopedResourceRequirementsSchema,
  }),
)

export type DestinationPatchRequest = v.InferOutput<typeof DestinationPatchRequestSchema>

export const DestinationPutRequestSchema = v.object({
  name: v.string(),
  configuration: DestinationConfigurationSchema,
  resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
})

export type DestinationPutRequest = v.InferOutput<typeof DestinationPutRequestSchema>

export const WorkspaceCreateRequestSchema = v.object({
  name: v.pipe(v.string(), v.description('Name of the workspace')),
  organizationId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of organization to add workspace to.'),
    ),
  ),
  notifications: v.optional(NotificationsConfigSchema),
  regionId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export type WorkspaceCreateRequest = v.InferOutput<typeof WorkspaceCreateRequestSchema>

export const WorkspaceUpdateRequestSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the workspace')),
    notifications: NotificationsConfigSchema,
    regionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type WorkspaceUpdateRequest = v.InferOutput<typeof WorkspaceUpdateRequestSchema>

export const WorkspaceResponseSchema = v.pipe(
  v.object({
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    dataResidency: v.string(),
    notifications: NotificationsConfigSchema,
  }),
  v.description('Provides details of a single workspace.'),
)

export type WorkspaceResponse = v.InferOutput<typeof WorkspaceResponseSchema>

export const UserResponseSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the user')),
    id: UserIdSchema,
    email: v.pipe(v.string(), v.email()),
  }),
  v.description('Provides details of a single user in an organization.'),
)

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

export const UsersResponseSchema = v.pipe(
  v.object({ data: v.array(UserResponseSchema) }),
  v.description('List/Array of multiple users in an organization'),
)

export type UsersResponse = v.InferOutput<typeof UsersResponseSchema>

export const PermissionCreateRequestSchema = v.object({
  permissionType: PublicPermissionTypeSchema,
  userId: UserIdSchema,
  workspaceId: v.optional(WorkspaceIdSchema),
  organizationId: v.optional(OrganizationIdSchema),
})

export type PermissionCreateRequest = v.InferOutput<typeof PermissionCreateRequestSchema>

export const PermissionUpdateRequestSchema = v.object({ permissionType: PermissionTypeSchema })

export type PermissionUpdateRequest = v.InferOutput<typeof PermissionUpdateRequestSchema>

export const PermissionResponseSchema = v.pipe(
  v.object({
    permissionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    permissionType: PermissionTypeSchema,
    userId: UserIdSchema,
    workspaceId: v.optional(WorkspaceIdSchema),
    organizationId: v.optional(OrganizationIdSchema),
  }),
  v.description('Provides details of a single permission.'),
)

export type PermissionResponse = v.InferOutput<typeof PermissionResponseSchema>

export const PermissionScopeSchema = v.pipe(
  v.picklist(['workspace', 'organization', 'none']),
  v.description('Scope of a single permission, e.g. workspace, organization'),
)

export type PermissionScope = v.InferOutput<typeof PermissionScopeSchema>

export const PermissionResponseReadSchema = v.pipe(
  v.object({
    permissionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    permissionType: PermissionTypeSchema,
    userId: UserIdSchema,
    scopeId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    scope: PermissionScopeSchema,
  }),
  v.description('Reformat PermissionResponse with permission scope'),
)

export type PermissionResponseRead = v.InferOutput<typeof PermissionResponseReadSchema>

export const PermissionsResponseSchema = v.pipe(
  v.object({ data: v.array(PermissionResponseReadSchema) }),
  v.description('List/Array of multiple permissions'),
)

export type PermissionsResponse = v.InferOutput<typeof PermissionsResponseSchema>

export const GroupReadSchema = v.object({
  groupId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  description: v.optional(v.nullable(v.string())),
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  memberCount: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type GroupRead = v.InferOutput<typeof GroupReadSchema>

export const GroupReadListSchema = v.object({ groups: v.array(GroupReadSchema) })

export type GroupReadList = v.InferOutput<typeof GroupReadListSchema>

export const GroupCreateSchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
})

export type GroupCreate = v.InferOutput<typeof GroupCreateSchema>

export const GroupUpdateSchema = v.object({
  groupId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(1024)))),
})

export type GroupUpdate = v.InferOutput<typeof GroupUpdateSchema>

export const GroupIdRequestBodySchema = v.object({
  groupId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type GroupIdRequestBody = v.InferOutput<typeof GroupIdRequestBodySchema>

export const GroupMemberReadSchema = v.object({
  memberId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  groupId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  userId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  userEmail: v.pipe(v.string(), v.email()),
  userName: v.string(),
})

export type GroupMemberRead = v.InferOutput<typeof GroupMemberReadSchema>

export const GroupMemberReadListSchema = v.object({ members: v.array(GroupMemberReadSchema) })

export type GroupMemberReadList = v.InferOutput<typeof GroupMemberReadListSchema>

export const GroupMemberRequestBodySchema = v.object({
  groupId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  userId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type GroupMemberRequestBody = v.InferOutput<typeof GroupMemberRequestBodySchema>

export const GroupResponseSchema = v.pipe(
  v.object({
    groupId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the group'),
    ),
    name: v.pipe(v.string(), v.description('The name of the group')),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Optional description of the group')),
    ),
    organizationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the organization the group belongs to'),
    ),
    memberCount: v.pipe(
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
      v.description('The number of members in the group'),
    ),
  }),
  v.description('Provides details of a single group'),
)

export type GroupResponse = v.InferOutput<typeof GroupResponseSchema>

export const GroupsResponseSchema = v.pipe(
  v.object({
    data: v.array(GroupResponseSchema),
    next: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Link to the next page of results')),
    ),
    previous: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Link to the previous page of results')),
    ),
  }),
  v.description('List/Array of multiple groups'),
)

export type GroupsResponse = v.InferOutput<typeof GroupsResponseSchema>

export const GroupCreateRequestSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the group')),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Optional description of the group')),
    ),
    organizationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the organization the group belongs to'),
    ),
  }),
  v.description('Request body for creating a group'),
)

export type GroupCreateRequest = v.InferOutput<typeof GroupCreateRequestSchema>

export const GroupUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The updated name of the group')),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('The updated description of the group'),
      ),
    }),
  ),
  v.description('Request body for updating a group'),
)

export type GroupUpdateRequest = v.InferOutput<typeof GroupUpdateRequestSchema>

export const GroupMemberResponseSchema = v.pipe(
  v.object({
    memberId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the group membership'),
    ),
    groupId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the group'),
    ),
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the user'),
    ),
    userEmail: v.pipe(v.pipe(v.string(), v.email()), v.description('The email of the user')),
    userName: v.pipe(v.string(), v.description('The name of the user')),
  }),
  v.description('Provides details of a single group member'),
)

export type GroupMemberResponse = v.InferOutput<typeof GroupMemberResponseSchema>

export const GroupMembersResponseSchema = v.pipe(
  v.object({
    data: v.array(GroupMemberResponseSchema),
    next: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Link to the next page of results')),
    ),
    previous: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Link to the previous page of results')),
    ),
  }),
  v.description('List/Array of group members'),
)

export type GroupMembersResponse = v.InferOutput<typeof GroupMembersResponseSchema>

export const GroupMemberAddRequestSchema = v.pipe(
  v.object({
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the user to add to the group'),
    ),
  }),
  v.description('Request body for adding a member to a group'),
)

export type GroupMemberAddRequest = v.InferOutput<typeof GroupMemberAddRequestSchema>

export const GroupPermissionResponseSchema = v.pipe(
  v.object({
    permissionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the permission'),
    ),
    groupId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the group'),
    ),
    permissionType: PermissionTypeSchema,
    workspaceId: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('The workspace ID for workspace-scoped permissions'),
      ),
    ),
    organizationId: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('The organization ID for organization-scoped permissions'),
      ),
    ),
  }),
  v.description('Provides details of a single group permission'),
)

export type GroupPermissionResponse = v.InferOutput<typeof GroupPermissionResponseSchema>

export const GroupPermissionsResponseSchema = v.pipe(
  v.object({ data: v.array(GroupPermissionResponseSchema) }),
  v.description('List/Array of group permissions'),
)

export type GroupPermissionsResponse = v.InferOutput<typeof GroupPermissionsResponseSchema>

export const GroupPermissionCreateRequestSchema = v.pipe(
  v.object({
    permissionType: PermissionTypeSchema,
    workspaceId: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Required for workspace-scoped permissions'),
      ),
    ),
    organizationId: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Required for organization-scoped permissions'),
      ),
    ),
  }),
  v.description(
    'Request body for creating a group permission. Exactly one of workspaceId or organizationId must be set, and the permissionType must match the chosen scope: workspace-scoped permission types require workspaceId, and organization-scoped permission types require organizationId.',
  ),
)

export type GroupPermissionCreateRequest = v.InferOutput<typeof GroupPermissionCreateRequestSchema>

export const GroupPermissionReadSchema = v.object({
  permissionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  groupId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  permissionType: PermissionTypeSchema,
  workspaceId: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  organizationId: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
})

export type GroupPermissionRead = v.InferOutput<typeof GroupPermissionReadSchema>

export const GroupPermissionReadListSchema = v.object({
  permissions: v.array(GroupPermissionReadSchema),
})

export type GroupPermissionReadList = v.InferOutput<typeof GroupPermissionReadListSchema>

export const GroupPermissionCreateSchema = v.pipe(
  v.object({
    groupId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    permissionType: PublicPermissionTypeSchema,
    workspaceId: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    organizationId: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
  }),
  v.description(
    'Exactly one of workspaceId or organizationId must be set, and the permissionType must match the chosen scope: workspace-scoped permission types require workspaceId, and organization-scoped permission types require organizationId.',
  ),
)

export type GroupPermissionCreate = v.InferOutput<typeof GroupPermissionCreateSchema>

export const GroupPermissionIdRequestBodySchema = v.object({
  groupId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  permissionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type GroupPermissionIdRequestBody = v.InferOutput<typeof GroupPermissionIdRequestBodySchema>

export const OrganizationResponseSchema = v.pipe(
  v.object({
    organizationId: OrganizationIdSchema,
    organizationName: v.string(),
    email: v.pipe(v.string(), v.email()),
  }),
  v.description('Provides details of a single organization for a user.'),
)

export type OrganizationResponse = v.InferOutput<typeof OrganizationResponseSchema>

export const OrganizationsResponseSchema = v.pipe(
  v.object({ data: v.array(OrganizationResponseSchema) }),
  v.description('List/Array of multiple organizations.'),
)

export type OrganizationsResponse = v.InferOutput<typeof OrganizationsResponseSchema>

export const ConnectionsResponseSchema = v.pipe(
  v.object({
    previous: v.optional(v.string()),
    next: v.optional(v.string()),
    data: v.optional(v.array(ConnectionResponseSchema), []),
  }),
  v.description(''),
  v.metadata({
    examples: [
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
  }),
)

export type ConnectionsResponse = v.InferOutput<typeof ConnectionsResponseSchema>

export const SourcesResponseSchema = v.pipe(
  v.object({
    previous: v.optional(v.string()),
    next: v.optional(v.string()),
    data: v.array(SourceResponseSchema),
  }),
  v.description(''),
  v.metadata({
    examples: [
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
  }),
)

export type SourcesResponse = v.InferOutput<typeof SourcesResponseSchema>

export const DestinationsResponseSchema = v.pipe(
  v.object({
    previous: v.optional(v.string()),
    next: v.optional(v.string()),
    data: v.array(DestinationResponseSchema),
  }),
  v.description(''),
  v.metadata({
    examples: [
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
  }),
)

export type DestinationsResponse = v.InferOutput<typeof DestinationsResponseSchema>

export const ConnectorDefinitionsResponseSchema = v.pipe(
  v.object({ data: v.array(ConnectorDefinitionResponseSchema) }),
  v.description(''),
)

export type ConnectorDefinitionsResponse = v.InferOutput<typeof ConnectorDefinitionsResponseSchema>

export const CreateDeclarativeSourceDefinitionRequestSchema = v.pipe(
  v.looseObject({ name: v.string(), manifest: DeclarativeManifestSchema }),
  v.check((input) => ['workspaceId'].every((key) => key in input)),
)

export type CreateDeclarativeSourceDefinitionRequest = v.InferOutput<
  typeof CreateDeclarativeSourceDefinitionRequestSchema
>

export const UpdateDeclarativeSourceDefinitionRequestSchema = v.object({
  manifest: DeclarativeManifestSchema,
})

export type UpdateDeclarativeSourceDefinitionRequest = v.InferOutput<
  typeof UpdateDeclarativeSourceDefinitionRequestSchema
>

export const DeclarativeSourceDefinitionResponseSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  manifest: DeclarativeManifestSchema,
  version: ManifestVersionSchema,
})

export type DeclarativeSourceDefinitionResponse = v.InferOutput<
  typeof DeclarativeSourceDefinitionResponseSchema
>

export const DeclarativeSourceDefinitionsResponseSchema = v.pipe(
  v.object({
    previous: v.optional(v.string()),
    next: v.optional(v.string()),
    data: v.array(DeclarativeSourceDefinitionResponseSchema),
  }),
  v.description(''),
)

export type DeclarativeSourceDefinitionsResponse = v.InferOutput<
  typeof DeclarativeSourceDefinitionsResponseSchema
>

export const CreateDefinitionRequestSchema = v.object({
  name: v.string(),
  dockerRepository: v.string(),
  dockerImageTag: v.string(),
  documentationUrl: v.optional(v.pipe(v.string(), v.url())),
})

export type CreateDefinitionRequest = v.InferOutput<typeof CreateDefinitionRequestSchema>

export const UpdateDefinitionRequestSchema = v.object({
  name: v.string(),
  dockerImageTag: v.string(),
})

export type UpdateDefinitionRequest = v.InferOutput<typeof UpdateDefinitionRequestSchema>

export const DefinitionResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    dockerRepository: v.string(),
    dockerImageTag: v.string(),
    documentationUrl: v.optional(v.string()),
  }),
  v.description('Provides details of a single connector definition.'),
)

export type DefinitionResponse = v.InferOutput<typeof DefinitionResponseSchema>

export const DefinitionsResponseSchema = v.pipe(
  v.object({
    previous: v.optional(v.string()),
    next: v.optional(v.string()),
    data: v.array(DefinitionResponseSchema),
  }),
  v.description(''),
)

export type DefinitionsResponse = v.InferOutput<typeof DefinitionsResponseSchema>

export const WorkspacesResponseSchema = v.pipe(
  v.object({
    previous: v.optional(v.string()),
    next: v.optional(v.string()),
    data: v.array(WorkspaceResponseSchema),
  }),
  v.description(''),
  v.metadata({
    examples: [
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
  }),
)

export type WorkspacesResponse = v.InferOutput<typeof WorkspacesResponseSchema>

export const TagsResponseSchema = v.pipe(
  v.object({ data: v.array(TagResponseSchema) }),
  v.description(''),
)

export type TagsResponse = v.InferOutput<typeof TagsResponseSchema>

export const StreamPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      streamName: v.string(),
      syncModes: v.array(ConnectionSyncModeEnumSchema),
      streamnamespace: v.string(),
      defaultCursorField: v.array(v.string()),
      sourceDefinedCursorField: v.boolean(),
      sourceDefinedPrimaryKey: v.array(v.array(v.string())),
      propertyFields: v.array(v.array(v.string())),
    }),
  ),
  v.description('The stream properties associated with a connection.'),
)

export type StreamProperties = v.InferOutput<typeof StreamPropertiesSchema>

export const StreamPropertiesResponseSchema = v.pipe(
  v.array(StreamPropertiesSchema),
  v.description('A list of stream properties.'),
)

export type StreamPropertiesResponse = v.InferOutput<typeof StreamPropertiesResponseSchema>

export const DiagnosticReportRequestBodySchema = v.object({ organizationId: OrganizationIdSchema })

export type DiagnosticReportRequestBody = v.InferOutput<typeof DiagnosticReportRequestBodySchema>

export const SignalInputSchema = v.object({ workflowType: v.string(), workflowId: v.string() })

export type SignalInput = v.InferOutput<typeof SignalInputSchema>

export const DataplaneGroupCreateRequestBodySchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  enabled: v.boolean(),
})

export type DataplaneGroupCreateRequestBody = v.InferOutput<
  typeof DataplaneGroupCreateRequestBodySchema
>

export const DataplaneGroupUpdateRequestBodySchema = v.object({
  dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.optional(v.string()),
  enabled: v.optional(v.boolean()),
})

export type DataplaneGroupUpdateRequestBody = v.InferOutput<
  typeof DataplaneGroupUpdateRequestBodySchema
>

export const DataplaneGroupDeleteRequestBodySchema = v.object({
  dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DataplaneGroupDeleteRequestBody = v.InferOutput<
  typeof DataplaneGroupDeleteRequestBodySchema
>

export const DataplaneGroupListRequestBodySchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DataplaneGroupListRequestBody = v.InferOutput<
  typeof DataplaneGroupListRequestBodySchema
>

export const DataplaneReadSchema = v.object({
  name: v.string(),
  dataplane_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  enabled: v.boolean(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type DataplaneRead = v.InferOutput<typeof DataplaneReadSchema>

export const DataplaneGroupReadSchema = v.object({
  name: v.string(),
  dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  enabled: v.boolean(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  dataplanes: v.array(DataplaneReadSchema),
})

export type DataplaneGroupRead = v.InferOutput<typeof DataplaneGroupReadSchema>

export const DataplaneGroupListResponseSchema = v.partial(
  v.object({ dataplaneGroups: v.array(DataplaneGroupReadSchema) }),
)

export type DataplaneGroupListResponse = v.InferOutput<typeof DataplaneGroupListResponseSchema>

export const DataWorkerAllocationListRequestBodySchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DataWorkerAllocationListRequestBody = v.InferOutput<
  typeof DataWorkerAllocationListRequestBodySchema
>

export const DataWorkerAllocationGetRequestBodySchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DataWorkerAllocationGetRequestBody = v.InferOutput<
  typeof DataWorkerAllocationGetRequestBodySchema
>

export const DataWorkerReallocateRequestBodySchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  from_dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  to_dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  amount: v.pipe(
    v.number(),
    v.description(
      "Capacity to move out of the source region and into the destination region. Must be positive. The organization's total capacity is unchanged by this operation.",
    ),
  ),
})

export type DataWorkerReallocateRequestBody = v.InferOutput<
  typeof DataWorkerReallocateRequestBodySchema
>

export const DataWorkerAddCapacityRequestBodySchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  dataplane_group_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The region to add capacity to. Optional; when omitted, the capacity goes to the default region.',
      ),
    ),
  ),
  amount: v.pipe(
    v.number(),
    v.description(
      "Capacity to add to the region, raising the organization's total. Must be positive.",
    ),
  ),
})

export type DataWorkerAddCapacityRequestBody = v.InferOutput<
  typeof DataWorkerAddCapacityRequestBodySchema
>

export const DataWorkerRemoveCapacityRequestBodySchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  dataplane_group_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'The region to take capacity from. Required because capacity is held per region, so there is no single place to remove it from.',
    ),
  ),
  amount: v.pipe(
    v.number(),
    v.description(
      "Capacity to remove from the region, lowering the organization's total. Must be positive, and no greater than what the region currently holds.",
    ),
  ),
})

export type DataWorkerRemoveCapacityRequestBody = v.InferOutput<
  typeof DataWorkerRemoveCapacityRequestBodySchema
>

export const DataWorkerAllocationReadSchema = v.object({
  dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  allocated_capacity: v.pipe(
    v.number(),
    v.description(
      'Capacity recorded against this region. Zero when the organization holds no capacity here.',
    ),
  ),
})

export type DataWorkerAllocationRead = v.InferOutput<typeof DataWorkerAllocationReadSchema>

export const DataWorkerAllocationListResponseSchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  total_allocated_capacity: v.pipe(
    v.number(),
    v.description(
      'Sum of allocated_capacity across every region below. This is what the allocation table records, which is not necessarily what the organization is entitled to.',
    ),
  ),
  allocations: v.array(DataWorkerAllocationReadSchema),
})

export type DataWorkerAllocationListResponse = v.InferOutput<
  typeof DataWorkerAllocationListResponseSchema
>

export const DataplaneCreateRequestBodySchema = v.object({
  dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  enabled: v.boolean(),
  instanceScope: v.optional(v.boolean(), false),
})

export type DataplaneCreateRequestBody = v.InferOutput<typeof DataplaneCreateRequestBodySchema>

export const DataplaneCreateResponseSchema = v.object({
  dataplane_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  region_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  client_id: v.string(),
  client_secret: v.string(),
})

export type DataplaneCreateResponse = v.InferOutput<typeof DataplaneCreateResponseSchema>

export const DataplaneUpdateRequestBodySchema = v.object({
  dataplane_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.optional(v.string()),
  enabled: v.optional(v.boolean()),
})

export type DataplaneUpdateRequestBody = v.InferOutput<typeof DataplaneUpdateRequestBodySchema>

export const DataplaneDeleteRequestBodySchema = v.object({
  dataplane_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DataplaneDeleteRequestBody = v.InferOutput<typeof DataplaneDeleteRequestBodySchema>

export const DataplaneListRequestBodySchema = v.object({
  dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DataplaneListRequestBody = v.InferOutput<typeof DataplaneListRequestBodySchema>

export const DataplaneListResponseSchema = v.partial(
  v.object({ dataplanes: v.array(DataplaneReadSchema) }),
)

export type DataplaneListResponse = v.InferOutput<typeof DataplaneListResponseSchema>

export const DataplaneTokenRequestBodySchema = v.object({
  client_id: v.string(),
  client_secret: v.string(),
})

export type DataplaneTokenRequestBody = v.InferOutput<typeof DataplaneTokenRequestBodySchema>

export const DataplaneSecretStoragesRequestBodySchema = v.object({ client_id: v.string() })

export type DataplaneSecretStoragesRequestBody = v.InferOutput<
  typeof DataplaneSecretStoragesRequestBodySchema
>

export const DataplaneSecretStorageSchema = v.pipe(
  v.object({
    secret_storage_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    scope_type: ScopeTypeSchema,
    scope_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.description('A secret storage, and the workspace or organization it is configured for.'),
)

export type DataplaneSecretStorage = v.InferOutput<typeof DataplaneSecretStorageSchema>

export const DataplaneSecretStoragesResponseSchema = v.object({
  secret_storages: v.array(DataplaneSecretStorageSchema),
})

export type DataplaneSecretStoragesResponse = v.InferOutput<
  typeof DataplaneSecretStoragesResponseSchema
>

export const DataplaneDiagnosticStatusSchema = v.pipe(
  v.picklist(['PASSED', 'FAILED', 'UNABLE_TO_COMPLETE', 'NOT_CONFIGURED']),
  v.description(
    'Outcome of one check. UNABLE_TO_COMPLETE means the result is unknown; NOT_CONFIGURED means there was nothing to check.',
  ),
)

export type DataplaneDiagnosticStatus = v.InferOutput<typeof DataplaneDiagnosticStatusSchema>

export const DataplaneDiagnosticResultSchema = v.pipe(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'A DataplaneDiagnosticKind value. It is a plain string so that a server that does not know a newer kind skips that result and still records the rest of the heartbeat.',
      ),
    ),
    target_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'What was checked, such as a secret store ID. The data plane ID for checks on the whole data plane.',
      ),
    ),
    status: DataplaneDiagnosticStatusSchema,
    checked_at: v.pipe(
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
      v.description('When the check finished, in epoch milliseconds.'),
    ),
    error_code: v.optional(
      v.pipe(v.string(), v.description('Short failure code. Required unless status is PASSED.')),
    ),
    error_message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Failure explanation that is safe to show the customer. Required unless status is PASSED.',
        ),
      ),
    ),
    observation: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'Details specific to the kind of check. SECRET_STORAGE sends scope_type and scope_id. WORKLOAD_SCHEDULING sends blocked_count, longest_blocked_since, longest_blocked_workload_type, last_scheduled {scheduled_at, workload_type} and last_problem {observed_at, reason, message}, with the data plane ID as target_id. Its times are epoch milliseconds, and its workload types are SYNC, CHECK or DISCOVER. A field left out reads as null: longest_blocked_since and longest_blocked_workload_type, which describe the pod that has waited longest, are left out when nothing is blocked, and last_scheduled and last_problem until observed. An UNABLE_TO_COMPLETE result leaves out blocked_count, longest_blocked_since and longest_blocked_workload_type, because the scan measured nothing; its last_scheduled and last_problem come from earlier scans.',
        ),
      ),
    ),
  }),
  v.description('One completed check, as reported by the data plane.'),
)

export type DataplaneDiagnosticResult = v.InferOutput<typeof DataplaneDiagnosticResultSchema>

export const DataplaneHeartbeatRequestBodySchema = v.object({
  client_id: v.string(),
  diagnostics: v.optional(
    v.pipe(
      v.array(DataplaneDiagnosticResultSchema),
      v.description(
        'Latest completed result of each diagnostic check. A check left out keeps its saved result.',
      ),
    ),
  ),
})

export type DataplaneHeartbeatRequestBody = v.InferOutput<
  typeof DataplaneHeartbeatRequestBodySchema
>

export const DataplaneHeartbeatResponseSchema = v.object({
  dataplane_name: v.string(),
  dataplane_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  dataplane_enabled: v.boolean(),
  dataplane_group_name: v.string(),
  dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  organization_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export type DataplaneHeartbeatResponse = v.InferOutput<typeof DataplaneHeartbeatResponseSchema>

export const HeartbeatRecordSchema = v.object({
  timestamp: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type HeartbeatRecord = v.InferOutput<typeof HeartbeatRecordSchema>

export const DataplaneVersionSupportSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.picklist(['SUPPORTED', 'SUPPORT_ENDED', 'UNKNOWN']),
      v.description(
        'UNKNOWN when the data plane reported no version, or reported one that is not a published release, such as a custom build.',
      ),
    ),
    published_at: v.optional(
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
          'When the release was published, in epoch milliseconds. Absent when status is UNKNOWN.',
        ),
      ),
    ),
    supported_until: v.optional(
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
          'First moment the release is no longer supported, in epoch milliseconds. Absent when status is UNKNOWN.',
        ),
      ),
    ),
  }),
  v.description(
    'Whether the release in dataplane_version is still inside its support period, evaluated on every request. This is the age of the release, not its compatibility. Present only when the data plane health UI is enabled for the organization.',
  ),
)

export type DataplaneVersionSupport = v.InferOutput<typeof DataplaneVersionSupportSchema>

export const DataplaneHealthHistoryBucketSchema = v.object({
  bucket_start: v.pipe(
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
    v.description('Start of the period in epoch milliseconds.'),
  ),
  status: v.pipe(
    v.picklist(['HEALTHY', 'DEGRADED', 'UNHEALTHY', 'UNKNOWN']),
    v.description(
      'Worst check-in state reached inside the period. UNKNOWN when the period ends before the first known check-in.',
    ),
  ),
})

export type DataplaneHealthHistoryBucket = v.InferOutput<typeof DataplaneHealthHistoryBucketSchema>

export const DataplaneDiagnosticKindSchema = v.pipe(
  v.picklist(['SECRET_STORAGE', 'STORAGE_REACHABILITY', 'WORKLOAD_SCHEDULING', 'AUTHENTICATION']),
  v.description('Which diagnostic check produced the result.'),
)

export type DataplaneDiagnosticKind = v.InferOutput<typeof DataplaneDiagnosticKindSchema>

export const DataplaneDiagnosticReadSchema = v.pipe(
  v.object({
    kind: DataplaneDiagnosticKindSchema,
    target_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    target_name: v.optional(
      v.pipe(
        v.string(),
        v.description("Name of the target when Airbyte knows it, such as a secret store's name."),
      ),
    ),
    status: DataplaneDiagnosticStatusSchema,
    checked_at: v.pipe(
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
      v.description('When the check finished, in epoch milliseconds.'),
    ),
    updated_at: v.pipe(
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
      v.description('When Airbyte last received this result, in epoch milliseconds.'),
    ),
    error_code: v.optional(v.string()),
    error_message: v.optional(v.string()),
    observation: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'Details specific to the kind of check, as saved. AUTHENTICATION has association: REGISTERED_CLIENT_ID when the rejected client ID belongs to the data plane, or CLAIMED_DIAGNOSTIC_ID when the client ID matched no data plane and the unauthenticated X-Airbyte-Diagnostics-Dataplane-Id header named this one.',
        ),
      ),
    ),
  }),
  v.description('The saved result of one check.'),
)

export type DataplaneDiagnosticRead = v.InferOutput<typeof DataplaneDiagnosticReadSchema>

export const DataplaneHealthReadSchema = v.object({
  dataplane_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  dataplane_name: v.string(),
  dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  status: v.picklist(['HEALTHY', 'DEGRADED', 'UNHEALTHY', 'UNKNOWN']),
  last_heartbeat_timestamp: v.optional(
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
  recent_heartbeats: v.optional(v.array(HeartbeatRecordSchema)),
  control_plane_version: v.optional(v.string()),
  dataplane_version: v.optional(v.string()),
  dataplane_version_support: v.optional(DataplaneVersionSupportSchema),
  enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description('True when both the dataplane and its dataplane group are enabled.'),
    ),
  ),
  health_history: v.optional(
    v.pipe(
      v.array(DataplaneHealthHistoryBucketSchema),
      v.description(
        '48 periods of 15 minutes aligned to the clock (:00, :15, :30, :45 UTC), oldest first. The last period is the current one, graded on the check-ins so far. Present only when the data plane health UI is enabled for the organization.',
      ),
    ),
  ),
  diagnostics: v.optional(
    v.pipe(
      v.array(DataplaneDiagnosticReadSchema),
      v.description('Saved result of each diagnostic check the data plane has reported.'),
    ),
  ),
  unsupported_diagnostic_kinds: v.optional(
    v.pipe(
      v.array(DataplaneDiagnosticKindSchema),
      v.description(
        "Checks this data plane's version is too old to run. A check with a saved result is never listed.",
      ),
    ),
  ),
})

export type DataplaneHealthRead = v.InferOutput<typeof DataplaneHealthReadSchema>

export const DataplaneHealthListResponseSchema = v.object({
  dataplanes: v.array(DataplaneHealthReadSchema),
})

export type DataplaneHealthListResponse = v.InferOutput<typeof DataplaneHealthListResponseSchema>

export const DataplaneInitRequestBodySchema = v.object({ client_id: v.string() })

export type DataplaneInitRequestBody = v.InferOutput<typeof DataplaneInitRequestBodySchema>

export const DataplaneInitResponseSchema = v.object({
  dataplane_name: v.string(),
  dataplane_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  dataplane_enabled: v.boolean(),
  dataplane_group_name: v.string(),
  dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  organization_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export type DataplaneInitResponse = v.InferOutput<typeof DataplaneInitResponseSchema>

export const RegionCreateRequestSchema = v.object({
  name: v.string(),
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  enabled: v.optional(v.boolean()),
})

export type RegionCreateRequest = v.InferOutput<typeof RegionCreateRequestSchema>

export const RegionPatchRequestSchema = v.partial(
  v.object({ name: v.string(), enabled: v.boolean() }),
)

export type RegionPatchRequest = v.InferOutput<typeof RegionPatchRequestSchema>

export const RegionResponseSchema = v.object({
  regionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  enabled: v.boolean(),
  createdAt: v.string(),
  updatedAt: v.string(),
})

export type RegionResponse = v.InferOutput<typeof RegionResponseSchema>

export const RegionsResponseSchema = v.object({ data: v.array(RegionResponseSchema) })

export type RegionsResponse = v.InferOutput<typeof RegionsResponseSchema>

export const DataplaneCreateRequestSchema = v.object({
  regionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  enabled: v.optional(v.boolean()),
})

export type DataplaneCreateRequest = v.InferOutput<typeof DataplaneCreateRequestSchema>

export const DataplaneCreateResponseBodySchema = v.object({
  dataplaneId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  regionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  clientId: v.string(),
  clientSecret: v.string(),
})

export type DataplaneCreateResponseBody = v.InferOutput<typeof DataplaneCreateResponseBodySchema>

export const DataplanePatchRequestSchema = v.partial(
  v.object({ name: v.string(), enabled: v.boolean() }),
)

export type DataplanePatchRequest = v.InferOutput<typeof DataplanePatchRequestSchema>

export const DataplaneResponseSchema = v.object({
  dataplaneId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  regionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  enabled: v.boolean(),
  createdAt: v.string(),
  updatedAt: v.string(),
})

export type DataplaneResponse = v.InferOutput<typeof DataplaneResponseSchema>

export const DataplanesResponseSchema = v.object({ data: v.array(DataplaneResponseSchema) })

export type DataplanesResponse = v.InferOutput<typeof DataplanesResponseSchema>

export const EmbeddedWidgetRequestSchema = v.object({
  allowedOrigin: v.string(),
  externalUserId: v.string(),
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type EmbeddedWidgetRequest = v.InferOutput<typeof EmbeddedWidgetRequestSchema>

export const EmbeddedWidgetResponseSchema = v.object({ token: v.string() })

export type EmbeddedWidgetResponse = v.InferOutput<typeof EmbeddedWidgetResponseSchema>

export const EmbeddedScopedTokenRequestSchema = v.object({
  workspaceId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type EmbeddedScopedTokenRequest = v.InferOutput<typeof EmbeddedScopedTokenRequestSchema>

export const EmbeddedScopedTokenResponseSchema = v.object({ token: v.string() })

export type EmbeddedScopedTokenResponse = v.InferOutput<typeof EmbeddedScopedTokenResponseSchema>

export const ServiceAccountTokenRequestBodySchema = v.object({
  service_account_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  secret: v.string(),
})

export type ServiceAccountTokenRequestBody = v.InferOutput<
  typeof ServiceAccountTokenRequestBodySchema
>

export const EmbeddedOrganizationListItemSchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  organizationName: v.string(),
  permission: PermissionTypeSchema,
})

export type EmbeddedOrganizationListItem = v.InferOutput<typeof EmbeddedOrganizationListItemSchema>

export const EmbeddedOrganizationsListSchema = v.object({
  organizations: v.array(EmbeddedOrganizationListItemSchema),
})

export type EmbeddedOrganizationsList = v.InferOutput<typeof EmbeddedOrganizationsListSchema>

export const GetSSOConfigRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type GetSSOConfigRequestBody = v.InferOutput<typeof GetSSOConfigRequestBodySchema>

export const SSOConfigStatusSchema = v.picklist(['draft', 'active'])

export type SSOConfigStatus = v.InferOutput<typeof SSOConfigStatusSchema>

export const SSOConfigReadSchema = v.partial(
  v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    companyIdentifier: v.string(),
    clientId: v.string(),
    clientSecret: v.string(),
    emailDomains: v.array(v.string()),
    status: SSOConfigStatusSchema,
    defaultRole: SSOConfigDefaultRoleSchema,
  }),
)

export type SSOConfigRead = v.InferOutput<typeof SSOConfigReadSchema>

export const CreateSSOConfigRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  companyIdentifier: v.pipe(v.string(), v.description('Used to name the keycloak realm')),
  clientId: v.string(),
  clientSecret: v.string(),
  discoveryUrl: v.pipe(v.string(), v.url()),
  emailDomain: v.optional(v.string()),
  status: SSOConfigStatusSchema,
  defaultRole: v.optional(SSOConfigDefaultRoleSchema),
})

export type CreateSSOConfigRequestBody = v.InferOutput<typeof CreateSSOConfigRequestBodySchema>

export const DeleteSSOConfigRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  companyIdentifier: v.pipe(v.string(), v.description('Matches the keycloak realm to be removed')),
})

export type DeleteSSOConfigRequestBody = v.InferOutput<typeof DeleteSSOConfigRequestBodySchema>

export const UpdateSSOCredentialsRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  clientId: v.string(),
  clientSecret: v.string(),
})

export type UpdateSSOCredentialsRequestBody = v.InferOutput<
  typeof UpdateSSOCredentialsRequestBodySchema
>

export const ValidateSSOTokenRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  accessToken: v.string(),
})

export type ValidateSSOTokenRequestBody = v.InferOutput<typeof ValidateSSOTokenRequestBodySchema>

export const ActivateSSOConfigRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  emailDomain: v.optional(v.string()),
})

export type ActivateSSOConfigRequestBody = v.InferOutput<typeof ActivateSSOConfigRequestBodySchema>

export const ScimIdpProviderSchema = v.picklist(['okta', 'microsoft_entra_id'])

export type ScimIdpProvider = v.InferOutput<typeof ScimIdpProviderSchema>

export const ScimConfigStatusSchema = v.picklist(['not_configured', 'enabled', 'disabled'])

export type ScimConfigStatus = v.InferOutput<typeof ScimConfigStatusSchema>

export const EnableScimRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  idpProvider: ScimIdpProviderSchema,
})

export type EnableScimRequestBody = v.InferOutput<typeof EnableScimRequestBodySchema>

export const ScimConfigResponseSchema = v.object({
  status: ScimConfigStatusSchema,
  idpProvider: v.optional(ScimIdpProviderSchema),
  scimBaseUrl: v.pipe(
    v.string(),
    v.description('Absolute Airbyte SCIM endpoint configured in the identity provider.'),
  ),
  available: v.pipe(
    v.boolean(),
    v.description(
      'Whether SCIM is available to this organization (entitlements and rollout gating).',
    ),
  ),
  createdAt: v.optional(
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
  updatedAt: v.optional(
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
  token: v.optional(
    v.pipe(
      v.string(),
      v.description('One-time bearer token returned only after initial enable or rotation.'),
    ),
  ),
})

export type ScimConfigResponse = v.InferOutput<typeof ScimConfigResponseSchema>

export const AirbyteVersionHeaderParamsSchema = v.string()
export const DiagnosticsDataplaneIdHeaderParamsSchema = v.string()

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const CloudExecutionProblemResponseResponse = {
  description: 'Cloud request failed. Error details are sanitized.',
  content: { 'application/json': { schema: SourceExecuteProblemSchema } },
}
export const NotFoundResponseResponse = {
  description: 'Object with given id was not found.',
  content: { 'application/json': { schema: NotFoundKnownExceptionInfoSchema } },
}
export const InvalidInputResponseResponse = {
  description: 'Input failed validation',
  content: { 'application/json': { schema: InvalidInputExceptionInfoSchema } },
}
export const ForbiddenResponseResponse = {
  description: 'Operation forbidden',
  content: { 'application/json': { schema: KnownExceptionInfoSchema } },
}
export const ExceptionResponseResponse = {
  description: 'Exception occurred; see message for details.',
  content: { 'application/json': { schema: KnownExceptionInfoSchema } },
}
export const InitiateOauthResponseResponse = {
  content: { 'application/json': {} },
  description:
    "Response from the initiate OAuth call should be an object with a single property which will be the `redirect_url`. If a user is redirected to this URL, they'll be prompted by the identity provider to authenticate.",
  'x-sdk-component': true,
}

export const postV1SourcesSourceIdSearchHandler = defineHandler({
  param: v.object({
    sourceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: FusionSearchRequestSchema,
  response: FusionSearchResponseSchema,
})

export const postV1DestinationsDestinationIdSearchHandler = defineHandler({
  param: v.object({
    destinationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: FusionSearchRequestSchema,
  response: FusionSearchResponseSchema,
})

export const getV1SourcesSourceIdSearchStatusHandler = defineHandler({
  param: v.object({
    sourceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: FusionSearchStatusResponseSchema,
})

export const getV1DestinationsDestinationIdSearchStatusHandler = defineHandler({
  param: v.object({
    destinationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: FusionSearchStatusResponseSchema,
})

export const getV1SourcesSourceIdEnablementHandler = defineHandler({
  param: v.object({
    sourceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: FusionSourceEnablementReadSchema,
})

export const putV1SourcesSourceIdEnablementHandler = defineHandler({
  param: v.object({
    sourceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: FusionSourceEnablementUpdateSchema,
  response: FusionSourceEnablementReadSchema,
})

export const postV1SourcesSourceIdEnablementHandler = defineHandler({
  param: v.object({
    sourceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: FusionSourceEnablementCreateSchema,
  response: FusionSourceEnablementReadSchema,
})

export const deleteV1SourcesSourceIdEnablementHandler = defineHandler({
  param: v.object({
    sourceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: FusionSourceEnablementReadSchema,
})

export const getV1DestinationsDestinationIdEnablementHandler = defineHandler({
  param: v.object({
    destinationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: FusionDestinationEnablementReadSchema,
})

export const putV1DestinationsDestinationIdEnablementHandler = defineHandler({
  param: v.object({
    destinationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: FusionDestinationEnablementUpdateSchema,
  response: FusionDestinationEnablementReadSchema,
})

export const postV1DestinationsDestinationIdEnablementHandler = defineHandler({
  param: v.object({
    destinationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: FusionDestinationEnablementCreateSchema,
  response: FusionDestinationEnablementReadSchema,
})

export const deleteV1DestinationsDestinationIdEnablementHandler = defineHandler({
  param: v.object({
    destinationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: FusionDestinationEnablementReadSchema,
})

export const getV1ConnectionsConnectionIdEnablementHandler = defineHandler({
  param: v.object({
    connectionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: FusionConnectionEnablementReadSchema,
})

export const putV1ConnectionsConnectionIdEnablementHandler = defineHandler({
  param: v.object({
    connectionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: FusionConnectionEnablementUpdateSchema,
  response: FusionConnectionEnablementReadSchema,
})

export const postV1ConnectionsConnectionIdEnablementHandler = defineHandler({
  param: v.object({
    connectionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: FusionConnectionEnablementCreateSchema,
  response: FusionConnectionEnablementReadSchema,
})

export const deleteV1ConnectionsConnectionIdEnablementHandler = defineHandler({
  param: v.object({
    connectionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: FusionConnectionEnablementReadSchema,
})

export const postV1ConnectionsResolveEnablementForSyncHandler = defineHandler({
  json: FusionEnablementResolveRequestSchema,
  response: FusionEnablementResolveResponseSchema,
})

export const postV1ConnectionsConnectionIdBackfillHandler = defineHandler({
  param: v.object({
    connectionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: FusionConnectionBackfillRequestSchema,
  response: FusionConnectionBackfillResponseSchema,
})

export const postV1WorkspacesCreateHandler = defineHandler({
  json: WorkspaceCreateSchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesCreateIfNotExistHandler = defineHandler({
  json: WorkspaceCreateWithIdSchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesDeleteHandler = defineHandler({ json: WorkspaceIdRequestBodySchema })

export const postV1WorkspacesListPaginatedHandler = defineHandler({
  json: ListResourcesForWorkspacesRequestBodySchema,
  response: WorkspaceReadListSchema,
})

export const postV1WorkspacesListByOrganizationIdHandler = defineHandler({
  json: ListWorkspacesInOrganizationRequestBodySchema,
  response: WorkspaceReadListSchema,
})

export const postV1WorkspacesListByUserIdHandler = defineHandler({
  json: ListWorkspacesByUserRequestBodySchema,
  response: WorkspaceReadListSchema,
})

export const postV1WorkspacesGetAvailableDbtJobsHandler = defineHandler({
  json: WorkspaceGetDbtJobsRequestSchema,
  response: WorkspaceGetDbtJobsResponseSchema,
})

export const postV1WorkspacesGetHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesGetBySlugHandler = defineHandler({
  json: SlugRequestBodySchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesGetByConnectionIdHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesGetByConnectionIdWithTombstoneHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesGetOrganizationInfoHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: OrganizationInfoReadSchema,
})

export const postV1WorkspacesUpdateHandler = defineHandler({
  json: WorkspaceUpdateSchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesUpdateNameHandler = defineHandler({
  json: WorkspaceUpdateNameSchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesUpdateOrganizationHandler = defineHandler({
  json: WorkspaceUpdateOrganizationSchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesGetUsageHandler = defineHandler({
  json: WorkspaceUsageRequestBodySchema,
  response: WorkspaceUsageReadSchema,
})

export const postV1WorkspacesGetDataWorkerAvailabilityHandler = defineHandler({
  json: WorkspaceDataWorkerAvailabilityRequestBodySchema,
  response: WorkspaceDataWorkerAvailabilityReadSchema,
})

export const postV1WorkspacesTagFeedbackStatusAsDoneHandler = defineHandler({
  json: WorkspaceGiveFeedbackSchema,
})

export const postV1NotificationsTryHandler = defineHandler({
  json: NotificationSchema,
  response: NotificationReadSchema,
})

export const postV1NotificationsTryWebhookHandler = defineHandler({
  json: NotificationWebhookConfigValidationRequestBodySchema,
  response: NotificationReadSchema,
})

export const postV1SourceDefinitionsUpdateHandler = defineHandler({
  json: SourceDefinitionUpdateSchema,
  response: SourceDefinitionReadSchema,
})

export const postV1SourceDefinitionsListHandler = defineHandler({
  response: SourceDefinitionReadListSchema,
})

export const postV1SourceDefinitionsListLatestHandler = defineHandler({
  response: SourceDefinitionReadListSchema,
})

export const postV1SourceDefinitionsGetHandler = defineHandler({
  json: SourceDefinitionIdRequestBodySchema,
  response: SourceDefinitionReadSchema,
})

export const postV1SourceDefinitionsDeleteHandler = defineHandler({
  json: SourceDefinitionIdRequestBodySchema,
})

export const postV1SourceDefinitionsListPrivateHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: PrivateSourceDefinitionReadListSchema,
})

export const postV1SourceDefinitionsListForWorkspaceHandler = defineHandler({
  json: WorkspaceIdActorDefinitionRequestBodySchema,
  response: SourceDefinitionReadListSchema,
})

export const postV1SourceDefinitionsListEnterpriseSourceStubsHandler = defineHandler({
  response: EnterpriseConnectorStubsReadListSchema,
})

export const postV1SourceDefinitionsListEnterpriseStubsForWorkspaceHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: EnterpriseConnectorStubsReadListSchema,
})

export const postV1SourceDefinitionsCreateCustomHandler = defineHandler({
  json: CustomSourceDefinitionCreateSchema,
  response: SourceDefinitionReadSchema,
})

export const postV1SourceDefinitionsGetForWorkspaceHandler = defineHandler({
  json: SourceDefinitionIdWithWorkspaceIdSchema,
  response: SourceDefinitionReadSchema,
})

export const postV1SourceDefinitionsGetForScopeHandler = defineHandler({
  json: ActorDefinitionIdWithScopeSchema,
  response: SourceDefinitionReadSchema,
})

export const postV1SourceDefinitionsGrantDefinitionHandler = defineHandler({
  json: ActorDefinitionIdWithScopeSchema,
  response: PrivateSourceDefinitionReadSchema,
})

export const postV1SourceDefinitionsRevokeDefinitionHandler = defineHandler({
  json: ActorDefinitionIdWithScopeSchema,
})

export const postV1ActorDefinitionVersionsGetForSourceHandler = defineHandler({
  json: SourceIdRequestBodySchema,
  response: ActorDefinitionVersionReadSchema,
})

export const postV1SourceDefinitionSpecificationsGetHandler = defineHandler({
  json: SourceDefinitionIdWithWorkspaceIdSchema,
  response: SourceDefinitionSpecificationReadSchema,
})

export const postV1SourceDefinitionSpecificationsGetForSourceHandler = defineHandler({
  json: SourceIdRequestBodySchema,
  response: SourceDefinitionSpecificationReadSchema,
})

export const postV1ActorDefinitionVersionsResolveHandler = defineHandler({
  json: ResolveActorDefinitionVersionRequestBodySchema,
  response: ResolveActorDefinitionVersionResponseSchema,
})

export const postV1ActorDefinitionVersionsGetDefaultHandler = defineHandler({
  json: GetActorDefinitionVersionDefaultRequestBodySchema,
  response: ActorDefinitionVersionReadSchema,
})

export const postV1ActorDefinitionsCreateHandler = defineHandler({
  json: v.object({
    workspaceId: v.optional(WorkspaceIdSchema),
    scopeId: v.optional(ScopeIdSchema),
    scopeType: v.optional(ScopeTypeSchema),
    actorType: ActorTypeSchema,
    actorDefinition: ActorDefinitionSpecSchema,
  }),
  response: v.object({
    requestId: v.pipe(
      v.string(),
      v.description('Unique identifier for the async actor definition creation request'),
    ),
  }),
})

export const postV1ActorDefinitionsUpdateHandler = defineHandler({
  json: v.object({
    actorDefinitionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the actor definition to update'),
    ),
    actorType: ActorTypeSchema,
    name: v.optional(
      v.pipe(v.string(), v.description('Optional name update (mainly for custom connectors)')),
    ),
    dockerImageTag: v.pipe(v.string(), v.description('The new docker image tag to update to')),
    resourceRequirements: v.optional(ScopedResourceRequirementsSchema),
    workspaceId: WorkspaceIdSchema,
  }),
  response: v.object({
    requestId: v.pipe(
      v.string(),
      v.description('Unique identifier for the async actor definition update request'),
    ),
  }),
})

export const postV1ActorDefinitionsFinishHandler = defineHandler({
  json: ActorDefinitionFinishRequestSchema,
  response: v.partial(
    v.object({
      actorDefinitionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The ID of the actor definition (returned for create operations, null for updates)',
        ),
      ),
      failureReason: FailureReasonSchema,
    }),
  ),
})

export const postV1ActorDefinitionsResultHandler = defineHandler({
  json: v.object({
    requestId: v.pipe(
      v.string(),
      v.description('The request ID returned from the create or update operation'),
    ),
  }),
  response: v.object({
    status: v.pipe(
      v.picklist(['pending', 'running', 'succeeded', 'failed']),
      v.description('The status of the operation'),
    ),
    actorDefinitionId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The ID of the actor definition (only present when status is succeeded and operation was create)',
        ),
      ),
    ),
    failureReason: v.optional(FailureReasonSchema),
  }),
})

export const postV1DeclarativeSourceDefinitionsCreateManifestHandler = defineHandler({
  json: DeclarativeSourceDefinitionCreateManifestRequestBodySchema,
})

export const postV1DeclarativeSourceDefinitionsUpdateActiveManifestHandler = defineHandler({
  json: UpdateActiveManifestRequestBodySchema,
})

export const postV1DeclarativeSourceDefinitionsListManifestsHandler = defineHandler({
  json: ListDeclarativeManifestsRequestBodySchema,
  response: DeclarativeManifestsReadListSchema,
})

export const postV1ConnectorBuilderProjectsCreateHandler = defineHandler({
  json: ConnectorBuilderProjectWithWorkspaceIdSchema,
  response: ConnectorBuilderProjectIdWithWorkspaceIdSchema,
})

export const postV1ConnectorBuilderProjectsPublishHandler = defineHandler({
  json: ConnectorBuilderPublishRequestBodySchema,
  response: SourceDefinitionIdBodySchema,
})

export const postV1ConnectorBuilderProjectsGetBaseImageHandler = defineHandler({
  json: DeclarativeManifestRequestBodySchema,
  response: DeclarativeManifestBaseImageReadSchema,
})

export const postV1ConnectorBuilderProjectsUpdateHandler = defineHandler({
  json: ExistingConnectorBuilderProjectWithWorkspaceIdSchema,
})

export const postV1ConnectorBuilderProjectsDeleteHandler = defineHandler({
  json: ConnectorBuilderProjectIdWithWorkspaceIdSchema,
})

export const postV1ConnectorBuilderProjectsListHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: ConnectorBuilderProjectReadListSchema,
})

export const postV1ConnectorBuilderProjectsGetWithManifestHandler = defineHandler({
  json: ConnectorBuilderProjectIdWithWorkspaceIdSchema,
  response: ConnectorBuilderProjectReadSchema,
})

export const postV1ConnectorBuilderProjectsGetForDefinitionIdHandler = defineHandler({
  json: BuilderProjectForDefinitionRequestBodySchema,
  response: BuilderProjectForDefinitionResponseSchema,
})

export const postV1ConnectorBuilderProjectsUpdateTestingValuesHandler = defineHandler({
  json: ConnectorBuilderProjectTestingValuesUpdateSchema,
  response: ConnectorBuilderProjectTestingValuesSchema,
})

export const postV1ConnectorBuilderProjectsReadStreamHandler = defineHandler({
  json: ConnectorBuilderProjectStreamReadRequestBodySchema,
  response: ConnectorBuilderProjectStreamReadSchema,
})

export const postV1ConnectorBuilderProjectsFullResolveHandler = defineHandler({
  json: ConnectorBuilderProjectFullResolveRequestBodySchema,
  response: ConnectorBuilderResolvedManifestSchema,
})

export const postV1ConnectorBuilderProjectsResolveHandler = defineHandler({
  json: ConnectorBuilderProjectResolveRequestBodySchema,
  response: ConnectorBuilderResolvedManifestSchema,
})

export const postV1ConnectorBuilderProjectsCapabilitiesHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: ConnectorBuilderCapabilitiesSchema,
})

export const postV1ConnectorBuilderProjectsForkHandler = defineHandler({
  json: ConnectorBuilderProjectForkRequestBodySchema,
  response: ConnectorBuilderProjectIdWithWorkspaceIdSchema,
})

export const postV1ConnectorBuilderProjectsContributeCheckHandler = defineHandler({
  json: CheckContributionRequestBodySchema,
  response: CheckContributionReadSchema,
})

export const postV1ConnectorBuilderProjectsContributeGenerateHandler = defineHandler({
  json: GenerateContributionRequestBodySchema,
  response: GenerateContributionResponseSchema,
})

export const postV1ConnectorBuilderAssistProcessHandler = defineHandler({
  json: AssistV1ProcessRequestBodySchema,
  response: AssistV1ProcessSchema,
})

export const postV1ConnectorBuilderAssistWarmHandler = defineHandler({
  json: AssistV1ProcessRequestBodySchema,
  response: AssistV1ProcessSchema,
})

export const postV1ConnectorDocumentationGetHandler = defineHandler({
  json: ConnectorDocumentationRequestBodySchema,
  response: ConnectorDocumentationReadSchema,
})

export const postV1SourcesCreateHandler = defineHandler({
  json: SourceCreateSchema,
  response: SourceReadSchema,
})

export const postV1SourcesUpdateHandler = defineHandler({
  json: SourceUpdateSchema,
  response: SourceReadSchema,
})

export const postV1SourcesPartialUpdateHandler = defineHandler({
  json: PartialSourceUpdateSchema,
  response: SourceReadSchema,
})

export const postV1SourcesUpgradeVersionHandler = defineHandler({ json: SourceIdRequestBodySchema })

export const postV1SourcesListHandler = defineHandler({
  json: ActorListCursorPaginatedRequestBodySchema,
  response: SourceReadListSchema,
})

export const postV1SourcesListPaginatedHandler = defineHandler({
  json: ListResourcesForWorkspacesRequestBodySchema,
  response: SourceReadListSchema,
})

export const postV1SourcesGetHandler = defineHandler({
  json: SourceIdRequestBodySchema,
  response: SourceReadSchema,
})

export const postV1SourcesGetWithMetadataHandler = defineHandler({
  json: SourceIdWithSecretCoordinatesRequestBodySchema,
  response: SourceReadWithMetadataSchema,
})

export const postV1SourcesMostRecentSourceActorCatalogHandler = defineHandler({
  json: SourceIdRequestBodySchema,
  response: ActorCatalogWithUpdatedAtSchema,
})

export const postV1SourcesSearchHandler = defineHandler({
  json: SourceSearchSchema,
  response: SourceReadListSchema,
})

export const postV1SourcesDeleteHandler = defineHandler({ json: SourceIdRequestBodySchema })

export const getV1WorkspacesWorkspaceIdSkillsDocsHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({ id: v.string(), section: v.optional(v.string()) }),
  response: SkillDocsResponseSchema,
})

export const postV1DestinationsDestinationIdExecuteHandler = defineHandler({
  param: v.object({
    destinationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: DestinationExecuteRequestSchema,
  response: DestinationExecuteResponseSchema,
})

export const postV1SourcesSourceIdExecuteHandler = defineHandler({
  param: v.object({
    sourceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: SourceExecuteRequestSchema,
  response: SourceExecuteResponseSchema,
})

export const postV1SourcesCheckConnectionHandler = defineHandler({
  json: SourceIdRequestBodySchema,
  response: CheckConnectionReadSchema,
})

export const postV1SourcesCheckConnectionForUpdateHandler = defineHandler({
  json: SourceUpdateSchema,
  response: CheckConnectionReadSchema,
})

export const postV1SourcesDiscoverSchemaHandler = defineHandler({
  json: SourceDiscoverSchemaRequestBodySchema,
  response: SourceDiscoverSchemaReadSchema,
})

export const postV1SourcesApplySchemaChangesHandler = defineHandler({
  json: SourceAutoPropagateChangeSchema,
})

export const postV1SourcesWriteDiscoverCatalogResultHandler = defineHandler({
  json: SourceDiscoverSchemaWriteRequestBodySchema,
  response: DiscoverCatalogResultSchema,
})

export const postV1DestinationsWriteDiscoverCatalogResultHandler = defineHandler({
  json: DestinationDiscoverSchemaWriteRequestBodySchema,
  response: DiscoverCatalogResultSchema,
})

export const postV1DestinationDefinitionsUpdateHandler = defineHandler({
  json: DestinationDefinitionUpdateSchema,
  response: DestinationDefinitionReadSchema,
})

export const postV1DestinationDefinitionsListHandler = defineHandler({
  response: DestinationDefinitionReadListSchema,
})

export const postV1DestinationDefinitionsListLatestHandler = defineHandler({
  response: DestinationDefinitionReadListSchema,
})

export const postV1DestinationDefinitionsGetHandler = defineHandler({
  json: DestinationDefinitionIdRequestBodySchema,
  response: DestinationDefinitionReadSchema,
})

export const postV1DestinationDefinitionsDeleteHandler = defineHandler({
  json: DestinationDefinitionIdRequestBodySchema,
})

export const postV1DestinationDefinitionsListPrivateHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: PrivateDestinationDefinitionReadListSchema,
})

export const postV1DestinationDefinitionsListForWorkspaceHandler = defineHandler({
  json: WorkspaceIdActorDefinitionRequestBodySchema,
  response: DestinationDefinitionReadListSchema,
})

export const postV1DestinationDefinitionsListEnterpriseStubsForWorkspaceHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: EnterpriseConnectorStubsReadListSchema,
})

export const postV1DestinationDefinitionsCreateCustomHandler = defineHandler({
  json: CustomDestinationDefinitionCreateSchema,
  response: DestinationDefinitionReadSchema,
})

export const postV1DestinationDefinitionsGetForWorkspaceHandler = defineHandler({
  json: DestinationDefinitionIdWithWorkspaceIdSchema,
  response: DestinationDefinitionReadSchema,
})

export const postV1DestinationDefinitionsGetForScopeHandler = defineHandler({
  json: ActorDefinitionIdWithScopeSchema,
  response: DestinationDefinitionReadSchema,
})

export const postV1DestinationDefinitionsGrantDefinitionHandler = defineHandler({
  json: ActorDefinitionIdWithScopeSchema,
  response: PrivateDestinationDefinitionReadSchema,
})

export const postV1DestinationDefinitionsRevokeDefinitionHandler = defineHandler({
  json: ActorDefinitionIdWithScopeSchema,
})

export const postV1ActorDefinitionVersionsGetForDestinationHandler = defineHandler({
  json: DestinationIdRequestBodySchema,
  response: ActorDefinitionVersionReadSchema,
})

export const postV1DestinationDefinitionSpecificationsGetHandler = defineHandler({
  json: DestinationDefinitionIdWithWorkspaceIdSchema,
  response: DestinationDefinitionSpecificationReadSchema,
})

export const postV1DestinationDefinitionSpecificationsGetForDestinationHandler = defineHandler({
  json: DestinationIdRequestBodySchema,
  response: DestinationDefinitionSpecificationReadSchema,
})

export const postV1DestinationsCreateHandler = defineHandler({
  json: DestinationCreateSchema,
  response: DestinationReadSchema,
})

export const postV1DestinationsUpdateHandler = defineHandler({
  json: DestinationUpdateSchema,
  response: DestinationReadSchema,
})

export const postV1DestinationsPartialUpdateHandler = defineHandler({
  json: PartialDestinationUpdateSchema,
  response: DestinationReadSchema,
})

export const postV1DestinationsUpgradeVersionHandler = defineHandler({
  json: DestinationIdRequestBodySchema,
})

export const postV1DestinationsListHandler = defineHandler({
  json: ActorListCursorPaginatedRequestBodySchema,
  response: DestinationReadListSchema,
})

export const postV1DestinationsListPaginatedHandler = defineHandler({
  json: ListResourcesForWorkspacesRequestBodySchema,
  response: DestinationReadListSchema,
})

export const postV1DestinationsGetHandler = defineHandler({
  json: DestinationIdRequestBodySchema,
  response: DestinationReadSchema,
})

export const postV1DestinationsDiscoverSchemaHandler = defineHandler({
  json: DestinationDiscoverSchemaRequestBodySchema,
  response: DestinationDiscoverReadSchema,
})

export const postV1DestinationsGetCatalogForConnectionHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: DestinationDiscoverReadSchema,
})

export const postV1DestinationsSearchHandler = defineHandler({
  json: DestinationSearchSchema,
  response: DestinationReadListSchema,
})

export const postV1DestinationsCheckConnectionHandler = defineHandler({
  json: DestinationIdRequestBodySchema,
  response: CheckConnectionReadSchema,
})

export const postV1DestinationsCheckConnectionForUpdateHandler = defineHandler({
  json: DestinationUpdateSchema,
  response: CheckConnectionReadSchema,
})

export const postV1DestinationsDeleteHandler = defineHandler({
  json: DestinationIdRequestBodySchema,
})

export const postV1ConnectionsCreateHandler = defineHandler({
  json: ConnectionCreateSchema,
  response: ConnectionReadSchema,
})

export const postV1ConnectionsUpdateHandler = defineHandler({
  json: ConnectionUpdateSchema,
  response: ConnectionReadSchema,
})

export const postV1ConnectionsUpdateWithReasonHandler = defineHandler({
  json: ConnectionUpdateWithReasonSchema,
  response: ConnectionReadSchema,
})

export const postV1ConnectionsListHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: ConnectionReadListSchema,
})

export const postV1ConnectionsListPaginatedHandler = defineHandler({
  json: ListConnectionsForWorkspacesRequestBodySchema,
  response: ConnectionReadListSchema,
})

export const postV1ConnectionsListAllHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: ConnectionReadListSchema,
})

export const postV1ConnectionsStatusHandler = defineHandler({
  json: ConnectionStatusesRequestBodySchema,
  response: ConnectionStatusesReadSchema,
})

export const postV1ConnectionsSyncProgressHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: ConnectionSyncProgressReadSchema,
})

export const postV1ConnectionsHistoryUptimeHandler = defineHandler({
  json: ConnectionUptimeHistoryRequestBodySchema,
  response: ConnectionUptimeHistoryReadSchema,
})

export const postV1ConnectionsHistoryDataHandler = defineHandler({
  json: ConnectionDataHistoryRequestBodySchema,
  response: ConnectionUptimeHistoryReadSchema,
})

export const postV1ConnectionsStreamHistoryHandler = defineHandler({
  json: ConnectionStreamHistoryRequestBodySchema,
  response: ConnectionStreamHistoryReadSchema,
})

export const postV1ConnectionsEventsGetHandler = defineHandler({
  json: ConnectionEventIdRequestBodySchema,
  response: ConnectionEventWithDetailsSchema,
})

export const postV1ConnectionsEventsListHandler = defineHandler({
  json: ConnectionEventsRequestBodySchema,
  response: ConnectionEventListSchema,
})

export const postV1ConnectionsEventsListMinimalHandler = defineHandler({
  json: ConnectionEventsListMinimalRequestBodySchema,
  response: ConnectionEventListMinimalSchema,
})

export const postV1ConnectionsEventsBackfillHandler = defineHandler({
  json: ConnectionEventsBackfillRequestBodySchema,
})

export const postV1ConnectionsEventsListForJobHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: ConnectionEventListSchema,
})

export const postV1ConnectionsLastJobPerStreamHandler = defineHandler({
  json: ConnectionLastJobPerStreamRequestBodySchema,
  response: ConnectionLastJobPerStreamReadSchema,
})

export const postV1ConnectionsGetHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: ConnectionReadSchema,
})

export const postV1ConnectionsGetForJobHandler = defineHandler({
  json: ConnectionAndJobIdRequestBodySchema,
  response: ConnectionReadSchema,
})

export const postV1ConnectionsListByActorDefinitionHandler = defineHandler({
  json: ActorDefinitionRequestBodySchema,
  response: ConnectionReadListSchema,
})

export const postV1ConnectionsApplySchemaChangesHandler = defineHandler({
  json: ConnectionAutoPropagateSchemaChangeSchema,
  response: ConnectionAutoPropagateResultSchema,
})

export const postV1ConnectionsPostprocessDiscoveredCatalogHandler = defineHandler({
  json: PostprocessDiscoveredCatalogRequestBodySchema,
  response: PostprocessDiscoveredCatalogResultSchema,
})

export const postV1ConnectionsGetContextHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: ConnectionContextReadSchema,
})

export const postV1StateGetHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: ConnectionStateSchema,
})

export const postV1StateCreateOrUpdateHandler = defineHandler({
  json: ConnectionStateCreateOrUpdateSchema,
  response: ConnectionStateSchema,
})

export const postV1StateCreateOrUpdateSafeHandler = defineHandler({
  json: ConnectionStateCreateOrUpdateSchema,
  response: ConnectionStateSchema,
})

export const postV1ConnectionsSearchHandler = defineHandler({
  json: ConnectionSearchSchema,
  response: ConnectionReadListSchema,
})

export const postV1ConnectionsDeleteHandler = defineHandler({ json: ConnectionIdRequestBodySchema })

export const postV1ConnectionsSyncHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: JobInfoReadSchema,
})

export const postV1ConnectionsResetHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: JobInfoReadSchema,
})

export const postV1ConnectionsClearHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: JobInfoReadSchema,
})

export const postV1ConnectionsAutoDisableHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: InternalOperationResultSchema,
})

export const postV1ConnectionsClearStreamHandler = defineHandler({
  json: ConnectionStreamRequestBodySchema,
  response: JobInfoReadSchema,
})

export const postV1ConnectionsResetStreamHandler = defineHandler({
  json: ConnectionStreamRequestBodySchema,
  response: JobInfoReadSchema,
})

export const postV1ConnectionsRefreshHandler = defineHandler({
  json: ConnectionStreamRefreshRequestBodySchema,
  response: JobReadResponseSchema,
})

export const postV1OperationsCheckHandler = defineHandler({
  json: OperatorConfigurationSchema,
  response: CheckOperationReadSchema,
})

export const postV1OperationsCreateHandler = defineHandler({
  json: OperationCreateSchema,
  response: OperationReadSchema,
})

export const postV1OperationsUpdateHandler = defineHandler({
  json: OperationUpdateSchema,
  response: OperationReadSchema,
})

export const postV1OperationsListHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: OperationReadListSchema,
})

export const postV1OperationsGetHandler = defineHandler({
  json: OperationIdRequestBodySchema,
  response: OperationReadSchema,
})

export const postV1OperationsDeleteHandler = defineHandler({ json: OperationIdRequestBodySchema })

export const postV1SchedulerSourcesCheckConnectionHandler = defineHandler({
  json: SourceCoreConfigSchema,
  response: CheckConnectionReadSchema,
})

export const postV1SchedulerSourcesDiscoverSchemaHandler = defineHandler({
  json: SourceCoreConfigSchema,
  response: SourceDiscoverSchemaReadSchema,
})

export const postV1SchedulerDestinationsCheckConnectionHandler = defineHandler({
  json: DestinationCoreConfigSchema,
  response: CheckConnectionReadSchema,
})

export const postV1SourceOauthsOauthParamsCreateHandler = defineHandler({
  json: SetInstancewideSourceOauthParamsRequestBodySchema,
})

export const postV1SourceOauthsGetConsentUrlHandler = defineHandler({
  json: SourceOauthConsentRequestSchema,
  response: OAuthConsentReadSchema,
})

export const postV1SourceOauthsGetEmbeddedConsentUrlHandler = defineHandler({
  json: EmbeddedSourceOauthConsentRequestSchema,
  response: OAuthConsentReadSchema,
})

export const postV1ConnectorBuilderProjectsGetOauthConsentUrlHandler = defineHandler({
  json: BuilderProjectOauthConsentRequestSchema,
  response: OAuthConsentReadSchema,
})

export const postV1SourceOauthsCompleteOauthHandler = defineHandler({
  json: CompleteSourceOauthRequestSchema,
  response: CompleteOAuthResponseSchema,
})

export const postV1ConnectorBuilderProjectsCompleteOauthHandler = defineHandler({
  json: CompleteConnectorBuilderProjectOauthRequestSchema,
  response: CompleteOAuthResponseSchema,
})

export const postV1SourceOauthsRevokeHandler = defineHandler({
  json: RevokeSourceOauthTokensRequestSchema,
})

export const postV1SourceOauthsGetScopesHandler = defineHandler({
  json: SourceOAuthScopesRequestSchema,
  response: SourceOAuthScopesReadSchema,
})

export const postV1DestinationOauthsGetConsentUrlHandler = defineHandler({
  json: DestinationOauthConsentRequestSchema,
  response: OAuthConsentReadSchema,
})

export const postV1DestinationOauthsCompleteOauthHandler = defineHandler({
  json: CompleteDestinationOAuthRequestSchema,
  response: CompleteOAuthResponseSchema,
})

export const postV1DestinationOauthsOauthParamsCreateHandler = defineHandler({
  json: SetInstancewideDestinationOauthParamsRequestBodySchema,
})

export const postV1WebBackendCheckUpdatesHandler = defineHandler({
  response: WebBackendCheckUpdatesReadSchema,
})

export const postV1WebBackendMappersValidateHandler = defineHandler({
  json: WebBackendValidateMappersRequestBodySchema,
  response: WebBackendValidateMappersResponseSchema,
})

export const postV1WebBackendConnectionsListHandler = defineHandler({
  json: WebBackendConnectionListRequestBodySchema,
  response: WebBackendConnectionReadListSchema,
})

export const postV1WebBackendConnectionsStatusCountsHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: WebBackendConnectionStatusCountsSchema,
})

export const postV1WebBackendConnectionsGetHandler = defineHandler({
  json: WebBackendConnectionRequestBodySchema,
  response: WebBackendConnectionReadSchema,
})

export const postV1WebBackendConnectionsCreateHandler = defineHandler({
  json: WebBackendConnectionCreateSchema,
  response: WebBackendConnectionReadSchema,
})

export const postV1WebBackendConnectionsUpdateHandler = defineHandler({
  json: WebBackendConnectionUpdateSchema,
  response: WebBackendConnectionReadSchema,
})

export const postV1WebBackendDescribeCronExpressionHandler = defineHandler({
  json: WebBackendDescribeCronExpressionRequestBodySchema,
  response: WebBackendCronExpressionDescriptionSchema,
})

export const postV1WebBackendStateGetTypeHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: ConnectionStateTypeSchema,
})

export const postV1WebBackendWorkspaceStateHandler = defineHandler({
  json: WebBackendWorkspaceStateSchema,
  response: WebBackendWorkspaceStateResultSchema,
})

export const getV1WebBackendConfigHandler = defineHandler({ response: WebappConfigResponseSchema })

export const postV1JobsCreateHandler = defineHandler({
  json: JobCreateSchema,
  response: JobInfoReadSchema,
})

export const postV1JobsJobSuccessWithAttemptNumberHandler = defineHandler({
  json: v.object({
    jobId: JobIdSchema,
    attemptNumber: AttemptNumberSchema,
    connectionId: ConnectionIdSchema,
    standardSyncOutput: v.optional(
      v.pipe(
        v.object({}),
        v.description('Absent when the attempt produced no output; the attempt still succeeds.'),
      ),
    ),
  }),
  response: InternalOperationResultSchema,
})

export const postV1JobsListHandler = defineHandler({
  json: JobListRequestBodySchema,
  response: JobReadListSchema,
})

export const postV1JobsListForWorkspacesHandler = defineHandler({
  json: JobListForWorkspacesRequestBodySchema,
  response: JobReadListSchema,
})

export const postV1JobsGetHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: JobInfoReadSchema,
})

export const postV1JobsGetLastReplicationJobHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: JobOptionalReadSchema,
})

export const postV1JobsGetLastReplicationJobWithCancelHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: JobOptionalReadSchema,
})

export const postV1JobsGetWithoutLogsHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: JobInfoReadSchema,
})

export const postV1JobsGetLightHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: JobInfoLightReadSchema,
})

export const postV1JobsCancelHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: JobInfoReadSchema,
})

export const postV1JobsGetDebugInfoHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: JobDebugInfoReadSchema,
})

export const postV1JobsGetInputHandler = defineHandler({
  json: SyncInputSchema,
  response: SyncJobInputReadSchema,
})

export const postV1JobsFailNonTerminalHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
})

export const postV1JobsReportJobStartHandler = defineHandler({
  json: v.object({ jobId: JobIdSchema, connectionId: ConnectionIdSchema }),
  response: InternalOperationResultSchema,
})

export const postV1JobsSetJobQueuedHandler = defineHandler({
  json: v.object({ jobId: JobIdSchema }),
  response: InternalOperationResultSchema,
})

export const postV1JobsCancelQueuedJobHandler = defineHandler({
  json: v.object({ jobId: JobIdSchema }),
  response: InternalOperationResultSchema,
})

export const postV1JobsCheckDataWorkerCapacityHandler = defineHandler({
  json: v.object({
    jobId: JobIdSchema,
    connectionId: ConnectionIdSchema,
    organizationId: OrganizationIdSchema,
  }),
  response: CheckDataWorkerCapacityReadSchema,
})

export const postV1JobsGetWebhookConfigHandler = defineHandler({
  json: v.object({
    jobId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.object({ value: v.string() }),
})

export const postV1JobsJobFailureHandler = defineHandler({
  json: v.object({
    jobId: JobIdSchema,
    attemptNumber: AttemptNumberSchema,
    connectionId: ConnectionIdSchema,
    reason: v.pipe(v.string(), v.description('Reason of the failure')),
  }),
  response: InternalOperationResultSchema,
})

export const postV1JobsDeleteStreamResetRecordsHandler = defineHandler({
  json: v.object({ connectionId: ConnectionIdSchema, jobId: JobIdSchema }),
})

export const postV1JobsExplainHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: JobExplainReadSchema,
})

export const postV1JobsEvaluateOutlierHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: InternalOperationResultSchema,
})

export const postV1JobsFinalizeHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: InternalOperationResultSchema,
})

export const postV1UsersGetHandler = defineHandler({
  json: UserIdRequestBodySchema,
  response: UserReadSchema,
})

export const postV1UsersGetByAuthIdHandler = defineHandler({
  json: UserAuthIdRequestBodySchema,
  response: UserReadSchema,
})

export const postV1UsersGetByEmailHandler = defineHandler({
  json: UserEmailRequestBodySchema,
  response: UserReadSchema,
})

export const postV1UsersGetOrCreateByAuthIdHandler = defineHandler({
  json: UserAuthIdRequestBodySchema,
  response: UserGetOrCreateByAuthIdResponseSchema,
})

export const postV1UsersUpdateHandler = defineHandler({
  json: UserUpdateSchema,
  response: UserReadSchema,
})

export const postV1UsersDeleteHandler = defineHandler({ json: UserIdRequestBodySchema })

export const postV1UsersListAccessInfoByWorkspaceIdHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: WorkspaceUserAccessInfoReadListSchema,
})

export const postV1UsersListByOrganizationIdHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: OrganizationUserReadListSchema,
})

export const postV1UsersListInstanceAdminHandler = defineHandler({
  response: UserWithPermissionInfoReadListSchema,
})

export const postV1PermissionsCreateHandler = defineHandler({
  json: PermissionCreateSchema,
  response: PermissionReadSchema,
})

export const postV1PermissionsGetHandler = defineHandler({
  json: PermissionIdRequestBodySchema,
  response: PermissionReadSchema,
})

export const postV1PermissionsCheckHandler = defineHandler({
  json: PermissionCheckRequestSchema,
  response: PermissionCheckReadSchema,
})

export const postV1PermissionsCheckMultipleWorkspacesHandler = defineHandler({
  json: PermissionsCheckMultipleWorkspacesRequestSchema,
  response: PermissionCheckReadSchema,
})

export const postV1PermissionsUpdateHandler = defineHandler({ json: PermissionUpdateSchema })

export const postV1SecretsPersistenceConfigGetHandler = defineHandler({
  json: SecretPersistenceConfigGetRequestBodySchema,
  response: SecretPersistenceConfigSchema,
})

export const postV1SecretsPersistenceConfigCreateOrUpdateHandler = defineHandler({
  json: CreateOrUpdateSecretsPersistenceConfigRequestBodySchema,
})

export const postV1SecretStorageCreateHandler = defineHandler({
  json: SecretStorageCreateRequestBodySchema,
  response: SecretStorageReadSchema,
})

export const postV1SecretStorageListHandler = defineHandler({
  json: SecretStorageListRequestBodySchema,
  response: SecretStorageReadListSchema,
})

export const postV1SecretStorageDeleteHandler = defineHandler({
  json: SecretStorageIdRequestBodySchema,
})

export const postV1SecretStorageGetHandler = defineHandler({
  json: SecretStorageIdRequestBodySchema,
  response: SecretStorageReadSchema,
})

export const postV1SecretStorageMigrateHandler = defineHandler({
  json: MigrateSecretStorageRequestBodySchema,
})

export const postV1PermissionsDeleteHandler = defineHandler({ json: PermissionIdRequestBodySchema })

export const postV1PermissionsDeleteUserFromWorkspaceHandler = defineHandler({
  json: PermissionDeleteUserFromWorkspaceRequestBodySchema,
})

export const postV1PermissionsListByUserHandler = defineHandler({
  json: UserIdRequestBodySchema,
  response: PermissionReadListSchema,
})

export const getV1HealthHandler = defineHandler({ response: HealthCheckReadSchema })

export const getV1OpenapiHandler = defineHandler({})

export const postV1AttemptCreateNewAttemptNumberHandler = defineHandler({
  json: v.object({ jobId: JobIdSchema }),
  response: v.object({ attemptNumber: AttemptNumberSchema }),
})

export const postV1AttemptSaveStreamMetadataHandler = defineHandler({
  json: SaveStreamAttemptMetadataRequestBodySchema,
  response: InternalOperationResultSchema,
})

export const postV1AttemptSaveStatsHandler = defineHandler({
  json: SaveStatsRequestBodySchema,
  response: InternalOperationResultSchema,
})

export const postV1AttemptSaveSyncConfigHandler = defineHandler({
  json: SaveAttemptSyncConfigRequestBodySchema,
  response: InternalOperationResultSchema,
})

export const postV1AttemptFailHandler = defineHandler({
  json: v.object({
    jobId: JobIdSchema,
    attemptNumber: AttemptNumberSchema,
    failureSummary: v.optional(
      v.pipe(v.object({}), v.description('Attempt failure summary serialized as a raw object')),
    ),
    standardSyncOutput: v.optional(
      v.pipe(v.object({}), v.description('Sync output serialized as a raw object')),
    ),
  }),
})

export const postV1AttemptGetCombinedStatsHandler = defineHandler({
  json: GetAttemptStatsRequestBodySchema,
  response: AttemptStatsSchema,
})

export const postV1AttemptGetForJobHandler = defineHandler({
  json: GetAttemptStatsRequestBodySchema,
  response: AttemptInfoReadSchema,
})

export const postV1StreamStatusesListHandler = defineHandler({
  json: StreamStatusListRequestBodySchema,
  response: StreamStatusReadListSchema,
})

export const postV1StreamStatusesLatestPerRunStateHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: StreamStatusReadListSchema,
})

export const postV1StreamStatusesCreateHandler = defineHandler({
  json: StreamStatusCreateRequestBodySchema,
  response: StreamStatusReadSchema,
})

export const postV1StreamStatusesUpdateHandler = defineHandler({
  json: StreamStatusUpdateRequestBodySchema,
  response: StreamStatusReadSchema,
})

export const getV1InstanceConfigurationHandler = defineHandler({
  response: InstanceConfigurationResponseSchema,
})

export const postV1InstanceConfigurationSetupHandler = defineHandler({
  json: InstanceConfigurationSetupRequestBodySchema,
  response: InstanceConfigurationResponseSchema,
})

export const postV1JobsRetryStatesCreateOrUpdateHandler = defineHandler({
  json: JobRetryStateRequestBodySchema,
})

export const postV1JobsRetryStatesGetHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: RetryStateReadSchema,
})

export const postV1JobsDidPreviousJobSucceedHandler = defineHandler({
  json: ConnectionJobRequestBodySchema,
  response: BooleanReadSchema,
})

export const postV1JobsPersistCancellationHandler = defineHandler({
  json: PersistCancelJobRequestBodySchema,
})

export const postV1BillingCustomerPortalHandler = defineHandler({
  json: CustomerPortalRequestBodySchema,
  response: CustomerPortalReadSchema,
})

export const postV1BillingBackfillUsageHandler = defineHandler({
  json: BillingBackfillUsageRequestSchema,
})

export const postV1BillingHandleWebhookHandler = defineHandler({ json: BillingEventSchema })

export const postV1BillingListInvoicesHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: ListInvoicesReadSchema,
})

export const postV1BillingPaymentInformationHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: PaymentInformationReadSchema,
})

export const postV1BillingSubscriptionInfoHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: OrganizationSubscriptionInfoReadSchema,
})

export const postV1BillingTrialStatusHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: OrganizationTrialStatusReadSchema,
})

export const postV1BillingCancelSubscriptionHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: CancelSubscriptionReadSchema,
})

export const postV1BillingUnscheduleCancelSubscriptionHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
})

export const postV1BillingUnschedulePlanChangeHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
})

export const postV1BillingDisableDelinquentWorkspacesHandler = defineHandler({})

export const postV1BillingNotificationSettingsGetHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: BillingNotificationSettingsReadSchema,
})

export const postV1BillingNotificationSettingsUpdateHandler = defineHandler({
  json: BillingNotificationSettingsUpdateRequestBodySchema,
  response: BillingNotificationSettingsReadSchema,
})

export const getV1OrganizationPaymentConfigOrganizationIdHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OrganizationPaymentConfigReadSchema,
})

export const postV1OrganizationPaymentConfigHandler = defineHandler({
  json: OrganizationPaymentConfigUpdateRequestBodySchema,
  response: OrganizationPaymentConfigReadSchema,
})

export const postV1OrganizationPaymentConfigOrganizationIdEndGracePeriodHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postV1OrganizationsGetHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: OrganizationReadSchema,
})

export const postV1OrganizationsGetSemanticSearchEnablementHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: OrganizationSemanticSearchEnablementReadSchema,
})

export const postV1OrganizationsUpdateSemanticSearchEnablementHandler = defineHandler({
  json: OrganizationSemanticSearchEnablementUpdateRequestBodySchema,
  response: OrganizationSemanticSearchEnablementReadSchema,
})

export const postV1OrganizationsOnboardingUpdateHandler = defineHandler({
  json: OrganizationOnboardingStatusUpdateRequestBodySchema,
  response: OrganizationOnboardingStatusReadSchema,
})

export const postV1OrganizationsOnboardingSendMobileHandoffEmailHandler = defineHandler({
  json: OrganizationOnboardingMobileHandoffEmailRequestBodySchema,
})

export const postV1OrganizationsCreateHandler = defineHandler({
  json: OrganizationCreateRequestBodySchema,
  response: OrganizationReadSchema,
})

export const postV1OrganizationsUpdateHandler = defineHandler({
  json: OrganizationUpdateRequestBodySchema,
  response: OrganizationReadSchema,
})

export const postV1OrganizationsAgenticStatusHandler = defineHandler({
  json: OrganizationAgenticStatusUpdateRequestBodySchema,
  response: OrganizationReadSchema,
})

export const postV1OrganizationsDeleteHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
})

export const postV1OrganizationsListByUserIdHandler = defineHandler({
  json: ListOrganizationsByUserRequestBodySchema,
  response: OrganizationReadListSchema,
})

export const postV1OrganizationsGetUsageHandler = defineHandler({
  json: OrganizationUsageRequestBodySchema,
  response: OrganizationUsageReadSchema,
})

export const postV1OrganizationsGetDataWorkerUsageHandler = defineHandler({
  json: OrganizationDataWorkerUsageRequestBodySchema,
  response: OrganizationDataWorkerUsageReadSchema,
})

export const postV1OrganizationsListSummariesHandler = defineHandler({
  json: ListOrganizationSummariesRequestBodySchema,
  response: ListOrganizationSummariesResponseSchema,
})

export const postV1OrganizationsGetOrganizationInfoHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: OrganizationInfoReadSchema,
})

export const postV1GroupsListHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: GroupReadListSchema,
})

export const postV1GroupsGetHandler = defineHandler({
  json: GroupIdRequestBodySchema,
  response: GroupReadSchema,
})

export const postV1GroupsCreateHandler = defineHandler({
  json: GroupCreateSchema,
  response: GroupReadSchema,
})

export const postV1GroupsUpdateHandler = defineHandler({
  json: GroupUpdateSchema,
  response: GroupReadSchema,
})

export const postV1GroupsDeleteHandler = defineHandler({ json: GroupIdRequestBodySchema })

export const postV1GroupsListMembersHandler = defineHandler({
  json: GroupIdRequestBodySchema,
  response: GroupMemberReadListSchema,
})

export const postV1GroupsAddMemberHandler = defineHandler({
  json: GroupMemberRequestBodySchema,
  response: GroupMemberReadSchema,
})

export const postV1GroupsRemoveMemberHandler = defineHandler({ json: GroupMemberRequestBodySchema })

export const postV1GroupPermissionsListHandler = defineHandler({
  json: GroupIdRequestBodySchema,
  response: GroupPermissionReadListSchema,
})

export const postV1GroupPermissionsCreateHandler = defineHandler({
  json: GroupPermissionCreateSchema,
  response: GroupPermissionReadSchema,
})

export const postV1GroupPermissionsDeleteHandler = defineHandler({
  json: GroupPermissionIdRequestBodySchema,
})

export const postV1DomainVerificationsListPendingHandler = defineHandler({
  response: DomainVerificationListResponseSchema,
})

export const postV1DomainVerificationsCheckHandler = defineHandler({
  json: DomainVerificationIdRequestBodySchema,
  response: DomainVerificationResponseSchema,
})

export const postV1DeploymentMetadataHandler = defineHandler({
  response: DeploymentMetadataReadSchema,
})

export const postV1ApplicationsListHandler = defineHandler({ response: ApplicationReadListSchema })

export const postV1ApplicationsDeleteHandler = defineHandler({
  json: ApplicationIdRequestBodySchema,
})

export const postV1ApplicationsCreateHandler = defineHandler({
  json: ApplicationCreateSchema,
  response: ApplicationReadSchema,
})

export const postV1ApplicationsTokenHandler = defineHandler({
  json: ApplicationTokenRequestSchema,
  response: AccessTokenSchema,
})

export const postV1ScopedConfigurationListHandler = defineHandler({
  json: ScopedConfigurationListRequestBodySchema,
  response: ScopedConfigurationListResponseSchema,
})

export const postV1ScopedConfigurationGetContextHandler = defineHandler({
  json: ScopedConfigurationContextRequestBodySchema,
  response: ScopedConfigurationContextResponseSchema,
})

export const postV1ScopedConfigurationCreateHandler = defineHandler({
  json: ScopedConfigurationCreateRequestBodySchema,
  response: ScopedConfigurationCreateResponseSchema,
})

export const postV1ScopedConfigurationGetHandler = defineHandler({
  json: ScopedConfigurationReadRequestBodySchema,
  response: ScopedConfigurationReadResponseSchema,
})

export const postV1ScopedConfigurationUpdateHandler = defineHandler({
  json: ScopedConfigurationUpdateRequestBodySchema,
  response: ScopedConfigurationUpdateResponseSchema,
})

export const postV1ScopedConfigurationDeleteHandler = defineHandler({
  json: ScopedConfigurationDeleteRequestBodySchema,
  response: ScopedConfigurationDeleteResponseSchema,
})

export const postV1ConnectorRolloutListHandler = defineHandler({
  json: ConnectorRolloutListRequestBodySchema,
  response: ConnectorRolloutListResponseSchema,
})

export const postV1ConnectorRolloutListByActorDefinitionIdHandler = defineHandler({
  json: ConnectorRolloutListByActorDefinitionIdRequestBodySchema,
  response: ConnectorRolloutListResponseSchema,
})

export const postV1ConnectorRolloutListAllHandler = defineHandler({
  response: ConnectorRolloutListResponseSchema,
})

export const postV1ConnectorRolloutGetHandler = defineHandler({
  json: ConnectorRolloutReadRequestBodySchema,
  response: ConnectorRolloutReadResponseSchema,
})

export const postV1ConnectorRolloutGetActorSyncInfoHandler = defineHandler({
  json: ConnectorRolloutGetActorSyncInfoRequestBodySchema,
  response: ConnectorRolloutActorSyncInfoResponseSchema,
})

export const postV1ConnectorRolloutStartHandler = defineHandler({
  json: ConnectorRolloutStartRequestBodySchema,
  response: ConnectorRolloutStartResponseSchema,
})

export const postV1ConnectorRolloutRolloutHandler = defineHandler({
  json: ConnectorRolloutRequestBodySchema,
  response: ConnectorRolloutResponseSchema,
})

export const postV1ConnectorRolloutUpdateStateHandler = defineHandler({
  json: ConnectorRolloutUpdateStateRequestBodySchema,
  response: ConnectorRolloutResponseSchema,
})

export const postV1ConnectorRolloutFinalizeHandler = defineHandler({
  json: ConnectorRolloutFinalizeRequestBodySchema,
  response: ConnectorRolloutFinalizeResponseSchema,
})

export const postV1ConnectorRolloutManualStartHandler = defineHandler({
  json: ConnectorRolloutManualStartRequestBodySchema,
  response: ConnectorRolloutStartResponseSchema,
})

export const postV1ConnectorRolloutManualRolloutHandler = defineHandler({
  json: ConnectorRolloutManualRolloutRequestBodySchema,
  response: ConnectorRolloutManualRolloutResponseSchema,
})

export const postV1ConnectorRolloutManualFinalizeHandler = defineHandler({
  json: ConnectorRolloutManualFinalizeRequestBodySchema,
  response: ConnectorRolloutManualFinalizeResponseSchema,
})

export const postV1ConnectorRolloutManualPauseHandler = defineHandler({
  json: ConnectorRolloutUpdateStateRequestBodySchema,
  response: ConnectorRolloutResponseSchema,
})

export const postV1EntitlementsIsEntitledHandler = defineHandler({
  json: OrganizationIsEntitledRequestBodySchema,
  response: OrganizationIsEntitledResponseSchema,
})

export const postV1EntitlementsGetEntitlementsHandler = defineHandler({
  json: GetEntitlementsByOrganizationIdRequestBodySchema,
  response: GetEntitlementsByOrganizationIdResponseSchema,
})

export const postV1EntitlementsListPlansHandler = defineHandler({
  response: ListAllEntitlementPlansResponseSchema,
})

export const postV1EntitlementsUpdatePlanHandler = defineHandler({
  json: UpdateOrganizationEntitlementPlanRequestBodySchema,
  response: UpdateOrganizationEntitlementPlanResponseSchema,
})

export const postV1UserInvitationsCreateHandler = defineHandler({
  json: UserInvitationCreateRequestBodySchema,
  response: UserInvitationCreateResponseSchema,
})

export const getV1UserInvitationsByCodeInviteCodeHandler = defineHandler({
  param: v.object({ inviteCode: v.string() }),
  response: UserInvitationReadSchema,
})

export const postV1UserInvitationsListPendingHandler = defineHandler({
  json: UserInvitationListRequestBodySchema,
  response: v.array(UserInvitationAdminReadSchema),
})

export const postV1UserInvitationsAcceptHandler = defineHandler({
  json: InviteCodeRequestBodySchema,
  response: UserInvitationReadSchema,
})

export const postV1UserInvitationsDeclineHandler = defineHandler({
  json: InviteCodeRequestBodySchema,
  response: UserInvitationReadSchema,
})

export const postV1UserInvitationsCancelHandler = defineHandler({
  json: UserInvitationCancelRequestBodySchema,
  response: UserInvitationAdminReadSchema,
})

export const postV1TagsListHandler = defineHandler({
  json: TagListRequestBodySchema,
  response: v.array(TagSchema),
})

export const postV1TagsUpdateHandler = defineHandler({
  json: TagUpdateRequestBodySchema,
  response: TagSchema,
})

export const postV1TagsDeleteHandler = defineHandler({
  json: TagDeleteRequestBodySchema,
  response: TagSchema,
})

export const postV1TagsCreateHandler = defineHandler({
  json: TagCreateRequestBodySchema,
  response: TagSchema,
})

export const postV1DiagnosticToolGenerateReportHandler = defineHandler({
  json: DiagnosticReportRequestBodySchema,
})

export const postV1SignalHandler = defineHandler({ json: SignalInputSchema })

export const postV1CatalogsDiffHandler = defineHandler({
  json: v.object({
    current_catalog_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the current catalog'),
    ),
    new_catalog_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the new catalog'),
    ),
    connection_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Optional connection ID for additional workspace validation and breaking change detection based on configured streams',
        ),
      ),
    ),
    persist_changes: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If true, persist the catalog changes to the connection (requires connection_id and WORKSPACE_EDITOR role). Updates breakingChange flag and status (set to INACTIVE if breaking change detected or if nonBreakingChangesPreference is DISABLE and there are any changes). Does not update sourceCatalogId or syncCatalog.',
      ),
    ),
  }),
  response: v.object({
    catalog_diff: CatalogDiffSchema,
    schema_change: SchemaChangeSchema,
    merged_catalog: v.optional(
      v.pipe(
        AirbyteCatalogSchema,
        v.description(
          "The new catalog merged with the connection's configuration. Only included when connection_id is provided in the request.",
        ),
      ),
    ),
  }),
})

export const postV1CommandsRunCheckHandler = defineHandler({
  json: v.object({
    id: v.pipe(v.string(), v.description('a command id which acts as an idempotency key.')),
    workspace_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    actor_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    actor_definition_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    config: v.optional(v.object({})),
    job_id: v.optional(v.pipe(v.string(), v.description('internal usage'))),
    attempt_number: v.optional(AttemptNumberSchema),
    priority: v.optional(v.pipe(v.string(), v.description('internal usage'))),
    signal_input: v.optional(v.pipe(v.string(), v.description('internal usage'))),
  }),
  response: v.object({ id: v.string() }),
})

export const postV1CommandsRunDiscoverHandler = defineHandler({
  json: v.object({
    id: v.pipe(v.string(), v.description('a command id which acts as an idempotency key.')),
    actor_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    jobId: v.optional(v.pipe(v.string(), v.description('internal usage'))),
    attemptNumber: v.optional(v.pipe(AttemptNumberSchema, v.description('internal usage'))),
    priority: v.optional(v.pipe(v.string(), v.description('internal usage'))),
    signal_input: v.optional(v.pipe(v.string(), v.description('internal usage'))),
  }),
  response: v.object({ id: v.string() }),
})

export const postV1CommandsRunConnectHandler = defineHandler({
  json: v.object({
    id: v.pipe(v.string(), v.description('a command id which acts as an idempotency key.')),
    workspace_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    host: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(253)),
    port: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
  }),
  response: v.object({ id: v.string() }),
})

export const postV1CommandsRunReplicateHandler = defineHandler({
  json: v.object({
    id: v.pipe(v.string(), v.description('a command id which acts as an idempotency key.')),
    connection_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    job_id: v.pipe(v.string(), v.description('internal usage')),
    attempt_number: v.pipe(AttemptNumberSchema, v.description('internal usage')),
    applied_catalog_diff: v.optional(v.pipe(CatalogDiffSchema, v.description('internal usage'))),
    signal_input: v.optional(v.pipe(v.string(), v.description('internal usage'))),
  }),
  response: v.object({ id: v.string() }),
})

export const postV1CommandsRunSpecHandler = defineHandler({
  json: v.object({
    id: v.pipe(v.string(), v.description('a command id which acts as an idempotency key.')),
    workspace_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    docker_image: v.optional(
      v.pipe(v.string(), v.description('the docker image (without tag) for a custom connector')),
    ),
    docker_image_tag: v.pipe(v.string(), v.description('the docker image tag')),
    actor_definition_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('the actor definition id for a registered connector'),
      ),
    ),
    signal_input: v.optional(v.pipe(v.string(), v.description('internal usage'))),
  }),
  response: v.object({ id: v.string() }),
})

export const postV1CommandsOutputCheckHandler = defineHandler({
  json: v.object({ id: v.string(), with_logs: v.optional(v.boolean(), false) }),
  response: v.object({
    id: v.string(),
    status: v.optional(v.picklist(['succeeded', 'failed'])),
    connectorConfigurationUpdated: v.optional(v.boolean()),
    message: v.optional(v.string()),
    failureReason: v.optional(FailureReasonSchema),
    logs: v.optional(JobLogsSchema),
  }),
})

export const postV1CommandsOutputConnectHandler = defineHandler({
  json: v.object({ id: v.string() }),
  response: v.object({
    id: v.string(),
    reachable: v.boolean(),
    error_code: v.picklist(['none', 'dns_failed', 'connection_refused', 'timeout', 'unknown']),
    message: v.string(),
    resolved_addresses: v.array(v.string()),
    connect_latency_ms: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    failure_reason: v.optional(
      v.pipe(
        FailureReasonSchema,
        v.description(
          'Only set when the command failed for platform reasons rather than producing a probe result.',
        ),
      ),
    ),
  }),
})

export const postV1CommandsOutputDiscoverHandler = defineHandler({
  json: v.object({ id: v.string(), with_logs: v.optional(v.boolean(), false) }),
  response: v.object({
    id: v.string(),
    status: v.optional(v.picklist(['succeeded', 'failed'])),
    catalog: v.optional(AirbyteCatalogSchema),
    catalogId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    destinationCatalog: v.optional(DestinationCatalogSchema),
    catalogDiff: v.optional(CatalogDiffSchema),
    failureReason: v.optional(FailureReasonSchema),
    logs: v.optional(JobLogsSchema),
  }),
})

export const postV1CommandsOutputReplicateHandler = defineHandler({
  json: v.object({ id: v.string() }),
  response: v.object({
    id: v.string(),
    attempt_summary: v.optional(v.object({})),
    failures: v.optional(v.array(FailureReasonSchema)),
    catalog: v.optional(AirbyteCatalogSchema),
  }),
})

export const postV1CommandsOutputSpecHandler = defineHandler({
  json: v.object({ id: v.string(), with_logs: v.optional(v.boolean(), false) }),
  response: v.object({
    id: v.string(),
    status: v.optional(v.picklist(['succeeded', 'failed'])),
    spec: v.optional(v.object({})),
    failureReason: v.optional(FailureReasonSchema),
    logs: v.optional(JobLogsSchema),
  }),
})

export const postV1CommandsStatusHandler = defineHandler({
  json: v.object({ id: v.string() }),
  response: v.object({
    id: v.string(),
    status: v.optional(v.picklist(['pending', 'running', 'completed', 'cancelled'])),
  }),
})

export const postV1CommandsGetHandler = defineHandler({
  json: v.object({ id: v.string() }),
  response: v.object({
    id: v.string(),
    workload_id: v.string(),
    command_type: v.string(),
    command_input: v.string(),
    workspace_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    organization_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
})

export const postV1CommandsCancelHandler = defineHandler({
  json: v.object({ id: v.string() }),
  response: v.object({ id: v.string() }),
})

export const postV1WorkloadOutputWriteHandler = defineHandler({
  json: v.object({ workloadId: v.string(), output: v.string() }),
})

export const postV1DataplaneGroupCreateHandler = defineHandler({
  json: DataplaneGroupCreateRequestBodySchema,
  response: DataplaneGroupReadSchema,
})

export const postV1DataplaneGroupUpdateHandler = defineHandler({
  json: DataplaneGroupUpdateRequestBodySchema,
  response: DataplaneGroupReadSchema,
})

export const postV1DataplaneGroupDeleteHandler = defineHandler({
  json: DataplaneGroupDeleteRequestBodySchema,
  response: DataplaneGroupReadSchema,
})

export const postV1DataplaneGroupListHandler = defineHandler({
  json: DataplaneGroupListRequestBodySchema,
  response: DataplaneGroupListResponseSchema,
})

export const postV1DataWorkerAllocationListHandler = defineHandler({
  json: DataWorkerAllocationListRequestBodySchema,
  response: DataWorkerAllocationListResponseSchema,
})

export const postV1DataWorkerAllocationGetHandler = defineHandler({
  json: DataWorkerAllocationGetRequestBodySchema,
  response: DataWorkerAllocationReadSchema,
})

export const postV1DataWorkerAllocationReallocateHandler = defineHandler({
  json: DataWorkerReallocateRequestBodySchema,
  response: DataWorkerAllocationListResponseSchema,
})

export const postV1DataWorkerAllocationAddCapacityHandler = defineHandler({
  json: DataWorkerAddCapacityRequestBodySchema,
  response: DataWorkerAllocationListResponseSchema,
})

export const postV1DataWorkerAllocationRemoveCapacityHandler = defineHandler({
  json: DataWorkerRemoveCapacityRequestBodySchema,
  response: DataWorkerAllocationListResponseSchema,
})

export const postV1DataplanesCreateHandler = defineHandler({
  json: DataplaneCreateRequestBodySchema,
  response: DataplaneCreateResponseSchema,
})

export const postV1DataplanesUpdateHandler = defineHandler({
  json: DataplaneUpdateRequestBodySchema,
  response: DataplaneReadSchema,
})

export const postV1DataplanesDeleteHandler = defineHandler({
  json: DataplaneDeleteRequestBodySchema,
  response: DataplaneReadSchema,
})

export const postV1DataplanesListHandler = defineHandler({
  json: DataplaneListRequestBodySchema,
  response: DataplaneListResponseSchema,
})

export const postV1DataplanesTokenHandler = defineHandler({
  header: v.partial(v.object({ 'x-airbyte-diagnostics-dataplane-id': v.string() })),
  form: DataplaneTokenRequestBodySchema,
  json: DataplaneTokenRequestBodySchema,
  response: AccessTokenSchema,
})

export const postV1DataplanesHeartbeatHandler = defineHandler({
  header: v.partial(v.object({ 'x-airbyte-version': v.string() })),
  json: DataplaneHeartbeatRequestBodySchema,
  response: DataplaneHeartbeatResponseSchema,
})

export const postV1DataplanesSecretStoragesListHandler = defineHandler({
  json: DataplaneSecretStoragesRequestBodySchema,
  response: DataplaneSecretStoragesResponseSchema,
})

export const postV1DataplanesHealthHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: DataplaneHealthListResponseSchema,
})

export const postV1DataplanesInitializeHandler = defineHandler({
  header: v.partial(v.object({ 'x-airbyte-version': v.string() })),
  json: DataplaneInitRequestBodySchema,
  response: DataplaneInitResponseSchema,
})

export const postV1SsoConfigGetHandler = defineHandler({
  json: GetSSOConfigRequestBodySchema,
  response: SSOConfigReadSchema,
})

export const postV1SsoConfigCreateHandler = defineHandler({
  json: CreateSSOConfigRequestBodySchema,
})

export const postV1SsoConfigDeleteHandler = defineHandler({
  json: DeleteSSOConfigRequestBodySchema,
})

export const postV1SsoConfigUpdateCredentialsHandler = defineHandler({
  json: UpdateSSOCredentialsRequestBodySchema,
})

export const postV1SsoConfigActivateHandler = defineHandler({
  json: ActivateSSOConfigRequestBodySchema,
})

export const postV1SsoConfigValidateTokenHandler = defineHandler({
  json: ValidateSSOTokenRequestBodySchema,
})

export const postV1ScimConfigGetHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: ScimConfigResponseSchema,
})

export const postV1ScimConfigEnableHandler = defineHandler({
  json: EnableScimRequestBodySchema,
  response: ScimConfigResponseSchema,
})

export const postV1ScimConfigRotateTokenHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: ScimConfigResponseSchema,
})

export const postV1ScimConfigDisableHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
})

export const postV1AuditLogsListHandler = defineHandler({
  json: AuditLogListRequestBodySchema,
  response: AuditLogReadListSchema,
})

export const postV1ServiceAccountsTokenHandler = defineHandler({
  form: ServiceAccountTokenRequestBodySchema,
  json: ServiceAccountTokenRequestBodySchema,
  response: AccessTokenSchema,
})

export const postV1DomainVerificationsCreateHandler = defineHandler({
  json: DomainVerificationCreateRequestBodySchema,
  response: DomainVerificationResponseSchema,
})

export const postV1DomainVerificationsListHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: DomainVerificationListResponseSchema,
})

export const postV1DomainVerificationsDeleteHandler = defineHandler({
  json: DomainVerificationIdRequestBodySchema,
})

export const postV1DomainVerificationsResetHandler = defineHandler({
  json: DomainVerificationIdRequestBodySchema,
  response: DomainVerificationResponseSchema,
})

export const postV1AirbyteReleasesCreateHandler = defineHandler({
  json: AirbyteReleaseCreateRequestBodySchema,
  response: AirbyteReleaseReadSchema,
})

export const postV1PrivateLinkCreateHandler = defineHandler({
  json: PrivateLinkCreateRequestBodySchema,
  response: PrivateLinkReadSchema,
})

export const postV1PrivateLinkListHandler = defineHandler({
  json: PrivateLinkListRequestBodySchema,
  response: PrivateLinkReadListSchema,
})

export const postV1PrivateLinkDeleteHandler = defineHandler({
  json: PrivateLinkIdRequestBodySchema,
})

export const postV1PrivateLinkGetHandler = defineHandler({
  json: PrivateLinkInternalIdRequestBodySchema,
  response: PrivateLinkReadSchema,
})

export const postV1PrivateLinkUpdateHandler = defineHandler({
  json: PrivateLinkUpdateRequestBodySchema,
  response: PrivateLinkReadSchema,
})

export const postV1PrivateLinkListByStatusHandler = defineHandler({
  json: PrivateLinkListByStatusRequestBodySchema,
  response: PrivateLinkReadListSchema,
})

export const getV1OrganizationsOrganizationIdToolCallsUsageHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: FusionUsageReadSchema,
})

export const getPublicHandler = defineHandler({})

export const getPublicV1HealthHandler = defineHandler({})

export const getPublicV1ApplicationsHandler = defineHandler({ response: ApplicationReadListSchema })

export const postPublicV1ApplicationsHandler = defineHandler({
  json: ApplicationCreateSchema,
  response: ApplicationReadSchema,
})

export const getPublicV1ApplicationsApplicationIdHandler = defineHandler({
  param: v.object({ applicationId: v.string() }),
  response: ApplicationReadSchema,
})

export const deletePublicV1ApplicationsApplicationIdHandler = defineHandler({
  param: v.object({ applicationId: v.string() }),
  response: ApplicationReadSchema,
})

export const postPublicV1ApplicationsTokenHandler = defineHandler({
  form: ApplicationTokenRequestWithGrantSchema,
  json: ApplicationTokenRequestWithGrantSchema,
  response: PublicAccessTokenResponseSchema,
})

export const getPublicV1JobsHandler = defineHandler({
  query: v.object({
    connectionId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    jobType: v.optional(JobTypeEnumSchema),
    workspaceIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    ),
    status: v.optional(JobStatusEnumSchema),
    createdAtStart: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdAtEnd: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedAtStart: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updatedAtEnd: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    orderBy: v.optional(v.pipe(v.string(), v.regex(/\w+|(ASC|DESC)/))),
  }),
  response: JobsResponseSchema,
})

export const postPublicV1JobsHandler = defineHandler({
  json: JobCreateRequestSchema,
  response: JobResponseSchema,
})

export const getPublicV1JobsJobIdHandler = defineHandler({
  param: v.object({
    jobId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: JobResponseSchema,
})

export const deletePublicV1JobsJobIdHandler = defineHandler({
  param: v.object({
    jobId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: JobResponseSchema,
})

export const getPublicV1RegionsHandler = defineHandler({
  query: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: RegionsResponseSchema,
})

export const postPublicV1RegionsHandler = defineHandler({
  json: RegionCreateRequestSchema,
  response: RegionResponseSchema,
})

export const getPublicV1RegionsRegionIdHandler = defineHandler({
  param: v.object({
    regionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: RegionResponseSchema,
})

export const deletePublicV1RegionsRegionIdHandler = defineHandler({
  param: v.object({
    regionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: RegionResponseSchema,
})

export const patchPublicV1RegionsRegionIdHandler = defineHandler({
  param: v.object({
    regionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: RegionPatchRequestSchema,
  response: RegionResponseSchema,
})

export const getPublicV1DataplanesHandler = defineHandler({
  query: v.partial(
    v.object({
      regionIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    }),
  ),
  response: DataplanesResponseSchema,
})

export const postPublicV1DataplanesHandler = defineHandler({
  json: DataplaneCreateRequestSchema,
  response: DataplaneCreateResponseBodySchema,
})

export const getPublicV1DataplanesDataplaneIdHandler = defineHandler({
  param: v.object({
    dataplaneId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DataplaneResponseSchema,
})

export const deletePublicV1DataplanesDataplaneIdHandler = defineHandler({
  param: v.object({
    dataplaneId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DataplaneResponseSchema,
})

export const patchPublicV1DataplanesDataplaneIdHandler = defineHandler({
  param: v.object({
    dataplaneId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: DataplanePatchRequestSchema,
  response: DataplaneResponseSchema,
})

export const getPublicV1ConnectorDefinitionsHandler = defineHandler({
  query: v.object({
    type: ConnectorTypeSchema,
    workspaceId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  }),
  response: ConnectorDefinitionsResponseSchema,
})

export const getPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DeclarativeSourceDefinitionsResponseSchema,
})

export const postPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: CreateDeclarativeSourceDefinitionRequestSchema,
  response: DeclarativeSourceDefinitionResponseSchema,
})

export const getPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionIdHandler =
  defineHandler({
    param: v.object({
      workspaceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      definitionId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: DeclarativeSourceDefinitionResponseSchema,
  })

export const putPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionIdHandler =
  defineHandler({
    param: v.object({
      workspaceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      definitionId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: UpdateDeclarativeSourceDefinitionRequestSchema,
    response: DeclarativeSourceDefinitionResponseSchema,
  })

export const deletePublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionIdHandler =
  defineHandler({
    param: v.object({
      workspaceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      definitionId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: DeclarativeSourceDefinitionResponseSchema,
  })

export const getPublicV1WorkspacesWorkspaceIdDefinitionsSourcesHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DefinitionsResponseSchema,
})

export const postPublicV1WorkspacesWorkspaceIdDefinitionsSourcesHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: CreateDefinitionRequestSchema,
  response: DefinitionResponseSchema,
})

export const getPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionIdHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    definitionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DefinitionResponseSchema,
})

export const putPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionIdHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    definitionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: UpdateDefinitionRequestSchema,
  response: DefinitionResponseSchema,
})

export const deletePublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionIdHandler =
  defineHandler({
    param: v.object({
      workspaceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      definitionId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: DefinitionResponseSchema,
  })

export const getPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DefinitionsResponseSchema,
})

export const postPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: CreateDefinitionRequestSchema,
  response: DefinitionResponseSchema,
})

export const getPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionIdHandler =
  defineHandler({
    param: v.object({
      workspaceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      definitionId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: DefinitionResponseSchema,
  })

export const putPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionIdHandler =
  defineHandler({
    param: v.object({
      workspaceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      definitionId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: UpdateDefinitionRequestSchema,
    response: DefinitionResponseSchema,
  })

export const deletePublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionIdHandler =
  defineHandler({
    param: v.object({
      workspaceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      definitionId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: DefinitionResponseSchema,
  })

export const getPublicV1SourcesHandler = defineHandler({
  query: v.object({
    workspaceIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    ),
    includeDeleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: SourcesResponseSchema,
})

export const postPublicV1SourcesHandler = defineHandler({
  json: SourceCreateRequestSchema,
  response: SourceResponseSchema,
})

export const getPublicV1SourcesSourceIdHandler = defineHandler({
  param: v.object({
    sourceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      includeSecretCoordinates: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: SourceResponseSchema,
})

export const putPublicV1SourcesSourceIdHandler = defineHandler({
  param: v.object({
    sourceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: SourcePutRequestSchema,
  response: SourceResponseSchema,
})

export const deletePublicV1SourcesSourceIdHandler = defineHandler({
  param: v.object({
    sourceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchPublicV1SourcesSourceIdHandler = defineHandler({
  param: v.object({
    sourceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: SourcePatchRequestSchema,
  response: SourceResponseSchema,
})

export const getPublicV1DestinationsHandler = defineHandler({
  query: v.object({
    workspaceIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    ),
    includeDeleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: DestinationsResponseSchema,
})

export const postPublicV1DestinationsHandler = defineHandler({
  json: DestinationCreateRequestSchema,
  response: DestinationResponseSchema,
})

export const getPublicV1DestinationsDestinationIdHandler = defineHandler({
  param: v.object({
    destinationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      includeSecretCoordinates: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: DestinationResponseSchema,
})

export const putPublicV1DestinationsDestinationIdHandler = defineHandler({
  param: v.object({
    destinationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: DestinationPutRequestSchema,
  response: DestinationResponseSchema,
})

export const deletePublicV1DestinationsDestinationIdHandler = defineHandler({
  param: v.object({
    destinationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchPublicV1DestinationsDestinationIdHandler = defineHandler({
  param: v.object({
    destinationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: DestinationPatchRequestSchema,
  response: DestinationResponseSchema,
})

export const getPublicV1OauthCallbackHandler = defineHandler({
  query: v.partial(v.object({ queryParams: v.record(v.string(), v.string()) })),
})

export const postPublicV1SourcesInitiateOAuthHandler = defineHandler({
  json: InitiateOauthRequestSchema,
})

export const getPublicV1ConnectionsHandler = defineHandler({
  query: v.object({
    workspaceIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    ),
    tagIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    ),
    includeDeleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: ConnectionsResponseSchema,
})

export const postPublicV1ConnectionsHandler = defineHandler({
  json: ConnectionCreateRequestSchema,
  response: ConnectionResponseSchema,
})

export const getPublicV1ConnectionsConnectionIdHandler = defineHandler({
  param: v.object({
    connectionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ConnectionResponseSchema,
})

export const deletePublicV1ConnectionsConnectionIdHandler = defineHandler({
  param: v.object({
    connectionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchPublicV1ConnectionsConnectionIdHandler = defineHandler({
  param: v.object({
    connectionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ConnectionPatchRequestSchema,
  response: ConnectionResponseSchema,
})

export const getPublicV1StreamsHandler = defineHandler({
  query: v.object({
    sourceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    destinationId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    ignoreCache: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: StreamPropertiesResponseSchema,
})

export const getPublicV1WorkspacesHandler = defineHandler({
  query: v.object({
    workspaceIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    ),
    includeDeleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: WorkspacesResponseSchema,
})

export const postPublicV1WorkspacesHandler = defineHandler({
  json: WorkspaceCreateRequestSchema,
  response: WorkspaceResponseSchema,
})

export const getPublicV1WorkspacesWorkspaceIdHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: WorkspaceResponseSchema,
})

export const deletePublicV1WorkspacesWorkspaceIdHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchPublicV1WorkspacesWorkspaceIdHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: WorkspaceUpdateRequestSchema,
  response: WorkspaceResponseSchema,
})

export const putPublicV1WorkspacesWorkspaceIdOauthCredentialsHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: WorkspaceOAuthCredentialsRequestSchema,
})

export const deletePublicV1WorkspacesWorkspaceIdOauthCredentialsActorTypeNameHandler =
  defineHandler({
    param: v.object({
      workspaceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      actorType: ActorTypeEnumSchema,
      name: v.string(),
    }),
  })

export const getPublicV1PermissionsPermissionIdHandler = defineHandler({
  param: v.object({
    permissionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: PermissionResponseSchema,
})

export const deletePublicV1PermissionsPermissionIdHandler = defineHandler({
  param: v.object({
    permissionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchPublicV1PermissionsPermissionIdHandler = defineHandler({
  param: v.object({
    permissionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: PermissionUpdateRequestSchema,
  response: PermissionResponseSchema,
})

export const getPublicV1PermissionsHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: PermissionsResponseSchema,
})

export const postPublicV1PermissionsHandler = defineHandler({
  json: PermissionCreateRequestSchema,
  response: PermissionResponseSchema,
})

export const getPublicV1OrganizationsHandler = defineHandler({
  response: OrganizationsResponseSchema,
})

export const putPublicV1OrganizationsOrganizationIdOauthCredentialsHandler = defineHandler({
  param: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: OrganizationOAuthCredentialsRequestSchema,
})

export const deletePublicV1OrganizationsOrganizationIdOauthCredentialsActorTypeNameHandler =
  defineHandler({
    param: v.object({
      organizationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      actorType: ActorTypeEnumSchema,
      name: v.string(),
    }),
  })

export const getPublicV1UsersHandler = defineHandler({
  query: v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    ),
    emails: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.email())),
      ),
    ),
  }),
  response: UsersResponseSchema,
})

export const getPublicV1GroupsHandler = defineHandler({
  query: v.object({
    organizationId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: GroupsResponseSchema,
})

export const postPublicV1GroupsHandler = defineHandler({
  json: GroupCreateRequestSchema,
  response: GroupResponseSchema,
})

export const getPublicV1GroupsGroupIdHandler = defineHandler({
  param: v.object({
    groupId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: GroupResponseSchema,
})

export const deletePublicV1GroupsGroupIdHandler = defineHandler({
  param: v.object({
    groupId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchPublicV1GroupsGroupIdHandler = defineHandler({
  param: v.object({
    groupId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: GroupUpdateRequestSchema,
  response: GroupResponseSchema,
})

export const getPublicV1GroupsGroupIdMembersHandler = defineHandler({
  param: v.object({
    groupId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: GroupMembersResponseSchema,
})

export const postPublicV1GroupsGroupIdMembersHandler = defineHandler({
  param: v.object({
    groupId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: GroupMemberAddRequestSchema,
  response: GroupMemberResponseSchema,
})

export const deletePublicV1GroupsGroupIdMembersUserIdHandler = defineHandler({
  param: v.object({
    groupId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getPublicV1GroupsGroupIdPermissionsHandler = defineHandler({
  param: v.object({
    groupId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: GroupPermissionsResponseSchema,
})

export const postPublicV1GroupsGroupIdPermissionsHandler = defineHandler({
  param: v.object({
    groupId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: GroupPermissionCreateRequestSchema,
  response: GroupPermissionResponseSchema,
})

export const deletePublicV1GroupsGroupIdPermissionsPermissionIdHandler = defineHandler({
  param: v.object({
    groupId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    permissionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getPublicV1TagsHandler = defineHandler({
  query: v.partial(
    v.object({
      workspaceIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    }),
  ),
  response: TagsResponseSchema,
})

export const postPublicV1TagsHandler = defineHandler({
  json: TagCreateRequestSchema,
  response: TagResponseSchema,
})

export const getPublicV1TagsTagIdHandler = defineHandler({
  param: v.object({ tagId: TagIdSchema }),
  response: TagResponseSchema,
})

export const deletePublicV1TagsTagIdHandler = defineHandler({
  param: v.object({ tagId: TagIdSchema }),
})

export const patchPublicV1TagsTagIdHandler = defineHandler({
  param: v.object({ tagId: TagIdSchema }),
  json: TagPatchRequestSchema,
  response: TagResponseSchema,
})

export const postPublicV1EmbeddedWidgetTokenHandler = defineHandler({
  json: EmbeddedWidgetRequestSchema,
  response: EmbeddedWidgetResponseSchema,
})

export const postPublicV1EmbeddedScopedTokenHandler = defineHandler({
  json: EmbeddedScopedTokenRequestSchema,
  response: EmbeddedScopedTokenResponseSchema,
})

export const getPublicV1EmbeddedOrganizationsHandler = defineHandler({
  response: EmbeddedOrganizationsListSchema,
})
